import {Drivetrain} from './drivetrain.mjs?v=44'

// A fresh drivetrain keeps the preview isolated from a real session.
// All setups use a standing start and automatic shifts for comparison.
export function sprint(id,values) {
  const drive=new Drivetrain(id,{...values,manual:false})
  const times={},trace=[[0,0]],shifts=[]
  const dt=1/90
  let speed=0,distance=0
  for(let tick=1;tick<=30*90;tick++){
    const from=speed,gear=drive.gear,t=tick*dt
    speed=drive.step(dt,from,true,false,false)
    const kmh=speed*3.6
    if(drive.gear>gear)shifts.push([t,kmh])
    if(tick%15===0)trace.push([t,kmh])
    for(const v of [100,200]){
      if(times[v]===undefined && kmh+1e-8>=v && speed>from)
        times[v]=t-dt*(speed-v/3.6)/(speed-from)
    }
    distance+=speed*dt
    if(times[400]===undefined && distance>=400)times[400]=t-(distance-400)/speed
  }
  return {times,trace,shifts}
}
