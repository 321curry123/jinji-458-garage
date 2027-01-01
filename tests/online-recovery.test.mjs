import {test} from 'node:test'
import assert from 'node:assert/strict'
import {parkSeat,clearSeat,takeSeat} from '../site/online/recovery.mjs'
import {connectRoom} from '../site/online/transport.mjs'
import {SHARE_MS,REJOIN_MS} from '../site/online/protocol.mjs'

const endpoint='wss://127.0.0.1:8194/room'
const host={slot:0,seatKey:'H'.repeat(22)}
const race={phase:'race',round:2},lobby={phase:'lobby',round:0}
function tab(t) {
  let record,now=1_700_000_000_000
  const page={type:'reload',pathname:'/ctrl-r/'}
  const storage={
    getItem:()=>record,
    setItem:(_,data)=>{record=data},
    removeItem:()=>{record=undefined}
  }
  for(const [key,value] of Object.entries({sessionStorage:storage,location:page,
    performance:{getEntriesByType:()=>[{type:page.type}]}})) {
    const previous=Object.getOwnPropertyDescriptor(globalThis,key)
    Object.defineProperty(globalThis,key,{configurable:true,value})
    t.after(()=>previous?Object.defineProperty(globalThis,key,previous):delete globalThis[key])
  }
  t.mock.method(Date,'now',()=>now)
  return {page,storage,tick:ms=>{now+=ms}}
}

test('one tab may resume once after reload, scoped to this game path, endpoint and protocol',t=>{
  const {page,storage}=tab(t)
  const save=()=>assert.ok(parkSeat(endpoint,host,race,{round:2,tick:321}))
  save()
  const seat=takeSeat(endpoint)
  assert.equal(seat.key,host.seatKey)
  assert.deepEqual(seat.saved,{round:2,tick:321})
  assert.equal(takeSeat(endpoint),null)
  save()
  assert.equal(takeSeat(endpoint+'s'),null)
  assert.equal(takeSeat(endpoint),null)
  save()
  page.pathname='/different/'
  assert.equal(takeSeat(endpoint),null)
  save()
  page.type='navigate'
  assert.equal(takeSeat(endpoint),null)
  page.type='reload'
  save()
  storage.setItem('',JSON.stringify({...JSON.parse(storage.getItem()),version:'older'}))
  assert.equal(takeSeat(endpoint),null)
  assert.equal(parkSeat(endpoint,{slot:0,seatKey:'012345'},race),false)
})

test('only racing hosts park the simulation and only waiting hosts get two minutes',t=>{
  const {tick}=tab(t)
  const guest={slot:2,seatKey:'g'.repeat(22)}
  for(const [wire,state,ttl] of [[host,lobby,SHARE_MS],[guest,lobby,REJOIN_MS],[host,race,REJOIN_MS],[guest,race,REJOIN_MS]]){
    const save=()=>parkSeat(endpoint,wire,state,{round:2})
    save()
    tick(ttl-1)
    const seat=takeSeat(endpoint)
    assert.equal(seat.slot,wire.slot)
    assert.equal(!!seat.saved,wire===host&&state===race)
    save()
    tick(ttl)
    assert.equal(takeSeat(endpoint),null)
  }
})

test('damaged or disabled tab storage cannot claim a seat or prevent voluntary exit',t=>{
  const {storage}=tab(t)
  storage.setItem('','{')
  assert.equal(takeSeat(endpoint),null)
  assert.equal(storage.getItem(),undefined)
  for(const k in storage)storage[k]=()=>{throw Error('storage denied')}
  assert.equal(parkSeat(endpoint,host,lobby),false)
  assert.equal(takeSeat(endpoint),null)
  assert.doesNotThrow(clearSeat)
})

test('a closed or cancelled service socket cannot replace a later attempt or restart its timer',async t=>{
  const sockets=[],tasks=new Map(),events=[]
  const old=Object.getOwnPropertyDescriptor(globalThis,'WebSocket')
  class Socket {
    static OPEN=1
    constructor(){sockets.push(this);this.readyState=1}
    send(){}
    close(){this.readyState=3;this.onclose?.()}
    deliver(type,extra={}){this.onmessage({data:JSON.stringify({type,...extra})})}
  }
  Object.defineProperty(globalThis,'WebSocket',{configurable:true,value:Socket})
  t.after(()=>old?Object.defineProperty(globalThis,'WebSocket',old):delete globalThis.WebSocket)
  t.mock.method(globalThis,'setTimeout',(fn,ms)=>{tasks.set(fn,ms);return fn})
  t.mock.method(globalThis,'clearTimeout',fn=>tasks.delete(fn))
  const start=()=>connectRoom({url:endpoint,hello:{type:'join',code:'000123'},
    onStatus:value=>events.push(value),onMessage:m=>events.push(m.type),onData:()=>events.push('data')})
  const first=start()
  t.after(()=>first.leave())
  await Promise.resolve()
  const oldSocket=sockets[0]
  oldSocket.deliver('welcome',{key:'k'.repeat(22),slot:1,ice:[],now:0})
  oldSocket.close()
  assert.deepEqual(events,[true,false])
  oldSocket.deliver('room')
  oldSocket.deliver('closed')
  oldSocket.onclose()
  assert.equal(tasks.size,1)
  const [late]=tasks.keys()
  first.leave()
  const next=start()
  t.after(()=>next.leave())
  await Promise.resolve()
  late()
  assert.equal(sockets.length,2)
  sockets[1].deliver('welcome',{key:'r'.repeat(22),slot:2,ice:[],now:10})
  oldSocket.deliver('closed')
  assert.deepEqual(events,[true,false,true])
  assert.equal(next.slot,2)
  assert.equal(tasks.size,0)
  next.leave()
  assert.equal(next.connected,false)
})
