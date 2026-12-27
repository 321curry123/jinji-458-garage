// The lobby, simulation worker and room service agree on this wire version.
// A slot keeps its identity, paint and grid position on every screen.
export const VERSION = 'neon-69.1'
export const DEFAULT_RULES = Object.freeze({route:'port',level:'standard',laps:1})
export const HZ = 90
export const STEP = 1 / HZ
export const INPUT_TTL = 24
export const REJOIN_MS = 15000
export const SHARE_MS = 120000
export const grace=(slot,phase)=>slot===0 && (phase==='lobby'||phase==='finished')?SHARE_MS:REJOIN_MS
export const NAMES = ['01', '17', '23', '31']
export const CALLSIGNS = ['薄荷', '琥珀', '冰蓝', '霓粉']
export const IDS = ['player', 'ai1', 'ai2', 'ai3']
export const LEVELS = {casual:'休闲', standard:'标准', expert:'高手', legend:'车神'}
export const ACTIONS = ['gas','brake','left','right','slide','boost']
export const clamp = (n,lo,hi) => Math.min(hi,Math.max(lo,n))
export const int = (n,lo,hi) => Number.isInteger(n) && n>=lo && n<=hi
export const isSlot = n => int(n,0,3)
export const isToken = s => typeof s === 'string' && /^[a-zA-Z0-9_-]{22}$/.test(s)
export const isCode = s => typeof s === 'string' && /^\d{6}$/.test(s)
export function digits(value) {
  const text=String(value).normalize('NFKC').replace(/\s/g,'')
  return /^\d{0,6}$/.test(text)?text:null
}
export function groupCode(value) {
  return value.length>3?value.slice(0,3)+' '+value.slice(3):value
}
export function cleanRules(r) {
  if(!validRules(r))return null
  return {route:r.route,laps:r.laps,level:r.level}
}
export const validRules = r => r && ['port','lake'].includes(r.route) &&
  int(r.laps,1,9) && typeof r.level==='string' && Object.hasOwn(LEVELS,r.level)
export const validInput = m => m?.type==='input' && int(m.mask,0,63) &&
  int(m.seq,1,2147483647) && int(m.tick,-3*HZ,2**31-1)
export function buttons(down) {
  let mask=0
  for(let i=0;i<ACTIONS.length;i++) if(down(ACTIONS[i])) mask|=1<<i
  return mask
}
export function controls(mask) {
  return {gas:!!(mask&1),brake:!!(mask&2),turn:+!!(mask&8)-!!(mask&4),
    slide:!!(mask&16),boost:!!(mask&32)}
}

export function compare(a,b) {
  if(a.time!=null || b.time!=null) {
    if(a.time==null)return 1
    if(b.time==null)return -1
    return a.time-b.time || a.slot-b.slot
  }
  return b.metres-a.metres || a.slot-b.slot
}

export function validResult(rows, distance) {
  return Array.isArray(rows) && rows.length===4 && rows.every(r=>
    isSlot(r?.slot) && Number.isFinite(r.metres) && r.metres>=-14 && r.metres<=distance &&
    (r.time===null || (Number.isFinite(r.time) && r.time>0 && r.metres===distance)) &&
    typeof r.assisted==='boolean') && new Set(rows.map(r=>r.slot)).size===4
}

// Same array order on both transports. Distances stay unwrapped for smooth
// interpolation at the seam. The authority keeps full floating point accuracy.
export const COLUMNS = [
  'd','x','dx','vel','steer','slip','recovery','lean','mask','ack','auto',
  'gear','rpm','cut','throttle','burn','charge','cooldown','boosting','slideTime',
  'cp','completed','currentLapTime','bestLap','finishTime','index','scrape'
]
const at=Object.fromEntries(COLUMNS.map((key,index)=>[key,index]))
export function pack(v) {
  // Keep the exact crossing time. Rounding 92.34999 before formatting can
  // change the last hundredth or reverse two very close finishers.
  return COLUMNS.map(key=>key==='finishTime'?v[key]??0:Math.round((v[key]??0)*10000)/10000)
}
export function unpack(row) {
  const car={}
  for(let i=0;i<row.length;i++)car[COLUMNS[i]]=row[i]
  return car
}
export function validFrame(m) {
  return m?.type==='frame' && int(m.tick,-3*HZ,360*9*HZ) && Number.isFinite(m.limit) &&
    m.limit>0 && m.limit<=360*9 && Array.isArray(m.cars) && m.cars.length===4 &&
    m.cars.every(row=>Array.isArray(row) && row.length===COLUMNS.length &&
      row.every(n=>Number.isFinite(n) && Math.abs(n)<=2147483647) &&
      row[at.d]>=-14 && row[at.d]<=8000*9 && Math.abs(row[at.x])<=6.68 &&
      row[at.vel]>=0 && row[at.vel]<=150 && row[at.charge]>=0 && row[at.charge]<=1 &&
      int(row[at.mask],0,63) && int(row[at.ack],0,2147483647) && int(row[at.auto],0,1) &&
      int(row[at.gear],1,7) && int(row[at.completed],0,9) && int(row[at.cp],0,4))
}

export function validCue(event) {
  if(!Number.isSafeInteger(event?.id) || event.id<1 || !int(event.tick,0,360*9*HZ))return false
  switch(event.kind) {
    case 'impact':return typeof event.label==='string' && event.label.length<=24 &&
      [-1,1].includes(event.side) && int(event.end,-1,1) && Number.isFinite(event.strength) &&
      event.strength>=0 && event.strength<=1
    case 'fill':return int(event.amount,0,100) && int(event.streak,0,100)
    case 'miss':return Number.isFinite(event.target) && event.target>=0 && event.target<500
    case 'split':return int(event.cp,1,3)
    case 'lap':return int(event.lap,1,8) && Number.isFinite(event.time) && event.time>0
    default:return false
  }
}
