import test from 'node:test'
import assert from 'node:assert/strict'
import {course,courseMap} from '../site/course.mjs'
import {layout,ChallengeRun} from '../site/challenges.mjs'
import {cars,Drivetrain} from '../site/drivetrain.mjs'
import {cornering} from '../site/handling.mjs'
import {linePlan} from '../site/guide.mjs'
import {RaceClock,validTrace} from '../site/session.mjs'
import {createRivals} from '../site/rivals.mjs'

const street=course(false,'bund'),waterfront=course(true,'bund')
const west=course(false,'xuhui')
const dt=1/90
const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)

test('North Bund free drive, time trial and race share a straight bridge approach',()=>{
  assert.equal(street.title,'北外滩·浦江暮色')
  assert.equal(street.banner,'NORTH BUND')
  assert.deepEqual(street.check,[1200,2400,3600,4800])
  assert.equal(street.practice,1330)
  assert.equal(street.sample(0).h,Math.PI/2)
  assert.ok(street.sample(0,0,8).z>street.sample(0).z)
  assert.ok(Math.abs(gap(street.sample(0),street.sample(400))-400)<1e-7)
  assert.ok(street.bends[0].advisory>=230)
  assert.ok(street.bends[1].entry>1640)
  for(let d=1450;d<=1640;d+=5)assert.ok(Math.abs(street.sample(d).k)<1e-6)
  assert.ok(layout(street.key).every(e=>e.d<street.practice||e.d>1750))
  assert.equal(course(false,'central').sh,undefined)
  assert.equal(course(false,'lake').key,'lake')
  assert.equal(course(true,'bundDrift'),waterfront)
  assert.equal(waterfront.key,'bundDrift')
  assert.equal(waterfront.title,'北外滩·滨江漂移')
  const turns=layout(waterfront.key).filter(e=>e.kind==='slide')
  assert.deepEqual(turns.map(e=>Math.sign(waterfront.sample(e.d).k)),[-1,1,-1,1,-1,1])
})

for(const track of [street,waterfront,west])test(track.key+' has a closed, clear 16 m road and matching map',()=>{
  const {p,L,sample,key}=track
  assert.equal(track.sh,true)
  assert.ok(!track.hk&&!track.sprint)
  const drift=track===waterfront
  const {points,project}=courseMap(drift,800,670,72,track.key)
  assert.deepEqual(points[0],project(p[0]))
  for(const offset of [-8,0,8])assert.deepEqual(sample(0,0,offset),sample(L,0,offset))
  let length=0
  for(const [i,v] of p.entries()){
    const next=p[(i+1)%p.length]
    length+=gap(v,next)
    assert.ok(Math.abs(v.k)*8<.55)
    assert.ok(Math.abs(v.k-next.k)<(drift?.009:.0015))
    const {x,y}=project(v)
    assert.ok(x>=71.99&&x<=728.01&&y>=71.99&&y<=598.01)
  }
  assert.ok(Math.abs(length-L)<(drift?.1:.02))
  // Allow for 8 m sampling error in addition to the two road half-widths.
  const centres=[]
  for(let d=0;d<L;d+=8)centres.push(sample(d))
  for(let i=0;i<centres.length;i++)for(let j=i+6;j<centres.length&&(j-i)*8<=L-48;j++)
    assert.ok(gap(centres[i],centres[j])>24,'overlap near '+8*i+' and '+8*j)
  for(const lap of [0,1]){
    const events=layout(key,lap)
    for(const [i,e] of events.entries()){
      assert.ok(e.d>0&&e.d<L&&(!i||e.d-events[i-1].d>90))
      assert.ok(Math.abs(e.x)+e.half<7.92)
      if(e.kind==='block')assert.ok(track.bends.every(b=>Math.abs(b.apex-e.d)>40))
    }
  }
})

