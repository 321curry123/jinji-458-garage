// The first device owns the private lobby and referee. PeerServer discovers
// the other devices; only the WebRTC data channel carries the game protocol.
import {createLobby} from './host-core.mjs?v=115'
import {VERSION,isCode,isToken,isSlot} from './protocol.mjs?v=69'
import {limiter} from './limits.mjs?v=113'
import './vendor/peerjs.min.js?v=155'

const clock=()=>performance.now()
// A new phone-hosted room gets a new core. Retired PINs must outlive it
// on this page, including when a room is reopened immediately.
const retired=new Map()
const guestID=()=> 'ctrlr-guest-'+Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16)).join('-')
async function address(code){
  if(!isCode(code))throw Error('Bad room code')
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('ctrl-r-private-v1-'+code))
  return 'ctrlr-'+Array.from(new Uint8Array(digest,0,16),n=>n.toString(16).padStart(2,'0')).join('')
}
function write(channel,m,transient=false){
  if(!channel?.open || (transient && channel.dataChannel?.bufferedAmount>24576))return false
  try{channel.send(m);return true}catch{return false}
}
export function connectDirect({hello,onStatus,onMessage,onData}){
  const host=hello.type==='create'
  const core=host?createLobby({now:clock,direct:true,retired}):null
  const peers=new Set(),clients=new Set(),latencies=new Map()
  const permits=limiter(240,7200,clock)
  let active,upstream,hostClient,slot,key,ended=false,connected=false
  let currentCode='',registered='',deadline,heartbeat,retry,offset=0,best=Infinity
  let lastBeat=clock(),lastPoll=clock(),lostAt=0,collisions=0,announced=false
  const later=m=>queueMicrotask(()=>receive(m))
  function stop(leave=false){
    if(ended)return
    ended=true
    clearTimeout(deadline);clearInterval(heartbeat);clearTimeout(retry)
    if(host && hostClient)core.disconnect(hostClient,true)
    if(!host && leave)write(upstream,{type:'leave'})
    connected=false
    for(const p of peers)p.destroy()
    clients.clear();peers.clear();latencies.clear()
  }
  function fail(reason){
    if(ended)return
    stop()
    onMessage({type:'closed',reason})
  }
  function send(m){
    if(ended)return false
    if(!host)return write(upstream,m,m.type==='relay')
    core.receive(hostClient,m)
    return true
  }
  function receive(m){
    if(ended||!m||typeof m.type!=='string')return
    lastBeat=clock()
    if(m.type==='pong'){
      const rtt=clock()-m.sent
      latencies.set(0,rtt)
      if(rtt>=0&&rtt<best){best=rtt;offset=m.now+rtt/2-clock()}
      return
    }
    if(m.type==='welcome'){
      if(!isSlot(m.slot)||host!==(m.slot===0)||!isToken(m.key))return fail('invite')
      clearTimeout(deadline)
      slot=m.slot;key=m.key;lostAt=0;connected=true
      if(!host&&best===Infinity)offset=m.now-clock()
      onStatus(true)
      if(!host)send({type:'ping',sent:clock()})
      return
    }
    if(m.type==='error'&&!connected)return fail(m.reason)
    if(m.type==='waiting')clearTimeout(deadline)
    if(m.type==='closed')return fail(m.reason)
    if(m.type==='relay')return onData(m.from,m.data)
    if(m.type==='cue')return onData(0,m)
    if(m.type==='room'&&host&&m.invite&&registered!==m.invite.code){
      if(currentCode!==m.invite.code){
        currentCode=m.invite.code
        register(currentCode)
      }
      // A failed rotation must not take an already seated team down with
      // the discovery socket. Hide the revoked PIN until registration.
      if(!announced)return
      m={...m,invite:null}
    }
    onMessage(m)
  }
  function accept(channel){
    if(ended||clients.size>=10||channel.label!=='ctrlr-113'){channel.close();return}
    const c={ip:channel.peer,send:(m,t)=>write(channel,m,t),end(){drop();channel.close()},last:clock(),channel}
    clients.add(c)
    const drop=()=>{
      if(!clients.delete(c))return
      if(!ended)core.disconnect(c)
    }
    channel.on('close',drop)
    channel.on('error',c.end)
    channel.on('data',m=>{
      if(ended||!clients.has(c))return
      if(!m||typeof m.type!=='string'||!permits.take(c)||JSON.stringify(m).length>8192){
        c.end();return
      }
      c.last=clock()
      if(m.type==='echo'&&c.player){latencies.set(c.player.slot,clock()-c.sent);return}
      // An unseated peer may never create a second room on this host.
      if(!c.player&&!c.waiting&&!['join','resume','ping','leave'].includes(m.type))return
      if(m.type==='signal')return
      core.receive(c,m)
    })
  }
  function registrationFailed(){
    if(!announced)return fail('signal')
    if(hostClient.player?.room.phase==='lobby')onMessage({type:'error',reason:'discovery'})
  }
  function reconnect(p){
    if(ended||p!==active||p.destroyed)return
    clearTimeout(retry)
    retry=setTimeout(()=>{
      if(!ended&&p===active&&p.disconnected&&!p.destroyed){
        try{p.reconnect()}catch{reconnect(p)}
      }
    },1200)
  }
  async function register(code){
    try{
      const id=await address(code)
      if(ended||code!==currentCode)return
      const previous=active
      active=null
      if(previous&&!previous.destroyed)previous.disconnect()
      const p=active=new window.Peer(id,{debug:0})
      peers.add(p)
      clearTimeout(deadline)
      const current=()=>!ended&&active===p&&code===currentCode
      deadline=setTimeout(()=>{if(current())registrationFailed()},18000)
      p.on('connection',channel=>current()?accept(channel):channel.close())
      p.on('open',()=>{
        if(!current())return
        clearTimeout(deadline)
        announced=true
        collisions=0
        registered=code
        const r=hostClient.player?.room
        if(r?.phase==='lobby')send({type:'lock',locked:r.locked})
      })
      p.on('disconnected',()=>{
        if(!current())return
        if(registered===code){
          registered=''
          clearTimeout(deadline)
          deadline=setTimeout(()=>{if(current())registrationFailed()},5000)
        }
        reconnect(p)
      })
      p.on('error',e=>{
        if(!current())return
        if(e.type==='unavailable-id'&&collisions++<3&&hostClient.player?.room.phase==='lobby')return send({type:'renew'})
        if(e.type==='network'||e.type==='socket-error')return reconnect(p)
        if(p.destroyed||registered!==code){
          clearTimeout(deadline)
          registrationFailed()
        }
      })
    }catch{if(!ended&&code===currentCode)registrationFailed()}
  }
  function joinLost(p,reason='pairing'){
    if(ended||active!==p)return
    clearTimeout(deadline)
    clearTimeout(retry)
    active=null;upstream=null
    p.destroy();peers.delete(p)
    if(!key)return fail(reason)
    if(!lostAt){lostAt=clock();connected=false;onStatus(false)}
    if(clock()-lostAt>11500)return fail('timeout')
    retry=setTimeout(join,700)
  }
  async function join(){
    try{
      const id=await address(hello.code||hello.token?.slice(0,6))
      if(ended)return
      const p=active=new window.Peer(guestID(),{debug:0})
      peers.add(p)
      p.on('connection',c=>c.close())
      clearTimeout(deadline)
      deadline=setTimeout(()=>joinLost(p,upstream?'pairing':'signal'),lostAt?4500:20000)
      p.on('open',()=>{
        if(ended||active!==p||upstream)return
        try{upstream=p.connect(id,{label:'ctrlr-113',serialization:'json',reliable:true})}
        catch{return joinLost(p)}
        const c=upstream
        if(!c)return joinLost(p)
        c.on('open',()=>{
          if(ended||active!==p||upstream!==c)return
          best=Infinity;lastBeat=clock()
          if(!write(c,key?{type:'resume',key,v:VERSION,hidden:document.hidden}:{...hello,v:VERSION}))joinLost(p)
        })
        c.on('data',m=>{
          if(ended||active!==p)return
          if(m?.type==='echo')return write(c,{type:'echo'})
          receive(m)
        })
        c.on('close',()=>joinLost(p))
        c.on('error',()=>joinLost(p))
      })
      p.on('error',e=>{
        if(ended||p!==active||upstream?.open)return
        if(e.type==='peer-unavailable'&&!key)return fail('invite')
        joinLost(p,['network','socket-error','socket-closed','server-error'].includes(e.type)?'signal':'pairing')
      })
    }catch{fail('pairing')}
  }
  heartbeat=setInterval(()=>{
    const now=clock(),awake=now-lastPoll<2200
    lastPoll=now
    if(host){
      core.expire();permits.clean()
      for(const c of clients){
        if(awake&&now-c.last>14000){c.end();continue}
        c.sent=now;write(c.channel,{type:'echo'})
      }
      for(const p of peers)if(p!==active&&!Object.values(p.connections).some(v=>v.length)){p.destroy();peers.delete(p)}
    }else if(upstream?.open){
      if(awake&&now-lastBeat>7500)return joinLost(active)
      send({type:'ping',sent:now})
    }
  },900)
  queueMicrotask(()=>{
    if(ended)return
    if(!host)return join()
    hostClient={ip:'self',send:later,end(){}}
    send({...hello,v:VERSION})
  })
  return {
    send,packet:(to,data)=>connected&&send(data.type==='cue'?{...data,to}:{type:'relay',to,data}),
    get connected(){return connected},get slot(){return slot},
    info:i=>({mode:'WebRTC',rtt:latencies.get(i)||0}),
    serverNow:()=>clock()+offset,detach:()=>stop(),leave:()=>stop(true),retry(){}
  }
}
