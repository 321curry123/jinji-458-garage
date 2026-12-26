import test from 'node:test'
import assert from 'node:assert/strict'
import {course} from '../site/course.mjs'
import {layout, ChallengeRun} from '../site/challenges.mjs'
import {createRivals, matchGrid} from '../site/rivals.mjs'
import {nearby} from '../site/awareness.mjs'
import {Drivetrain} from '../site/drivetrain.mjs'
import {createContacts} from '../site/traffic.mjs'
import {createImpacts} from '../site/impacts.mjs'

const dt=1/90
const high=Object.freeze({power:185,limit:400,grip:150,brake:145,nitro:false})

test('a matched field respects the vehicle, tune limits and the nitro switch',()=>{
  assert.ok(matchGrid(4).power<matchGrid(0).power)
  assert.ok(matchGrid(0).power<matchGrid(2).power)
  assert.equal(matchGrid(4).limit,250)
  assert.equal(matchGrid(2,high).power,200)
  assert.equal(matchGrid(0,high).brake,145)
  assert.equal(matchGrid(0,high).nitro,false)
  assert.deepEqual(matchGrid(0,{power:Infinity,limit:501,grip:-90}),matchGrid(0))
})

test('fixed levels ignore upgrades, smart and legend lock performance at staging',()=>{
  const route=course(false,'lake')
  for(const difficulty of ['casual','standard','expert','master','smart','legend']){
    const tune={...high}
    const grid=playerTune=>createRivals({route,laps:1,difficulty,playerTune})
    const a=grid(tune), b=grid(['smart','legend'].includes(difficulty)?high:{})
    tune.power=50
    tune.nitro=true
    for(let i=0;i<700;i++){
      // Same local traffic, very different leaderboard positions.
      a.step(dt,{dist:3600,completed:0,x:0,dx:0,vel:10})
      b.step(dt,{dist:3600,completed:1,x:0,dx:0,vel:10})
    }
    assert.deepEqual(a.snapshot(),b.snapshot())
    const last=a.snapshot()
    a.reset()
    for(let i=0;i<700;i++)a.step(dt,{dist:3600,completed:0,x:0,dx:0,vel:10})
    assert.deepEqual(a.snapshot(),last)
  }
})

// Before leaving its grid lane, the front rival has exactly the same
// steering and throttle as a human on this straight. Compare every tick.
for(const id of [0,2,4])for(const manual of [false,true]){
  test('legend launches on the player drivetrain, car '+id+', manual='+manual,()=>{
    const route={L:8000,key:'lake',sample:()=>({k:0})}
    for(const nitro of [false,true]){
      const tune=Object.freeze({power:95,limit:250,grip:95,brake:100,manual,nitro})
      const grid=createRivals({route,difficulty:'legend',playerId:id,playerTune:tune})
      const player=new Drivetrain(id,tune)
      player.stage(3,true,false)
      let speed=0,ticks=0
      const boost=[0,0,0]
      for(let i=0;i<90*12;i++){
        const snap=grid.step(dt)
        snap.forEach((c,index)=>{if(c.boosting)boost[index]++})
        const lead=snap[0]
        if(lead.d>90)continue
        if(manual&&speed*3.6>=player.gears[player.gear-1]*.96)player.shift(1,speed)
        speed=player.step(dt,speed,true,false,speed>0)
        assert.equal(lead.vel,speed)
        ticks++
      }
      assert.ok(ticks>270)
      // No gates on this track, so only the original 3 s tank is available.
      assert.deepEqual(boost,Array(3).fill(nitro?270:0))
    }
  })
}

test('rivals collect only the gates on this grid with independent crossing state',()=>{
  const events=Object.freeze([Object.freeze({kind:'charge',d:50,x:0,half:2})])
  const a=new ChallengeRun('lake',true,0,events), b=new ChallengeRun('lake',true,0,events)
  assert.equal(a.cross(49,51,0,0,50,0,false).amount,.18)
  assert.equal(a.next,undefined)
  assert.equal(b.next.d,50)
  a.begin(0)
  assert.equal(a.next.d,50)
  assert.equal(b.passed,0)
})

