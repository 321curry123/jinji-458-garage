import {createServer as http} from 'node:http'
import {createServer as https} from 'node:https'
import {networkInterfaces} from 'node:os'
import {isIP,isIPv4} from 'node:net'
import {readFileSync} from 'node:fs'
import {createHmac,randomUUID} from 'node:crypto'
import {pathToFileURL} from 'node:url'
import {WebSocketServer,WebSocket} from 'ws'
import {createLobby} from './lobby.mjs'
import {serve} from './assets.mjs'
import {prepareRx7} from './model.mjs'
import {limiter} from './limits.mjs'
import {VERSION} from '../site/online/protocol.mjs'

export function privateIPv4(ip) {
  return isIPv4(ip) && /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip)
}
export function options(args,env=process.env,interfaces=networkInterfaces()) {
  const hosted=args[0]==='--hosted'
  let host='127.0.0.1',port=Number(hosted && env.PORT || 8194)
  for(let i=hosted?1:0;i<args.length;i+=2) {
    if(args[i]==='--port')port=Number(args[i+1])
    else if(!hosted && args[i]==='--lan') {
      host=args[i+1]
      if(!privateIPv4(host)||!Object.values(interfaces).flat().some(v=>v.address===host&&!v.internal))
        throw Error('请用 --lan 指定本机已连接的 10.x、172.16–31.x 或 192.168.x IPv4 地址。')
    } else throw Error('Usage: node room/server.mjs [--hosted | --lan PRIVATE_IPV4] [--port 8194]')
  }
  if(!Number.isInteger(port)||port<1024||port>65535)throw Error('Invalid port (1024–65535)')
  const origin=value=>{
    if(!value)return
    const url=new URL(value)
    if(url.protocol!=='https:'||url.origin!==value)throw Error('Use an exact HTTPS origin without path or credentials')
    return url.origin
  }
  const tls=env.NEON_TLS_CERT||env.NEON_TLS_KEY ?
    {cert:readFileSync(env.NEON_TLS_CERT),key:readFileSync(env.NEON_TLS_KEY)}:null
  const publicOrigin=origin(env.NEON_ROOM_ORIGIN),gameOrigin=origin(env.NEON_GAME_ORIGIN)
  if(hosted && (!gameOrigin || (!tls && !publicOrigin)))
    throw Error('Hosted mode requires NEON_GAME_ORIGIN and NEON_ROOM_ORIGIN for the local TLS proxy')
  return {host,port,tls,hosted,publicOrigin,gameOrigin,ice:iceConfig(env)}
}

// coturn REST credentials are scoped to one connection and expire. Only
// the configured service knows the shared secret. No built-in internet STUN.
export function iceConfig(env) {
  const list=(s,pattern)=>(s?s.split(','):[]).map(v=>{
    const url=v.trim()
    if(!pattern.test(url))throw Error('Invalid ICE server URL')
    return url
  })
  const stun=list(env.NEON_STUN,/^stuns?:[\w.:[\]-]+$/)
  const turn=list(env.NEON_TURN,/^turns?:[\w.:[\]-]+(\?transport=(tcp|udp))?$/)
  const secret=env.NEON_TURN_SECRET
  if(turn.length && !secret)throw Error('NEON_TURN_SECRET missing')
  return ()=>{
    const ice=stun.length?[{urls:stun}]:[]
    if(turn.length) {
      const username=(Math.floor(Date.now()/1000)+7200)+':'+randomUUID()
      const credential=createHmac('sha1',secret).update(username).digest('base64')
      ice.push({urls:turn,username,credential})
    }
    return ice
  }
}

