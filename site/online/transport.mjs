import {VERSION, grace, isSlot} from './protocol.mjs?v=69'

// Configuration belongs to the deploying site. An invitation may only
// supply an invitation, never a WebSocket target or ICE server.
export function roomURL(location,configured='') {
  // Pages and other static copies ship with a blank endpoint. Only the
  // bundled server or an explicit site setting opts in to signalling.
  if(!configured)return null
  const same=configured==='same-origin'
  const url=same?new URL('/room',location.href):new URL(configured)
  if(url.username||url.password||url.search||url.hash)throw Error('Bad room URL')
  if(['https:','wss:'].includes(url.protocol))url.protocol='wss:'
  else if(same && url.protocol==='http:')url.protocol='ws:'
  else throw Error('Configure an HTTPS or WSS room endpoint')
  if(url.pathname==='/')url.pathname='/room'
  return url.href
}

const stamp=()=>performance.now()
const sendable=ch=>ch?.readyState==='open' && ch.bufferedAmount<24576
function safeSend(ch,payload) {
  if(!sendable(ch))return false
  try {ch.send(JSON.stringify(payload));return true}
  catch {return false}
}

// A host-centred star, one connection per guest. Each new offer supersedes
// the previous attempt. The peer generation also changes on a WS resume.
// Reliable race transitions stay on WS even after direct channels open.
function peer({host,ice,signal,onData,relayOnly}) {
  let pc,drive,events,id,rtt,lastEcho=-Infinity,relay=false,alive=true
  let pending=[],chain=Promise.resolve(),offering=false
  function close() {
    for(const ch of [drive,events])if(ch){
      ch.onopen=ch.onmessage=null
      ch.close()
    }
    if(pc) {
      pc.onicecandidate=pc.ondatachannel=null
      pc.close()
    }
    pc=drive=events=null
    pending=[]
    lastEcho=-Infinity
    rtt=null
    relay=false
  }
  function pulse() {
    if(drive?.readyState==='open')safeSend(drive,{type:'echo',sent:stamp()})
  }
  function bind(channel) {
    if(channel.label==='drive')drive=channel
    else if(channel.label==='events')events=channel
    else {channel.close();return}
    const conn=pc
    channel.onopen=async()=>{
      if(conn!==pc||channel!==drive)return
      pulse()
      try {
        const stats=await conn.getStats()
        const pair=[...stats.values()].find(s=>s.type==='candidate-pair'&&s.nominated&&s.state==='succeeded')
        if(conn===pc && pair)relay=[pair.localCandidateId,pair.remoteCandidateId].some(k=>stats.get(k)?.candidateType==='relay')
      } catch {} // Path details may be unavailable. WS still works.
    }
    channel.onmessage=({data})=>{
      if(conn!==pc||typeof data!=='string'||data.length>8192)return
      let m
      try {m=JSON.parse(data)}catch{return}
      if(m?.type==='echo')safeSend(drive,{type:'echoed',sent:m.sent})
      else if(m?.type==='echoed' && Number.isFinite(m.sent)) {
        lastEcho=stamp()
        rtt=Math.max(0,lastEcho-m.sent)
      } else if(m)onData(m)
    }
  }
  function connect(attempt) {
    close()
    id=attempt
    const conn=pc=new RTCPeerConnection({iceServers:ice})
    conn.onicecandidate=({candidate})=>{
      if(conn!==pc || !candidate)return
      const c=candidate.toJSON()
      if(pending)pending.push(c)
      else signal({id,candidate:c})
    }
    conn.ondatachannel=e=>{if(conn===pc)bind(e.channel)}
    return conn
  }
  async function describe(conn) {
    await conn.setLocalDescription()
    if(conn!==pc)return
    signal({id,description:conn.localDescription.toJSON()})
    for(const candidate of pending)signal({id,candidate})
    pending=null
  }
  function queue(job) {
    chain=chain.then(()=>{if(alive)return job()}).catch(close)
  }
  function retry() {
    if(!alive||offering||relayOnly||!globalThis.RTCPeerConnection)return
    if(!host)return signal({retry:true})
    offering=true
    queue(async()=>{
      try {
        const conn=connect(crypto.getRandomValues(new Uint32Array(1))[0])
        bind(conn.createDataChannel('drive',{ordered:false,maxRetransmits:0}))
        bind(conn.createDataChannel('events'))
        await describe(conn)
      } finally {offering=false}
    })
  }
  function accept(m) {
    if(relayOnly||!globalThis.RTCPeerConnection)return
    if(m.retry && host)return retry()
    queue(async()=>{
      if(!host && m.description?.type==='offer') {
        const conn=connect(m.id)
        await conn.setRemoteDescription(m.description)
        if(conn===pc)await describe(conn)
      } else if(pc && m.id===id) {
        if(host && m.description?.type==='answer')await pc.setRemoteDescription(m.description)
        else if(m.candidate)await pc.addIceCandidate(m.candidate)
      }
    })
  }
  const direct=()=>drive?.readyState==='open' && stamp()-lastEcho<2400
  if(host)retry()
  return {
    pulse,retry,accept,dispose(){alive=false;close()},
    send:m=>direct() && safeSend(m.type==='cue'?events:drive,m),
    info:()=>direct()?{mode:relay?'TURN':'WebRTC',rtt}:null
  }
}

