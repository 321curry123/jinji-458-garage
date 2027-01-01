// Metres along the route and metres right of centre. Keep the middle of
// the 3.2 km runway open for straight-line runs, then force a line choice.
const gate=(d,x,target=0)=>({d,x,kind:target?'speed':'charge',target,half:2.3})
// Start the slide before the local apex. Keep both lap layouts close
// enough to the centreline to carry yaw through the gate and unwind.
const slide=(d,x)=>({d,x,kind:'slide',half:2.7})
const block=(d,x,half=2.7)=>({d,x,kind:'block',half})
const plans={
  // Uninterrupted sightseeing along the wharf, optional recharge gates on the return.
  xuhui:[gate(675,2.7),gate(1550,-2.5),gate(2120,2.1),gate(2740,-2.8),
         gate(3380,2.8),gate(3880,-2.6),gate(4370,2.2),gate(5070,-2.5)],
  bund:[
    gate(145,2.6),block(305,-4.45,2.2),gate(495,2.9,175),
    gate(735,-3.1),gate(946,2.8,205),gate(1110,-2.2),
    // Keep the steel bridge and its braking zone clear.
    gate(1290,2.8),gate(1900,-2.5),block(2050,4.4,2.1),
    gate(2180,2.8),gate(2340,-2.1,155),gate(2520,2.6),
    block(2650,-4.5,2.2),gate(2820,2.9),slide(3050,-1.1),
    gate(3230,2.4),block(3370,-4.5,2.1),gate(3510,2.6),
    slide(3770,-1.2),gate(3920,2.1),block(4050,4.3,2.1),
    gate(4190,-2.2),slide(4315,1.1),gate(4520,-2.2),gate(4680,2.3)
  ],
  bundDrift:[
    gate(75,1.9),slide(268,-1.2),slide(399,1.2),slide(526,-1.2),
    slide(669,.8),slide(830,-.85),slide(935,.6),gate(1110,-1.9)
  ],
  central:[
    gate(91,2.3),gate(320,-2.6),block(398,4.2,2.05),gate(532,-3,145),
    block(670,-4.3,1.95),gate(762,3),gate(988,2),slide(1115,-1.2),
    gate(1290,2.3),block(1492,4.5,1.85),gate(1540,-3),gate(1770,2.3)
  ],
  crossing:[
    gate(142,-3.2),block(365,-4.3),gate(623,3,155),block(865,4.1),
    gate(1120,-3),gate(1405,2.5),block(1627,-4.6),gate(1910,3.3,195),
    gate(2240,-3),gate(2530,3.25),block(2740,4.3),gate(2960,-3.5,210),
    block(3280,-4.1),gate(3575,3.3),gate(3990,-3.3,240),block(4200,4.2),
    gate(4565,-2),block(4920,-4.25),gate(5130,3.35),gate(5405,-3.6,180),
    gate(5980,3.1),block(6220,4.1),gate(6425,-3.45),gate(6790,2.35),gate(6990,-3,150)
  ],
  pier:[
    gate(66,-2),slide(149,1.3),slide(275,-1.2),slide(370,-1.3),gate(448,1.8),
    slide(517,1.3),slide(635,-1),slide(751,1),slide(828,-1.25),slide(917,1),gate(1030,-2)
  ],
  lake:[
    gate(182,3.8),block(410,4.65),gate(586,-3.65,180),
    gate(930,3.9),block(1180,-4.65),gate(1490,3.95,230),
    block(1740,4.65),gate(1900,-3.8),gate(2320,3.85,260),
    block(2570,-4.65),gate(2780,3.9,240),
    block(3080,4.55),gate(3310,2.85),gate(3710,-3.4,150),
    // Split the line on the exits. Leave space to change direction before
    // the next apex, especially through the descending-radius S bends.
    block(3865,-3.5),gate(4110,-3.6),block(4340,0,2.15),
    gate(4500,-3.75),slide(4665,1.3),block(4780,3.1),
    gate(5180,-3.6,160),block(5285,-3.2),gate(5400,3.4),
    gate(5600,-3.75,135),block(5760,-3.1),gate(5990,3.6),
    block(6120,3.3),slide(6245,-1.4),gate(6420,3.6),
    block(6550,3.35),slide(6648,-1.25),block(6860,0,1.95),
    gate(6960,3.45),gate(7085,-3.45),gate(7350,3.75,155),
    block(7510,3.45),gate(7700,-3.6),gate(7885,3.2)
  ],
  port:[
    gate(120,-3.8),block(277,-3.15),gate(449,3.9,165),
    block(560,-3.45),gate(740,3.65),block(890,3.2),slide(1015,-1.25),
    block(1160,3.1),gate(1260,-3.3),gate(1385,3.4),gate(1520,-3.4),
    gate(1640,3.35),block(1780,0,2.12),gate(1910,3.5,135),
    block(2040,3.15),slide(2158,-1.25),gate(2345,3.4),
    block(2490,-3.15),slide(2695,-1.4),block(2855,3.1),
    gate(3000,3.6),block(3120,0,2.15),gate(3230,3.45),
    slide(3342,-1.2),block(3490,-3.2),gate(3630,3.6),
    block(3820,-3.25),gate(4050,3.8,170)
  ],
  drift:[
    gate(68,-2),slide(202,-1),slide(374,1),gate(505,2.5),
    slide(597,-1),slide(738,1),slide(858,-1),slide(987,1)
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
  constructor(key,nitro,offset=0,fixedEvents){
    this.key=key
    this.nitro=nitro
    this.fixedEvents=fixedEvents
    this.streak=this.peak=this.passed=this.hits=this.scraping=0
    this.begin(0,offset)
  }
  begin(lap,offset=0){
    this.events=this.fixedEvents??layout(this.key,lap,this.nitro)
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
