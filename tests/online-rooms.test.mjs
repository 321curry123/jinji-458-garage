import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync,statSync} from 'node:fs'
import {relative,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {once} from 'node:events'
import {createHash} from 'node:crypto'
import {WebSocket} from 'ws'
import {createLobby} from '../room/lobby.mjs'
import {privateIPv4,options,iceConfig,startServer} from '../room/server.mjs'
import {publicAsset} from '../room/assets.mjs'
import {roomURL} from '../site/online/transport.mjs'
import {REJOIN_MS,VERSION} from '../site/online/protocol.mjs'

const rules={route:'port',level:'standard',laps:1}
const root=fileURLToPath(new URL('../site/',import.meta.url))
const files=readdirSync(root,{recursive:true,withFileTypes:true}).filter(f=>f.isFile()).map(f=>{
  const full=join(f.parentPath,f.name)
  return {name:'/'+relative(root,full).replaceAll('\\','/'),size:statSync(full).size}
})
function fixture() {
  let time=1600000000000
  const lobby=createLobby({now:()=>time})
  function client(ip='127.0.0.1') {
    const messages=[]
    return {
      messages,ip,send(m){messages.push(structuredClone(m))},end(){this.ended=true},
      post(type,fields={}){lobby.receive(this,{type,v:VERSION,...fields})},
      last(type){return messages.findLast(m=>m.type===type)},
      get state(){return this.last('room')},
      get welcome(){return this.last('welcome')},
      get error(){return this.last('error')?.reason},
      drop(){lobby.disconnect(this)}
    }
  }
  const host=client()
  host.post('create',{rules})
  function accept(method='token') {
    const invite=host.state.invite
    const guest=client()
    guest.post('join',{[method]:invite[method]})
    assert.equal(guest.last('waiting').check,host.state.pending.check)
    assert.equal(guest.welcome,undefined)
    host.post('decide',{id:host.state.pending.id,accept:true})
    return guest
  }
  function start(...others) {
    const all=[host,...others]
    for(const p of all)p.post('ready',{ready:true})
    host.post('start')
    assert.equal(host.state.phase,'loading')
    assert.equal(host.state.invite,null)
    for(const p of all)p.post('loaded',{round:host.state.round})
    assert.equal(host.state.phase,'race')
  }
  return {host,client,accept,start,tick(ms){time+=ms;lobby.expire()}}
}

test('one invitation is consumed before approval; guests see no other secret',()=>{
  const {host,client}=fixture()
  const {code,token}=host.state.invite
  const a=client(),b=client()
  a.post('join',{token})
  assert.equal(host.state.invite,null)
  assert.match(a.last('waiting').check,/^\d{4}$/)
  b.post('join',{code})
  assert.equal(b.error,'invite')
  const id=host.state.pending.id
  host.post('decide',{id:'stale',accept:true})
  assert.equal(host.error,'expired')
  host.post('decide',{id,accept:true})
  assert.equal(a.welcome.slot,1)
  assert.equal(a.state.invite,undefined)
  assert.equal(a.state.pending,undefined)
  for(const secret of [host.welcome.key,host.state.invite.token,host.state.invite.code])
    assert.ok(!JSON.stringify(a.messages).includes('"'+secret+'"'))
  b.post('join',{token})
  assert.equal(b.error,'invite')
})

test('cancel, renew, removal and a timed out load invalidate stale claim and resume keys',()=>{
  const {host,client,accept,tick}=fixture()
  const code=host.state.invite.code
  host.post('renew')
  const stale=client()
  stale.post('join',{code})
  assert.equal(stale.error,'invite')
  const pending=client()
  const {token}=host.state.invite
  pending.post('join',{token})
  pending.post('leave')
  assert.equal(host.state.pending,undefined)
  assert.notEqual(host.state.invite.token,token)
  const old=accept()
  host.post('remove',{slot:1})
  assert.equal(old.last('closed').reason,'removed')
  stale.post('resume',{key:old.welcome.key})
  assert.equal(stale.error,'expired')
  const next=accept('code')
  assert.equal(next.welcome.slot,1)
  for(const p of [host,next])p.post('ready',{ready:true})
  host.post('start')
  host.post('loaded',{round:1})
  tick(60001)
  assert.equal(host.state.phase,'lobby')
  assert.equal(host.state.reason,'loading')
  assert.ok(!host.state.players.some(p=>p?.loaded || p?.ready))
  next.post('loaded',{round:1})
  assert.equal(host.state.phase,'lobby')
  tick(2*3600000)
  assert.equal(host.last('closed').reason,'timeout')
  assert.equal(next.last('closed').reason,'timeout')
})

test('ICE signalling belongs to a host-guest pair and current transport generation',()=>{
  const {host,accept,client}=fixture()
  const a=accept(),b=accept()
  const generation=host.state.players[1].generation
  const signal={id:17,description:{type:'offer',sdp:'v=0'}}
  b.post('signal',{to:1,generation,signal})
  assert.equal(a.last('signal'),undefined)
  host.post('signal',{to:1,generation,signal})
  assert.equal(a.last('signal').from,0)
  const fresh=client()
  fresh.post('resume',{key:a.welcome.key})
  assert.ok(a.ended)
  assert.notEqual(host.state.players[1].generation,generation)
  host.post('signal',{to:1,generation,signal})
  assert.equal(fresh.last('signal'),undefined)
  const to=host.state.players[0].generation
  fresh.post('signal',{to:0,generation:to,signal})
  assert.equal(host.last('signal'),undefined)
  const answer={id:17,description:{type:'answer',sdp:'v=0'}}
  fresh.post('signal',{to:0,from:3,generation:to,signal:answer})
  assert.deepEqual(host.last('signal').signal,answer)
  assert.equal(host.last('signal').from,1)
  assert.equal(host.last('signal').generation,host.state.players[1].generation)
  fresh.post('signal',{to:0,generation:to,signal:{id:17,candidate:{candidate:'x'.repeat(2049)}}})
  assert.deepEqual(host.last('signal').signal,answer)
})

test('invalid rules, old builds, expired codes, denied requests and repeated attempts',()=>{
  const {host,client,accept,tick}=fixture()
  for(const patch of [{laps:0},{laps:10},{laps:'2'},{laps:1.1},{level:'__proto__'},{route:'drift'}]){
    const c=client()
    c.post('create',{rules:{...rules,...patch}})
    assert.equal(c.error,'rules')
  }
  const a=client(),{code,token}=host.state.invite
  a.post('join',{v:'old',token})
  assert.equal(a.error,'version')
  tick(120001)
  a.post('join',{code})
  assert.equal(a.error,'invite')
  a.post('join',{token})
  assert.equal(a.error,'invite')
  a.post('join',{code:host.state.invite.code})
  host.post('decide',{id:host.state.pending.id,accept:false})
  assert.equal(a.error,'declined')
  a.post('join',{token:host.state.invite.token})
  tick(30001)
  assert.equal(a.error,'expired')
  for(let i=0;i<7;i++)a.post('join',{code:'abc123'})
  assert.equal(a.error,'rate')
  a.post('join',{code:host.state.invite.code})
  assert.equal(a.error,'rate')
  tick(60001)
  assert.equal(accept('code').welcome.slot,1)
})

test('a four-seat lobby rejects a fifth entrant and non-host controls; loading is a barrier',()=>{
  const {host,client,accept}=fixture()
  const g1=accept(),g2=accept('code'),last=host.state.invite,g3=accept()
  const intruder=client()
  assert.equal(host.state.invite,null)
  intruder.post('join',{token:last.token})
  assert.equal(intruder.error,'invite')
  assert.deepEqual([host,g1,g2,g3].map(p=>p.welcome.slot),[0,1,2,3])
  host.post('start')
  assert.equal(host.error,'ready')
  for(const p of [host,g1,g2,g3])p.post('ready',{ready:true})
  g2.post('start')
  assert.equal(g2.error,'protocol')
  host.post('start')
  for(const p of [g3,g1,host])p.post('loaded',{round:1})
  assert.equal(host.state.phase,'loading')
  g2.post('loaded',{round:0})
  assert.equal(host.state.phase,'loading')
  g2.post('loaded',{round:1})
  assert.equal(g3.state.phase,'race')
  assert.deepEqual(host.state.grid,[true,true,true,true])
  assert.ok(host.state.green-host.state.now>=3000)
  assert.equal(g1.state.green,g3.state.green)
})

test('disconnect reserves a seat, AI can replace it after timeout, host loss freezes then cancels',()=>{
  const {host,accept,client,start,tick}=fixture()
  const a=accept(),b=accept()
  start(a,b)
  a.drop()
  assert.equal(host.state.players[1].connected,false)
  const c=client()
  c.post('resume',{key:a.welcome.key})
  assert.equal(c.welcome.slot,1)
  assert.notEqual(a.state.players[1].generation,c.state.players[1].generation)
  assert.equal(c.state.phase,'race')
  b.drop()
  tick(REJOIN_MS+10)
  assert.equal(host.state.players[2],null)
  assert.deepEqual(host.state.grid,[true,true,true,false])
  b.post('resume',{key:b.welcome.key})
  assert.equal(b.error,'expired')
  const green=c.state.green
  host.drop()
  assert.ok(c.state.hold)
  tick(850)
  const next=client()
  next.post('resume',{key:host.welcome.key})
  assert.equal(c.state.green,green+850)
  assert.equal(c.state.hold,false)
  next.post('background',{hidden:true})
  assert.ok(c.state.hold)
  tick(REJOIN_MS+1)
  assert.equal(c.last('closed').reason,'timeout')
  assert.ok(c.ended)
})

test('background during loading delays green and a cancelled load drops any visibility hold',()=>{
  const {host,accept,tick}=fixture()
  const a=accept()
  for(const p of [host,a])p.post('ready',{ready:true})
  host.post('start')
  host.post('background',{hidden:true})
  assert.ok(a.state.hold)
  a.post('cancel',{round:1})
  assert.equal(host.state.phase,'lobby')
  assert.equal(host.state.hold,false)
  tick(REJOIN_MS+1000)
  assert.ok(host.state.invite && !host.ended)
  host.post('background',{hidden:false})
  for(const p of [host,a])p.post('ready',{ready:true})
  host.post('start')
  a.post('background',{hidden:true})
  for(const p of [host,a])p.post('loaded',{round:2})
  assert.equal(host.state.phase,'loading')
  tick(4200)
  a.post('background',{hidden:false})
  assert.equal(host.state.phase,'race')
  assert.ok(host.state.green>host.state.now+3000)
})

test('relay is bound to membership and round, only host can publish a result, rematch clears votes',()=>{
  const {host,accept,start}=fixture()
  const a=accept(),b=accept()
  start(a,b)
  const input={type:'input',round:1,seq:3,tick:54,mask:5}
  for(const patch of [{round:0},{seq:0},{mask:64},{tick:'4'},{type:'frame'}])
    b.post('relay',{to:0,from:1,data:{...input,...patch}})
  assert.equal(host.last('relay'),undefined)
  b.post('relay',{to:1,data:input})
  assert.equal(a.last('relay'),undefined)
  b.post('relay',{to:0,from:1,data:input})
  assert.equal(host.last('relay').from,2)
  const rows=[0,1,2,3].map(slot=>({slot,time:100-slot,metres:4200,assisted:false}))
  a.post('finish',{round:1,rows})
  assert.equal(host.state.phase,'race')
  host.post('finish',{round:1,rows:rows.map(c=>({...c,slot:2}))})
  assert.equal(host.error,'result')
  host.post('finish',{round:1,rows})
  assert.deepEqual(host.state.result,a.state.result)
  assert.equal(a.state.result[0].slot,3)
  host.post('finish',{round:1,rows:[]})
  assert.deepEqual(a.state.result,rows.slice().reverse())
  for(const c of [host,a,b])c.post('again',{round:1})
  assert.equal(host.state.phase,'lobby')
  assert.ok(!host.state.players.some(p=>p?.ready))
  assert.ok(host.state.invite)
  start(a,b)
  assert.equal(host.state.round,2)
  assert.equal(host.state.result,null)
})

test('bad LAN options cannot select a wildcard, public IP or unassigned interface',()=>{
  const net={test:[{address:'192.168.4.5',internal:false}]}
  assert.equal(options([],{},net).host,'127.0.0.1')
  assert.equal(options(['--lan','192.168.4.5','--port','8123'],{},net).host,'192.168.4.5')
  for(const ip of ['0.0.0.0','127.0.0.1','192.168.4.6','172.32.1.4','::','8.8.8.8','::1','example.org'])
    assert.throws(()=>options(['--lan',ip],{},net))
  for(const ip of ['172.16.0.1','172.31.255.1','192.168.9.2','10.8.4.2'])assert.ok(privateIPv4(ip))
  assert.throws(()=>options(['--port','80'],{},net))
  assert.throws(()=>options([],{NEON_GAME_ORIGIN:'http://test.example'},net))
})
test('offline defaults, safe WSS endpoint and short-lived credential generation',()=>{
  assert.deepEqual(iceConfig({})(),[])
  const here=new URL('http://127.0.0.1:8194/garage/index.html?room=untrusted#join=bad')
  assert.equal(roomURL(here),null)
  assert.equal(roomURL(here,'same-origin'),'ws://127.0.0.1:8194/room')
  const pages=new URL('https://owner.github.io/game/?room=bogus#join=expired')
  assert.equal(roomURL(pages),null)
  assert.equal(roomURL(pages,'https://rooms.test'),'wss://rooms.test/room')
  assert.equal(roomURL(new URL('https://play.test/'),'same-origin'),'wss://play.test/room')
  assert.equal(roomURL(here,'https://rooms.test'),'wss://rooms.test/room')
  assert.equal(roomURL(here,'wss://rooms.test/game/room'),'wss://rooms.test/game/room')
  for(const s of ['ws://rooms.test','//rooms.test','/room','https://user:test@rooms.test','wss://rooms.test/?token=bad'])assert.throws(()=>roomURL(here,s))
  assert.throws(()=>iceConfig({NEON_TURN:'turn:wrong.example'}))
  assert.throws(()=>iceConfig({NEON_STUN:'stun:user:pass@bad.example'}))
  const get=iceConfig({NEON_STUN:'stun:test.example:3478',NEON_TURN:'turns:test.example:5349?transport=tcp',NEON_TURN_SECRET:'test-secret'})
  const config=get()
  assert.equal(config.length,2)
  assert.notEqual(get()[1].credential,config[1].credential)
  assert.ok(!JSON.stringify(config).includes('test-secret'))
  const remaining=+config[1].username.split(':')[0]-Date.now()/1000
  assert.ok(remaining>7100 && remaining<=7200)
})
test('allowlist covers shipped game assets, no directories, drafts or repository files',()=>{
  for(const {name} of files)assert.ok(publicAsset(name),name)
  for(const path of ['/README.md','/site/','/..%2froom/server.mjs','/private.js','/secret.json','/online/lobby.mjs.map','/stills/'])assert.equal(publicAsset(path),null)
  const html=readFileSync(new URL('../site/index.html',import.meta.url),'utf8')
  assert.ok(html.includes('<meta name="neon-room" content="">'))
  assert.equal(html.match(/garage31\.js\?v=77/g)?.length,2)
  assert.match(html,/online\/lobby\.css\?v=68/)
  const code=readFileSync(new URL('../site/garage31.js',import.meta.url),'utf8')
  assert.match(code,/race\.js\?v=77/)
  assert.match(code,/online\/lobby\.mjs\?v=68/)
})

test('Pages imports, the host worker and dynamic districts stay in one versioned project subtree',()=>{
  const base=new URL('https://owner.github.io/jinji-458-garage/')
  const versions=new Map([['index.html','']])
  for(const [path] of versions) {
    const source=readFileSync(join(root,path),'utf8')
    const refs=path==='index.html'
      ? /\b(?:src|href)="([^"]+\.(?:m?js|css)(?:\?[^"]*)?)"/g
      : /(?:\bfrom\s*|\bimport\s*\(\s*|\bnew URL\s*\(\s*)['"]([^'"]+\.m?js(?:\?[^'"]*)?)['"]/g
    for(const [,ref] of source.matchAll(refs)) {
      const url=new URL(ref,new URL(path,base))
      assert.ok(url.href.startsWith(base.href),path+' → '+ref)
      const target=url.pathname.slice(base.pathname.length)
      assert.equal(publicAsset('/'+target),target)
      if(versions.has(target))assert.equal(versions.get(target),url.search,target)
      versions.set(target,url.search)
    }
  }
  for(const key of ['race.js','traffic.mjs','hk-city.mjs','vehicle-finish.mjs','compact.mjs','shores.mjs','night-lights.mjs'])
    assert.equal(versions.get(key),'?v=77',key)
  for(const key of ['gantry.mjs','street-reflection.mjs'])assert.equal(versions.get(key),'?v=67',key)
  for(const key of ['worker','lobby','link','match','protocol','transport'])
    assert.equal(versions.get('online/'+key+'.mjs'),'?v=68',key)
})

test('real loopback HTTP and WS require expected origin, host, method and paths',{timeout:12000},async t=>{
  const app=await startServer({port:0})
  t.after(app.close)
  assert.equal((await fetch(app.url+'/',{method:'HEAD'})).status,200)
  const index=await (await fetch(app.url+'/')).text()
  assert.ok(index.includes('<meta name="neon-room" content="same-origin">'))
  assert.equal(index,await (await fetch(app.url+'/index.html')).text())
  const model=await fetch(app.url+'/rx7.glb?v=77')
  assert.equal(model.headers.get('content-type'),'model/gltf-binary')
  const expected=readFileSync(new URL('../models/rx7.sha256',import.meta.url),'utf8').split(/\s+/)[0]
  assert.equal(createHash('sha256').update(new Uint8Array(await model.arrayBuffer())).digest('hex'),expected)
  for(const {name,size} of files){
    const res=await fetch(app.url+name+'?v=68',{method:'HEAD'})
    assert.equal(res.status,200,name)
    assert.ok(res.headers.get('content-type'),name)
    assert.equal(Number(res.headers.get('content-length')),name==='/index.html'?Buffer.byteLength(index):size)
    assert.equal(res.headers.get('cache-control'),'no-store')
    assert.equal(res.headers.get('referrer-policy'),'no-referrer')
    assert.equal(res.headers.get('x-content-type-options'),'nosniff')
  }
  for(const file of ['/.git/config','/.neon/dev.mjs','/room/server.mjs','/room/lobby.mjs','/room/README.md',
    '/node_modules/ws/index.js','/models/rx7.sha256','/tests/online-rooms.test.mjs','/README.md','/package.json',
    '/.env','/qa/online.mjs','/online/','/stills/','/site/index.html','/online/%2e%2e%2froom/server.mjs'])
    assert.equal((await fetch(app.url+file)).status,404)
  assert.equal((await fetch(app.url,{method:'POST'})).status,405)
  const endpoint=app.url.replace('http','ws')+'/room'
  const reject=new WebSocket(endpoint,{origin:'https://unexpected.example'})
  const [error]=await once(reject,'error')
  assert.match(error.message,/403/)
  const ws=new WebSocket(endpoint,{origin:app.url})
  await once(ws,'open')
  const responses=[]
  ws.on('message',data=>responses.push(JSON.parse(data)))
  const room=new Promise(resolve=>ws.on('message',()=>{if(responses.length===2)resolve()}))
  ws.send(JSON.stringify({type:'create',v:VERSION,rules}))
  await room
  assert.equal(responses[0].slot,0)
  assert.ok(responses[1].invite)
  ws.close()
  await once(ws,'close')
})

test('a proxy host requires its exact HTTPS browser origin even behind an HTTP hop',{timeout:6000},async t=>{
  const app=await startServer({port:0,publicOrigin:'https://rooms.example'})
  t.after(app.close)
  const endpoint=app.url.replace('http','ws')+'/room'
  const headers={Host:'rooms.example'}
  const ws=new WebSocket(endpoint,{headers,origin:'https://rooms.example'})
  await once(ws,'open')
  ws.close()
  await once(ws,'close')
  for(const o of [
    {headers,origin:'http://rooms.example'},
    {headers,origin:'https://rooms.example:9443'},
    {headers:{Host:'wrong.example'},origin:'https://rooms.example'},
    {headers}
  ]) {
    const bad=new WebSocket(endpoint,o)
    const [err]=await once(bad,'error')
    assert.match(err.message,/403/)
  }
})
