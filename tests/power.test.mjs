import test from 'node:test'
import assert from 'node:assert/strict'
import {cars,Drivetrain,engineTorque} from '../site/drivetrain.mjs'
import {sprint} from '../site/sprint.mjs'

function accelerate(id,hz,duration){
  let speed=0
  const drive=new Drivetrain(id)
  for(let t=0;t<hz*duration;t++)speed=drive.step(1/hz,speed,true,false,false)
  return speed*3.6
}

for(const id of [0,2,4]){
  const car=cars[id]
  test(car.name+' torque hits all samples without overshoot',()=>{
    const n=car.torque.length-1
    assert.equal(engineTorque(car,-1),car.torque[0])
    assert.equal(engineTorque(car,2),car.torque.at(-1))
    for(let j=0;j<n;j++){
      const a=car.torque[j],b=car.torque[j+1]
      assert.equal(engineTorque(car,j/n),a)
      for(let q=0;q<100;q++){
        const t=engineTorque(car,(j+q*.01)/n)
        assert.ok(t>=Math.min(a,b)-1e-12&&t<=Math.max(a,b)+1e-12)
      }
    }
    assert.ok(engineTorque(car,.75)>engineTorque(car,.25))
    assert.ok(engineTorque(car,.75)>engineTorque(car,1))
  })

  test(car.name+' standing start includes clutch take-up, gear cuts and drag',()=>{
    const d=new Drivetrain(id)
    let speed=0,first,peak=0,after,high
    const gears=[]
    for(let tick=0;tick<90*22;tick++){
      const gear=d.gear
      speed=d.step(1/90,speed,true,false,false)
      if(!tick)first=d.accel
      if(d.gear===1)peak=Math.max(peak,d.accel)
      if(d.gear>gear){
        gears.push(d.gear)
        assert.ok(d.cut>0)
        assert.ok(d.accel<peak*.18)
      }
      if(d.gear===2&&d.cut===0)after=d.accel
      if(tick===20*90)high=d.accel
      assert.ok(d.rpm>=.1&&d.rpm<=1)
    }
    assert.ok(first<peak*.6&&peak>6&&after>high*1.5)
    assert.deepEqual(gears,car.gears.slice(1).map((_,i)=>i+2))
    assert.ok(Math.abs(accelerate(id,90,12)-accelerate(id,180,12))<1.2)
  })

  test(car.name+' staging builds revs without draining charge and braking cancels preload',()=>{
    const drive=new Drivetrain(id)
    for(let i=0;i<90;i++)drive.stage(1/90,true,false)
    assert.equal(drive.charge,1)
    assert.equal(drive.gear,1)
    assert.ok(Math.abs(drive.rpm-car.clutch)<.01)
    for(let i=0;i<90;i++)drive.stage(1/90,true,true)
    assert.ok(drive.throttle<.001&&drive.rpm<.12)
  })

  test(car.name+' a well timed manual shift cuts torque for less time',()=>{
    const normal=new Drivetrain(id,{manual:true})
    const clean=new Drivetrain(id,{manual:true})
    normal.shift(1,car.gears[0]*.81/3.6)
    clean.shift(1,car.gears[0]*.96/3.6)
    assert.equal(normal.perfect,0)
    assert.ok(clean.perfect>0)
    assert.ok(clean.cut<normal.cut)
    clean.reset()
    assert.equal(clean.perfect,0)
  })

  test(car.name+' grip spent cornering is unavailable for acceleration',()=>{
    const straight=new Drivetrain(id),bend=new Drivetrain(id)
    straight.stage(1,true,false);bend.stage(1,true,false)
    const a=straight.step(1/90,13,true,false,false)
    const b=bend.step(1/90,13,true,false,false,0,1)
    assert.ok(b<a)
  })

  test(car.name+' tuning preview is a repeatable standing-start simulation',()=>{
    const {trace,times,shifts}=sprint(id,{manual:true,nitro:true})
    assert.equal(shifts.length,car.gears.length-1)
    assert.equal(trace.length,181)
    assert.equal(trace[0][1],0)
    assert.equal(trace.at(-1)[1],accelerate(id,90,30))
    assert.ok(times[100]<times[200])
    assert.ok(times[400]>times[100])
    const detuned=sprint(id,{power:50})
    assert.ok(detuned.times[100]>times[100])
    assert.equal(sprint(id,{limit:150}).times[200],undefined)
  })
}

test('rotary boost builds with throttle, falls on lift and resets on restart',()=>{
  const d=new Drivetrain(4)
  let v=10
  for(let n=0;n<50;n++)v=d.step(1/90,v,true,false,false)
  const pressure=d.spool
  assert.ok(pressure>.25&&pressure<1)
  for(let n=0;n<30;n++)v=d.step(1/90,v,false,false,false)
  assert.ok(d.spool<pressure*.4)
  d.reset()
  assert.equal(d.spool,0)
})
