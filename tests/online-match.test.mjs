import test from 'node:test'
import assert from 'node:assert/strict'
import {course} from '../site/course.mjs'
import {settings} from '../site/drivetrain.mjs'
import {createMatch} from '../site/online/match.mjs'
import {createPresentation} from '../site/online/presentation.mjs'
import {createContacts} from '../site/traffic.mjs'
import {HZ,STEP,INPUT_TTL,COLUMNS,validFrame,validCue,unpack,buttons,controls,compare} from '../site/online/protocol.mjs'

const setup={route:'port',level:'standard',laps:1}
const all=[true,true,true,true]
const duo=[true,true,false,false]
const press=(r,i,mask,seq=r.cars[i].ack+1)=>r.input(i,{type:'input',seq,tick:r.tick,mask,round:1})
function steps(r,n) {for(let i=0;i<n && !r.result;i++)r.step()}
function run(r,inputs,s=360) {
  const end=r.tick+s*HZ
  while(!r.result && r.tick<end) {
    if(r.tick%5===0)inputs.forEach((mask,i)=>press(r,i,mask))
    r.step()
  }
}
test('a host reload after lap one restores full precision, challenges, fuel and contact history',()=>{
  const rules={...setup,laps:2}
  const a=createMatch(rules,duo,1)
  run(a,[1,1],126)
  run(a,[33,1],1)
  assert.equal(a.cars[0].clock.completed,1)
  const saved=JSON.parse(JSON.stringify(a.save()))
  const b=createMatch(rules,duo,1,()=>{},saved)
  a.release()
  assert.deepEqual(a.frame(),b.frame())
  assert.equal(b.cars[1].mask,0)
  assert.ok(!press(b,1,1,b.cars[1].ack))
  run(a,[1,1]);run(b,[1,1])
  assert.deepEqual(a.frame(),b.frame())
  assert.deepEqual(a.result,b.result)
  assert.ok(a.result.every(c=>c.time>0))
  for(const patch of [{round:2},{route:'lake'},{tick:1e10},{cars:[]},{humans:all}])
    assert.throws(()=>createMatch(rules,duo,1,()=>{},{...saved,...patch}))
})

test('fixed 90 Hz launch, same stock power, hold/release, timeout, old and duplicate inputs',()=>{
  const r=createMatch({...setup,power:200,limit:400,manual:true},duo,1)
  for(const c of r.cars)assert.deepEqual(c.drive.tune,settings(0))
  assert.equal(press(r,2,63),false)
  assert.equal(buttons(action=>['slide','left','gas','boost'].includes(action)),53)
  assert.deepEqual(controls(53),{turn:-1,slide:true,boost:true,brake:false,gas:true})
  run(r,[1,1],3)
  assert.equal(r.tick,0)
  assert.deepEqual(r.cars.map(c=>c.d),[-0,-4,-9,-14])
  assert.ok(r.cars[0].drive.rpm>.4)
  const seq=100
  assert.ok(press(r,1,33,seq))
  assert.equal(press(r,1,0,seq),false)
  assert.equal(press(r,1,0,seq-1),false)
  assert.equal(press(r,1,-1,seq+1),false)
  steps(r,INPUT_TTL)
  assert.ok(r.cars[1].vel>r.cars[0].vel && r.cars[1].drive.charge<1)
  steps(r,1)
  assert.equal(r.cars[1].mask,0)
  assert.equal(r.cars[1].drive.boosting,false)
  assert.equal(r.input(1,{type:'input',seq:110,mask:1,tick:0,round:2}),false)
  assert.equal(r.input(1,{type:'input',seq:111,mask:1,tick:-80,round:1}),false)
  assert.equal(r.input(1,{type:'input',seq:112,mask:1,tick:1000,round:1}),false)
  r.setAway(1,true)
  assert.equal(press(r,1,1),false)
  steps(r,HZ)
  assert.ok(r.cars[1].assisted)
  r.setAway(1,false)
  assert.equal(r.cars[1].mask,0)
  assert.ok(press(r,1,5))
  r.release()
  assert.equal(r.cars[1].mask,0)
})

