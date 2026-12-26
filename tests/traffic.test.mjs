import test from 'node:test'
import assert from 'node:assert/strict'
import {createContacts} from '../site/traffic.mjs'
import {course} from '../site/course.mjs'
import {layout} from '../site/challenges.mjs'
import {cornering} from '../site/handling.mjs'
import {linePlan} from '../site/guide.mjs'
import {Drivetrain} from '../site/drivetrain.mjs'
import {createRivals} from '../site/rivals.mjs'
import {RaceClock} from '../site/session.mjs'

const dt = 1/90
const driver = Object.freeze({dist:100,x:0,dx:0,vel:40})
const rival = (d=104,vel=30) => ({id:'ai1',d,vel,x:0,dx:0})

for(const aiOnly of [false,true])test((aiOnly?'AI pair':'player and AI')+' cannot drive through a slower bumper',()=>{
  const solver=createContacts(4200)
  const lead=rival(6,20),tail={...rival(0,110),id:'ai2'}
  let impacts=0,closest=Infinity
  for(let i=0;i<90;i++){
    const starts=[{...lead},{...tail}]
    lead.d+=lead.vel*dt
    tail.d+=tail.vel*dt
    const requested=tail.d
    if(aiOnly)solver.step(dt,null,[lead,tail],starts)
    else {
      const hit=solver.step(dt,{...starts[1],dist:starts[1].d,motion:tail},[lead],starts)
      if(hit.event){impacts++;assert.equal(hit.event.kind,'重撞')}
      tail.d=hit.d;tail.vel=hit.vel
    }
    closest=Math.min(closest,lead.d-tail.d)
    assert.ok(tail.d>=starts[1].d && tail.d<=requested+1e-9)
    assert.ok(Math.abs(lead.d-starts[0].d-starts[0].vel*dt)<1e-8)
    // Keep driving into the leader after impact, including during cooldown.
    tail.vel+=.12
  }
  assert.ok(closest>=4.5599 && closest<4.57)
  assert.equal(impacts,aiOnly?0:1)
  assert.ok(lead.d>20 && tail.d>15)
})

test('a stopped queue cannot farm distance and a steered launch clears the bumper',()=>{
  const lead=rival(104.56,0),solver=createContacts(4200)
  const drive=new Drivetrain(0,{})
  let x=0,dist=100,vel=0,ty={steer:0,slip:0,dx:0}
  // Hold power in a stopped queue for one second. Turn out, keeping
  // the normal low-speed tyre response and the actual first gear.
  for(let i=0;i<450;i++){
    ty=cornering(dt,0,drive.tune,false,vel,0,i<90?0:1,false,false,true,ty.steer,ty.slip,ty.dx)
    const speed=drive.step(dt,vel,true,false,false,ty.loss,ty.load)
    const motion={d:dist+speed*dt,vel:speed,x:x+ty.dx*dt,...ty}
    const hit=solver.step(dt,{dist,x,vel,motion},[lead])
    assert.ok(hit.d>=dist && hit.d<=motion.d+1e-8)
    assert.ok(Math.abs(hit.x-motion.x)<=1.35*dt+1e-8)
    if(i<90)assert.ok(Math.abs(hit.d-100)<1e-8 && hit.x===0)
    dist=hit.d;x=hit.x;vel=hit.vel;ty.dx=hit.dx
  }
  assert.ok(x>2.5 && vel>5 && dist>102)
  assert.equal(lead.d,104.56)
})

test('a single long sweep catches a complete overrun, but leaves an open passing lane clear',()=>{
  for(const x of [0,2.12]){
    const car={...rival(106,0),x}
    const hit=createContacts(4200).step(.14,{...driver,vel:110},[car])
    if(x){
      assert.equal(hit.event,null)
      assert.equal(hit.vel,110)
      assert.ok(hit.d>car.d+4.56)
    }else{
      assert.equal(hit.event.kind,'重撞')
      assert.ok(Math.abs(hit.d-101.44)<1e-7)
      assert.equal(hit.vel,0)
    }
  }
})

