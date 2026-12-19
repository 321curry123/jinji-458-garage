// Distances are metres. Keep the start on the tangent so the whole runway is
// available on a standing start. Both the preview and the race use these points.
export const STRAIGHT = 3200
export const LAP = 8000
const driftNodes = [
  [-143,7],[-107,-63],[-46,-98],[-7,-64],[-35,-21],[10,-7],[68,-86],[125,-92],
  [162,-45],[146,18],[80,8],[27,79],[-42,89],[-98,48],[-160,80],[-177,36]
]

function lakeshore(add) {
  // Two sweeping right turns connected by a series of increasingly tight
  // S-bends. Horizontal tangents at every join keep the centreline continuous.
  const east = 229, west = 172.47718
  const segment = fn => {
    for (let i=1; i<=1024; i++) fn(i/1024)
  }
  add(0,0)
  add(STRAIGHT,0)
  segment(t => add(STRAIGHT + east*Math.sin(t*Math.PI), east*(1-Math.cos(t*Math.PI))))
  // Two technical sections with a faster, wider sweeper between them.
  const turns = [[STRAIGHT,2*east],[2690,650],[2350,500],[2090,628],[1820,488],
    [1300,692],[990,541],[760,644],[450,498],[0,2*west]]
  for (let i=1; i<turns.length; i++) {
    const [x,z] = turns[i-1], [endX,endZ] = turns[i]
    segment(t => add(x+(endX-x)*t, z+(endZ-z)*(1-Math.cos(t*Math.PI))/2))
  }
  segment(t => add(-west*Math.sin(t*Math.PI), west*(1+Math.cos(t*Math.PI))))
  return LAP - Math.PI*west
}

function waterfront(add, count) {
  const n = driftNodes.length
  for (let i=0; i<=count; i++) {
    const t=i/count*n, j=Math.floor(t), f=t-j
    const a=driftNodes[j%n], b=driftNodes[(j+1)%n], c=driftNodes[(j+2)%n]
    const bez = k => .5*((1-f)**2*(a[k]+b[k])+4*f*(1-f)*b[k]+f*f*(b[k]+c[k]))
    add(bez(0)*1.23,bez(1)*1.23)
  }
}

const wrapAngle = a => Math.atan2(Math.sin(a),Math.cos(a))
const courses = new Map()
export function course(drift=false) {
  if (courses.has(drift)) return courses.get(drift)
  const path=[], p=[], count=drift?768:4800
  let length=0
  function add(x,z) {
    const prev=path.at(-1)
    if (prev) length+=Math.hypot(x-prev.x,z-prev.z)
    path.push({x,z,d:length})
  }
  const finalBend = drift ? waterfront(add,count) : lakeshore(add)
  const L=drift?length:LAP
  // Distribute the millimetres of arc-length rounding over the return leg.
  let j=1
  for(let i=0;i<count;i++){
    const d=i*L/count
    const target=drift||d<=STRAIGHT?d:STRAIGHT+(d-STRAIGHT)*(length-STRAIGHT)/(L-STRAIGHT)
    while(path[j].d<target) j++
    const a=path[j-1],b=path[j],f=(target-a.d)/(b.d-a.d)
    p.push({x:a.x+(b.x-a.x)*f,z:a.z+(b.z-a.z)*f})
  }
  const get=i=>p[(i+count)%count]
  p.forEach((v,i)=>{
    const a=get(i-1),b=get(i+1)
    v.h=!drift&&i*L/count<=STRAIGHT?Math.PI/2:Math.atan2(b.x-a.x,a.z-b.z)
  })
  p.forEach((v,i)=>{
    v.k=!drift&&i*L/count<=STRAIGHT?0:wrapAngle(get(i+1).h-get(i-1).h)*count/(2*L)
  })
  function sample(d,y=0,x=0){
    const u=((d%L+L)%L)*count/L,i=Math.floor(u),a=get(i),b=get(i+1),f=u-i
    const h=a.h+wrapAngle(b.h-a.h)*f
    return {x:a.x+(b.x-a.x)*f+x*Math.cos(h),y,z:a.z+(b.z-a.z)*f+x*Math.sin(h),h,k:a.k+(b.k-a.k)*f}
  }
  // Generate pace notes from actual curvature. A short straight within an
  // S links the corners, whereas the main runway always ends the sequence.
  const bends=[]
  if(!drift)for(const [i,v] of p.entries()){
    const turn=Math.sign(v.k)
    if(Math.abs(v.k)<.00045)continue
    let bend=bends.at(-1)
    if(!bend || bend.turn!==turn){
      bend={start:i*L/count,turn,k:0}
      bends.push(bend)
    }
    if(Math.abs(v.k)>bend.k){
      bend.k=Math.abs(v.k)
      bend.apex=i*L/count
      bend.advisory=5*Math.round(3.6*Math.sqrt(16/bend.k)/5)
    }
    bend.end=i*L/count
  }
  const result={p,L,sample,finalBend,bends,check:[.25,.5,.75,1].map(f=>f*L)}
  courses.set(drift,result)
  return result
}

// Rotate the long circuit slightly to use the diagonal without distorting turns.
export function courseMap(drift,width,height,padding) {
  const {p}=course(drift), angle=drift?0:-Math.PI/9, c=Math.cos(angle),s=Math.sin(angle)
  let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity
  for(const v of p) {
    const x=v.x*c-v.z*s,y=v.x*s+v.z*c
    left=Math.min(left,x);right=Math.max(right,x)
    top=Math.min(top,y);bottom=Math.max(bottom,y)
  }
  const scale=Math.min((width-2*padding)/(right-left),(height-2*padding)/(bottom-top))
  const project=v=>({
    x:width/2+(v.x*c-v.z*s-(left+right)/2)*scale,
    y:height/2+(v.x*s+v.z*c-(top+bottom)/2)*scale,
    h:v.h+angle
  })
  return {project,points:p.filter((_,i)=>i%(drift?2:8)===0).map(project)}
}