for(const [route,laps,humans] of [['port',1,duo],['port',2,[true,true,true,false]],['lake',2,all]]) {
  test(route+' / '+laps+' laps: '+humans.filter(Boolean).length+' human inputs, all four finish and clocks agree',()=>{
    const cues=[]
    const r=createMatch({route,laps,level:'standard'},humans,1,(slot,e)=>cues.push([slot,e]))
    const length=course(false,route).L
    assert.deepEqual(r.cars.map(c=>!c.auto),humans)
    run(r,[1,33,1,33],300*laps)
    assert.ok(r.result)
    const final=r.frame()
    assert.ok(validFrame(final))
    for(const [,event] of cues)assert.ok(validCue(event),JSON.stringify(event))
    assert.deepEqual(r.result,r.result.slice().sort(compare))
    assert.equal(r.result.length,4)
    assert.equal(new Set(r.result.map(c=>c.slot)).size,4)
    assert.ok(r.result[0].time<r.result.at(-1).time)
    const decoded=final.cars.map(unpack)
    for(const [i,c] of r.cars.entries()) {
      assert.equal(c.clock.splits.length,4*laps)
      assert.equal(c.clock.times.length,laps)
      assert.equal(c.d,length*laps)
      assert.equal(c.clock.elapsed,c.finishTime)
      assert.equal(decoded[i].finishTime,c.finishTime)
      assert.equal(decoded[i].completed,laps)
      assert.ok(c.gates.hits+c.gates.passed>0)
      if(humans[i]) {
        const own=cues.filter(([s])=>s===i).map(([,e])=>e)
        assert.equal(own.filter(e=>e.kind==='split').length,3*laps)
        assert.equal(own.filter(e=>e.kind==='lap').length,laps-1)
        assert.equal(new Set(own.map(e=>e.id)).size,own.length)
      }
    }
    r.step()
    assert.deepEqual(r.frame(),final)
  })
}
test('difficulty changes AI decisions, preserving exactly the same car and fuel rules',()=>{
  const times=[]
  for(const level of ['casual','standard','expert','legend']) {
    const r=createMatch({...setup,level},duo,1)
    run(r,[1,33],240)
    assert.deepEqual(r.cars[2].drive.tune,r.cars[0].drive.tune)
    assert.ok(r.cars[2].gates.passed>0)
    times.push(r.cars[2].finishTime)
  }
  assert.ok(times.every((v,i)=>v>0 && (!i||times[i-1]>v)))
})

test('maximum nine-lap race keeps gates, snapshots and finish precision through 72 km',()=>{
  let cues=0
  const r=createMatch({route:'lake',level:'legend',laps:9},duo,1,(_,event)=>{
    assert.ok(validCue(event))
    cues++
  })
  while(!r.result && r.tick<1800*HZ) {
    if(r.tick%5===0) {
      press(r,0,1)
      press(r,1,33)
    }
    if(r.tick%HZ===0)assert.ok(validFrame(r.frame()),'tick '+r.tick)
    r.step()
  }
  assert.ok(cues>72 && r.result)
  assert.ok(validFrame(r.frame()))
  for(const c of r.cars) {
    assert.equal(c.clock.splits.length,36)
    assert.equal(c.clock.completed,9)
    assert.equal(c.d,72000)
    assert.equal(c.finishTime,r.result.find(row=>row.slot===c.slot).time)
  }
})

test('frames and cues reject invalid gauges, positions and feedback before rendering',()=>{
  const frame=createMatch(setup,all,1).frame()
  assert.ok(validFrame(frame))
  for(const [key,value] of [['x',40],['d',-15],['vel',-1],['dx',Infinity],
    ['auto',2],['gear',0],['charge',1.001],['mask',64],['cp',-1],['completed',10]]) {
    const m=structuredClone(frame)
    m.cars[3][COLUMNS.indexOf(key)]=value
    assert.equal(validFrame(m),false,key)
  }
  const hit={kind:'impact',id:6,tick:900,label:'侧擦',side:1,strength:.4,end:0}
  assert.ok(validCue(hit))
  for(const change of [{kind:'pose'},{id:0},{tick:-10},{side:0},{strength:7},{label:{}}])
    assert.equal(validCue({...hit,...change}),false)
})
test('first human finishes before the others; a parked car has a finite deadline',()=>{
  const r=createMatch(setup,duo,1)
  run(r,[1,0],150)
  assert.ok(r.cars[0].finished)
  assert.equal(r.result,null)
  const time=r.cars[0].finishTime
  assert.equal(r.frame().limit,time+90)
  run(r,[1,0],120)
  assert.equal(r.result.at(-1).time,null)
  assert.equal(r.result.at(-1).slot,1)
  assert.equal(r.cars[0].finishTime,time)
  assert.ok(r.tick/HZ-time<90.02)
})

