import test from 'node:test'
import assert from 'node:assert/strict'
import {createHighlights, replayFrame, shotCamera} from '../site/highlights.mjs'

function record(seconds,events=false){
  const recorder=createHighlights(seconds*50)
  for(let i=0;i<=90*seconds;i++){
    const t=i/90, d=t*50, finished=i===90*seconds
    if(events&&i===40*90-1)recorder.impact({time:t,d,x:2,side:1,end:0})
    if(!recorder.due(t)&&!finished)continue
    const player={d,x:t/60,boosting:events&&t>=17&&t<19,angle:events&&t>=26&&t<28?22:0}
    const other=events?d+8-t:d-110
    recorder.sample(t,player,[{d:other,progress:other,x:2,finished}],finished)
  }
  return recorder.finish()
}
const total=shots=>shots.reduce((sum,s)=>sum+s.duration,0)

test('race reel prioritises sustained passes, boost, slide and impact in race order',()=>{
  const shots=record(60,true)
  assert.deepEqual(shots.map(s=>s.kind),['grid','pass','boost','drift','hit','finish'])
  assert.equal(shots[4].frames.filter(f=>f.hit).length,1)
  assert.ok(total(shots)>=15&&total(shots)<=25)
  for(let i=1;i<shots.length;i++){
    assert.ok(shots[i-1].end<=shots[i].start)
    assert.notEqual(shots[i-1].view,shots[i].view)
  }
  const before=structuredClone(shots)
  const sample=replayFrame(shots,.11)
  assert.ok(Math.abs(sample.player.d-5.5)<1e-6)
  assert.ok(Math.abs(sample.field[0].d-13.39)<1e-6)
  sample.player.x=-1
  sample.field[0].x=50
  assert.deepEqual(shots,before)
})

test('last corner slows down and the last frame holds the actual finish pose',()=>{
  const shots=record(90),time=total(shots)
  const slow=replayFrame(shots,time-1.6)
  assert.ok(Math.abs(slow.t-89.6)<1e-6)
  const done=replayFrame(shots,time-.2)
  assert.equal(done.t,90)
  assert.equal(done.player.d,4500)
  assert.equal(done.field[0].finished,true)
  assert.deepEqual(replayFrame(shots,time+1),done)
})

test('no action still gives varied cuts with bounded samples over a long race',()=>{
  assert.deepEqual(record(4),[])
  const shots=record(1800)
  assert.equal(shots.length,6)
  assert.equal(new Set(shots.map(s=>s.view)).size,6)
  assert.ok(shots.every(s=>s.frames.length<=122))
  assert.ok(Math.abs(total(shots)-23.4)<1e-6)
})

test('a brief rank flicker and a pass interrupted by a collision are not wins',()=>{
  const recorder=createHighlights(3600)
  for(let i=0;i<=1800;i++){
    const d=i*2,t=i/30
    if(i===453)recorder.impact({time:t})
    const ahead=i<240||(i>=244&&i<450)
    recorder.sample(t,{d,x:0},[{d,progress:d+(ahead?1:-1)}],i===1800)
  }
  assert.ok(!recorder.finish().some(s=>s.kind==='pass'))
})

test('replay lens stays below the tunnel and reduced motion keeps a single chase view',()=>{
  const sample=(d,y,x)=>({d,x,y}), car={d:4250,x:-3}
  const lens=(view,reduced=false,covered=false)=>shotCamera(view,car,.5,sample,reduced,1,covered)
  assert.ok(lens('high',false,true).eye.y<6)
  assert.ok(lens('high').eye.y>8)
  assert.deepEqual(lens('finish',true),lens('high',true))
  for(const view of ['high','side','chase','nose','grid','finish']){
    const {eye,aim}=lens(view)
    assert.ok(Math.abs(eye.x)<7)
    assert.equal(aim.x,car.x)
    assert.ok(eye.d>4200)
  }
})
