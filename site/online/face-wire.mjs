import {createFaceRoom,readRoom} from './face-room.mjs?v=115'
import {limiter} from './limits.mjs?v=113'
import {REJOIN_MS} from './protocol.mjs?v=69'

const now=()=>performance.now()
function parse(data) {
  if(typeof data!=='string'||data.length>8192)return null
  try {
    const m=JSON.parse(data)
    if(typeof m?.type==='string')return m
  }catch{}
  return null
}
function write(channel,m) {
  if(channel.readyState!=='open'||channel.bufferedAmount>24576)return false
  try {channel.send(JSON.stringify(m));return true}catch{return false}
}

// Same interface as connectRoom, no socket or server identity. Negotiated
// channel 0 carries ordered room changes and cues, channel 1 carries only
// replaceable inputs / snapshots. The channel fixes the remote driver's slot.
export function connectFace({host,pc,control,drive,onMessage,onStatus,onData}) {
  const slot=host?0:1,peer=1-slot
  const opened=now(),permits=limiter(60,1200,now)
  let stopped=false,connected=true,seen=opened,lastPoll=seen,lost=null
  let rtt=0,offset=0,best=Infinity,previous,lastPing
  const room=host?createFaceRoom(now,state=>{
    if(connected&&!write(control,state))return failed()
    queueMicrotask(()=>{if(!stopped)onMessage(state)})
  },()=>failed()):null

  function send(m) {
    if(stopped||!connected)return false
    return host?room.receive(slot,m):write(control,m)
  }
  function packet(to,m) {
    if(stopped||!connected||to!==peer)return false
    return write(m.type==='cue'?control:drive,m)
  }
  function shutdown() {
    stopped=true
    connected=false
    clearInterval(heartbeat)
    pc.onconnectionstatechange=pc.oniceconnectionstatechange=null
    for(const ch of [control,drive]) {
      ch.onmessage=ch.onclose=ch.onerror=null
      ch.close()
    }
    pc.close()
  }
  function failed(reason='disconnected') {
    if(stopped)return
    shutdown()
    onMessage({type:'closed',reason})
  }
  function status(online) {
    if(stopped||connected===online)return
    connected=online
    lost=online?null:now()
    onStatus(online)
    room?.pause(!online)
    if(online&&!host)write(control,{type:'sync'})
  }
  function pulse() {
    if(stopped)return
    const t=now()
    // A cold WebGL draw can block the main thread. Let queued pongs run
    // before treating a long gap between two polls as a network outage.
    if(t-lastPoll<2000) {
      if(!host&&!previous&&t-opened>16000)return failed('network')
      if(t-seen>5500)status(false)
    }
    lastPoll=t
    if(lost!==null&&t-lost>=REJOIN_MS)return failed()
    room?.tick()
    if(!host&&!previous)write(control,{type:'sync'})
    lastPing=t
    write(control,{type:'ping',sent:t})
  }
  function connection() {
    if(stopped)return
    if(['failed','closed'].includes(pc.connectionState)||['failed','closed'].includes(pc.iceConnectionState))failed()
    else if(pc.connectionState==='disconnected'||pc.iceConnectionState==='disconnected')status(false)
    // A transient ICE disconnect keeps both channels and the same seats.
    // Probe immediately, but resume only on traffic from the other side.
    else if(!connected&&(pc.connectionState==='connected'||pc.iceConnectionState==='completed'))pulse()
  }
  pc.onconnectionstatechange=pc.oniceconnectionstatechange=connection
  control.onclose=drive.onclose=control.onerror=drive.onerror=()=>failed()
  control.onmessage=({data})=>{
    const m=parse(data)
    if(!m||stopped)return
    if(!permits.take(peer))return failed()
    if(m.type==='leave')return failed('left')
    seen=now()
    status(true)
    if(m.type==='ping') {
      if(Number.isFinite(m.sent))write(control,{type:'pong',sent:m.sent,now:seen})
    } else if(m.type==='pong'&&m.sent===lastPing&&Number.isFinite(m.now)) {
      rtt=seen-lastPing
      if(!host&&rtt<best){best=rtt;offset=m.now+rtt/2-seen}
    } else if(host) {
      if(m.type==='sync')room.refresh()
      else room.receive(peer,m)
    } else if(m.type==='cue')onData(peer,m)
    else if(m.type==='room') {
      const state=readRoom(m,previous)
      if(!state||(!previous&&(state.phase!=='lobby'||state.round!==0)))return failed()
      if(!previous&&best===Infinity)offset=state.now-seen
      previous=state
      onMessage(state)
    }
  }
  drive.onmessage=({data})=>{
    const m=parse(data)
    if(connected&&m?.type===(host?'input':'frame'))onData(peer,m)
  }
  const heartbeat=setInterval(pulse,800)
  queueMicrotask(()=>{
    if(stopped)return
    room?.refresh()
    if(connected)onStatus(true)
    pulse()
  })
  return {
    paired:true,slot,send,packet,serverNow:()=>now()+offset,info:()=>({mode:'WebRTC',rtt}),
    get connected(){return connected},
    leave(){if(!stopped){write(control,{type:'leave'});shutdown()}}
  }
}
