import {test} from 'node:test'
import assert from 'node:assert/strict'
import {connectFace} from '../site/online/face-wire.mjs'
import {REJOIN_MS} from '../site/online/protocol.mjs'

async function pair(t,withholdRoom=false) {
  let at=0
  const beats=new Set()
  t.mock.method(performance,'now',()=>at)
  t.mock.method(globalThis,'setInterval',fn=>{beats.add(fn);return fn})
  t.mock.method(globalThis,'clearInterval',fn=>beats.delete(fn))
  function channel() {
    return {
      readyState:'open',bufferedAmount:0,drop:false,
      close(){this.readyState='closed'},
      send(data) {
        if(withholdRoom&&JSON.parse(data).type==='room')return
        if(!this.drop)queueMicrotask(()=>this.to.onmessage?.({data}))
      }
    }
  }
  function endpoint() {
    return {pc:{close(){this.closed=true}},control:channel(),drive:channel(),states:[],online:[],incoming:[]}
  }
  const a=endpoint(),b=endpoint()
  for(const [p,other] of [[a,b],[b,a]]) {
    for(const ch of ['control','drive'])p[ch].to=other[ch]
    p.wire=connectFace({...p,host:p===a,onMessage:m=>p.states.push(m),
      onStatus:v=>p.online.push(v),onData:(slot,m)=>p.incoming.push({slot,m})})
  }
  const flush=()=>new Promise(resolve=>setImmediate(resolve))
  const step=async ms=>{
    at+=ms
    for(const beat of beats)beat()
    await flush()
  }
  await flush()
  t.after(()=>{a.wire.leave();b.wire.leave()})
  return {a,b,beats,flush,step}
}

test('only the fixed peer can send its own input or the host snapshot on the driving channel',async t=>{
  const {a,b,flush}=await pair(t)
  assert.equal(a.states.at(-1).phase,'lobby')
  assert.equal(b.states.at(-1).phase,'lobby')
  assert.equal(a.wire.slot,0)
  assert.equal(b.wire.slot,1)
  assert.equal(b.wire.packet(2,{type:'input'}),false)
  a.drive.send('x'.repeat(8500))
  b.drive.send('{broken')
  b.drive.send(new ArrayBuffer(20))
  b.wire.packet(0,{type:'frame'})
  b.wire.packet(0,{type:'cue'})
  a.wire.packet(1,{type:'input'})
  await flush()
  assert.deepEqual(a.incoming,[])
  assert.deepEqual(b.incoming,[])
  const input={type:'input',slot:0,mask:1},frame={type:'frame',tick:123},cue={type:'cue',round:1}
  b.wire.packet(0,input)
  a.wire.packet(1,frame)
  a.wire.packet(1,cue)
  await flush()
  assert.deepEqual(a.incoming,[{slot:1,m:input}])
  assert.deepEqual(b.incoming,[{slot:0,m:frame},{slot:0,m:cue}])
  a.drive.bufferedAmount=30000
  assert.equal(a.wire.packet(1,frame),false)
  assert.ok(a.wire.connected)
})

test('missing heartbeats hold a direct room, resync on the same pair, then release on timeout',async t=>{
  const {a,b,beats,step}=await pair(t)
  async function outage() {
    a.control.drop=b.control.drop=true
    for(let i=0;i<8;i++)await step(800)
    for(const p of [a,b]) {
      assert.ok(!p.wire.connected)
      assert.equal(p.online.at(-1),false)
      assert.equal(p.wire.send({type:'ready',ready:true,revision:1}),false)
      assert.equal(p.wire.packet(p===a?1:0,{type:'frame'}),false)
    }
    assert.equal(a.states.at(-1).hold,true)
  }
  await outage()
  a.control.drop=b.control.drop=false
  await step(800)
  for(const p of [a,b]) {
    assert.ok(p.wire.connected&&!p.pc.closed)
    assert.deepEqual(p.online,[true,false,true])
    assert.equal(p.states.at(-1).hold,false)
  }
  await outage()
  await step(REJOIN_MS)
  for(const p of [a,b]) {
    assert.deepEqual(p.states.at(-1),{type:'closed',reason:'disconnected'})
    assert.ok(p.pc.closed&&!p.wire.connected)
    assert.equal(p.control.readyState,'closed')
    assert.equal(p.drive.readyState,'closed')
  }
  assert.equal(beats.size,0)
})

test('a peer sending only heartbeats cannot leave the guest waiting for a seat indefinitely',async t=>{
  const {b,step}=await pair(t,true)
  for(let i=0;i<20;i++)await step(800)
  assert.ok(b.wire.connected&&b.states.length===0)
  await step(800)
  assert.deepEqual(b.states,[{type:'closed',reason:'network'}])
  assert.ok(b.pc.closed&&!b.wire.connected)
})

test('brief ICE loss probes the same channels and only resumes after a peer reply',async t=>{
  const {a,b,flush,beats}=await pair(t)
  const late=a.pc.oniceconnectionstatechange
  a.control.drop=b.control.drop=true
  for(const p of [a,b]){
    p.pc.iceConnectionState='disconnected'
    p.pc.oniceconnectionstatechange()
    p.pc.onconnectionstatechange()
    assert.deepEqual(p.online,[true,false])
    assert.equal(p.wire.connected,false)
  }
  for(const p of [a,b]){
    p.pc.iceConnectionState='completed'
    p.pc.oniceconnectionstatechange()
  }
  await flush()
  assert.ok(!a.wire.connected&&!b.wire.connected)
  a.control.drop=b.control.drop=false
  a.pc.oniceconnectionstatechange()
  await flush()
  for(const p of [a,b]){
    assert.deepEqual(p.online,[true,false,true])
    assert.equal(p.wire.connected,true)
    assert.equal(p.states.at(-1).hold,false)
    assert.equal(p.states.at(-1).players.filter(Boolean).length,2)
  }
  a.wire.leave()
  await flush()
  a.pc.iceConnectionState='failed'
  late()
  assert.equal(beats.size,0)
  assert.deepEqual(a.online,[true,false,true])
})

test('explicit exit releases both sides once without a retry loop',async t=>{
  const {a,b,beats,flush}=await pair(t)
  a.wire.leave()
  a.wire.leave()
  await flush()
  assert.equal(beats.size,0)
  assert.deepEqual(b.states.at(-1),{type:'closed',reason:'left'})
  assert.ok(a.pc.closed&&b.pc.closed)
})

test('a forged finish transition is rejected before it reaches the lobby',async t=>{
  const {a,b,flush}=await pair(t)
  a.control.send(JSON.stringify({...a.states.at(-1),phase:'finished',result:[]}))
  await flush()
  assert.deepEqual(b.states.at(-1),{type:'closed',reason:'disconnected'})
  assert.equal(b.states.filter(s=>s.phase==='finished').length,0)
  assert.ok(b.pc.closed)
})
