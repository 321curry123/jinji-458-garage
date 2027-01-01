import {createMatch} from './match.mjs?v=107'
import {HZ} from './protocol.mjs?v=69'

// Shader compilation, mirror passes, and the host's frame rate never set
// the simulation step. One worker lives for exactly one host round.
let race,green=null,held=false,sent=-Infinity
self.onmessage=({data:m})=>{
  if(m.type==='init') {
    race=createMatch(m.rules,m.grid,m.round,(slot,event)=>postMessage({type:'cue',slot,event}),m.saved)
    postMessage({type:'boot',frame:race.frame(),saved:race.save()})
  }
  if(!race)return
  if(m.type==='run' && green==null)green=m.time-performance.timeOrigin
  if(m.type==='away')m.flags.forEach((value,i)=>race.setAway(i,value))
  if(m.type==='drive')race.input(m.slot,m.input)
  if(m.type==='hold' && m.value!==held) {
    held=m.value
    race.release()
    if(!held && green!=null)green=performance.now()-race.tick*1000/HZ
  }
}

const timer=setInterval(()=>{
  if(green==null||held)return
  const target=Math.floor((performance.now()-green)*HZ/1000)
  // A long computer suspend must not manufacture laps. Wait for the room
  // heartbeat/background check instead of replaying minutes of stale input.
  if(target-race.tick>HZ*2) {
    green=performance.now()-race.tick*1000/HZ
    race.release()
    return
  }
  while(race.tick<target&&!race.result)race.step()
  if(race.tick>=sent+3||race.result) {
    sent=race.tick
    // A reload can persist the last presented step without ever sending
    // this private simulation state to the room service or another player.
    postMessage({type:'sample',frame:race.frame(),saved:race.save()})
  }
  if(race.result) {
    clearInterval(timer)
    postMessage({type:'finish',rows:race.result})
  }
},6)
