import test from 'node:test'
import assert from 'node:assert/strict'
import {course} from '../site/course.mjs'
import {linePlan} from '../site/guide.mjs'
import {ChallengeRun} from '../site/challenges.mjs'
import {RaceClock,validTrace} from '../site/session.mjs'
import {cars,Drivetrain} from '../site/drivetrain.mjs'
import {cornering} from '../site/handling.mjs'
import {BodyFeedback} from '../site/feedback.mjs'

// Sample the guide as a reference, including on the drift circuit where it
// isn't displayed. The driver can only hold/release keys every 100 ms.
function buttons(line,route,gate,dist,x,speed,dx,bend,hold){
  const drift=route.key==='drift'
  const point=d=>line[Math.round((line.length-1)*(d%route.L)/route.L)]
  const target=point(dist).speed
  // Aim slightly ahead, damp sideways motion and steer against cornering wash.
  const aim=point(dist+speed*.34).x
  const demand=(aim-x)*3.5-dx*.43+bend*speed*speed*(drift?.123:.194)
  const slide=(drift||hold>0) && gate?.kind==='slide' && gate.d-dist<speed*(hold||.29)
  // A powered slide follows the turn, including when lap two mirrors the gate.
  const turn=slide?Math.sign(hold?route.sample(gate.d).k:gate.x):Math.abs(demand)>3?Math.sign(demand):0
  const power=hold>0&&slide
  return {turn,slide,gas:power||speed<target,brake:!power&&speed>target+1}
}

function driveRoute(id,key,nitro,hold=0,angle){
  const drift=key==='drift',route=course(drift,key),{L,sample}=route
  const drive=new Drivetrain(id,{nitro,angle},drift)
  const run=new ChallengeRun(key,drive.tune.nitro)
  const body=new BodyFeedback(),race=drift?null:new RaceClock(route,3)
  const dt=1/90
  let line=linePlan(route,drive.tune,run.events)
  let dist=0,laps=0,speed=0,x=0,tyres={steer:0,slip:0,dx:0}
  let input,braked=false,slides=0,ticks=0
  const limit=(drift?90:720)*90
  for(;ticks<limit&&!race?.finished;ticks++){
    const curve=sample(dist).k
    const bend=drift?curve:(sample(dist-7).k+2*curve+sample(dist+7).k)/4
    if(ticks%9===0)input=buttons(line,route,run.next,dist,x,speed,tyres.dx,bend,hold)
    const {turn,slide,gas,brake}=input
    braked||=brake
    tyres=cornering(dt,id,drive.tune,drift,speed,bend,turn,slide,brake,gas,tyres.steer,tyres.slip,tyres.dx,tyres.recovery)
    speed=drive.step(dt,speed,gas,brake,false,tyres.loss,tyres.load)
    body.step(dt,speed,tyres.steer,brake,false,drive.accel)
    const previous=x
    x+=tyres.dx*dt

    // Match race.js's contact boundaries. Fail on the first impact rather
    // than allowing a wall to steer the car through an otherwise impassable turn.
    if(Math.abs(x)>6.68){
      const hit=body.collide(dt,speed,tyres.dx,Math.sign(x))
      run.scrape(dt,hit.strength>0)
      assert.fail('rail contact on lap '+(laps+1)+' at '+Math.round(dist)+' m')
    }
    const step=speed*dt*(1-.08*Math.abs(tyres.steer))/(1-curve*x)
    const crossing=run.cross(dist,dist+step,previous,x,speed,tyres.angle,body.contact>0)
    if(crossing?.force){
      body.obstruction(crossing.force,crossing.side)
      assert.fail('barrier on lap '+(laps+1)+' at '+crossing.e.d+' m')
    }
    if(crossing?.e.kind==='slide'){
      if(hold){
        const where=key+' / '+id+' / lap '+(laps+1)+' / '+crossing.e.d+' m / '+hold+' s'
        assert.ok(crossing.amount,where+' missed')
        assert.ok(tyres.angle>=(angle?45:30),where+' insufficient angle')
        assert.equal(Math.sign(tyres.slip),Math.sign(curve),where+' wrong direction')
        assert.ok(Math.abs(x)<5,where+' too near the rail')
      }
      if(crossing.amount)slides++
    }

    if(race){
      race.advance(step,dt)
      dist=race.dist
    }else dist+=step
    if(race?race.completed>laps:dist>=L){
      if(drift)dist-=L
      laps++
      if(!race?.finished){
        run.begin(laps)
        line=linePlan(route,drive.tune,run.events)
      }
    }
  }
  assert.equal(run.hits,0)
  if(hold)assert.ok(slides>=2*run.events.filter(e=>e.kind==='slide').length,'cover both lap layouts')
  if(nitro)assert.ok(run.passed>0)
  else{
    assert.ok(run.events.length>0 && run.events.every(e=>e.kind==='block'))
    assert.equal(run.passed,0)
  }
  if(drift){
    assert.equal(ticks,90*90)
    assert.ok(laps>=1)
    assert.ok(slides>0,'pass a drift gate while sliding')
  }else{
    assert.ok(braked)
    assert.ok(race.finished,'finish all three laps within the time budget')
    assert.equal(laps,3)
    assert.equal(race.splits.length,3*route.check.length)
    assert.ok(validTrace(race.trace,3*L,race.elapsed))
  }
}

for(const key of ['lake','port','drift'])test(key+' — powered drifts clear every purple gate on both layouts',()=>{
  for(const id of [0,2,4]){
    for(const hold of [.36,.48,.60])driveRoute(id,key,true,hold)
    driveRoute(id,key,true,.50,55)
  }
})

for(const id of [0,2,4])for(const key of ['lake','port','drift']){
  for(const nitro of key==='drift'?[true]:[true,false]){
    const label=key+' / '+cars[id].name+' / nitro gates '+(nitro?'on':'off')
    test(label+' — clean run from rest with digital controls',()=>driveRoute(id,key,nitro))
  }
}
