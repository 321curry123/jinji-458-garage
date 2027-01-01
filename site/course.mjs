// Distances are metres. Keep the start on the tangent so the whole runway is
// available on a standing start. Both the preview and the race use these points.
import {hkRoute} from './hk-routes.mjs?v=73'
import {shRoute} from './sh-routes.mjs?v=107'
export const STRAIGHT = 3200
export const LAP = 8000
export const PORT_LAP = 4200
const DRIFT_LAP = 1148.8035672095177

// The first and last three controls are collinear and equally spaced.
// This joins the long straight with zero curvature at both ends.
const lakeReturn = [
  [3070,0],[3200,0],[3330,0],[3460,220],[3390,460],[3160,500],
  [2900,345],[2850,600],[2750,645],[2610,455],[2500,585],[2370,595],
  [2220,310],[1990,320],[1890,495],[1780,515],[1725,340],[1580,340],
  [1420,610],[1280,700],[1175,500],[1065,425],[980,560],[885,570],
  [810,310],[725,270],[585,475],[485,525],[420,370],[305,390],
  [170,550],[-35,500],[-180,255],[-140,0],[0,0],[140,0]
]
// Quayside straight, double hairpin, tunnel chicane, then a tightening
// left-right before the bridge. Keep the last 250 m on the bridge straight.
const portNodes = [
  [-250,0],[0,0],[250,0],[460,0],[640,155],[535,302],
  [330,115],[207,238],[322,399],[467,282],[535,483],[670,430],
  [714,608],[506,710],[320,455],[225,655],[80,585],[140,370],
  [-30,295],[-130,552],[-268,558],[-375,415],[-244,278],[-425,210],
  [-555,135],[-460,0]
]
const driftNodes = [
  [-160,0],[-110,-79],[-40,-110],[18,-65],[-33,-11],[25,12],
  [68,-86],[125,-92],[170,-45],[146,35],[86,-6],[27,107],
  [-42,103],[-92,30],[-163,85],[-205,35]
]

// Uniform cubic B-splines keep curvature continuous at every knot, including
// the lap seam. Build an arc-length table before sampling at fixed metres.
function centreline(nodes, L, lake, sprint=false) {
  const n=nodes.length, path=[]
  for(let i=0;i<(lake||sprint?n-3:n);i++){
    const a=nodes[i],b=nodes[(i+1)%n],c=nodes[(i+2)%n],d=nodes[(i+3)%n]
    for(let j=0;j<256;j++){
      const t=j/256,t2=t*t,t3=t2*t
      const coord=k=>((1-t)**3*a[k]+(4-6*t2+3*t3)*b[k]+(1+3*t+3*t2-3*t3)*c[k]+t3*d[k])/6
      path.push({x:coord(0),z:coord(1)})
    }
  }
  if(sprint){
    const end=nodes.slice(-3)
    const value=k=>(end[0][k]+4*end[1][k]+end[2][k])/6
    path.push({x:value(0),z:value(1)})
  }else path.push(lake?{x:0,z:0}:{...path[0]})
  function measure(zScale){
    let length=0
    for(let i=1;i<path.length;i++){
      const dx=path[i].x-path[i-1].x,dz=(path[i].z-path[i-1].z)*zScale
      length+=Math.sqrt(dx*dx+dz*dz)
    }
    return length
  }
  let sx=1,sz=1
  if(lake){
    // Fit only the depth of the return leg. The runway must stay 3.2 km.
    let low=0,high=1
    for(let i=0;i<32;i++){
      sz=(low+high)/2
      if(measure(sz)>L-STRAIGHT)high=sz
      else low=sz
    }
    path.unshift({x:0,z:0})
  }else sx=sz=L/measure(1)
  let prev
  for(const v of path){
    v.x*=sx
    v.z*=sz
    v.d=prev?prev.d+Math.hypot(v.x-prev.x,v.z-prev.z):0
    prev=v
  }
  return path
}

