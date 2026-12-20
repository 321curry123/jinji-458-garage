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
      state=cornering(dt,id,drive.tune,drift,32,0,+handbrake,handbrake,false,true,state.steer,state.slip,state.dx)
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