export function connectRoom({url,hello,onMessage,onData,onStatus}) {
  const peers=new Map()
  let socket,key,slot,ice=[],stopped=false,connected=false,lostAt=null,phase='lobby'
  let opener,retry,heartbeat,lastBeat=0,lastPoll=0,offset=0,best=Infinity,rtt=0
  const serverNow=()=>stamp()+offset
  function send(m,transient=false) {
    if(socket?.readyState!==WebSocket.OPEN || (transient && socket.bufferedAmount>24576))return false
    try {socket.send(JSON.stringify(m));return true}catch{return false}
  }
  function disposePeers() {
    for(const p of peers.values())p.dispose()
    peers.clear()
  }
  function sync(players,relayOnly) {
    for(let i=0;i<4;i++) {
      const player=players[i]
      const current=peers.get(i)
      if(!player?.connected || !!slot===!!i || current?.generation!==player?.generation) {
        current?.dispose()
        peers.delete(i)
      }
      if(player?.connected && !!slot!==!!i && !peers.has(i)) {
        const generation=player.generation
        const p=peer({ice,relayOnly,host:!slot,signal:signal=>send({type:'signal',to:i,generation,signal}),
          onData:m=>onData(i,m)})
        peers.set(i,{...p,generation})
      }
    }
  }
  function packet(to,data) {
    if(!connected || !peers.has(to))return false
    if(peers.get(to).send(data))return true
    if(data.type==='cue')return send({...data,to})
    return send({type:'relay',to,data},true)
  }
  function shutdown(leave=false) {
    if(stopped)return
    stopped=true
    if(leave)send({type:'leave'})
    connected=false
    clearTimeout(opener)
    clearTimeout(retry)
    clearInterval(heartbeat)
    disposePeers()
    const ws=socket
    socket=undefined
    ws?.close()
  }
  function fail(reason) {
    if(stopped)return
    shutdown()
    onMessage({type:'closed',reason})
  }
  function ping() {send({type:'ping',sent:stamp()})}
  function lost() {
    if(stopped)return
    socket=undefined
    clearTimeout(opener)
    clearTimeout(retry)
    connected=false
    disposePeers()
    if(!key)return fail('service')
    if(lostAt===null) {
      lostAt=stamp()
      onStatus(false)
    }
    if(stamp()-lostAt>grace(slot,phase))return fail('timeout')
    retry=setTimeout(dial,550)
  }
  function timeout(ws) {
    if(stopped || socket!==ws)return
    // TCP may keep a half-open socket in CLOSING far longer than the
    // seat reservation. Start retrying now, ignoring late callbacks.
    socket=undefined
    ws.close()
    lost()
  }
  function dial() {
    if(stopped)return
    try {socket=new WebSocket(url,VERSION)}
    catch {fail('service');return}
    const ws=socket
    opener=setTimeout(()=>timeout(ws),4500)
    ws.onopen=()=>{
      if(ws!==socket||stopped)return
      send(key?{type:'resume',v:VERSION,key,hidden:document.hidden}:{...hello,v:VERSION})
      best=Infinity
      lastBeat=lastPoll=stamp()
      ping()
    }
    ws.onclose=()=>{if(ws===socket)lost()}
    ws.onmessage=e=>{
      if(ws!==socket||stopped)return
      lastBeat=stamp()
      let m
      try {m=JSON.parse(e.data)}catch{return}
      if(!m||typeof m.type!=='string')return
      if(m.type==='pong') {
        rtt=stamp()-m.sent
        if(rtt<best) {
          offset=m.now+rtt*.5-stamp()
          best=rtt
        }
        return
      }
      if(m.type==='closed'||(m.type==='error'&&!connected))return fail(m.reason)
      if(['waiting','preview','rooms'].includes(m.type))clearTimeout(opener)
      if(m.type==='welcome') {
        clearTimeout(opener)
        key=m.key
        slot=m.slot
        ice=m.ice
        connected=true
        lostAt=null
        if(best===Infinity)offset=m.now-stamp()
        onStatus(true)
        return
      }
      if(m.type==='room'){phase=m.phase;sync(m.players,m.public)}
      if(m.type==='relay'||m.type==='signal') {
        const p=peers.get(m.from)
        if(!isSlot(m.from)||!p||p.generation!==m.generation)return
        if(m.type==='signal')p.accept(m.signal)
        else onData(m.from,m.data)
        return
      }
      if(m.type==='cue')return onData(0,m)
      onMessage(m)
    }
  }
  heartbeat=setInterval(()=>{
    if(socket?.readyState!==WebSocket.OPEN)return
    const now=stamp()
    // The first WebGL shader compile may block the renderer longer than
    // the heartbeat timeout. Give queued replies one event-loop turn.
    if(now-lastPoll<2000 && now-lastBeat>5500)return timeout(socket)
    lastPoll=now
    ping()
    for(const p of peers.values())p.pulse()
  },850)
  queueMicrotask(dial)
  return {
    send,packet,serverNow,
    get connected(){return connected},
    get slot(){return slot},
    get seatKey(){return key},
    info:i=>peers.get(i)?.info()||{mode:'WS',rtt},
    retry(){for(const p of peers.values())p.retry()},
    detach:()=>shutdown(),
    leave:()=>shutdown(true)
  }
}