const wrapAngle = a => Math.atan2(Math.sin(a),Math.cos(a))
const courses = new Map()
export function course(drift=false,route='lake') {
  const city=hkRoute(drift,route)??shRoute(drift,route),sprint=city?.sprint
  const port=!drift&&route==='port',lake=!city&&!drift&&!port
  const key=city?city.key:drift?'drift':port?'port':'lake'
  if (courses.has(key)) return courses.get(key)
  const L=city?city.L:drift?DRIFT_LAP:port?PORT_LAP:LAP
  const path=city?centreline(city.nodes,L,false,sprint):centreline(lake?lakeReturn:port?portNodes:driftNodes,L,lake)
  // Extra physics samples on the lake and Bund keep heading steps below 0.02 rad
  // without doubling the road mesh, lamp count or scenery batches.
  const segments=city?city.segments:drift?768:port?3360:4800
  const count=lake||key==='bund'||key==='xuhui'?segments*2:segments,p=[]
  let j=1
  for(let i=0;i<count;i++){
    const target=i*L/count
    while(path[j].d<target) j++
    const a=path[j-1],b=path[j],f=(target-a.d)/(b.d-a.d)
    p.push({x:a.x+(b.x-a.x)*f,z:a.z+(b.z-a.z)*f})
  }
  if(sprint)p.push({...path.at(-1)})
  const get=i=>sprint?p[Math.min(count,Math.max(0,i))]:p[(i+count)%count]
  p.forEach((v,i)=>{
    const a=get(i-1),b=get(i+1)
    v.h=lake&&i*L/count<=STRAIGHT?Math.PI/2:Math.atan2(b.x-a.x,a.z-b.z)
  })
  p.forEach((v,i)=>{
    v.k=lake&&i*L/count<=STRAIGHT?0:wrapAngle(get(i+1).h-get(i-1).h)*count/(2*L)
  })
  function sample(d,y=0,x=0){
    if(sprint&&(d<0||d>=L)){
      const a=d<0?p[0]:p[count],ext=d<0?d:d-L
      return {x:a.x+Math.sin(a.h)*ext+x*Math.cos(a.h),y,z:a.z-Math.cos(a.h)*ext+x*Math.sin(a.h),h:a.h,k:0}
    }
    const u=(sprint?d:(d%L+L)%L)*count/L,i=Math.floor(u),a=get(i),b=get(i+1),f=u-i
    const h=a.h+wrapAngle(b.h-a.h)*f
    return {x:a.x+(b.x-a.x)*f+x*Math.cos(h),y,z:a.z+(b.z-a.z)*f+x*Math.sin(h),h,k:a.k+(b.k-a.k)*f}
  }
  // Generate pace notes from actual curvature. A short straight within an
  // S links the corners, whereas the main runway always ends the sequence.
  const bends=[]
  if(!drift)for(const [i,v] of p.entries()){
    const turn=Math.sign(v.k)
    if(Math.abs(v.k)<(city?.0015:.00045))continue
    let bend=bends.at(-1)
    // A full straight separates two left turns at Waibaidu Bridge.
    if(!bend || bend.turn!==turn || (city?.sh && i*L/count-bend.end>180)){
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
  // Gentle approaches can start hundreds of metres before a tightening
  // turn. Count down to its braking reference, not the first trace of yaw.
  for(const bend of bends){
    let i=Math.round(bend.start*count/L)
    while(Math.abs(p[i].k)<bend.k*.45)i++
    bend.entry=lake&&bend===bends[0]?STRAIGHT:i*L/count
  }
  const finalBend=lake?bends.at(-1).start:undefined
  // Spawn on a clear stretch before the first linked left-right or chicane.
  const practice=lake?3900:port?1185:undefined
  const result={p,L,segments,sample,finalBend,practice,bends,check:[.25,.5,.75,1].map(f=>f*L),key,
    title:drift?'滨水赛道':port?'星港码头':'金鸡湖',banner:drift?'WATERFRONT':port?'STAR HARBOR':'JINJI LAKE'}
  if(city){
    const {nodes,...meta}=city
    Object.assign(result,meta)
  }
  courses.set(key,result)
  return result
}

// Rotate the long circuit slightly to use the diagonal without distorting turns.
export function courseMap(drift,width,height,padding,route='lake') {
  const {p,key}=course(drift,route), angle=key==='lake'?-Math.PI/9:0, c=Math.cos(angle),s=Math.sin(angle)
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
  return {project,points:p.filter((_,i)=>i%(drift?2:key==='lake'?16:8)===0).map(project)}
}
