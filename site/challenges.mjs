// Metres along the route and metres right of centre. Keep the middle of
// the 3.2 km runway open for straight-line runs, then force a line choice.
const gate=(d,x,target=0)=>({d,x,kind:target?'speed':'charge',target,half:2.3})
const slide=(d,x)=>({d,x,kind:'slide',half:2.7})
const block=(d,x,half=2.7)=>({d,x,kind:'block',half})
const plans={
  lake:[
    gate(182,3.8),block(410,4.65),gate(586,-3.65,180),
    gate(930,3.9),block(1180,-4.65),gate(1490,3.95,230),
    block(1740,4.65),gate(1900,-3.8),gate(2320,3.85,260),
    block(2570,-4.65),gate(2780,3.9,240),
    block(3080,4.55),gate(3310,2.85),gate(3710,-3.4,150),
    block(3865,-3.5),gate(4110,3.6),block(4330,0,2.25),
    gate(4510,3.75),block(4720,3.1),slide(4890,-2.7),
    block(5070,-3.15),gate(5230,3.65),block(5380,3.2),
    gate(5600,-3.75,135),gate(5850,3.6),block(6090,3.3),
    slide(6390,-2.8),block(6555,-3.35),gate(6730,3.85),
    block(6925,0,2.1),gate(7100,-3.85),gate(7310,3.75,160),
    block(7510,3.45),gate(7720,-3.6)
  ],
  port:[
    gate(120,-3.8),block(277,-3.15),gate(449,3.9,140),
    block(680,3.45),gate(855,-3.65),slide(1150,-2.6),
    block(1300,-3.1),gate(1475,3.85),block(1630,0,2.12),
    gate(1820,3.5,110),block(1980,3.15),slide(2250,-2.9),
    block(2430,-3.15),gate(2580,3.75),block(2750,3.1),
    slide(2920,-2.85),block(3065,0,2.15),gate(3290,3.7),
    block(3450,3.2),gate(3580,-3.6),block(3730,-3.25),
    gate(3940,3.8,140)
  ],
  drift:[
    gate(68,-2),slide(212,1.8),slide(361,-2.55),gate(482,2.5),
    slide(608,-2.25),slide(758,2.4),gate(911,-2.6),slide(1045,2.4)
  ]
}

export function layout(key,lap=0,nitro=true) {
  // All stations stay fixed. Flip the racing line on even-numbered laps.
  const sign=lap%2?-1:1
  return plans[key].filter(v=>nitro||v.kind==='block').map(v=>({...v,x:v.x*sign}))
}

export function gateLabel(e) {
  switch(e.kind){
    case 'slide':return '漂移 ≥12°'
    case 'speed':return e.target+' km/h'
    case 'block':return '路障'
    default:return '氮气门'
  }
}

// When a block straddles the centre, choose the same bypass in the
// guidance arrows and the line even if the bend changes direction.
export function bypass(e,sample) {
  return e.x===0?(sample(e.d+40).k<0?-4.2:4.2):-Math.sign(e.x)*2.65
}

export class ChallengeRun {
  constructor(key,nitro,offset=0){
    this.key=key
    this.nitro=nitro
    this.streak=this.peak=this.passed=this.hits=this.scraping=0
    this.begin(0,offset)
  }
  begin(lap,offset=0){
    this.events=layout(this.key,lap,this.nitro)
    this.index=0
    while(this.next?.d<offset)this.index++
  }
  get next(){return this.events[this.index]}
  scrape(dt,fresh){
    this.streak=0
    this.scraping+=dt
    if(fresh)this.hits++
  }
  // Use a swept crossing instead of a proximity trigger. Only one event can
  // lie in a 90 Hz tick. Sitting on or re-crossing a pad never gives fuel.
  cross(from,to,x0,x1,speed,angle,contact) {
    const e=this.next
    if(!e || from>e.d || to<e.d || to<=from)return
    this.index++
    const x=x0+(x1-x0)*(e.d-from)/(to-from)
    const gap=Math.abs(x-e.x)
    if(e.kind==='block'){
      if(gap>e.half+.86)return
      this.hits++
      this.streak=0
      const force=Math.min(1,.48+speed/125)*Math.min(1,(e.half+1.15-gap)*.68)
      return {e,force,side:Math.sign(e.x-x)||Math.sign(e.x)||1}
    }
    const aligned=gap<=e.half
    const eligible=aligned && !contact && speed>=5 &&
      (e.kind!=='speed'||speed*3.6>=e.target) && (e.kind!=='slide'||angle>=12)
    if(!eligible){
      this.streak=0
      return {e,miss:true,aligned}
    }
    this.passed++
    this.peak=Math.max(this.peak,++this.streak)
    const amount=({charge:.18,speed:.28,slide:.32})[e.kind]+.04*Math.min(3,this.streak-1)
    return {e,amount}
  }
}

// Long scrapes should never be a competitive substitute for driving a line.
// The stopwatch and PB are raw elapsed time. Contact only affects the medal.
export function raceGrade(average,par,run,laps) {
  const penalty=(run.hits*2.1+run.scraping*2.4)/laps
  const adjusted=average+penalty
  if(adjusted<=par && penalty<4.5)return 'S'
  if(adjusted<=par+16 && penalty<13)return 'A'
  return adjusted<=par+38?'B':'C'
}
