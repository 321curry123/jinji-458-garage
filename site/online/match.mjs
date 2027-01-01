import {course} from '../course.mjs?v=107'
import {RIVALS} from '../rivals.mjs?v=107'
import {Drivetrain} from '../drivetrain.mjs?v=67'
import {RaceClock} from '../session.mjs?v=67'
import {ChallengeRun} from '../challenges.mjs?v=107'
import {BodyFeedback} from '../feedback.mjs?v=67'
import {createContacts} from '../traffic.mjs?v=78'
import {STEP, HZ, INPUT_TTL, controls, pack, validInput, validRules, validFrame, compare, isSlot, int} from './protocol.mjs?v=69'
import {pilots,propose} from './driver.mjs?v=107'

const grid=[{id:'player',x:0,back:0},...RIVALS]
const AI_GRACE_TICKS=2.5*HZ
// Host-only, full precision. A wire frame loses engine and collision history.
// Never hydrate a prototype, a tuning object or an arbitrary property from storage.
const fields={
  car:'x d vel dx steer slip angle lean recovery finished finishTime ack auto assisted lastHit',
  drive:'gear rpm burn accel spool throttle perfect cutDuration cut charge boosting cooldown stable pending slideTime',
  body:'side time kick contact scrape burnTime boost roll pitch',
  gates:'scraping hits passed peak streak index',
  clock:'completed cp dist elapsed finished'
}
const parts=Object.entries(fields).map(([name,list])=>[name,list.split(' ')])
function checkpoint(c) {
  const data={times:c.clock.times.slice(),splits:c.clock.splits.slice(),traceLength:c.clock.trace.length}
  for(const [name,keys] of parts) {
    const src=name==='car'?c:c[name]
    data[name]=keys.map(key=>src[key]===-Infinity?null:src[key])
  }
  return data
}
function hydrate(c,data) {
  for(const [name,keys] of parts) {
    const obj=name==='car'?c:c[name]
    for(const [i,key] of keys.entries()) {
      const v=data[name][i]
      if(v===null && key==='lastHit')obj[key]=-Infinity
      else if(v===null && key==='finishTime')obj[key]=null
      else if(typeof obj[key]==='boolean'?typeof v==='boolean':Number.isFinite(v))obj[key]=v
      else throw Error('Invalid checkpoint field')
    }
  }
  if(!int(data.traceLength,1,7201) || !int(c.gates.index,0,c.gates.events.length) ||
    ![data.splits,data.times].every(a=>Array.isArray(a)&&a.length<=36&&a.every(Number.isFinite)))
    throw Error('Invalid checkpoint history')
  c.clock.splits=data.splits.slice()
  c.clock.times=data.times.slice()
  // No PB ghost or trace comparison runs online. Only the next trace sample
  // index matters for RaceClock.advance. Lap and split times stay exact.
  c.clock.trace.length=data.traceLength
}
export function startingGrid() {
  return grid.map(({id,x,back},slot)=>({
    id,slot,x,gridX:x,d:-back,progress:-back,vel:0,dx:0,steer:0,slip:0,angle:0,lean:0,recovery:0,
    finished:false,finishTime:null,ack:0,mask:0
  }))
}