test('four cars squeezed together along the rail keep their lanes, then release',()=>{
  for(const sign of [-1,1]){
    const solver=createContacts(4200)
    const cars=[0,1,2,3].map(i=>({...rival(0,40),id:'ai'+i,x:sign*(.38+i*2.1)}))
    for(let i=0;i<180;i++){
      const starts=cars.map(c=>({...c}))
      cars[0].dx=sign*(i<150?14:-3)
      for(const car of cars){
        car.d+=car.vel*dt
        car.x=Math.min(6.68,Math.max(-6.68,car.x+car.dx*dt))
      }
      solver.step(dt,null,cars,starts)
      for(const [j,c] of cars.entries()){
        assert.ok(Math.abs(c.x)<=6.680001)
        assert.ok(Math.abs(c.x-starts[j].x)<.04)
        if(j)assert.ok(sign*(c.x-cars[j-1].x)>=2.099)
      }
    }
    assert.ok(cars[0].x*sign<-.5)
  }
})

test('curved lanes, drift yaw and the shorter RX-7 change bumper clearance',()=>{
  const hit=(id,k=0)=>createContacts(4200,()=>({k})).step(dt,
    {...driver,carId:id,x:5},[{...rival(105.15,0),x:5}])
  assert.equal(hit(0).event,null)
  assert.equal(hit(0,.014).event.kind,'重撞')
  assert.equal(hit(0,-.014).event,null)
  const cut=(carId,angle)=>createContacts(4200).step(dt,
    {...driver,dx:2,carId,slip:angle?1:0,angle,steer:.8},[{...rival(101,40),x:2.8}])
  assert.equal(cut(0,0).event,null)
  assert.equal(cut(0,25).event.kind,'侧擦')
  assert.equal(cut(2,25).event.kind,'侧擦')
  assert.equal(cut(4,25).event,null)
  const approach=carId=>createContacts(4200).step(dt,{...driver,carId},[rival(104.7,0)])
  assert.ok(approach(2).d<approach(0).d)
  assert.equal(approach(4).event,null)
})

test('a lapped car can block the finish line without awarding distance, a finished one cannot',()=>{
  const solver=createContacts(4200),car=rival(4.3,0)
  const clock=new RaceClock(course(false,'port'),2)
  clock.advance(8399.7,200)
  const step=()=>{
    const {dist,completed}=clock
    const hit=solver.step(dt,{...driver,dist,completed},[car])
    clock.advance(hit.d-dist,dt)
    return hit
  }
  assert.equal(step().event.kind,'重撞')
  assert.equal(clock.completed,1)
  assert.equal(car.d,4.3)
  assert.equal(clock.finished,false)
  car.finished=true
  assert.equal(step().event,null)
  assert.equal(clock.completed,2)
  assert.equal(clock.finished,true)
  assert.ok(clock.elapsed>200+dt && clock.elapsed<200+2*dt)
})

test('bumper contact penalizes the closing car, scales with speed and never moves a station',()=>{
  const hit = (d,v) => {
    const c=rival(d,v)
    const response=createContacts(4200).step(dt,driver,[c])
    assert.equal(c.d,d)
    assert.ok(c.vel>=0 && c.vel<=v)
    return {...response,rivalLoss:v-c.vel}
  }
  const front=hit(104,30),behind=hit(96,50),heavy=hit(104,0)
  assert.equal(front.event.kind,'追尾')
  assert.equal(behind.event.kind,'后方撞击')
  assert.equal(heavy.event.kind,'重撞')
  assert.ok(front.loss>behind.loss && front.loss>front.rivalLoss)
  assert.ok(behind.rivalLoss>behind.loss)
  // A stationary bumper blocks the remaining travel. Retaining half the
  // closing speed here used to drive the following car through it.
  assert.ok(heavy.loss>front.loss)
  assert.equal(heavy.vel,0)
  assert.equal(heavy.d,driver.dist)
  assert.ok(front.vel>0 && front.vel<=30)
  assert.equal(hit(104,48).event,null,'an opening gap is not a rear-end strike')
})

