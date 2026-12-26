export const DEFAULT_LAPS = 3
export const MAX_LAPS = 9
const SPACING=10
export function formatTime(seconds){
  if(seconds==null)return '--:--.--'
  const cs=Math.floor(seconds*100+1e-8)
  const pad=v=>String(v).padStart(2,'0')
  return pad(Math.floor(cs/6000))+':'+pad(Math.floor(cs/100)%60)+'.'+pad(cs%100)
}
export function lapCount(value) {
  const n=Number(value)
  return Number.isInteger(n) && n>=1 && n<=MAX_LAPS ? n : DEFAULT_LAPS
}

export function formatGap(seconds) {
  const v=Math.round(seconds*100)/100
  return (v>0?'+':'')+v.toFixed(2)+'s'
}

// Persist only millisecond timestamps at fixed distance intervals. At most
// 7,201 samples for nine laps. An invalid/old trace never invalidates the PB.
export function validTrace(values,length,best){
  return best>0 && Array.isArray(values) && values.length===length/SPACING+1 &&
    values[0]===0 && Math.abs(values.at(-1)-best*1000)<1 &&
    values.every((t,i)=>Number.isSafeInteger(t)&&(!i||t>values[i-1]))
}

function comparison(trace,metres,seconds){
  const pos=Math.min(trace.length-1,metres/SPACING)
  const i=Math.min(trace.length-2,Math.floor(pos))
  const expected=trace[i]+(trace[i+1]-trace[i])*(pos-i)
  const ms=Math.min(seconds*1000,trace.at(-1))
  let lo=0,hi=trace.length-1
  while(hi-lo>1){
    const mid=(lo+hi)>>1
    if(trace[mid]>ms)hi=mid
    else lo=mid
  }
  return {gap:seconds-expected/1000,station:SPACING*(lo+(ms-trace[lo])/(trace[hi]-trace[lo]))}
}

export function recordKey(driverId,route,laps,custom) {
  const car=({0:'458',1:'sf90',2:'huracan',3:'urus',4:'rx7'})[driverId]
  const event=route==='drift'?'drift90':'tt.'+route+'.'+lapCount(laps)
  // Equal lap lengths do not make splits and ghosts from the previous layout comparable.
  return 'jinji.'+car+'.'+event+'.v46'+(custom?'.custom':'')
}

// Timed sessions have one continuous stopwatch. Interpolate the precise time
// each split was crossed and carry the unused part of a tick into the next lap.
export class RaceClock {
  constructor(course,laps) {
    this.laps=lapCount(laps)
    this.check=course.check
    this.length=course.L
    this.elapsed=this.dist=this.cp=this.completed=0
    this.times=[]
    this.splits=[]
    this.trace=[0]
    this.fastest=null
    this.finished=false
  }

  get lap() { return Math.min(this.laps,this.completed+1) }
  get bestLap() { return this.times.length ? Math.min(...this.times) : null }
  get currentLapTime() { return this.finished?this.times.at(-1):this.elapsed-(this.splits[this.completed*this.check.length-1]||0) }

  pace(personalBest) {
    if(this.finished)return null
    if(personalBest)return comparison(personalBest,this.completed*this.length+this.dist,this.elapsed)
    if(this.fastest)return comparison(this.fastest,this.dist,this.currentLapTime)
    return null
  }

  advance(metres,seconds) {
    if(this.finished)return
    const before=this.splits.length
    this.elapsed+=seconds
    this.dist+=metres
    const total=this.completed*this.length+this.dist
    const end=Math.min(total,this.length*this.laps)
    while(metres>0 && this.trace.length*SPACING<=end){
      const t=this.elapsed-seconds*(total-this.trace.length*SPACING)/metres
      this.trace.push(Math.round(t*1000))
    }
    while(metres>0 && this.dist>=this.check[this.cp]){
      const at=this.elapsed-seconds*(this.dist-this.check[this.cp])/metres
      this.splits.push(at)
      this.cp++
      if(this.cp===this.check.length){
        const previous=this.splits[this.completed*this.check.length-1]||0
        if(!this.fastest||at-previous<this.bestLap){
          const n=this.length/SPACING,from=this.completed*n
          this.fastest=this.trace.slice(from,from+n+1).map(t=>t-this.trace[from])
        }
        this.times.push(at-previous)
        this.completed++
        if(this.completed===this.laps){
          this.dist=this.length
          this.elapsed=at
          this.finished=true
          break
        }
        this.dist-=this.length
        this.cp=0
      }
    }
    if(this.splits.length>before)return this.splits.at(-1)
  }
}
