import {course} from '../course.mjs?v=107'
import {Drivetrain} from '../drivetrain.mjs?v=67'
import {startingGrid} from './match.mjs?v=107'
import {propose} from './driver.mjs?v=107'
import {clamp, compare, controls, HZ, STEP, IDS, NAMES, unpack, validFrame} from './protocol.mjs?v=69'

const mix=(a,b,f)=>a+(b-a)*f
const positions=['d','x','vel','dx','steer','slip']
function interpolate(a,b,f) {
  const v={...b}
  for(const k of positions)v[k]=mix(a[k],b[k],f)
  return v
}

// An immutable result is distinct from the predicted camera car. An ACK
// discards confirmed input; late, repeated and previous-race frames are inert.
export function createPresentation(rules,round,slot,grid) {
  const route=course(false,rules.route)
  const drivetrain=new Drivetrain(0)
  const history=[],commands=[]
  const initial=startingGrid().map(c=>({...c,auto:!grid[c.slot],rpm:.115,gear:1,charge:1,
    cut:0,burn:0,throttle:0,slideTime:0,cooldown:0,currentLapTime:0,cp:0,completed:0,index:0,scrape:0}))
  let latest={cars:initial,tick:-3*HZ,limit:360*rules.laps}
  let previousTime=-3,smoothed
  function accept(m,now) {
    if(m?.round!==round||!validFrame(m)|| (history.length && m.tick<=latest.tick))return false
    latest={cars:m.cars.map(unpack),tick:m.tick,at:now,limit:m.limit}
    const me=latest.cars[slot]
    while(commands.length && commands[0].seq<=me.ack)commands.shift()
    history.push(latest)
    if(history.length>10)history.shift()
    return true
  }
  function push(cmd) {
    commands.push(cmd)
    if(commands.length>40)commands.shift()
  }
  function predict(c,tick) {
    if(c.auto||c.finishTime||latest.tick<0)return c
    const v={...c,drive:drivetrain}
    for(const k of ['gear','rpm','cut','throttle','burn','charge','cooldown'])drivetrain[k]=v[k]
    let mask=c.mask,index=0
    for(let i=latest.tick;i<tick;i++) {
      while(index<commands.length && commands[index].tick<=i)mask=commands[index++].mask
      propose(v,route,STEP*Math.min(1,tick-i),controls(mask))
    }
    // Only the referee can advance a checkpoint/lap, hit a rival or score.
    v.d=Math.min((c.completed+1)*route.L-.0001,v.d)
    return v
  }
  function sample(now,oneWay=0,hold=false) {
    const age=latest.at==null || hold?0:clamp((now-latest.at+oneWay)*.001,0,.14)
    const time=Math.max(previousTime,latest.tick*STEP+age)
    const dt=time-previousTime
    previousTime=time
    const tick=Math.max(latest.tick,Math.min(latest.tick+13,time*HZ))
    const delayed=Math.min(latest.tick,tick-HZ*.075)
    const index=history.findIndex(f=>f.tick>=delayed)
    const before=history[Math.max(0,index-1)]||latest,after=history[Math.max(0,index)]||latest
    const f=clamp((delayed-before.tick)/Math.max(1,after.tick-before.tick),0,1)
    const order=latest.cars.map((c,i)=>({
      id:IDS[i],slot:i,name:(grid[i]?'车手 ':'AI ')+NAMES[i],auto:!!c.auto,
      vel:c.vel,x:c.x,progress:c.d,metres:c.d,time:c.finishTime||null,finished:!!c.finishTime
    })).sort(compare)
    order.forEach((c,i)=>{c.position=i+1})
    const cars=latest.cars.map((c,i)=>{
      let v
      if(i===slot) {
        v=predict(c,tick)
        // Smooth small corrections only. A real impact or a reconnection
        // snaps to the authoritative lane instead of gliding through a wall.
        if(!hold && !c.finishTime && smoothed && dt>0 && dt<.09) {
          const expected=smoothed.d+smoothed.vel*dt
          if(Math.abs(expected-v.d)<1.6 && Math.abs(smoothed.x-v.x)<.85) {
            v={...v,d:mix(expected,v.d,1-Math.exp(-dt*22)),
              x:mix(smoothed.x+v.dx*dt,v.x,1-Math.exp(-dt*23))}
            v.x=clamp(v.x,-6.68,6.68)
            v.d=clamp(v.d,c.completed?c.completed*route.L:-14,(c.completed+1)*route.L-.0001)
          }
        }
        smoothed=v
      } else {
        v=interpolate(before.cars[i],after.cars[i],f)
        // At 240 km/h an ordinary 75 ms buffer is a whole car length.
        // Ease nearby bumpers onto the listener's time line so a leader
        // does not appear to be behind during a real side-by-side pass.
        const gap=c.d-latest.cars[slot].d
        const near=clamp((42-Math.abs(gap-Math.round(gap/route.L)*route.L))/30,0,1)
        if(near && !c.finishTime) {
          v.d=mix(v.d,c.d+c.vel*age,near)
          v.x=clamp(mix(v.x,c.x+c.dx*age,near),-6.68,6.68)
        }
      }
      const finished=!!c.finishTime
      // Both HUD clocks advance by the same fraction between snapshots.
      // Lap one starts at zero and ends at the unrounded crossing time.
      const elapsed=finished?c.finishTime:Math.max(0,time)
      const first=c.completed===(finished?1:0)
      const currentLapTime=first?elapsed:finished?c.currentLapTime:c.currentLapTime+(elapsed-latest.tick*STEP)
      return {...v,id:IDS[i],slot:i,angle:Math.abs(v.slip)*drivetrain.tune.angle,
        dist:finished?route.L:v.d-c.completed*route.L,lap:Math.min(rules.laps,c.completed+1),
        elapsed,currentLapTime,bestLap:first&&finished?elapsed:c.bestLap||null,
        progress:v.d,finished,braking:!!(c.mask&2),boosting:!!c.boosting}
    })
    return {me:cars[slot],field:cars.filter(c=>c.slot!==slot),order,time,limit:latest.limit}
  }
  return {accept,push,sample,get tick(){return latest.tick},get ack(){return latest.cars[slot].ack}}
}