test('mirrored sides separate, respect the rail and latch until the bodies clear',()=>{
  for(const sign of [-1,1]){
    const contacts=createContacts(4200)
    const p={...driver,dx:sign*5}
    const c={...rival(100,40),x:sign*2}
    const first=contacts.step(dt,p,[c])
    assert.equal(first.event.kind,'侧擦')
    assert.equal(first.event.side,sign)
    assert.ok(first.push*sign<0 && c.dx*sign>0 && first.loss>0)
    for(let i=0;i<100;i++){
      const response=contacts.step(dt,p,[c])
      assert.equal(response.event,null)
      assert.equal(response.loss,0)
    }
    c.d=108
    contacts.step(dt,p,[c])
    c.d=100
    c.x=sign*2
    c.dx=0
    assert.ok(contacts.step(dt,p,[c]).event)
    contacts.reset()
    const pinned={...p,x:-sign*6.68,dx:0}
    const neighbour={...c,x:-sign*4.68,dx:-sign*5}
    const hit=contacts.step(dt,pinned,[neighbour])
    assert.equal(hit.push,0)
    assert.equal(hit.x,pinned.x)
    assert.ok(neighbour.dx*sign>=0 && Math.abs(neighbour.x-hit.x)>=2.0999)
  }
})

for(const key of ['lake','port'])test(key+': sustained cut-in cannot cross the passing AI, including after restart',()=>{
  const route=course(false,key)
  // The original side-by-side encounter at 5 s is now the casual setup.
  const rivals=createRivals({route,laps:2,difficulty:'casual',eventsForLap:()=>layout(key,0)})
  const drive=new Drivetrain(0,{})
  for(let attempt=0;attempt<2;attempt++){
    rivals.reset()
    drive.reset()
    for(let i=0;i<270;i++)drive.stage(dt,true,false)
    let ty={dx:0,steer:0,slip:0},x=0,dist=0,vel=0
    const strikes=[]
    let closest=Infinity,passed=false
    for(let i=0;i<585;i++){
      const player={x,dist,vel,dx:ty.dx,completed:0}
      const k=route.sample(dist).k
      const bend=(route.sample(dist-7).k+2*k+route.sample(dist+7).k)/4
      const turn=i>=450 && i<513 ? -1 : 0
      ty=cornering(dt,0,drive.tune,false,vel,bend,turn,false,false,true,ty.steer,ty.slip,ty.dx)
      vel=drive.step(dt,vel,true,false,false,ty.loss,ty.load)
      x+=ty.dx*dt
      dist+=vel*dt*(1-.08*Math.abs(ty.steer))/(1-k*x)
      player.motion={x,d:dist,vel,...ty}
      const snap=rivals.step(dt,player,hit=>{
        if(hit.event){
          strikes.push(hit.event)
          assert.ok(hit.loss>0 && hit.push>0)
        }
        assert.ok(hit.d>=player.dist && hit.d<=dist+1e-8)
        x=hit.x;dist=hit.d;vel=hit.vel;ty.dx=hit.dx
      })
      assert.ok(Math.abs(x-player.x)<.18 && Math.abs(x)<=6.68)
      const purple=snap[2]
      if(Math.abs(purple.d-dist)<4){
        closest=Math.min(closest,x-purple.x)
        if(purple.d>dist+2)passed=true
      }
      assert.ok(snap.every(c=>c.completed===0 && c.progress===c.d))
    }
    assert.ok(closest>=1.96 && closest<2.5,'signed clearance '+closest)
    assert.ok(passed,'the rival emerges ahead after the contact')
    assert.deepEqual(strikes.map(c=>[c.kind,c.side]),[['侧擦',-1]])
  }
})

test('contact wraps at the seam, ignores finishers and resets cleanly',()=>{
  const contacts=createContacts(4200)
  const car=rival(8402)
  const p={...driver,dist:4199}
  assert.equal(contacts.step(dt,p,[car]).event.kind,'追尾')
  assert.equal(contacts.step(dt,p,[{...car,finished:true}]).event,null)
  assert.equal(contacts.step(dt,{...p,finished:true},[car]),null)
  assert.equal(contacts.step(dt,p,[rival(4208)]).event,null)
  contacts.reset()
  assert.equal(contacts.step(dt,p,[car]).event.kind,'追尾')
  assert.equal(car.d,8402)
  assert.equal(p.dist,4199)
})