// Unit fixture for sub-tick finish boundaries. Only the unit clock is placed
// near the line. Browser races use normal keys from the starting grid.
function lastStraight(grid=duo) {
  const r=createMatch(setup,grid,1)
  run(r,[0,0,0,0],83)
  return r
}
function atLine(r,slot,metres=.15) {
  const car=r.cars[slot]
  car.d=4200-metres
  car.clock.advance(car.d-car.clock.dist,0)
  car.x=slot*3-4.5
  car.vel=36
}
test('only the last human starts the AI grace, preserving progress, checkpoint and finish precision',()=>{
  const r=lastStraight()
  atLine(r,1)
  steps(r,4*HZ)
  assert.equal(r.result,null)
  assert.equal(r.frame().limit,r.cars[1].finishTime+90)
  atLine(r,0)
  r.step()
  const last=r.cars[0].finishTime
  const by=r.frame().limit
  assert.ok(by-last>=2 && by-last<=3)
  steps(r,HZ)
  const resumed=createMatch(setup,duo,1,()=>{},JSON.parse(JSON.stringify(r.save())))
  assert.equal(resumed.frame().limit,by)
  for(const race of [r,resumed]) {
    steps(race,Math.round(by*HZ)-race.tick-1)
    assert.equal(race.result,null)
    race.step()
    assert.deepEqual(race.result.slice(0,2).map(c=>c.slot),[1,0])
    assert.equal(race.result[1].time,last)
    const [a,b]=race.result.slice(2)
    assert.ok(a.time===null && b.time===null && a.metres>=b.metres && a.metres<4200)
    assert.ok(race.result.every(row=>row.metres===race.cars[row.slot].d))
  }
  assert.deepEqual(r.result,resumed.result)
})
test('a reserved, temporarily assisted seat still has the full window until it returns or is released',()=>{
  const r=lastStraight()
  atLine(r,0)
  r.setAway(1,true)
  steps(r,5*HZ)
  assert.equal(r.result,null)
  assert.equal(r.frame().limit,r.cars[0].finishTime+90)
  r.setAway(1,false)
  assert.ok(press(r,1,33))
  steps(r,HZ)
  assert.equal(r.result,null)
  r.setAway(1,true)
  r.setAway(1,null)
  steps(r,3*HZ)
  assert.equal(r.result.length,4)
  assert.equal(r.result.find(s=>s.slot===1).time,null)
})
test('AI finishing first never shortens a human race, and the last car finishes immediately',()=>{
  const r=lastStraight()
  for(const slot of [2,3])atLine(r,slot)
  steps(r,5*HZ)
  assert.equal(r.frame().limit,360)
  atLine(r,0)
  steps(r,4*HZ)
  assert.equal(r.result,null)
  atLine(r,1)
  r.step()
  assert.deepEqual(r.result.map(c=>c.slot).slice(-2),[0,1])
  assert.ok(r.result.every(c=>c.time>0))
})
test('finish grace processes a crossing on the cutoff tick and never extends a prior deadline',()=>{
  const r=lastStraight()
  for(const i of [0,1])atLine(r,i)
  r.step()
  const end=Math.round(r.frame().limit*HZ)
  assert.ok(end-r.tick<=3*HZ)
  steps(r,end-r.tick-1)
  atLine(r,3)
  r.step()
  assert.ok(r.result.find(c=>c.slot===3).time>0)
  assert.equal(r.result.find(c=>c.slot===2).time,null)
  const a=lastStraight()
  const saved=a.save()
  saved.limit=a.tick*STEP+.5
  const b=createMatch(setup,duo,1,()=>{},saved)
  for(const i of [0,1])atLine(b,i)
  steps(b,HZ)
  assert.equal(b.tick,a.tick+HZ/2)
  assert.ok(b.result)
})
test('four humans wait for the fourth, with no AI delay after that crossing',()=>{
  const r=lastStraight(all)
  for(const i of [0,1,2])atLine(r,i)
  steps(r,5*HZ)
  assert.equal(r.result,null)
  atLine(r,3)
  r.step()
  assert.ok(r.result.every(row=>row.time>0))
})
test('first-lap HUD clocks share one timeline, later laps keep their split, finish time freezes',()=>{
  const r=createMatch(setup,duo,1)
  const view=createPresentation(setup,1,1,duo)
  run(r,[1,1],7)
  view.accept(r.frame(),100)
  const now=view.sample(121,3).me
  assert.equal(now.currentLapTime,now.elapsed)
  assert.equal(view.sample(135,0,true).me.currentLapTime,now.elapsed)
  run(r,[1,1],170)
  view.accept(r.frame(),200)
  const end=view.sample(230).me
  assert.equal(end.currentLapTime,end.finishTime)
  assert.equal(end.bestLap,end.finishTime)
  const rules={...setup,laps:2}
  const two=createMatch(rules,duo,1),screen=createPresentation(rules,1,0,duo)
  run(two,[1,1],137)
  assert.equal(two.cars[0].clock.completed,1)
  screen.accept(two.frame(),0)
  const lap=screen.sample(28).me
  assert.ok(Math.abs(lap.currentLapTime-(lap.elapsed-two.cars[0].clock.times[0]))<.0001)
})
test('two clear lanes finish inside one tick in exact crossing order, even within the same hundredth',()=>{
  const r=createMatch(setup,all,1)
  steps(r,3*HZ)
  for(const [i,c] of r.cars.entries()) {
    c.d=4199.82+i*.016
    c.clock.advance(c.d-c.clock.dist,120)
    c.x=i*3-4.5
    c.vel=36
  }
  r.step()
  assert.deepEqual(r.result.map(c=>c.slot),[3,2,1,0])
  assert.ok(r.result[0].time>120 && r.result[3].time<120+STEP)
  assert.ok(r.result[3].time-r.result[0].time<.01)
})
test('a guest can hit another guest across the lap seam, paying a single impact with opposite feedback',()=>{
  const hits=[]
  const solver=createContacts(4200,null,(a,b,side,strength,end)=>hits.push([a.id,b.id,side,strength,end]))
  const cars=[{id:'ai1',d:4196,vel:100,x:.1},{id:'ai3',d:1,vel:20,x:.2}]
  for(let i=0;i<8;i++) {
    const prev=cars.map(c=>({...c}))
    for(const c of cars)c.d+=c.vel*STEP
    solver.step(STEP,null,cars,prev)
    assert.ok(4200+cars[1].d-cars[0].d>=4.55)
  }
  assert.deepEqual(hits,[['ai1','ai3',1,1,1]])
  assert.ok(cars[1].vel<20)
  const cues=[]
  const r=createMatch(setup,all,1,(slot,event)=>cues.push([slot,event]))
  steps(r,3*HZ)
  for(const [slot,d,vel] of [[1,205,48],[3,209.6,12]]) {
    const c=r.cars[slot]
    c.d=c.clock.dist=d
    c.vel=vel
    c.x=1
  }
  steps(r,6)
  assert.deepEqual(cues.map(([i,e])=>[i,e.end]),[[1,1],[3,-1]])
})

