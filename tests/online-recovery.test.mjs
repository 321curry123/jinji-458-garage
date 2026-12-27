import {test} from 'node:test'
import assert from 'node:assert/strict'
import {parkSeat,clearSeat,takeSeat} from '../site/online/recovery.mjs'
import {SHARE_MS,REJOIN_MS} from '../site/online/protocol.mjs'

const endpoint='wss://127.0.0.1:8194/room'
const host={slot:0,seatKey:'H'.repeat(22)}
const race={phase:'race',round:2},lobby={phase:'lobby',round:0}
function tab(t) {
  let record,now=1_700_000_000_000
  const page={type:'reload',pathname:'/jinji-458-garage/'}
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
