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
import {REJOIN_MS,VERSION,digits,groupCode} from '../site/online/protocol.mjs'
import {limiter} from '../room/limits.mjs'

const rules={route:'port',level:'standard',laps:1}
const root=fileURLToPath(new URL('../site/',import.meta.url))
const files=readdirSync(root,{recursive:true,withFileTypes:true}).filter(f=>f.isFile()).map(f=>{
  const full=join(f.parentPath,f.name)
  return {name:'/'+relative(root,full).replaceAll('\\','/'),size:statSync(full).size}
})
function fixture(approval=true,direct=false) {
  let time=1600000000000
  const lobby=createLobby({now:()=>time,direct})
  function client(ip='127.0.0.1') {
    const messages=[]
    return {
      messages,ip,send(m){messages.push(structuredClone(m))},end(){this.ended=true},
      post(type,fields={}){lobby.receive(this,{type,v:VERSION,revision:this.state?.revision,...fields})},
      last(type){return messages.findLast(m=>m.type===type)},
      get state(){return this.last('room')},
      get welcome(){return this.last('welcome')},
      get error(){return this.last('error')?.reason},
      drop(){lobby.disconnect(this)}
    }
  }
  const host=client()
  host.post('create',{rules,approval})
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

test('a fresh private join replaces only its own abandoned reservation, even at capacity',()=>{
  for(const direct of [false,true]){
    const {host,client,start}=fixture(false,direct)
    const {code,token}=host.state.invite
    const visit='V'.repeat(22)
    const first=client(),second=client(),third=client(),again=client()
    first.post('join',{code,visit})
    const old=first.welcome.key
    assert.ok(!JSON.stringify(host.state).includes(visit))
    const duplicate=client()
    duplicate.post('join',{code,visit})
    assert.equal(duplicate.error,'pending')
    assert.equal(first.ended,undefined)
    second.post('join',{code,visit:'S'.repeat(22)})
    third.post('join',{code})
    first.drop()
    const other=client()
    other.post('join',{code,visit:'X'.repeat(22)})
    assert.equal(other.error,'full')
    const preview=client()
    preview.post('preview',{token})
    assert.equal(preview.error,'full')
    const returning=client()
    returning.post('preview',{token,visit})
    assert.equal(returning.last('preview').count,4)
    assert.equal(returning.welcome,undefined)
    assert.equal(host.state.players[1].connected,false)
    again.post('join',{token,visit})
    assert.equal(again.welcome.slot,1)
    assert.notEqual(again.welcome.key,old)
    assert.ok(host.state.players.every(p=>p.connected))
    const stale=client()
    stale.post('resume',{key:old})
    assert.equal(stale.error,'expired')
    start(again,second,third)
    again.drop()
    const late=client()
    late.post('join',{code,visit})
    assert.equal(late.error,'started')
    const resume=client()
    resume.post('resume',{key:again.welcome.key})
    assert.equal(resume.welcome.slot,1)
    assert.equal(resume.state.phase,'race')
  }
})

test('an abandoned guest still needs the current invitation, unlocked room and fresh approval',()=>{
  for(const direct of [false,true]){
    const {host,client}=fixture(false,direct)
    const visit='H'.repeat(22)
    const {code}=host.state.invite
    const guest=client()
    guest.post('join',{code,visit})
    guest.drop()
    host.post('lock',{locked:true})
    const blocked=client()
    blocked.post('join',{code,visit})
    assert.equal(blocked.error,'locked')
    host.post('renew')
    host.post('lock',{locked:false})
    host.post('approval',{enabled:true})
    const stale=client()
    stale.post('join',{code,visit})
    assert.equal(stale.error,'invite')
    assert.equal(host.state.players[1].connected,false)
    const again=client(),duplicate=client()
    again.post('join',{token:host.state.invite.token,visit})
    assert.equal(again.welcome,undefined)
    assert.ok(again.last('waiting'))
    assert.equal(host.state.players.filter(Boolean).length,1)
    duplicate.post('join',{token:host.state.invite.token,visit})
    assert.equal(duplicate.error,'pending')
    assert.equal(host.state.queue,1)
    host.post('decide',{id:host.state.pending.id,accept:true})
    assert.equal(again.welcome.slot,1)
    assert.equal(host.state.players.filter(Boolean).length,2)
  }
})

test('back-to-back direct hosts retire the old six digits even if the first draw repeats',t=>{
  const random=crypto.getRandomValues.bind(crypto)
  t.mock.method(crypto,'getRandomValues',a=>a instanceof Uint32Array?a.fill(17):random(a))
  const retired=new Map()
  const rooms=()=>createLobby({direct:true,retired,now:()=>100})
  const a=rooms(),b=rooms()
  const host=()=>({ip:'self',end(){},send(m){if(m.invite)this.invite=m.invite}})
  const first=host(),next=host()
  a.receive(first,{type:'create',rules,v:VERSION})
  a.disconnect(first,true)
  b.receive(next,{type:'create',rules,v:VERSION})
  assert.notEqual(first.invite.code,next.invite.code)
  assert.notEqual(first.invite.token,next.invite.token)
})

test('the two-seat shortcut cannot be requested over PeerJS or the room service',()=>{
  for(const direct of [false,true]) {
    const {host,client}=fixture(false,direct)
    const remote=client()
    remote.post('pair',{rules})
    assert.equal(remote.error,'protocol')
    assert.equal(remote.welcome,undefined)
    const creator=client()
    creator.post('create',{rules,partner:true})
    assert.ok(creator.state.invite)
    assert.equal(creator.state.players.filter(Boolean).length,1)
    assert.equal(host.state.players.filter(Boolean).length,1)
  }
})

test('random matchmaking requires an opt-in and cannot enter or publish a private room',()=>{
  const {host,client}=fixture(false)
  const silent=client()
  silent.post('match')
  assert.equal(silent.error,'protocol')
  const mistaken=client()
  mistaken.post('create',{rules,public:true})
  assert.equal(mistaken.state.public,false)
  const join=()=>{const c=client();c.post('match',{public:true});return c}
  const a=join(),b=join()
  assert.equal(host.state.players.filter(Boolean).length,1)
  assert.equal(a.welcome.slot,0)
  assert.equal(a.state.public,true)
  assert.ok(!a.state.invite)
  assert.equal(b.welcome.slot,1)
  assert.deepEqual(b.welcome.ice,[])
  a.post('signal',{to:1,generation:b.state.players[1].generation,signal:{id:1,description:{type:'offer',sdp:'test'}}})
  assert.equal(b.last('signal'),undefined)
  a.post('renew')
  assert.equal(a.error,'protocol')
  a.post('remove',{slot:1,generation:b.state.players[1].generation})
  assert.equal(a.state.locked,true)
  const c=join()
  assert.equal(c.welcome.slot,0)
  c.post('background',{hidden:true})
  a.post('lock',{locked:false})
  for(let slot=1;slot<=3;slot++)assert.equal(join().welcome.slot,slot)
  assert.equal(join().welcome.slot,0)
})

test('public list contains only open rules, counts and a revocable handle, selection rechecks availability',()=>{
  const {client,host}=fixture(false)
  const list=()=>{
    const p=client()
    p.post('list',{public:true})
    assert.ok(!p.welcome)
    return p.last('rooms').items
  }
  assert.deepEqual(list(),[])
  const a=client(),b=client()
  a.post('openPublic',{public:true})
  const [{id}]=list()
  assert.deepEqual(list(),[{id,rules,count:1}])
  assert.notEqual(id,host.state.invite.token)
  assert.notEqual(id,a.welcome.key)
  b.post('join',{token:id})
  assert.equal(b.error,'invite')
  b.post('select',{public:true,id:host.state.invite.token})
  assert.equal(b.error,'unavailable')
  a.post('lock',{locked:true})
  assert.deepEqual(list(),[])
  a.post('lock',{locked:false})
  assert.notEqual(list()[0].id,id)
  b.post('select',{public:true,id})
  assert.equal(b.welcome,undefined)
  const old=list()[0].id
  a.post('rules',{rules:{...rules,laps:2}})
  b.post('select',{public:true,id:old})
  assert.equal(b.error,'unavailable')
  b.post('select',{public:true,id:list()[0].id})
  assert.equal(b.welcome.slot,1)
  assert.equal(list()[0].count,2)
  for(const p of [a,b])p.post('ready',{ready:true})
  a.post('start')
  assert.equal(a.state.phase,'loading')
  assert.deepEqual(list(),[])
  assert.equal(host.state.players.filter(Boolean).length,1)
})

test('optional approval queues applicants without giving guests room secrets',()=>{
  const {host,client}=fixture()
  const {code,token}=host.state.invite
  const a=client(),b=client()
  a.post('join',{token})
  assert.match(a.last('waiting').check,/^\d{4}$/)
  b.post('join',{code})
  assert.equal(host.state.queue,2)
  const id=host.state.pending.id
  host.post('decide',{id:'stale',accept:true})
  assert.equal(host.error,'expired')
  host.post('decide',{id,accept:true})
  assert.equal(a.welcome.slot,1)
  assert.equal(a.state.invite,undefined)
  assert.equal(a.state.pending,undefined)
  for(const secret of [host.welcome.key,host.state.invite.token,host.state.invite.code])
    assert.ok(!JSON.stringify(a.messages).includes('"'+secret+'"'))
  host.post('decide',{id,accept:true})
  assert.equal(b.welcome,undefined)
  assert.equal(host.state.queue,1)
  host.post('decide',{id:host.state.pending.id,accept:true})
  assert.equal(b.welcome.slot,2)
  assert.deepEqual(host.state.invite,{code,token})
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
  assert.equal(host.state.invite.token,token)
  const old=accept()
  host.post('remove',{slot:1,generation:host.state.players[1].generation})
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
  assert.deepEqual(host.state.invite,{code,token})
  host.post('renew')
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
  assert.deepEqual(host.state.invite,last)
  intruder.post('join',{token:last.token})
  assert.equal(intruder.error,'full')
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

test('a host gets two minutes to share in the lobby even if the original connection is gone',()=>{
  const {host,client,tick}=fixture(false)
  const {code,token}=host.state.invite
  host.post('background',{hidden:true})
  tick(80000)
  host.drop()
  const a=client()
  a.post('join',{token})
  assert.ok(a.state.hold)
  tick(39999)
  const fresh=client()
  fresh.post('resume',{key:host.welcome.key,reload:true})
  assert.deepEqual(fresh.state.invite,{code,token})
  assert.equal(a.state.hold,false)
  assert.equal(fresh.welcome.slot,0)
  const stale=client()
  stale.post('resume',{key:host.welcome.key})
  assert.equal(stale.error,'expired')
  fresh.post('background',{hidden:true})
  tick(120000)
  assert.equal(a.last('closed').reason,'timeout')
  stale.post('join',{code})
  assert.equal(stale.error,'invite')
})

test('stale kick cannot remove a replacement, lock blocks entry, a kick revokes both doors and the seat',()=>{
  const {host,client}=fixture(false)
  const invite=host.state.invite
  const a=client(),b=client()
  a.post('join',{token:invite.token})
  a.post('lock',{locked:true})
  assert.equal(a.error,'protocol')
  host.post('lock',{locked:true})
  for(const keys of [{token:invite.token},{code:invite.code}]){
    b.post('join',keys)
    assert.equal(b.error,'locked')
  }
  host.post('lock',{locked:false})
  const {generation}=host.state.players[1]
  host.post('remove',{slot:1,generation:generation-1})
  assert.equal(host.error,'changed')
  assert.equal(host.state.players[1].generation,generation)
  host.post('remove',{slot:1,generation})
  assert.equal(a.last('closed').reason,'removed')
  assert.notEqual(host.state.invite.token,invite.token)
  b.post('resume',{key:a.welcome.key})
  assert.equal(b.error,'expired')
  b.post('join',{code:invite.code})
  assert.equal(b.error,'invite')
  b.post('join',{token:host.state.invite.token})
  assert.equal(b.welcome.slot,1)
})

test('reload keeps a running race held until the new host renderer and worker can resume',()=>{
  const {host,accept,client,start,tick}=fixture()
  const a=accept()
  const {code}=host.state.invite
  start(a)
  host.drop()
  tick(900)
  const p=client()
  p.post('resume',{key:host.welcome.key,reload:true,round:1,saved:true})
  assert.equal(p.state.hold,true)
  const late=client()
  late.post('join',{code})
  assert.equal(late.error,'started')
  p.post('background',{hidden:false})
  a.post('restored',{round:1})
  p.post('restored',{round:0})
  assert.equal(a.state.hold,true)
  p.post('restored',{round:1})
  assert.equal(a.state.hold,false)
  p.drop()
  const noState=client()
  noState.post('resume',{key:p.welcome.key,reload:true,round:1,saved:false})
  assert.equal(a.state.phase,'lobby')
  assert.equal(a.state.reason,'recovery')
  assert.equal(a.state.result,null)
  assert.equal(noState.state.invite.code,code)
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

test('AI still on track rank by distance without times or points on both screens and the rematch',()=>{
  const {host,accept,start}=fixture()
  const guest=accept()
  const code=host.state.invite.code
  const rows=[0,1,2,3].map(slot=>({
    slot,time:[77.12,75.94,null,null][slot],metres:[4200,4200,3160.36,3238.91][slot],assisted:false
  }))
  for(const round of [1,2]) {
    start(guest)
    host.post('finish',{round,rows})
    const expected=[rows[1],rows[0],rows[3],rows[2]]
    for(const c of [host,guest]) {
      assert.deepEqual(c.state.result,expected)
      assert.equal(c.state.standings.rounds,round)
      assert.deepEqual(c.state.standings.entries.map(e=>[e.slot,e.points]),[[1,4*round],[0,3*round]])
    }
    host.post('finish',{round,rows})
    assert.equal(host.state.standings.rounds,round)
    for(const c of [guest,host])c.post('again',{round})
    assert.equal(host.state.result,null)
    assert.equal(host.state.invite.code,code)
  }
})

test('private team standings score once per grid, survive resume and rematch, and reset on membership changes',()=>{
  const {host,client,accept,start}=fixture()
  let guest=accept()
  const rows=[0,1,2,3].map(slot=>({slot,time:100-slot,metres:4200,assisted:false}))
  const again=round=>[host,guest].forEach(c=>c.post('again',{round}))
  start(guest)
  host.post('finish',{round:1,rows})
  const first=guest.state.standings
  assert.deepEqual(first,{rounds:1,entries:[
    {slot:1,rank:1,points:4,wins:1,earned:4},{slot:0,rank:2,points:3,wins:0,earned:3}
  ]})
  host.post('finish',{round:1,rows})
  guest.drop()
  const key=guest.welcome.key
  guest=client()
  guest.post('resume',{key})
  assert.deepEqual(guest.state.standings,first)
  again(1)
  assert.deepEqual(host.state.standings,first)
  host.post('rules',{rules:{...rules,level:'casual'}})
  start(guest)
  host.post('finish',{round:2,rows:rows.map(r=>({...r,time:100+r.slot}))})
  assert.deepEqual(host.state.standings.entries.map(s=>[s.rank,s.points,s.wins]),[[1,7,1],[1,7,1]])
  again(2)
  start(guest)
  host.post('finish',{round:3,rows:rows.map(r=>r.slot===0?{...r,time:null,metres:400}:{...r,assisted:true})})
  assert.deepEqual(guest.state.standings.entries.map(s=>[s.earned,s.points]),[[0,7],[0,7]])
  again(3)
  const extra=accept()
  for(const p of [host,extra,guest])assert.equal(p.state.standings,null)
  start(guest,extra)
  extra.post('leave')
  host.post('finish',{round:4,rows})
  assert.equal(guest.state.standings,null)
  again(4)
  start(guest)
  host.post('finish',{round:5,rows})
  assert.equal(host.state.standings.rounds,1)
  guest.post('leave')
  assert.equal(host.state.standings,null)
})

test('public games never build a friend scoreboard',()=>{
  const {client}=fixture(false)
  const a=client(),b=client()
  for(const c of [a,b]){
    c.post('match',{public:true})
    c.post('ready',{ready:true})
  }
  a.post('start')
  for(const c of [a,b])c.post('loaded',{round:1})
  a.post('finish',{round:1,rows:[0,1,2,3].map(slot=>({slot,time:100+slot,metres:4200,assisted:false}))})
  assert.equal(b.state.phase,'finished')
  assert.equal(b.state.standings,null)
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

test('six digits preserve zeros, spaces and full-width keyboard input without clipping invalid codes',()=>{
  for(const s of ['007 003',' 007　003\n','００７００３','007003'])
    assert.equal(groupCode(digits(s)),'007 003')
  for(const s of ['0070034','-1','abc','oops 123456','12:34'])assert.equal(digits(s),null)
  assert.equal(groupCode(digits('00')),'00')
})
test('default friends enter instantly, a code is stable, unique and never a seat credential',()=>{
  const {host,client,tick}=fixture(false)
  const invite=host.state.invite
  const next=client()
  next.post('create',{rules})
  assert.notEqual(next.state.invite.code,invite.code)
  for(const key of [invite.code,invite.token]) {
    const spy=client()
    spy.post('resume',{key})
    assert.equal(spy.error,'expired')
  }
  for(let i=1;i<=3;i++) {
    tick(125000)
    const friend=client()
    friend.post('join',{code:invite.code})
    assert.equal(friend.welcome.slot,i)
    assert.equal(friend.last('waiting'),undefined)
    assert.deepEqual(host.state.invite,invite)
    assert.equal(friend.state.invite,undefined)
    friend.post('rules',{rules:{...rules,laps:9}})
    assert.equal(friend.error,'protocol')
    assert.deepEqual(host.state.rules,rules)
  }
  const fifth=client()
  fifth.post('join',{code:invite.code})
  assert.equal(fifth.error,'full')
  assert.equal(fifth.welcome,undefined)
})
test('preview does not claim a seat or leak secrets, three friends may redeem the same link',()=>{
  const {host,client}=fixture(false)
  const invite=host.state.invite
  for(let i=0;i<5;i++){
    const reader=client()
    reader.post('preview',{token:invite.token})
    assert.deepEqual(reader.last('preview'),{type:'preview',count:1,rules,approval:false})
    assert.equal(reader.welcome,undefined)
    reader.drop()
  }
  assert.equal(host.state.players.filter(Boolean).length,1)
  const spy=client()
  spy.post('preview',{code:invite.code})
  assert.equal(spy.error,'invite')
  for(let i=1;i<=3;i++){
    const a=client()
    a.post('join',{token:invite.token})
    assert.equal(a.welcome.slot,i)
    assert.deepEqual(host.state.invite,invite)
  }
  spy.post('preview',{token:invite.token})
  assert.equal(spy.error,'full')
  host.post('renew')
  spy.post('join',{token:invite.token})
  assert.equal(spy.error,'invite')
  assert.notEqual(host.state.invite.code,invite.code)
})
test('rules are scoped to the host and invalidate stale readiness and start messages',()=>{
  const {host,client}=fixture(false)
  const a=client()
  a.post('join',{code:host.state.invite.code})
  const rev=host.state.revision
  for(const c of [a,host])c.post('ready',{ready:true})
  host.post('rules',{rules:{...rules,laps:42}})
  assert.equal(host.error,'rules')
  host.post('rules',{rules:{route:'lake',laps:2,level:'expert',extra:'private'}})
  assert.deepEqual(a.state.rules,{route:'lake',laps:2,level:'expert'})
  assert.equal(a.state.revision,rev+1)
  a.post('ready',{ready:true,revision:rev})
  assert.ok(a.state.players.every(p=>!p?.ready))
  for(const c of [a,host])c.post('ready',{ready:true})
  host.post('start',{revision:rev})
  assert.equal(host.error,'ready')
  host.post('start')
  assert.equal(a.state.phase,'loading')
})
test('hosted mode is loopback only, health is minimal and the proxy must overwrite client headers',async t=>{
  const env={NEON_GAME_ORIGIN:'https://localhost:8443',NEON_ROOM_ORIGIN:'https://localhost:8444',PORT:'9200'}
  for(const fields of [{},{NEON_GAME_ORIGIN:env.NEON_GAME_ORIGIN},{...env,NEON_ROOM_ORIGIN:env.NEON_ROOM_ORIGIN+'/room'}])
    assert.throws(()=>options(['--hosted'],fields))
  assert.throws(()=>options(['--hosted','--lan','192.168.1.1'],env))
  const opts=options(['--hosted'],env)
  assert.equal(opts.port,9200)
  assert.equal(opts.host,'127.0.0.1')
  const app=await startServer({...opts,port:0})
  t.after(app.close)
  const status=await fetch(app.url+'/healthz')
  assert.equal(status.status,200)
  assert.deepEqual(await status.json(),{ok:true,version:VERSION})
  assert.equal((await fetch(app.url+'/healthz',{method:'HEAD'})).status,200)
  for(const path of ['/','/index.html','/room','/healthz?extra=1','/site/garage31.js'])
    assert.equal((await fetch(app.url+path)).status,404)
  const headers={Host:'localhost:8444','X-Forwarded-Proto':'https','X-Real-IP':'127.0.0.1'}
  const origin=opts.gameOrigin
  const endpoint=app.url.replace('http:','ws:')+'/room'
  for(const [v,props,status] of [
    ['neon-68.1',{headers,origin},426],
    [VERSION,{headers,origin:opts.publicOrigin},403],
    [VERSION,{headers:{...headers,'X-Real-IP':'invalid'},origin},403],
    [VERSION,{headers:{...headers,'X-Forwarded-Proto':'http'},origin},403],
    [VERSION,{headers:{Host:'localhost:8444'},origin},403]
  ]){
    const ws=new WebSocket(endpoint,v,props)
    assert.match((await once(ws,'error'))[0].message,new RegExp(status))
  }
  const ws=new WebSocket(endpoint,VERSION,{origin,headers})
  await once(ws,'open')
  assert.equal(ws.protocol,VERSION)
  ws.close()
  await once(ws,'close')
})
test('connection budgets recover after expiry without sharing credit across IPs',()=>{
  let t=0
  const b=limiter(2,4,()=>t)
  assert.ok(b.take('a') && b.take('a') && !b.take('a') && b.take('b'))
  t=15000
  assert.ok(b.take('a') && !b.take('a'))
  t+=30001
  b.clean()
  assert.ok(b.take('a') && b.take('a'))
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
  assert.equal(html.match(/garage31\.js\?v=114/g)?.length,2)
  assert.match(html,/friends\.js\?v=115/)
  assert.match(html,/online\/lobby\.css\?v=115/)
  const code=readFileSync(new URL('../site/garage31.js',import.meta.url),'utf8')
  assert.match(code,/race\.js\?v=114/)
  const entry=readFileSync(join(root,'friends.js'),'utf8')
  assert.match(entry,/online\/lobby\.mjs\?v=115/)
})

test('Shanghai mode cards serve three local images, including a dedicated drift cover',()=>{
  const css=readFileSync(join(root,'grid.css'),'utf8')
  const sources=new Set()
  for(const mode of ['free','time','drift']){
    const rule=css.split('}').find(block=>block.includes('[data-region=sh]') &&
      block.includes('[data-mode='+mode+']') && block.includes('--src:'))
    const image=rule?.match(/--src:\s*url\(([^)]+)\)/)?.[1].split('?')[0]
    assert.equal(image,'grid-sh-'+mode+'.webp')
    assert.equal(publicAsset('/'+image),image)
    const cover=readFileSync(join(root,image))
    assert.equal(cover.toString('ascii',8,12),'WEBP')
    sources.add(createHash('sha256').update(cover).digest('hex'))
  }
  assert.equal(sources.size,3)
  const westRule=css.split('}').find(rule=>rule.includes('[data-free-route=xuhui]') && rule.includes('[data-mode=free]'))
  assert.ok(westRule?.includes('url(grid-west.webp?v=112)'))
  assert.equal(publicAsset('/grid-west.webp'),'grid-west.webp')
  assert.match(css,/url\(grid-west-wide\.webp\?v=112\)/)
  assert.equal(publicAsset('/grid-west-wide.webp'),'grid-west-wide.webp')
  assert.equal(readFileSync(join(root,'grid-west-wide.webp')).toString('ascii',8,12),'WEBP')
  const west=readFileSync(join(root,'grid-west.webp'))
  assert.equal(west.toString('ascii',8,12),'WEBP')
  assert.ok(!sources.has(createHash('sha256').update(west).digest('hex')))
})

test('Jinji Lake and Hong Kong use distinct local covers, retaining the crossing override',()=>{
  const rules=readFileSync(join(root,'grid.css'),'utf8').split('}')
  for(const [selector,asset] of [
    ['[data-mode=free]','wheel'],['[data-mode=drift]','arts'],
    ['[data-region=hk] #gridShell:is(#gridShell) [data-mode=free]','kennedy'],
    ['[data-region=hk] #gridShell:is(#gridShell) [data-mode=time]','central-sky'],
    ['[data-region=hk][data-route=crossing]','tunnel']
  ]){
    const file='grid-'+asset+'.webp'
    assert.ok(rules.some(rule=>rule.includes(selector)&&rule.includes('url('+file+')')),file)
    assert.equal(publicAsset('/'+file),file)
    assert.equal(readFileSync(join(root,file)).toString('ascii',8,12),'WEBP')
  }
})

test('Pages imports, the host worker and dynamic districts stay in one versioned project subtree',()=>{
  const base=new URL('https://owner.github.io/ctrl-r/')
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
  assert.equal(versions.get('grid.css'),'?v=112')
  assert.equal(versions.get('body-panels.mjs'),'?v=99')
  for(const key of ['sport-seats.mjs'])assert.equal(versions.get(key),'?v=105',key)
  for(const key of ['night-lights.mjs','shores.mjs','awareness.mjs','race-audio.js','cruise.mjs','city-cars.mjs'])assert.equal(versions.get(key),'?v=100',key)
  assert.equal(versions.get('showroom.css'),'?v=112')
  assert.equal(versions.get('drive-controls.mjs'),'?v=105')
  for(const key of ['cockpit.mjs'])assert.equal(versions.get(key),'?v=103',key)
  for(const key of ['garage31.js','race.js','online/link.mjs','online/pair-code.mjs'])assert.equal(versions.get(key),'?v=114',key)
  for(const key of ['friends.js','online/lobby.mjs','online/lobby.css','online/transport.mjs',
    'online/direct.mjs','online/host-core.mjs','online/face.mjs','online/face-wire.mjs','online/face-room.mjs',
    'online/scanner.mjs','online/pairing.mjs'])assert.equal(versions.get(key),'?v=115',key)
  assert.equal(versions.get('online/vendor/jsQR.js'),'?v=1.4.0')
  for(const key of ['lobby.js','landmarks.mjs',
    'west-bund.mjs','course.mjs','course-props.mjs','challenges.mjs','gantry.mjs','guide.mjs','legend.mjs',
    'rivals.mjs','sh-routes.mjs','shanghai-sky.mjs'])
    assert.equal(versions.get(key),'?v=107',key)
  for(const key of ['session82.css','lobby.css','start-drive.mjs','north-bund.mjs'])
    assert.equal(versions.get(key),'?v=94',key)
  assert.equal(versions.get('compact.css'),'?v=105')
  assert.equal(versions.get('compact.mjs'),'?v=105')
  assert.equal(versions.get('interaction.js'),'?v=88')
  for(const key of ['tuning.js'])assert.equal(versions.get(key),'?v=83',key)
  for(const key of ['hk-city.mjs','vehicle-finish.mjs'])assert.equal(versions.get(key),'?v=77',key)
  assert.equal(versions.get('opponents.mjs'),'?v=79')
  for(const key of ['traffic.mjs'])assert.equal(versions.get(key),'?v=78',key)
  assert.equal(versions.get('street-reflection.mjs'),'?v=67')
  for(const key of ['worker','match','presentation','driver'])
    assert.equal(versions.get('online/'+key+'.mjs'),'?v=107',key)
  for(const key of ['protocol','recovery'])
    assert.equal(versions.get('online/'+key+'.mjs'),'?v=69',key)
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
  const reject=new WebSocket(endpoint,VERSION,{origin:'https://unexpected.example'})
  const [error]=await once(reject,'error')
  assert.match(error.message,/403/)
  const ws=new WebSocket(endpoint,VERSION,{origin:app.url})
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
  const ws=new WebSocket(endpoint,VERSION,{headers,origin:'https://rooms.example'})
  await once(ws,'open')
  ws.close()
  await once(ws,'close')
  for(const o of [
    {headers,origin:'http://rooms.example'},
    {headers,origin:'https://rooms.example:9443'},
    {headers:{Host:'wrong.example'},origin:'https://rooms.example'},
    {headers}
  ]) {
    const bad=new WebSocket(endpoint,VERSION,o)
    const [err]=await once(bad,'error')
    assert.match(err.message,/403/)
  }
})

test('mobile host rotates the QR destination and PIN together without dropping existing guests',()=>{
  const {host,client}=fixture(false,true)
  const old=host.state.invite
  assert.match(old.token,/^\d{6}[a-zA-Z0-9_-]{16}$/)
  assert.equal(old.token.slice(0,6),old.code)
  const guest=client()
  guest.post('join',{token:old.token})
  assert.equal(guest.welcome.slot,1)
  host.post('renew')
  const next=host.state.invite
  assert.notEqual(next.code,old.code)
  assert.equal(next.token.slice(0,6),next.code)
  for(const credential of [{code:old.code},{token:old.token}]){
    const late=client()
    late.post('join',credential)
    assert.equal(late.error,'invite')
  }
  const other=client()
  other.post('join',{code:next.code})
  assert.equal(other.welcome.slot,2)
  assert.equal(guest.state.players.filter(p=>p?.connected).length,3)
  assert.equal(guest.state.invite,undefined)
})