// One fixed-step referee. Never consume positions, clocks or results from
// guests. Loading, background hold and transport retries live outside here.
export function createMatch(rules,humans,round,notify=()=>{},saved=null) {
  if(!validRules(rules)||humans.length!==4 || !humans[0])throw Error('Invalid race setup')
  const route=course(false,rules.route), distance=route.L*rules.laps
  // A disconnected or background driver keeps their seat. Only a release
  // from the room service removes a contender, never a temporary AI takeover.
  const contenders=humans.slice()
  const pilot=pilots(route,rules.level)
  const cars=startingGrid().map(c=>{
    const clock=new RaceClock(route,rules.laps)
    clock.dist=c.d
    return {...c,clock,human:humans[c.slot],auto:!humans[c.slot],assisted:false,
      body:new BodyFeedback(),drive:new Drivetrain(0),gates:new ChallengeRun(route.key,true),
      lastInput:-Infinity,validAfter:-3*HZ,lastHit:-Infinity}
  })
  let tick=-3*HZ,serial=0,result=null
  let limit=360*rules.laps
  const cue=(car,kind,data={})=>{
    if(car.human)notify(car.slot,{id:++serial,tick,kind,...data})
  }
  function impact(c,side,strength,end) {
    c.body.obstruction(strength*.55,side)
    c.drive.resetSlide()
    if(tick-c.lastHit<.48*HZ)return
    c.lastHit=tick
    const label=strength>=.8?'重撞':end===1?'追尾':end===-1?'后方撞击':'侧擦'
    cue(c,'impact',{label,side,strength,end})
  }
  const touching=new Set()
  const contacts=createContacts(route.L,route.sample,(a,b,side,strength,end)=>{
    impact(a,side,strength,end)
    impact(b,-side,strength,-end)
  },touching)
  function input(slot,m) {
    if(!isSlot(slot)||!validInput(m)||m.round!==round)return false
    const c=cars[slot]
    if(c.auto||c.finished||m.seq<=c.ack||m.tick<c.validAfter||
       m.tick<tick-54||m.tick>tick+12)return false
    c.ack=m.seq
    c.lastInput=tick
    c.mask=m.mask
    return true
  }
  function setAway(slot,away) {
    const c=cars[slot]
    if(!contenders[slot])return
    if(away===null) {
      contenders[slot]=false
      away=true
    }
    if(c.auto===away)return
    c.auto=away
    c.validAfter=tick
    c.mask=0
    c.lastInput=-Infinity
  }
  function release() {
    for(const c of cars) {
      c.validAfter=tick
      c.mask=0
      c.lastInput=-Infinity
    }
  }
  function advance(c,from,key) {
    const {clock,drive,gates,body}=c
    const metres=c.d-from.d, before=drive.charge
    const drift=drive.collect(STEP,c.vel,c.angle,key.slide,body.contact>0)
    const hit=gates.cross(clock.dist,clock.dist+metres,from.x,c.x,c.vel,c.angle,body.contact>0)
    if(hit?.force) {
      body.obstruction(hit.force,hit.side)
      c.vel*=1-.37*hit.force
      c.dx=c.dx*.35-hit.side*hit.force*3.8
      drive.resetSlide()
      cue(c,'impact',{label:'撞上路障',side:hit.side,strength:hit.force,end:1,block:hit.e.d})
    } else if(hit?.amount) {
      drive.charge=Math.min(1,drive.charge+hit.amount)
    } else if(hit?.miss && hit.aligned && hit.e.kind!=='charge') {
      cue(c,'miss',{target:hit.e.target||0})
    }
    if(drift>0||hit?.amount)cue(c,'fill',{amount:Math.round(100*(drive.charge-before)),streak:hit?.amount?gates.streak:0})
    const split=clock.advance(metres,STEP)
    if(split!=null) {
      if(clock.finished) {
        c.finished=true
        c.d=distance
        c.finishTime=clock.elapsed
        c.mask=0
        if(contenders[c.slot])limit=Math.min(limit,clock.elapsed+90+30*(rules.laps-1))
      } else if(clock.cp===0) {
        gates.begin(0)
        cue(c,'lap',{lap:clock.completed,time:clock.times.at(-1)})
      } else cue(c,'split',{cp:clock.cp})
    }
  }
  function step() {
    if(result)return
    tick++
    const elapsed=tick*STEP
    const starts=cars.map(({id,d,x,vel,dx,finished})=>({id,d,x,vel,dx,finished}))
    for(const c of cars) {
      if(c.finished)continue
      if(tick-c.lastInput>INPUT_TTL)c.mask=0
      const k=c.key=c.auto?pilot(c,starts,elapsed):controls(c.mask)
      if(c.auto)c.mask=(k.gas?1:0)|(k.brake?2:0)|(k.boost?32:0)
      if(tick<=0) {
        c.drive.stage(STEP,k.gas,k.brake)
        continue
      }
      if(c.auto && c.human)c.assisted=true
      const hit=propose(c,route,STEP,k)
      if(hit) {
        c.gates.scrape(STEP,hit.strength>0)
        if(hit.strength>.025)cue(c,'impact',{label:hit.strength>.62?'撞击护栏':'擦碰护栏',...hit,end:0})
      }
    }
    if(tick<=0)return
    contacts.step(STEP,null,cars,starts)
    for(const c of cars)if(!c.finished)advance(c,starts[c.slot],c.key)
    // Process the last whole tick (including crossings) before classifying
    // unfinished AI by metres. This deadline is included in frames and saves.
    if(cars.every(c=>!contenders[c.slot] || c.finished))
      limit=Math.min(limit,(tick+AI_GRACE_TICKS)*STEP)
    if(elapsed>=limit||cars.every(c=>c.finished)) {
      result=cars.map(c=>({slot:c.slot,time:c.finishTime,metres:c.d,assisted:c.assisted})).sort(compare)
    }
  }
  function frame() {
    return {type:'frame',round,tick,limit,cars:cars.map(c=>{
      const {gear,rpm,cut,charge,cooldown,boosting,throttle,burn,slideTime}=c.drive
      const {cp,completed,currentLapTime,bestLap}=c.clock
      return pack({d:c.d,x:c.x,dx:c.dx,vel:c.vel,steer:c.steer,slip:c.slip,recovery:c.recovery,
        lean:c.lean,ack:c.ack,mask:c.mask,auto:+c.auto,gear,rpm,cut,charge,cooldown,boosting:+boosting,
        throttle,burn,slideTime,cp,completed,currentLapTime,bestLap,finishTime:c.finishTime,
        index:c.gates.index,scrape:c.body.scrape})
    })}
  }
  function save() {
    return {round,tick,serial,limit,route:route.key,laps:rules.laps,level:rules.level,
      humans:humans.slice(),touching:[...touching],cars:cars.map(checkpoint)}
  }
  if(saved) {
    if(saved.round!==round || saved.route!==route.key || saved.laps!==rules.laps ||
      saved.level!==rules.level || !humans.every((v,i)=>saved.humans[i]===v) ||
      !int(saved.serial,0,2147483647) || !Array.isArray(saved.touching) || saved.touching.length>6)
      throw Error('Checkpoint does not belong to this grid')
    tick=saved.tick
    serial=saved.serial
    limit=saved.limit
    for(const id of saved.touching)if(typeof id==='string' && id.length<=15)touching.add(id)
    cars.forEach((c,i)=>hydrate(c,saved.cars[i]))
    release()
    if(!validFrame(frame()))throw Error('Invalid checkpoint')
    if(tick*STEP>=limit||cars.every(c=>c.finished))
      result=cars.map(c=>({slot:c.slot,time:c.finishTime,metres:c.d,assisted:c.assisted})).sort(compare)
  }
  return {cars,input,setAway,release,step,frame,save,get tick(){return tick},get result(){return result}}
}