export async function startServer({host='127.0.0.1',port=8194,tls,gameOrigin,publicOrigin,ice,hosted=false}={}) {
  if(host!=='127.0.0.1'&&!privateIPv4(host))throw Error('Only loopback or a private IPv4 interface is supported')
  if(hosted && (host!=='127.0.0.1'||!gameOrigin||(!tls&&!publicOrigin)))throw Error('Invalid hosted configuration')
  if(!hosted)prepareRx7()
  const lobby=createLobby({ice})
  const connections=limiter(56,90)
  const controls=limiter(80,1000)
  const sockets=new WebSocketServer({noServer:true,maxPayload:32768,perMessageDeflate:false})
  const protocol=tls?'https:':'http:'
  const localHosts=new Set()
  const proxyHost=publicOrigin && new URL(publicOrigin).host
  function allowed(req) {
    const name=req.headers.host
    return !!name && (localHosts.has(name) || name===proxyHost) &&
      (host==='127.0.0.1'||privateIPv4(req.socket.remoteAddress))
  }
  const server=tls?https(tls):http()
  server.headersTimeout=10000
  server.requestTimeout=15000
  server.keepAliveTimeout=5000
  server.maxConnections=256
  server.on('request',(req,res)=>{
    if(!allowed(req)) {
      res.writeHead(403)
      return res.end()
    }
    if(req.url==='/healthz' && (req.method==='GET'||req.method==='HEAD')) {
      res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'})
      return res.end(req.method==='HEAD'?undefined:JSON.stringify({ok:true,version:VERSION}))
    }
    if(hosted) {
      res.writeHead(404)
      return res.end()
    }
    serve(req,res)
  })
  server.on('upgrade',(req,socket,head)=>{
    const origin=req.headers.origin
    // A TLS terminator may forward HTTP, but the public browser's origin
    // must still match the configured HTTPS origin including its scheme.
    const same=localHosts.has(req.headers.host) && origin===protocol+'//'+req.headers.host
    const acceptable=hosted ? origin===gameOrigin : same || (origin && (origin===gameOrigin || origin===publicOrigin))
    // Only the loopback-only hosted proxy can supply this header. The proxy
    // must overwrite it with the immediate remote address, never append.
    const proxy=hosted&&!tls
    const ip=proxy?req.headers['x-real-ip']:req.socket.remoteAddress
    if(!allowed(req)||!acceptable || req.url!=='/room'||req.method!=='GET'||
       (proxy && (req.headers.host!==proxyHost || req.headers['x-forwarded-proto']!=='https' || !isIP(ip)))) {
      return socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n')
    }
    if(req.headers['sec-websocket-protocol']!==VERSION)
      return socket.end('HTTP/1.1 426 Upgrade Required\r\nConnection: close\r\n\r\n')
    if(sockets.clients.size>=128 || !connections.take(ip))
      return socket.end('HTTP/1.1 429 Too Many Requests\r\nConnection: close\r\n\r\n')
    sockets.handleUpgrade(req,socket,head,ws=>{
      const c={
        ip,
        send(m,transient=false) {
          if(ws.readyState!==WebSocket.OPEN)return
          if(ws.bufferedAmount>512*1024)return ws.terminate()
          if(transient && ws.bufferedAmount>32768)return
          ws.send(JSON.stringify(m))
        },
        end(){ws.close()}
      }
      ws.alive=Date.now()
      const deadline=ws.alive+45000
      ws.on('pong',()=>{ws.alive=Date.now()})
      ws.idle=()=>!c.waiting&&!c.player&&Date.now()>deadline
      ws.on('error',()=>ws.terminate())
      ws.once('close',()=>lobby.disconnect(c))
      let last=Date.now(),budget=320,bytes=256*1024
      ws.on('message',(raw,binary)=>{
        if(ws.readyState!==WebSocket.OPEN)return
        const now=Date.now()
        const dt=Math.max(0,now-last)
        budget=Math.min(320,budget+dt*.18)-1
        bytes=Math.min(256*1024,bytes+dt*192)-raw.length
        last=now
        if(binary||budget<0||bytes<0)return ws.close(1008)
        let m
        try {m=JSON.parse(raw.toString())}
        catch {return ws.close(1007)}
        if(!['ping','relay','signal','cue'].includes(m?.type) && !controls.take(ip))return ws.close(1008)
        try {lobby.receive(c,m)}
        catch {ws.close(1008)}
      })
    })
  })
  await new Promise((resolve,reject)=>{
    server.once('error',reject)
    server.listen(port,host,()=>{
      server.off('error',reject)
      resolve()
    })
  })
  const url=protocol+'//'+host+':'+server.address().port
  localHosts.add(new URL(url).host)
  if(host==='127.0.0.1')localHosts.add('localhost:'+server.address().port)
  const expiry=setInterval(lobby.expire,500)
  const heartbeat=setInterval(()=>{
    connections.clean()
    controls.clean()
    for(const ws of sockets.clients) {
      if(ws.idle() || Date.now()-ws.alive>7000)ws.terminate()
      else if(ws.readyState===WebSocket.OPEN)ws.ping()
    }
  },2500)
  function close() {
    clearInterval(expiry)
    clearInterval(heartbeat)
    for(const ws of sockets.clients)ws.terminate()
    sockets.close()
    return new Promise(resolve=>{server.close(resolve);server.closeAllConnections()})
  }
  return {url,close}
}

if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  try {
    const config=options(process.argv.slice(2))
    const service=await startServer(config)
    console.log('CTRL//R · 失控键  /  面对面联机  '+service.url+(config.hosted?'/healthz':'/'))
    if(!config.hosted)console.log(config.host==='127.0.0.1'?'仅本机测试。手机扫码请显式指定 --lan 及本机局域网 IPv4。':'同一可信局域网内打开上方地址。')
    console.log('Ctrl+C 关闭房间服务')
    process.once('SIGINT',service.close)
    process.once('SIGTERM',service.close)
  } catch(e) {
    console.error(e.message)
    process.exitCode=1
  }
}
