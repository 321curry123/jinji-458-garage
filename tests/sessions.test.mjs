import test from 'node:test'
import assert from 'node:assert/strict'
import {course,courseMap,PORT_LAP} from '../site/course.mjs'
import {lapCount,RaceClock,recordKey,formatTime,formatGap,validTrace} from '../site/session.mjs'

test('lap control defaults to three and rejects broken or out-of-range preferences',()=>{
  for(const value of [undefined,null,0,10,-2,'foo',2.14,'',NaN,Infinity])assert.equal(lapCount(value),3)
  for(let n=1;n<=9;n++)assert.equal(lapCount(String(n)),n)
})

test('PB storage keeps cars, route, lap count and setup classes separate',()=>{
  const keys=new Set()
  for(const id of [0,2,4])for(const route of ['lake','port'])for(let n=1;n<=9;n++)
    for(const tune of [false,true])keys.add(recordKey(id,route,n,tune))
  assert.equal(keys.size,3*2*9*2)
  assert.equal(recordKey(2,'drift',1,true),recordKey(2,'drift',5,true))
  assert.ok(!keys.has(recordKey(2,'drift',3,true)))
  assert.notEqual(recordKey(0,'lake',3,false),'jinji.458.tt.lake.3.v44')
})

test('the timing reference switches from the fastest lap to a saved full-run PB',()=>{
  const c=course(false,'port'),r=new RaceClock(c,3)
  assert.equal(r.pace(null),null)
  r.advance(c.L,100)
  r.advance(c.L/2,52)
  const slower=r.pace(null)
  assert.ok(Math.abs(slower.gap-2)<.001)
  assert.ok(Math.abs(slower.station-c.L*.52)<.1)
  r.advance(c.L/2,39)
  r.advance(c.L/2,41)
  // On lap two the first half took 52 s, even though the lap took 91 s.
  assert.ok(Math.abs(r.pace(null).gap+11)<.001)
  r.advance(c.L/2,54)
  assert.ok(validTrace(r.trace,c.L*3,r.elapsed))
  assert.ok(!validTrace(r.trace,c.L*2,r.elapsed))
  assert.ok(!validTrace([0,NaN,5],20,.005))
  assert.ok(!validTrace([0,502,501],20,.501))
  assert.ok(!validTrace(null,c.L*3,r.elapsed))
  const replay=new RaceClock(c,3)
  replay.advance(c.L+10,102)
  assert.ok(replay.pace(r.trace).gap>1.7)
  assert.ok(replay.pace(r.trace).station>c.L)
  assert.equal(formatGap(-.001),'0.00s')
  assert.equal(formatGap(.1),'+0.10s')
  assert.equal(formatGap(-.0145),'-0.01s')
})

test('harbour route closes, has a tight tunnel chicane and fits both views',()=>{
  const track=course(false,'port')
  const {L,sample,bends,check,p}=track
  assert.equal(PORT_LAP,4200)
  assert.deepEqual(check,[1050,2100,3150,4200])
  assert.ok(bends.filter(b=>b.advisory<=100).length>=5)
  assert.equal(bends.length,11)
  const tunnel=bends.filter(b=>b.apex>1300&&b.apex<1700)
  assert.deepEqual(tunnel.map(b=>b.turn),[1,-1,1])
  assert.deepEqual(sample(0),sample(L))
  assert.ok(Math.abs(sample(0).k)<1e-8)
  assert.notEqual(course(false),track)
  assert.equal(course(true,'port'),course(true))
  for(const [w,h,pad] of [[800,670,72],[320,210,22]]){
    const {project}=courseMap(false,w,h,pad,'port')
    for(const [i,v] of p.entries()){
      const next=p[(i+1)%p.length]
      assert.ok(Math.abs(Math.hypot(v.x-next.x,v.z-next.z)-L/p.length)<.002)
      assert.ok(Math.abs(v.k)*8<.25)
      const {x,y}=project(v)
      assert.ok(x>=pad-1e-7 && x<=w-pad+1e-7 && y>=pad-1e-7 && y<=h-pad+1e-7)
    }
  }
  // No short cuts or intersections between nonadjacent sections.
  for(let a=0;a<L;a+=8)for(let b=a+48;b<L&&b-a<L-48;b+=8){
    const v=sample(a),u=sample(b)
    assert.ok(Math.hypot(v.x-u.x,v.z-u.z)>32)
  }
})

test('checkpoint times are interpolated and overshoot belongs to the next lap',()=>{
  const race=new RaceClock(course(),2)
  race.advance(0,2)
  assert.equal(race.advance(2010,20.1),22)
  assert.equal(race.cp,1)
  race.advance(6000,60)
  assert.equal(race.lap,2)
  assert.equal(race.cp,0)
  assert.equal(race.dist,10)
  assert.ok(Math.abs(race.currentLapTime-.1)<1e-8)
  assert.deepEqual(race.times,[82])
  assert.equal(race.finished,false)
  race.advance(8000,80)
  assert.equal(race.finished,true)
  assert.equal(race.bestLap,80)
  assert.equal(race.elapsed,162)
  assert.equal(race.currentLapTime,80)
  assert.deepEqual(race.splits.map(formatTime),['00:22.00','00:42.00','01:02.00','01:22.00','01:42.00','02:02.00','02:22.00','02:42.00'])
  race.advance(100,5)
  assert.equal(race.elapsed,162)
})

for(const route of ['lake','port'])for(const laps of [1,3,9]){
  test(route+' time trial stops only at the end of lap '+laps,()=>{
    const c=course(false,route),r=new RaceClock(c,laps)
    const speed=64.231
    for(let i=0;!r.finished && i<110000;i++)r.advance(speed/75,1/75)
    assert.ok(r.finished)
    assert.equal(r.completed,laps)
    assert.equal(r.splits.length,4*laps)
    assert.ok(validTrace(r.trace,c.L*laps,r.elapsed))
    assert.equal(r.times.length,laps)
    assert.ok(Math.abs(r.elapsed-laps*c.L/speed)<1e-7)
    for(const time of r.times)assert.ok(Math.abs(time-c.L/speed)<1e-7)
  })
}