// Use the same digital inputs as a player. Re-evaluate every 100 ms and
// step the game's steering, engine, barriers and lap clock at 90 Hz.
function drive(id,track,nitro){
  const drift=track===waterfront,{L,key,sample}=track
  const car=new Drivetrain(id,{nitro},drift),gates=new ChallengeRun(key,nitro)
  const clock=drift?null:new RaceClock(track,3)
  let line=linePlan(track,car.tune,gates.events)
  const point=d=>line[Math.round((line.length-1)*(d%L)/L)]
  let d=0,x=0,speed=0,turn=0,brake,gas,slide,laps=0,slides=0
  let tyres={steer:0,slip:0,dx:0}
  for(let tick=0;tick<(drift?90:480)*90&&!clock?.finished;tick++){
    const k=sample(d).k,bend=drift?k:(sample(d-7).k+2*k+sample(d+7).k)/4
    if(tick%9===0){
      const aim=(point(d+speed*.34).x-x)*3.5-tyres.dx*.43+bend*speed*speed*(drift?.123:.194)
      slide=drift&&gates.next?.kind==='slide'&&gates.next.d-d<speed*.48
      turn=slide?Math.sign(sample(gates.next.d).k):Math.abs(aim)>3?Math.sign(aim):0
      gas=slide||speed<point(d).speed
      brake=!slide&&speed>point(d).speed+1
    }
    tyres=cornering(dt,id,car.tune,drift,speed,bend,turn,slide,brake,gas,tyres.steer,tyres.slip,tyres.dx,tyres.recovery)
    speed=car.step(dt,speed,gas,brake,false,tyres.loss,tyres.load)
    const prev=x
    x+=tyres.dx*dt
    assert.ok(Math.abs(x)<6.68,'rail at '+Math.round(d))
    const step=speed*dt*(1-.08*Math.abs(tyres.steer))/(1-k*x)
    const hit=gates.cross(d,d+step,prev,x,speed,tyres.angle,false)
    if(hit?.e.kind==='slide'&&hit.amount)slides++
    if(clock){clock.advance(step,dt);d=clock.dist}
    else d+=step
    if(clock?clock.completed>laps:d>=L){
      if(drift)d-=L
      gates.begin(++laps)
      line=linePlan(track,car.tune,gates.events)
    }
  }
  assert.equal(gates.hits,0)
  if(drift)assert.ok(slides>=12,'clear all six drift gates on both layouts')
  else{
    assert.ok(clock.finished)
    assert.equal(clock.splits.length,12)
    assert.ok(validTrace(clock.trace,3*L,clock.elapsed))
  }
}

for(const id of Object.keys(cars).map(Number))test(cars[id].name+' completes Shanghai with both gate settings and the 90 s drift',()=>{
  drive(id,street,true)
  drive(id,street,false)
  drive(id,waterfront,true)
})

test('four-car North Bund grid can finish with the player stopped on pole',()=>{
  const rivals=createRivals({route:street,laps:1,eventsForLap:()=>layout('bund')})
  const player={id:'player',dist:0,x:0,vel:0,lap:1,completed:0,finished:false,elapsed:0,finishTime:null}
  for(let tick=0;tick<180*90;tick++){
    const field=rivals.step(dt,player)
    if(field.every(c=>c.finished))break
  }
  const results=rivals.snapshot()
  assert.equal(results.length,3)
  assert.ok(results.every(c=>c.finished&&c.progress===street.L))
})

test('West Bund is a distinct Shanghai river loop with its own approach',()=>{
  assert.ok(west.west && west.sh)
  assert.equal(west.L,5600)
  assert.notEqual(west.p,street.p)
  assert.equal(west.title,'徐汇滨江·滨江蓝调')
  assert.ok(west.practice>0&&west.practice<west.L)
  assert.ok(west.bends.some(b=>b.turn===1)&&west.bends.some(b=>b.turn===-1))
  assert.equal(course(true,'xuhui'),waterfront)
})
for(const id of Object.keys(cars).map(Number))test(cars[id].name+' clears the West Bund loop without clipping a rail',()=>{
  drive(id,west,true)
})