// Replay the same 458 guide inputs at each level. Continue timing
// unfinished AI after the player's flag to compare all three lap times.
function lap(key,difficulty,speedCap=90,nitro=true,tune={},events=layout(key,0,nitro)){
  const route=course(false,key)
  const blocks=events.filter(e=>e.kind==='block')
  const playerTune={...tune,nitro}
  const rivals=createRivals({route,laps:1,difficulty,playerTune,eventsForLap:()=>events})
  const car=new Drivetrain(0,playerTune),clock=new RaceClock(route,1)
  const boost=new Set()
  const line=linePlan(route,car.tune,events)
  const at=d=>line[Math.round((d%route.L)/route.L*(line.length-1))]
  let snap=rivals.snapshot(),ty={steer:0,slip:0,dx:0},vel=0,x=0,turn,gas,brake
  let passed=false,cleared=0
  for(let i=0;i<90*220;i++){
    const {dist,completed,finished,elapsed}=clock
    const prev=snap
    const player={dist,completed,finished,finishTime:elapsed,x,dx:ty.dx,vel}
    if(!finished){
      const curve=route.sample(dist).k
      const bend=(route.sample(dist-7).k+2*curve+route.sample(dist+7).k)/4
      if(i%9===0){
        const demand=(at(dist+vel*.34).x-x)*3.5-ty.dx*.43+bend*vel*vel*.194
        const target=Math.min(at(dist).speed,speedCap)
        turn=Math.abs(demand)>3?Math.sign(demand):0
        gas=vel<target
        brake=vel>target+1
      }
      ty=cornering(dt,0,car.tune,false,vel,bend,turn,false,brake,gas,ty.steer,ty.slip,ty.dx)
      vel=car.step(dt,vel,gas,brake,false,ty.loss,ty.load)
      x+=ty.dx*dt
      const travel=vel*dt*(1-.08*Math.abs(ty.steer))/(1-curve*x)
      player.motion={d:dist+travel,x,vel,...ty}
      snap=rivals.step(dt,player,()=>assert.fail('contact on a clean guided lap'))
      clock.advance(travel,dt)
      if(i<90*10 && snap.some(c=>c.d>clock.dist+4.5))passed=true
    }else snap=rivals.step(dt,player)
    for(const [j,c] of snap.entries()){
      const p=prev[j]
      if(c.boosting)boost.add(c.name)
      if(p.finished)continue
      for(const other of snap.slice(0,j)){
        if(other.finished)continue
        const gap=Math.abs(c.d-other.d)%route.L
        assert.ok(Math.min(gap,route.L-gap)>=4.5||Math.abs(c.x-other.x)>=2.1,'AI body overlap')
      }
      assert.ok(Math.abs(c.x)<6.68)
      assert.ok(c.d>=p.d && c.d-p.d<1.5,'no artificial catch-up')
      assert.ok(Math.abs(c.x-p.x)<.17,'no sideways teleport')
      for(const e of blocks){
        if(p.d>=e.d || c.d<e.d)continue
        const lane=p.x+(c.x-p.x)*(e.d-p.d)/(c.d-p.d)
        assert.ok(Math.abs(lane-e.x)>=e.half+.86,key+' '+c.id+' at '+e.d)
        cleared++
      }
    }
    if(clock.finished && snap.every(c=>c.finished))break
  }
  assert.ok(clock.finished && snap.every(c=>c.finished))
  assert.equal(cleared,blocks.length*3)
  const times=snap.map(c=>c.finishTime)
  if(difficulty==='legend')assert.ok(times[0]<times[1] && times[1]<times[2])
  else assert.ok(times[2]<times[1] && times[1]<times[0])
  return {times,passed,player:clock.elapsed,boost}
}

