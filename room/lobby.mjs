import {randomBytes, randomInt} from 'node:crypto'
import {VERSION, REJOIN_MS, isToken, isCode, isSlot, validRules, validInput, validFrame, validResult, validCue, compare} from '../site/online/protocol.mjs'
import {LAP, PORT_LAP} from '../site/course.mjs'

const INVITE_MS=120000, CONFIRM_MS=30000, LOAD_MS=60000
const token=()=>randomBytes(16).toString('base64url')
const digits=n=>String(randomInt(10**n)).padStart(n,'0')
const fail=(c,reason)=>c.send({type:'error',reason})
const count=r=>r.seats.filter(Boolean).length

// This is the control plane for a private race. A transport owns its seat,
// never a slot number supplied in an input packet. No invite is broadcast.
export function createLobby({now=Date.now,ice=()=>[]}={}) {
  const rooms=new Set(), invites=new Map(), codes=new Map(), keys=new Map()
  const attempts=new Map(),retired=new Map()
  let generation=0
  function rateLimit(ip) {
    let entry=attempts.get(ip)
    if(!entry || now()>=entry.until) {
      entry={until:now()+60000,attempts:0}
      attempts.set(ip,entry)
    }
    return ++entry.attempts>6
  }
  function revoke(r) {
    if(!r.invite)return
    invites.delete(r.invite.token)
    codes.delete(r.invite.code)
    retired.set(r.invite.code,now()+INVITE_MS)
    r.invite=null
  }
  function renew(r) {
    revoke(r)
    if(r.phase!=='lobby'||r.pending||count(r)>=4||!r.seats[0]?.client)return
    let code
    do code=digits(6)
    while(codes.has(code)||retired.has(code))
    r.invite={token:token(),code,until:now()+INVITE_MS}
    invites.set(r.invite.token,r)
    codes.set(code,r)
  }
  function publish(r,reason) {
    const players=r.seats.map(p=>p && ({
      connected:!!p.client,ready:p.ready,loaded:p.loaded,away:p.away,generation:p.generation
    }))
    const state={type:'room',now:now(),phase:r.phase,round:r.round,rules:r.rules,
      players,grid:r.grid,green:r.green,hold:r.hold!=null,result:r.result,reason}
    for(const p of r.seats)if(p?.client) {
      if(p.slot===0)p.client.send({...state,invite:r.invite,pending:r.pending?.request})
      else p.client.send(state)
    }
  }
  function attach(r,c,slot,p={slot,key:token(),room:r,ready:false,loaded:false,away:false}) {
    if(p.client) {
      p.client.player=null
      p.client.end()
    }
    p.client=c
    p.generation=++generation
    p.offline=null
    c.player=p
    keys.set(p.key,p)
    r.seats[slot]=p
    c.send({type:'welcome',slot,key:p.key,ice:ice(),now:now()})
  }
  function pendingDone(r,reason) {
    const c=r.pending.client
    c.waiting=r.pending=null
    if(reason)fail(c,reason)
    return c
  }
  function drop(p,reason) {
    p.room.seats[p.slot]=null
    keys.delete(p.key)
    if(p.client) {
      p.client.player=null
      p.client.send({type:'closed',reason})
      p.client.end()
      p.client=null
    }
  }
  function close(r,reason) {
    rooms.delete(r)
    revoke(r)
    if(r.pending)pendingDone(r,reason)
    for(const p of r.seats)if(p)drop(p,reason)
  }
  function lobby(r) {
    Object.assign(r,{phase:'lobby',grid:null,green:null,result:null})
    // A cancelled load has no simulation left to freeze. Keep the grace
    // deadline only when the host has actually lost its socket.
    if(r.seats[0]?.client)r.hold=null
    for(const p of r.seats)if(p)p.ready=p.loaded=p.away=false
    renew(r)
  }
  function refresh(r,reason) {
    const seats=r.seats.filter(Boolean)
    if(r.phase==='loading') {
      if(seats.length<2) {
        lobby(r)
        reason='short'
      } else if(r.hold==null && seats.every(p=>p.loaded && p.client && !p.away)) {
        r.phase='race'
        r.green=now()+3750
      }
    } else if(r.phase==='finished' && seats.every(p=>p.ready)) {
      lobby(r)
    } else if(r.phase==='lobby' && !r.invite)renew(r)
    publish(r,reason)
  }
  function hostHold(r,hold) {
    if(hold)r.hold??=now()
    else if(r.hold!=null) {
      // Preserve the shared start time through a countdown interruption.
      if(r.green)r.green+=now()-r.hold
      r.hold=null
    }
  }
  function remove(p,reason) {
    if(p.slot===0)return close(p.room,'host')
    drop(p,reason)
    refresh(p.room)
  }
  function disconnect(c,leave=false) {
    if(c.waiting) {
      const r=c.waiting
      pendingDone(r)
      refresh(r)
    }
    const p=c.player
    if(!p)return
    if(leave)return remove(p,'left')
    c.player=p.client=null
    p.offline=now()
    if(p.room.phase==='lobby')p.ready=false
    if(!p.slot) {
      hostHold(p.room,true)
      revoke(p.room)
    }
    publish(p.room)
  }
  function handshake(c,m) {
    if(m.v!==VERSION)return fail(c,'version')
    if(m.type==='resume') {
      const p=isToken(m.key)&&keys.get(m.key)
      if(!p || (p.offline!=null && now()-p.offline>=REJOIN_MS))return fail(c,'expired')
      const r=p.room
      if(r.hold!=null && now()-r.hold>=REJOIN_MS) {
        close(r,'timeout')
        return fail(c,'timeout')
      }
      attach(r,c,p.slot,p)
      if(!p.slot)hostHold(r,false)
      return refresh(r)
    }
    if(m.type==='create') {
      if(!validRules(m.rules))return fail(c,'rules')
      if(rooms.size>=32)return fail(c,'busy')
      const {route,laps,level}=m.rules
      const r={phase:'lobby',round:0,seats:Array(4).fill(null),rules:{route,laps,level},
        created:now(),hold:null,pending:null}
      rooms.add(r)
      attach(r,c,0)
      return refresh(r)
    }
    if(m.type!=='join')return fail(c,'protocol')
    const qr=isToken(m.token)
    const r=qr?invites.get(m.token):isCode(m.code)&&codes.get(m.code)
    if(!r || now()>=r.invite.until || r.phase!=='lobby' || count(r)>=4 || !r.seats[0].client) {
      return fail(c,rateLimit(c.ip)?'rate':'invite')
    }
    if((attempts.get(c.ip)?.until??0)>now() && attempts.get(c.ip).attempts>=6)return fail(c,'rate')
    revoke(r) // Redeem atomically, including if the host later declines.
    const request={id:token(),check:digits(4),until:now()+CONFIRM_MS}
    r.pending={client:c,request}
    c.waiting=r
    c.send({type:'waiting',check:request.check,rules:r.rules})
    publish(r)
  }

  function relay(p,m) {
    const r=p.room, target=r.seats[m.to]
    if(!isSlot(m.to) || !target?.client || !!p.slot===!!target.slot)return
    if(m.type==='signal') {
      if(m.generation!==target.generation || !m.signal || typeof m.signal!=='object')return
      const {id,retry,description,candidate}=m.signal
      let signal
      if(retry===true && p.slot && (p.lastRetry==null||now()-p.lastRetry>=2000)) {
        p.lastRetry=now()
        signal={retry:true}
      } else if(!Number.isSafeInteger(id))return
      else if(description?.type===(p.slot?'answer':'offer') && typeof description.sdp==='string') {
        signal={id,description:{type:description.type,sdp:description.sdp}}
      } else if(typeof candidate?.candidate==='string' && candidate.candidate.length<2048) {
        const {sdpMid,sdpMLineIndex,usernameFragment}=candidate
        if(sdpMid!=null && typeof sdpMid!=='string')return
        if(sdpMLineIndex!=null && !Number.isInteger(sdpMLineIndex))return
        if(usernameFragment!=null && typeof usernameFragment!=='string')return
        signal={id,candidate:{candidate:candidate.candidate,sdpMid,sdpMLineIndex,usernameFragment}}
      } else return
      return target.client.send({type:'signal',from:p.slot,generation:p.generation,signal})
    }
    if(r.phase!=='race'||m.data?.round!==r.round)return
    const d=m.data
    if(p.slot ? !validInput(d) : !validFrame(d))return
    target.client.send({type:'relay',from:p.slot,generation:p.generation,data:d},true)
  }
  function receive(c,m) {
    if(!m || typeof m.type!=='string')return fail(c,'protocol')
    if(m.type==='ping' && Number.isFinite(m.sent))return c.send({type:'pong',sent:m.sent,now:now()})
    if(m.type==='leave')return disconnect(c,true)
    if(c.waiting)return fail(c,'pending')
    const p=c.player
    if(!p)return handshake(c,m)
    const r=p.room, host=p.slot===0
    if(m.type==='signal'||m.type==='relay')return relay(p,m)
    if(m.type==='background' && typeof m.hidden==='boolean') {
      if(host && ['loading','race'].includes(r.phase))hostHold(r,m.hidden)
      p.away=m.hidden
      if(m.hidden && r.phase==='lobby')p.ready=false
      return refresh(r)
    }
    if(r.phase==='lobby') {
      if(host && m.type==='decide') {
        if(!r.pending || m.id!==r.pending.request.id)return fail(c,'expired')
        if(now()>=r.pending.request.until)pendingDone(r,'expired')
        else if(m.accept===true && count(r)<4)attach(r,pendingDone(r),r.seats.indexOf(null))
        else pendingDone(r,'declined')
      } else if(host && m.type==='renew')renew(r)
      else if(host && m.type==='remove' && isSlot(m.slot) && m.slot && r.seats[m.slot]) {
        return remove(r.seats[m.slot],'removed')
      } else if(m.type==='ready' && typeof m.ready==='boolean')p.ready=m.ready
      else if(host && m.type==='start') {
        if(count(r)<2 || r.pending || r.seats.some(s=>s && (!s.client || !s.ready || s.away)))return fail(c,'ready')
        revoke(r)
        r.round++
        r.grid=r.seats.map(Boolean)
        r.phase='loading'
        r.loadedBy=now()+LOAD_MS
        for(const s of r.seats)if(s)s.ready=s.loaded=false
      } else return fail(c,'protocol')
      return refresh(r)
    }
    if(m.round!==r.round)return
    if(r.phase==='loading') {
      if(m.type==='loaded')p.loaded=true
      else if(m.type==='cancel') {
        lobby(r)
        return publish(r,'loading')
      } else return
    } else if(r.phase==='race') {
      if(host && m.type==='finish') {
        const distance=(r.rules.route==='port'?PORT_LAP:LAP)*r.rules.laps
        if(!validResult(m.rows,distance))return fail(c,'result')
        r.phase='finished'
        r.hold=null
        r.result=m.rows.map(({slot,time,metres,assisted})=>({slot,time,metres,assisted})).sort(compare)
        for(const s of r.seats)if(s)s.ready=s.away=false
      } else if(m.type==='away' && typeof m.away==='boolean')p.away=m.away
      else if(host && m.type==='cue' && isSlot(m.to) && validCue(m.event)) {
        return r.seats[m.to]?.client?.send({type:'cue',round:r.round,event:m.event})
      } else return
    } else if(r.phase==='finished' && m.type==='again')p.ready=true
    else return
    refresh(r)
  }
  function expire() {
    const t=now()
    for(const [ip,a] of attempts)if(t>=a.until)attempts.delete(ip)
    for(const [code,until] of retired)if(t>=until)retired.delete(code)
    for(const r of rooms) {
      if(t-r.created>=2*3600000 || (r.hold!=null && t-r.hold>=REJOIN_MS)) {
        close(r,'timeout')
        continue
      }
      for(const p of r.seats)if(p && p.offline!=null && t-p.offline>=REJOIN_MS)remove(p,'timeout')
      if(r.phase==='loading' && t>=r.loadedBy) {
        lobby(r)
        publish(r,'loading')
      }
      if(r.pending && t>=r.pending.request.until) {
        pendingDone(r,'expired')
        refresh(r)
      }
      if(r.invite && t>=r.invite.until) {
        renew(r)
        publish(r)
      }
    }
  }
  return {receive,disconnect,expire}
}
