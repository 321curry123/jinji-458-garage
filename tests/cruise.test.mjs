import test from 'node:test'
import assert from 'node:assert/strict'
import {createCruise} from '../site/cruise.mjs'
import {coachwork} from '../site/city-cars.mjs'
import {layout} from '../site/challenges.mjs'
import {course} from '../site/course.mjs'
import {locateLights} from '../site/night-lights.mjs'

const keys=['lake','port','central','crossing','bund']
function trip(key,speed,seconds,x=0){
 const route=course(false,key),road=createCruise(route,0,layout(key)),seen=new Set()
 let passes=0,opposing=0,d=0,lap=0,pool=0,brakes=0
 for(let frame=0;frame<seconds*90;frame++){
  const player={d,x,next:d+speed/90,vel:speed,dx:0}
  const {pass}=road.step(1/90,player)
  if(pass?.overtake)passes++
  else if(pass)opposing++
  assert.ok(player.next>=d && Number.isFinite(player.x) && Math.abs(player.x)<=6.68)
  d=player.next
  if(route.sprint&&d>=route.L)break
  if(d>=(lap+1)*route.L)road.layout(layout(key,++lap))
  pool=Math.max(pool,road.cars.length)
  for(const car of road.cars){
   seen.add(car.kind)
   if(car.braking)brakes++
   assert.ok(Math.abs(car.x)<6.68&&Number.isFinite(car.turn)&&car.vel>=0)
   if(route.sprint)assert.ok(car.d<=route.L+18)
  }
 }
 return {seen,passes,opposing,d,pool,brakes,lap}
}
test('city fleets stay on the local driving side and start outside the blind spot',()=>{
 for(const key of keys){
  const route=course(false,key)
  for(const start of [0,route.practice]){
   const road=createCruise(route,start,layout(key))
   assert.ok(road.cars.length>=2)
   for(const car of road.cars){
    assert.ok(Math.abs(car.d-start)>=55)
    if(!start&&car===road.cars[0])assert.equal(Math.sign(car.x),route.hk?-1:1)
   }
  }
 }
})
test('separate city fleets, overtakes, oncoming traffic, long-run and sprint continuity',()=>{
 const [lake,port,hk,crossing,bund]=keys.map(key=>trip(key,52,182))
 for(const run of [lake,port,hk,crossing,bund]){
  assert.ok(run.passes>3&&run.opposing>5)
  assert.ok(run.pool<22)
  assert.ok(run.brakes>0)
 }
 assert.ok(hk.passes>bund.passes&&bund.passes>lake.passes)
 assert.ok(hk.seen.has('taxi')&&hk.seen.has('bus')&&crossing.seen.has('bus'))
 assert.ok(!lake.seen.has('bus')&&lake.seen.has('coupe')&&bund.seen.has('saloon'))
 assert.ok(lake.lap>0&&hk.lap>1&&crossing.lap===0)
})
test('waiting at the roadside cannot accumulate an unbounded stream or score a pass',()=>{
 for(const key of ['central','bund','lake']){
  const run=trip(key,0,270,key==='central'?-4.7:4.7)
  assert.ok(run.pool<28)
  assert.equal(run.passes+run.opposing,0)
 }
})
test('closing on a bumper slows the player, changing lanes enables a clean overtake',()=>{
 const road=createCruise(course(false,'lake'),0,layout('lake'))
 const car=road.cars[0],near=car.d-4.95
 const p={d:near,next:near+.78,x:car.x,vel:70,dx:0}
 const {hit,pass}=road.step(1/90,p)
 assert.ok(hit&&p.vel<=car.vel&&p.next<near+.78&&!pass)
 const clear=createCruise(course(false,'lake'),0,layout('lake'))
 let count=0
 for(let d=0;d<170;d+=.5){
  const e=clear.step(1/90,{d,next:d+.5,x:0,vel:45,dx:0})
  if(e.pass?.overtake)count++
  assert.ok(!e.hit)
 }
 assert.equal(count,1)
})
test('street vehicle meshes have finite vertices, wheel hubs, lamps and valid indices',()=>{
 for(const kind of ['sedan','taxi','saloon','bus','coupe']){
  const {positions,indices,details,hubs}=coachwork(kind)
  assert.ok(positions.every(Number.isFinite)&&indices.every(i=>i<positions.length/3))
  assert.ok(details.includes(4)&&details.includes(5)&&hubs.some(v=>v>0))
  assert.equal(details.length,positions.length/3)
  assert.equal(hubs.length,details.length*2)
  for(const lamp of [4,5]){
   const lamps=details.flatMap((v,i)=>v===lamp?[i]:[])
   assert.ok(lamps.every(i=>hubs[2*i+1]===0),'lamps must not roll with wheels')
   assert.ok(lamps.some(i=>positions[3*i]>0)&&lamps.some(i=>positions[3*i]<0))
  }
  assert.ok(indices.length<12000)
 }
})
test('wet-road lighting reverses for oncoming vehicles and follows braking',()=>{
 const route=course(false,'lake')
 const lights={beams:{value:[]},rearLight:{value:[]},beamCount:{}}
 locateLights(lights,{rotation:{y:0},position:{x:0,z:0}},false,0,
  [{d:35,x:4.7,dir:1,turn:0,braking:true},{d:55,x:-4.7,dir:-1,turn:0}],route,0,true)
 assert.equal(lights.beamCount.value,3)
 assert.equal(lights.rearLight.value[1],1)
 assert.ok(lights.beams.value[6]>.99&&lights.beams.value[10]<-.99)
})
