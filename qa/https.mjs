// Local-only TLS exercise. The test key stays in memory and the self-signed
// certificate is trusted only by these requests, never by the machine.
import {once} from 'node:events'
import {get} from 'node:https'
import assert from 'node:assert/strict'
import {WebSocket} from 'ws'
import {startServer} from '../room/server.mjs'
import {VERSION} from '../site/online/protocol.mjs'
import {temporaryTLS} from './tls.mjs'

const {key,cert}=temporaryTLS()
const gameOrigin='https://game.example'
const service=await startServer({tls:{cert,key},gameOrigin,port:0})
try {
  const status=await new Promise((resolve,reject)=>{
    get(service.url+'/',{ca:cert},res=>{res.resume();resolve(res.statusCode)}).on('error',reject)
  })
  assert.equal(status,200)
  for(const origin of [gameOrigin,service.url]) {
    const ws=new WebSocket(service.url.replace('https:','wss:')+'/room',VERSION,{origin,ca:cert})
    await once(ws,'open')
    const received=once(ws,'message')
    ws.send(JSON.stringify({type:'create',v:VERSION,rules:{route:'port',level:'expert',laps:1}}))
    assert.equal(JSON.parse((await received)[0]).type,'welcome')
    ws.close()
    await once(ws,'close')
  }
  const unexpected=new WebSocket(service.url.replace('https:','wss:')+'/room',VERSION,{origin:'https://untrusted.example',ca:cert})
  assert.match((await once(unexpected,'error'))[0].message,/403/)
  console.log('HTTPS and WSS OK on loopback, with same-origin and configured game origin. Unknown origin refused.')
} finally {await service.close()}
