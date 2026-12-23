import test from 'node:test'
import assert from 'node:assert/strict'
import {layout,ChallengeRun,raceGrade} from '../site/challenges.mjs'
import {course} from '../site/course.mjs'
import {linePlan} from '../site/guide.mjs'
import {districts} from '../site/landmarks.mjs'
import {Drivetrain} from '../site/drivetrain.mjs'

for(const key of ['lake','port','drift']){
  const track=course(key==='drift',key)
  test(key+' has separated, reachable stations with one mirrored line per lap',()=>{
    const plan=layout(key),mirror=layout(key,1)
    assert.ok(plan.length>=8)
    for(const [i,e] of plan.entries()){
      assert.ok(e.d>0&&e.d<track.L)
      assert.ok(!i||e.d-plan[i-1].d>90)
      assert.ok(Math.abs(e.x)+e.half<7.92)
      assert.equal(mirror[i].d,e.d)
      assert.ok(Math.abs(mirror[i].x+e.x)<1e-8)
      if(e.kind==='block'&&e.d<=3200&&key==='lake')assert.ok(Math.abs(e.x)>e.half+.86)
    }
    assert.ok(layout(key,0,false).every(e=>e.kind==='block'))
    if(key==='drift'){
      assert.ok(plan.every(e=>e.kind!=='block'))
      const slides=plan.filter(e=>e.kind==='slide')
      assert.ok(slides.length>=6)
      assert.deepEqual(slides.map(e=>Math.sign(track.sample(e.d).k)),[-1,1,-1,1,-1,1])
    }else{
      const start=new ChallengeRun(key,true,track.practice)
      assert.ok(start.next.d-track.practice>65,'clear run to the first event after starting S training')
      for(const e of plan.filter(e=>e.kind==='block')){
        assert.ok(track.bends.every(b=>Math.abs(b.apex-e.d)>40),'obstruction on apex at '+e.d)
      }
    }
    const {shade,tunnel}=districts(key)
    assert.equal(shade(0),0)
    assert.equal(shade((tunnel[0]+tunnel[1])/2),1)
    assert.equal(shade(track.L),0)
  })
  if(key!=='drift')for(const lap of [0,1])test(key+' line avoids barriers, hits gates and is continuous on lap '+(lap+1),()=>{
    const events=layout(key,lap),line=linePlan(track,{grip:100,brake:100},events)
    for(const [i,pt] of line.entries()){
      assert.ok(Math.abs(pt.x)<5.4)
      assert.ok(Number.isFinite(pt.speed)&&pt.speed>20&&pt.speed<=160)
      if(i){
        const lateral=Math.abs(pt.x-line[i-1].x)*Math.min(pt.speed,100)/4
        assert.ok(lateral<9.5,'recommended line at 360 km/h or the corner speed must be drivable')
      }
    }
    assert.equal(line[0].x,line.at(-1).x)
    assert.equal(line[0].speed,line.at(-1).speed)
    for(const e of events){
      const {x}=line[Math.round(e.d/4)]
      if(e.kind==='block')assert.ok(Math.abs(x-e.x)>e.half+1)
      else assert.ok(Math.abs(x-e.x)<e.half)
    }
  })
}

test('braking advice moves with grip and brake tuning',()=>{
  const track=course()
  const fast=linePlan(track,{grip:125,brake:150},[])
  const slow=linePlan(track,{grip:85,brake:65},[])
  assert.ok(fast[750].speed>slow[750].speed)
  assert.ok(fast[850].speed>slow[850].speed)
})

test('a stationary or repeated crossing cannot farm nitro',()=>{
  const r=new ChallengeRun('lake',true)
  const {d,x}=r.next
  assert.equal(r.cross(d,d,x,x,50,0,false),undefined)
  assert.equal(r.passed,0)
  const result=r.cross(d-1,d+1,x-3,x+3,50,0,false)
  assert.equal(result.amount,.18)
  assert.equal(r.cross(d-1,d+1,x,x,50,0,false),undefined)
  assert.equal(r.passed,1)
  assert.equal(r.cross(409,411,0,0,50,0,false),undefined)
  assert.equal(r.hits,0)
  assert.ok(Math.abs(r.cross(585,587,-3,-3,50,0,false).amount-.32)<1e-8)
  assert.equal(r.peak,2)
  r.scrape(.01,true)
  assert.equal(r.streak,0)
  r.begin(1)
  assert.equal(r.next.x,-x)
  assert.equal(r.passed,2)
})

test('drift and speed gates check speed, slip and contact at the crossing',()=>{
  const driftGate=layout('lake').find(e=>e.kind==='slide')
  const collect=(v,angle,hit,from=driftGate.d-1)=>{
    const r=new ChallengeRun('lake',true,from)
    const {d,x}=r.next
    return r.cross(d-1,d+1,x,x,v,angle,hit)
  }
  assert.ok(collect(30,11.99,false).miss)
  assert.ok(collect(30,15,true).miss)
  assert.ok(collect(0,25,false).miss)
  assert.equal(collect(35,12,false).amount,.32)
  assert.ok(collect(49.9,0,false,580).miss)
  assert.equal(collect(50,0,false,580).amount,.28)
})

test('barriers work with nitro disabled, reset a streak and are struck once per lap',()=>{
  const r=new ChallengeRun('port',false)
  const {d,x}=r.next
  const hit=r.cross(d-1,d+1,x,x,70,0,false)
  assert.ok(hit.force>.7&&hit.force<=1)
  assert.equal(r.hits,1)
  assert.equal(r.cross(d,d+1,x,x,70,0,false),undefined)
})

test('a clean run outperforms wall riding with the same raw time',()=>{
  const r=new ChallengeRun('lake',true)
  assert.equal(raceGrade(121,124,r,1),'S')
  r.scrape(18,true)
  assert.equal(raceGrade(121,124,r,1),'C')
})

test('the 300 to 360 km/h sprint fits down the centre with obstacles enabled',()=>{
  for(const id of [0,2,4]){
    const r=new ChallengeRun('lake',true),drive=new Drivetrain(id,{limit:300})
    let d=0,v=0
    while(d<3200 && v<100){
      v=drive.step(1/90,v,true,false,v>=300/3.6)
      r.cross(d,d+v/90,0,0,v,0,false)
      d+=v/90
      if(v===0)break
    }
    assert.equal(v,100)
    assert.equal(r.hits,0)
  }
})
