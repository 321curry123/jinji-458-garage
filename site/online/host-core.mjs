import {VERSION, DEFAULT_RULES, grace, isToken, isCode, isSlot, cleanRules, validInput, validFrame, validResult, validCue, compare} from './protocol.mjs?v=69'
import {LAP, PORT_LAP} from '../course.mjs?v=107'

import {limiter} from './limits.mjs?v=113'
import {scoreRound} from './standings.mjs?v=113'

const ROOM_MS=7200000, CONFIRM_MS=30000, LOAD_MS=60000
// Both the Node room service and a phone host use Web Crypto.
const token=()=>btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))))
  .replaceAll('+','-').replaceAll('/','_').slice(0,22)
function randomInt(n){
  const sample=new Uint32Array(1),limit=2**32-(2**32%n)
  do{crypto.getRandomValues(sample)}while(sample[0]>=limit)
  return sample[0]%n
}
const digits=n=>String(randomInt(10**n)).padStart(n,'0')
const fail=(c,reason)=>c.send({type:'error',reason})
const count=r=>r.seats.filter(Boolean).length

// This is the control plane for a race. A transport owns its seat,
// never a slot number supplied in an input packet. No invite is broadcast.
export function createLobby({now=Date.now,ice=()=>[],direct=false,retired=new Map()}={}) {
  const rooms=new Set(), invites=new Map(), codes=new Map(), keys=new Map()
  const attempts=new Map()
  const opening=limiter(18,12,now), rotations=limiter(12,6,now)
  const discovery=limiter(20,60,now)
  let generation=0
  function rateLimit(ip) {
    let entry=attempts.get(ip)
    if(!entry || now()>=entry.until) {
      if(attempts.size>=4096)return true
      entry={until:now()+60000,attempts:0}
      attempts.set(ip,entry)
    }
    return ++entry.attempts>6
  }
  function revoke(r) {
    if(!r.invite)return
    invites.delete(r.invite.token)
    codes.delete(r.invite.code)
    retired.set(r.invite.code,now()+ROOM_MS)
    r.invite=null
  }
  function renew(r) {
    revoke(r)
    let code=digits(6)
    while(codes.has(code)||retired.has(code))code=String((Number(code)+1)%1000000).padStart(6,'0')
    r.invite={token:direct?code+token().slice(0,16):token(),code}
    invites.set(r.invite.token,r)
    codes.set(code,r)
  }
  function admission(r,replacing) {
    if(!r)return 'invite'
    if(now()-r.created>=ROOM_MS || (r.hold!=null && now()-r.hold>=grace(0,r.phase)))return 'expired'
    if(r.phase!=='lobby')return 'started'
    if(r.locked)return 'locked'
    if(!replacing&&count(r)>=4)return 'full'
    if(!r.seats[0]?.client && r.approval)return 'offline'
    return null
  }
  function available() {
    return [...rooms].filter(r=>r.public && r.hold==null && r.seats[0]?.client && !admission(r))
  }
  function create(c,rules,approval,open,partner) {
    if(!rules)return fail(c,'rules')
    if(rooms.size>=32)return fail(c,'busy')
    if(!opening.take(c.ip))return fail(c,'rate')
    const r={phase:'lobby',round:0,seats:Array(4).fill(null),rules,revision:1,
      created:now(),hold:null,locked:false,approval,public:open,pending:[]}
    rooms.add(r)
    if(open)r.listing=token()
    else if(!partner)renew(r)
    attach(r,c,0)
    if(partner)attach(r,partner,1)
    refresh(r)
  }
  function publish(r,reason) {
    const players=r.seats.map(p=>p && ({
      connected:!!p.client,ready:p.ready,loaded:p.loaded,away:p.away,recovering:!!p.recovering,generation:p.generation
    }))
    const state={type:'room',now:now(),phase:r.phase,round:r.round,rules:r.rules,public:r.public,
      standings:r.standings,
      players,revision:r.revision,approval:r.approval,locked:r.locked,grid:r.grid,green:r.green,hold:r.hold!=null,result:r.result,reason}
    for(const p of r.seats)if(p?.client) {
      if(p.slot===0)p.client.send({...state,invite:r.phase==='lobby'?r.invite:null,pending:r.pending[0]?.request,queue:r.pending.length})
      else p.client.send(state)
    }
  }
  function attach(r,c,slot,p={slot,room:r,ready:false,loaded:false,away:false,visit:c.visit}) {
    if(p.client) {
      p.client.player=null
      p.client.send({type:'closed',reason:'replaced'})
      p.client.end()
    }
    if(p.key)keys.delete(p.key)
    else r.standings=null
    p.key=token()
    p.client=c
    p.generation=++generation
    p.offline=null
    c.player=p
    keys.set(p.key,p)
    r.seats[slot]=p
    c.send({type:'welcome',slot,key:p.key,ice:r.public?[]:ice(),now:now()})
  }
  function pendingDone(r,entry,reason) {
    const c=entry.client
    r.pending.splice(r.pending.indexOf(entry),1)
    c.waiting=null
    if(reason)fail(c,reason)
    return c
  }
  function clearPending(r,reason) {
    for(const entry of [...r.pending])pendingDone(r,entry,reason)
  }
  function drop(p,reason) {
    p.room.standings=null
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
    clearPending(r,reason)
    for(const p of r.seats)if(p)drop(p,reason)
  }
  function lobby(r) {
    Object.assign(r,{phase:'lobby',grid:null,green:null,result:null})
    // A cancelled load has no simulation left to freeze. Keep the grace
    // deadline only when the host has actually lost its socket.
    if(r.seats[0]?.client)r.hold=null
    for(const p of r.seats)if(p)p.ready=p.loaded=p.away=p.recovering=false
    r.revision++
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
    }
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
      pendingDone(r,r.pending.find(entry=>entry.client===c))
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
      clearPending(p.room,'offline')
    }
    publish(p.room)
  }
  function handshake(c,m) {
    if(m.v!==VERSION)return fail(c,'version')
    if(m.type==='resume') {
      const p=isToken(m.key)&&keys.get(m.key)
      if(!p || (p.offline!=null && now()-p.offline>=grace(p.slot,p.room.phase)))return fail(c,'expired')
      const r=p.room
      if(now()-r.created>=ROOM_MS || (r.hold!=null && now()-r.hold>=grace(0,r.phase))) {
        close(r,'timeout')
        return fail(c,'timeout')
      }
      attach(r,c,p.slot,p)
      if(m.reload===true && r.phase==='race') {
        // A new document has no referee. Always resume from the original
        // host tab's checkpoint, never from an invitation or guest data.
        if(!p.slot && (m.round!==r.round || m.saved!==true)) {
          lobby(r)
          return publish(r,'recovery')
        }
        p.recovering=true
      }
      if(m.reload===true && r.phase==='loading')p.loaded=false
      if(r.phase==='lobby')p.ready=false
      p.away=!!p.recovering || m.hidden===true
      if(!p.slot)hostHold(r,p.away)
      return refresh(r)
    }
    // The ordinary create path is always private. Public discovery has
    // its own opt-in verbs and never falls back from a rejected invitation.
    if(m.type==='create')return create(c,cleanRules(m.rules),m.approval===true,false)
    if(m.public===true && ['list','openPublic','match','select'].includes(m.type)) {
      if(!discovery.take(c.ip))return fail(c,'rate')
      if(m.type==='openPublic')return create(c,DEFAULT_RULES,false,true)
      const open=available()
      if(m.type==='list')return c.send({type:'rooms',items:open.map(r=>({
        id:r.listing,rules:r.rules,count:count(r)
      }))})
      if(m.type==='match'&&!open.length)return create(c,DEFAULT_RULES,false,true)
      const r=m.type==='match'?open[randomInt(open.length)]:open.find(r=>r.listing===m.id)
      if(!r)return fail(c,'unavailable')
      attach(r,c,r.seats.indexOf(null))
      return publish(r)
    }
    const preview=m.type==='preview'
    if(!preview && m.type!=='join')return fail(c,'protocol')
    if((attempts.get(c.ip)?.until??0)>now() && attempts.get(c.ip).attempts>=6)return fail(c,'rate')
    const byToken=isToken(m.token) && m.code===undefined
    const r=byToken?invites.get(m.token):!preview && m.token===undefined && isCode(m.code) && codes.get(m.code)
    // An explicit leave during a broken link cannot reach us. A fresh join
    // from that tab may retire its own *offline* reservation in this lobby.
    // The nonce is never broadcast, never resumes a seat or grants admission.
    const visit=isToken(m.visit)?m.visit:null
    const prior=visit && r && r.seats.find(p=>p?.slot && p.visit===visit)
    const reason=admission(r,prior&&!prior.client)
    if(reason)return fail(c,!r && rateLimit(c.ip)?'rate':reason)
    if(preview)return c.send({type:'preview',rules:r.rules,count:count(r),approval:r.approval})
    if(prior?.client || (visit && r.pending.some(e=>e.client.visit===visit)))return fail(c,'pending')
    if(prior)drop(prior,'left')
    c.visit=visit
    if(!r.approval) {
      attach(r,c,r.seats.indexOf(null))
      return publish(r)
    }
    if(r.pending.length>=4-count(r))return fail(c,'pending')
    const request={id:token(),check:digits(4),until:now()+CONFIRM_MS}
    r.pending.push({client:c,request})
    c.waiting=r
    c.send({type:'waiting',check:request.check,rules:r.rules})
    publish(r)
  }

  function relay(p,m) {
    const r=p.room, target=r.seats[m.to]
    if(!isSlot(m.to) || !target?.client || !!p.slot===!!target.slot)return
    if(m.type==='signal') {
      // Do not exchange peer addresses between strangers, even if a
      // modified client requests it. Public races use the existing relay.
      if(r.public)return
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
    if(r.hold!=null && now()-r.hold>=grace(0,r.phase))return close(r,'timeout')
    if(m.type==='signal'||m.type==='relay')return relay(p,m)
    if(m.type==='background' && typeof m.hidden==='boolean') {
      p.away=m.hidden || !!p.recovering
      if(host)hostHold(r,p.away)
      if(m.hidden && r.phase==='lobby')p.ready=false
      return refresh(r)
    }
    if(r.phase==='lobby') {
      if(host && m.type==='decide') {
        const entry=r.pending.find(item=>item.request.id===m.id)
        if(!entry)return fail(c,'expired')
        if(now()>=entry.request.until)pendingDone(r,entry,'expired')
        else if(m.accept===true && !admission(r))attach(r,pendingDone(r,entry),r.seats.indexOf(null))
        else pendingDone(r,entry,'declined')
      } else if(host && !r.public && m.type==='renew') {
        if(!rotations.take(c.ip))return fail(c,'rate')
        clearPending(r,'invite')
        renew(r)
        return publish(r,'renewed')
      } else if(host && m.type==='lock' && typeof m.locked==='boolean') {
        r.locked=m.locked
        if(r.public && r.locked)r.listing=token()
        if(r.locked)clearPending(r,'locked')
      } else if(host && !r.public && m.type==='approval' && typeof m.enabled==='boolean') {
        r.approval=m.enabled
        if(!r.approval)clearPending(r,'changed')
      } else if(host && m.type==='rules') {
        const rules=cleanRules(m.rules)
        if(!rules)return fail(c,'rules')
        r.rules=rules
        if(r.public)r.listing=token()
        r.revision++
        for(const s of r.seats)if(s)s.ready=false
      } else if(host && m.type==='remove' && isSlot(m.slot) && m.slot && r.seats[m.slot]) {
        if(r.seats[m.slot].generation!==m.generation)return fail(c,'changed')
        if(!rotations.take(c.ip))return fail(c,'rate')
        clearPending(r,'invite')
        drop(r.seats[m.slot],'removed')
        if(r.public) {
          r.locked=true
          r.listing=token()
          return publish(r,'removedLocked')
        }
        renew(r)
        return publish(r,'renewed')
      } else if(m.type==='ready' && typeof m.ready==='boolean') {
        if(m.revision!==r.revision || p.away || p.ready===m.ready)return
        p.ready=m.ready
      } else if(host && m.type==='start') {
        if(m.revision!==r.revision || count(r)<2 || r.pending.length || r.seats.some(s=>s && (!s.client || !s.ready || s.away)))return fail(c,'ready')
        r.round++
        if(r.public)r.listing=token()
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
        r.standings=scoreRound(r)
        for(const s of r.seats)if(s)s.ready=s.away=false
      } else if(m.type==='restored' && p.recovering) {
        p.recovering=p.away=false
        if(host)hostHold(r,false)
      } else if(host && p.recovering && m.type==='restoreFailed') {
        lobby(r)
        return publish(r,'recovery')
      } else if(m.type==='away' && typeof m.away==='boolean' && !p.recovering)p.away=m.away
      else if(host && m.type==='cue' && isSlot(m.to) && validCue(m.event)) {
        return r.seats[m.to]?.client?.send({type:'cue',round:r.round,event:m.event})
      } else return
    } else if(r.phase==='finished' && m.type==='again')p.ready=true
    else return
    refresh(r)
  }
  function expire() {
    const t=now()
    opening.clean()
    rotations.clean()
    discovery.clean()
    for(const [ip,a] of attempts)if(t>=a.until)attempts.delete(ip)
    for(const [code,until] of retired)if(t>=until)retired.delete(code)
    for(const r of rooms) {
      if(t-r.created>=ROOM_MS || (r.hold!=null && t-r.hold>=grace(0,r.phase))) {
        close(r,'timeout')
        continue
      }
      for(const p of r.seats)if(p && p.offline!=null && t-p.offline>=grace(p.slot,r.phase))remove(p,'timeout')
      if(r.phase==='loading' && t>=r.loadedBy) {
        lobby(r)
        publish(r,'loading')
      }
      for(const entry of [...r.pending])if(t>=entry.request.until) {
        pendingDone(r,entry,'expired')
        refresh(r)
      }
    }
  }
  // Two already paired channels need neither a room code nor admission.
  // This is a local entry point only, never a verb accepted from the wire.
  const pair=(host,partner,rules)=>create(host,cleanRules(rules),false,false,partner)
  return {receive,disconnect,expire,pair}
}
