import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {gzipSync} from 'node:zlib'
import {wifiIP,landing} from '../room/mac-host.mjs'

function loader(fetch) {
  const html=readFileSync(new URL('../site/index.html',import.meta.url),'utf8')
  const js=html.split('<script>')[1].split('// An invitation shows')[0]
    .replace('/*pages-models*/{}','{"car.glb":"car.packed.bin"}')
  const env={window:{DecompressionStream},fetch,AbortController,DecompressionStream,Response}
  runInNewContext(js,env)
  return {warm:env.warmModel,load:env.window.garageModel}
}

test('one compressed fetch supplies a prewarmed model, without a permanent byte cache', async()=>{
  const requests=[]
  const {warm,load}=loader(async (url,opts)=>{
    requests.push([url,opts.cache])
    return new Response(gzipSync('car'))
  })
  warm('car.glb?v=3','low')
  warm('car.glb?v=3','low')
  assert.equal(Buffer.from(await load('car.glb?v=3')).toString(),'car')
  assert.deepEqual(requests,[['car.packed.bin','force-cache']])
  await load('car.glb?v=3')
  assert.equal(requests.length,2)
})
test('a deployment missing the compressed asset falls back to the versioned original',async()=>{
  const requests=[]
  const {warm,load}=loader(async url=>{
    requests.push(url)
    return url.endsWith('.bin')?new Response(null,{status:404}):new Response('raw')
  })
  warm('car.glb?v=12','high')
  assert.equal(Buffer.from(await load('car.glb?v=12')).toString(),'raw')
  assert.deepEqual(requests,['car.packed.bin','car.glb?v=12'])
})
test('cancelling a consumed warm request does not start the fallback',async()=>{
  const requests=[]
  const {warm,load}=loader((url,{signal})=>new Promise((_,reject)=>{
    requests.push(url)
    signal.addEventListener('abort',()=>reject(signal.reason),{once:true})
  }))
  const c=new AbortController()
  warm('car.glb','high')
  const pending=load('car.glb',c.signal)
  c.abort()
  await assert.rejects(pending,{name:'AbortError'})
  assert.deepEqual(requests,['car.packed.bin'])
})
test('the Mac launcher only offers a private Wi-Fi address, even with a VPN',()=>{
  const ports='Hardware Port: Wi-Fi\nDevice: en1\n'
  const interfaces={utun0:[{address:'10.0.0.2'}],en1:[{address:'192.168.1.50'}]}
  assert.equal(wifiIP(ports,interfaces),'192.168.1.50')
  assert.equal(wifiIP('硬件端口：无线局域网\n设备：en1\n',interfaces),'192.168.1.50')
  assert.throws(()=>wifiIP(ports,{...interfaces,en1:[{address:'203.0.113.4'}]}))
  assert.throws(()=>wifiIP('Hardware Port: Ethernet\nDevice: en1\n',interfaces))
  const html=landing('http://192.168.1.50:8194/')
  assert.match(html,/游戏入口二维码/)
  assert.match(html,/开好友房/)
})