test('snapshot replay ignores duplicates, predicts unacknowledged keys, interpolates and clamps stalls',()=>{
  const r=createMatch(setup,all,1)
  const view=createPresentation(setup,1,1,all)
  run(r,[1,1,1,1],7)
  const a=r.frame()
  a.cars[2][0]+=100
  assert.ok(view.accept(a,0))
  assert.equal(view.accept(a,3),false)
  assert.equal(view.accept({...a,round:99,tick:a.tick+2},4),false)
  assert.equal(view.accept({...a,cars:[]},5),false)
  assert.equal(view.ack,r.cars[1].ack)
  view.push({seq:view.ack+1,mask:41,tick:a.tick})
  const predicted=view.sample(95)
  assert.ok(predicted.me.d>r.cars[1].d)
  assert.ok(predicted.me.steer>0)
  assert.equal(predicted.me.charge,r.cars[1].drive.charge)
  const initial=r.cars[0].d
  steps(r,9)
  const b=r.frame()
  b.cars[2][0]+=100
  assert.ok(view.accept(b,100))
  assert.equal(view.accept(a,105),false)
  const screen=view.sample(110)
  assert.ok(screen.field[0].d>initial && Math.abs(screen.field[0].d-r.cars[0].d)<1)
  assert.ok(screen.field[1].d>a.cars[2][0] && screen.field[1].d<b.cars[2][0])
  assert.equal(screen.order[0].progress,unpack(b.cars[screen.order[0].slot]).d)
  const limit=view.sample(1500)
  assert.ok(limit.time-r.tick/HZ<.141)
})