for(const key of ['lake','port'])test(key+' matched pack clears both laps, including the fast port squeeze',()=>{
  const route=course(false,key)
  const playerTune=key==='port'?high:{}
  const events=layout(key,0,playerTune.nitro)
  const blocks=events.filter(e=>e.kind==='block')
  const race=createRivals({route,laps:2,difficulty:'smart',playerId:2,playerTune,eventsForLap:()=>events})
  let last=race.snapshot(),passed=0
  for(let i=0;i<90*420&&!last.every(c=>c.finished);i++){
    const next=race.step(dt,null)
    next.forEach((c,j)=>{
      const prev=last[j]
      if(prev.finished)return
      assert.ok(Math.abs(c.x)<6.68)
      assert.ok(c.progress>=prev.progress)
      for(const block of blocks){
        const station=block.d+prev.completed*route.L
        if(prev.d>=station||c.d<station)continue
        const x=prev.x+(c.x-prev.x)*(station-prev.d)/(c.d-prev.d)
        assert.ok(Math.abs(block.x-x)>block.half+.86)
        passed++
      }
    })
    last=next
  }
  assert.equal(passed,blocks.length*6)
  assert.ok(last.every(c=>c.finished&&c.progress===2*route.L))
})

test('blind zones wrap at the line, detect closing traffic, and ignore finishers',()=>{
  const car=(id,d,x,vel=30)=>({id,d,x,vel})
  const field=[car(1,4197,-2),car(2,8387,3,60),car(3,6,1),car(4,175,2),
    {...car(5,2,0),finished:true}]
  const rows=nearby(field,3,1,34,4200)
  assert.deepEqual(rows.map(c=>[c.id,c.gap,c.lateral,c.blind]),
    [[3,3,0,false],[1,-6,-3,true],[2,-16,2,true]])
  assert.equal(rows[2].closing,26)
  assert.equal(nearby(field,3,1,60,4200)[2].blind,false)
})

test('front and rear contacts identify the bumper even on a heavy hit',()=>{
  for(const sign of [-1,1]){
    const start={id:'ai1',d:100+sign*4.65,x:0,vel:40-sign*20,dx:0}
    const car={...start,d:start.d+start.vel*dt}
    const hit=createContacts(4200).step(dt,{dist:100,x:0,vel:40,dx:0},[car],[start])
    assert.equal(hit.event.kind,'重撞')
    assert.equal(hit.event.end,sign)
  }
})

test('spark meshes are bounded, fade out, and respect reduced motion and reset',()=>{
  const meshes=[]
  class Mesh {constructor(g,material){this.geometry=g;this.material=material}}
  const fx=createImpacts({world:{add:m=>meshes.push(m)},mesh:Mesh,shader:class {},
    geo:array=>({attributes:{position:{array,setXYZ(i,x,y,z){array.set([x,y,z],i*3)}}}})})
  const emit=()=>fx.emit({d:40,x:1,side:-1,end:1,strength:1,speed:45,time:1},
    (d,y,x)=>({x,y,z:-d,h:.2}))
  for(let i=0;i<24;i++)emit()
  fx.update(1.12,false)
  assert.equal(meshes.length,4)
  for(const m of meshes){
    const vertices=m.geometry.attributes.position.array
    assert.ok(m.visible&&vertices.every(Number.isFinite)&&vertices.some(v=>v!==0))
  }
  fx.update(3.21,false)
  assert.ok(meshes.every(m=>!m.visible))
  emit();fx.update(1.2,true)
  assert.ok(meshes.every(m=>!m.visible))
  emit();fx.reset()
  assert.ok(meshes.every(m=>!m.visible))
})