// The stock driver is overtaken earlier now. Keep the original speed caps
// for a clean pass and check the whole race, including lapped traffic.
for(const speed of [44,45])test('lake: clear a stock 458 capped at '+speed+' m/s',()=>{
  for(const level of ['casual','standard','expert','master','legend']){
    const {times,player,passed}=lap('lake',level,speed)
    assert.equal(passed,true)
    assert.ok(times.every(t=>t<player))
  }
})

// Recorded before the difficulty change, with the same 90 Hz driver above.
const previous = {
  lake: {standard:[144.257528,140.015943,136.320814],expert:[132.979320,129.348239,125.995019]},
  port: {standard:[103.339547,100.383305,96.962633],expert:[95.752073,92.480717,89.572999]}
}
// The former drift gates were plain steering targets. Replay those exact
// targets for the historical timing check. Neither tier fires nitro.
const oldAims = {
  lake: [[4990,-2.7],[6265,-2.8],[6670,-2.75]],
  port: [[1040,-2.6],[2180,-2.9],[2715,-2.8],[3360,-2.7]]
}
for(const key of ['lake','port'])test(key+': original pace on the previous driving line',()=>{
  const events=layout(key).filter(e=>e.kind!=='slide')
    .concat(oldAims[key].map(([d,x])=>({d,x}))).sort((a,b)=>a.d-b.d)
  for(const [tier,baseline] of [['casual','standard'],['standard','expert']]){
    const {times}=lap(key,tier,90,true,{},events)
    times.forEach((t,i)=>assert.ok(Math.abs(t-previous[key][baseline][i])<.001))
  }
})

// Timings for the same controls on the new, wider drift approaches.
const driftLineTimes = {
  lake: {casual:[144.347964,140.128889,136.417367],standard:[133.086447,129.446130,126.077463]},
  port: {casual:[103.567617,100.587964,97.166263],standard:[95.950503,92.681395,89.770308]}
}
for(const key of ['lake','port'])test(key+': all three AI gain pace on each level and clear every barrier',()=>{
  const casual=lap(key,'casual'),standard=lap(key),expert=lap(key,'expert')
  assert.equal(casual.player,standard.player)
  assert.equal(standard.player,expert.player)
  assert.equal(casual.passed,true)
  assert.equal(standard.passed,true)
  assert.equal(expert.passed,true)
  const master=lap(key,'master'),legend=lap(key,'legend')
  for(const next of [master,legend]){
    assert.equal(next.player,expert.player)
    assert.ok(next.passed)
  }
  assert.equal(master.boost.size,0)
  assert.deepEqual(legend.boost,new Set(['NEON 17','NEON 23','NEON 31']))
  // A stock Legend grid beats the fastest Master on the default race.
  assert.ok(Math.max(...legend.times)<Math.min(...master.times))
  for(let i=0;i<3;i++){
    assert.ok(Math.abs(casual.times[i]-driftLineTimes[key].casual[i])<.001)
    assert.ok(Math.abs(standard.times[i]-driftLineTimes[key].standard[i])<.001)
    assert.ok(expert.times[i]<standard.times[i]-(key==='lake'?7:4.5))
    assert.ok(master.times[i]<expert.times[i]-1.5)
    assert.ok(legend.times[2-i]<master.times[i]-2.5)
  }
})

for(const key of ['lake','port'])for(const nitro of [true,false]){
  test(key+': identical cars show skill gains with nitro='+nitro,()=>{
    // Give every driver the exact Expert setup, including the player.
    const tune={power:185,limit:400,grip:150,brake:145}
    const [expert,master,legend]=['expert','master','legend'].map(level=>lap(key,level,tune.limit/3.6,nitro,tune))
    assert.equal(legend.player,expert.player)
    assert.equal(master.player,expert.player)
    assert.equal(legend.boost.size,nitro?3:0)
    const best=Math.min(...master.times)
    assert.ok(Math.max(...legend.times)<best-10)
    for(let i=0;i<3;i++)assert.ok(master.times[i]<expert.times[i]-1.5)
  })
  if(!nitro)test(key+': stock Legend passes the guide driver without nitro or contact',()=>{
    const stock=lap(key,'legend',90,false)
    assert.equal(stock.boost.size,0)
    assert.ok(stock.times.every(t=>t<stock.player-15))
  })
}
