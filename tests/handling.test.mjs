import test from 'node:test'
import assert from 'node:assert/strict'
import {Drivetrain, settings} from '../site/drivetrain.mjs'
import {cornering} from '../site/handling.mjs'
import {course} from '../site/course.mjs'

const dt=1/90
for(const id of [0,2,4]){
  for(const drift of [false,true])test('clean slide earns after recovery, car '+id+', drift='+drift,()=>{
    const drive=new Drivetrain(id,{},drift)
    drive.charge=.2
    let state={steer:0,slip:0,dx:0},x=0
    for(let i=0;i<140;i++){
      const handbrake=i<48
      state=cornering(dt,id,drive.tune,drift,32,0,+handbrake,handbrake,false,true,state.steer,state.slip,state.dx,state.recovery)
      x+=state.dx*dt
      drive.collect(dt,32,state.angle,handbrake,false)
      assert.ok(x>=0&&x<6.68)
      if(i===47){
        assert.ok(drive.pending>.06)
        assert.equal(drive.charge,.2)
      }
    }
    assert.ok(drive.charge>.27&&drive.charge<.6)
    assert.equal(drive.pending,0)
  })
  for(const drift of [false,true])test('handbrake bites, throttle holds, countersteer catches, car '+id+', drift='+drift,()=>{
    const tune=settings(id)
    const start={steer:0,slip:0,dx:0}
    function run(s,frames,turn,hand=true,gas=true,brake=false,speed=32){
      for(let i=0;i<frames;i++){
        s=cornering(dt,id,tune,drift,speed,0,turn,hand,brake,gas,s.steer,s.slip,s.dx,s.recovery)
      }
      return s
    }
    const entry=run(start,9,1)
    assert.ok(entry.angle>=12 && entry.dx>0,'initiate within 100 ms')
    assert.equal(run(start,9,-1).slip,-entry.slip)
    assert.ok(run(start,15,1).angle>run(start,15,1,true,false).angle)
    assert.ok(run(start,15,1).angle>run(start,15,1,true,true,true).angle)
    const peak=run(start,48,1)
    assert.ok(peak.angle>.9*tune.angle && peak.angle<=tune.angle)
    const counter=run(peak,12,-1,false),coast=run(peak,12,0,false,false)
    assert.ok(counter.angle<coast.angle && coast.angle<run(peak,12,1,false).angle)
    assert.ok(run(peak,32,0,false).angle<6)
    assert.equal(run(peak,40,1,false).recovery,0)
    assert.equal(run(start,15,0).angle,0)
    assert.equal(run(start,9,1,true,true,false,6).recovery,0)
    assert.equal(run(start,1,1).recovery,0)
  })
  test('both S sections can be driven on keyboard input, car '+id,()=>{
    const tune=settings(id),{sample}=course()
    let s={steer:0,slip:0,dx:0},x=0,turn=0
    const speed=42
    for(let i=0;i<8000;i++){
      const d=3200+i*dt*speed
      if(i%10===0){
        const next=sample(d+10).k*speed*speed
        const err=next*.194-x*2.7-s.dx*.55
        turn=Math.abs(err)>2.9?Math.sign(err):0
      }
      s=cornering(dt,id,tune,false,speed,sample(d).k,turn,false,false,true,s.steer,s.slip,s.dx)
      x+=s.dx*dt
      assert.ok(Math.abs(x)<4,'left the lane at '+Math.round(d)+' m')
    }
    const hold=(v)=>cornering(dt,id,tune,false,v,.0095,1,false,false,true,1,.09,0)
    assert.ok(hold(40).dx>0)
    assert.ok(hold(82).dx<0)
  })
}
test('wall contact, a tap, low speed or boost cancel fuel credit',()=>{
 for(const cause of ['hit','tap','slow','boost','disabled','nosteer']){
  const d=new Drivetrain(2,{nitro:cause!=='disabled'})
  d.charge=.4
  for(let i=0;i<60;i++){
    d.boosting=cause==='boost'&&i>45
    d.collect(dt,cause==='slow'?8:40,cause==='tap'&&i>12?0:28,cause!=='nosteer',cause==='hit'&&i>45)
  }
  for(let i=0;i<50;i++)d.collect(dt,40,0,false,false)
  assert.equal(d.charge,.4,cause)
 }
})

test('one drift has a 55% cap and never overfills the tank',()=>{
 const d=new Drivetrain(0)
 d.charge=0
 for(const expected of [.55,1]){
   for(let i=0;i<540;i++)d.collect(dt,50,30,true,false)
   for(let i=0;i<40;i++)d.collect(dt,50,0,false,false)
   assert.equal(d.charge,expected)
 }
})
