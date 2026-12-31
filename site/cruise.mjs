// Free drive uses the two outside lanes. The middle stays available for passing.
// Keep absolute stations across lap boundaries so a car never jumps at the seam.
const clamp=(a,l,h)=>Math.min(h,Math.max(a,l))
const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}
const fleets={
 lake:[
  ['sedan',0x93b8c8,15],['coupe',0xf5aa34,23],['sedan',0x38516b,17],
  ['sedan',0xdfd9ce,16],['sedan',0x832630,15],['coupe',0x3776c3,25]
 ],
 hk:[
  ['taxi',0xce2026,14],['bus',0xdba44d,12],['sedan',0x314664,16],
  ['taxi',0xd62228,13],['sedan',0xe7e5dc,17],['bus',0xb7322d,12]
 ],
 sh:[
  ['saloon',0x343147,16],['coupe',0xe4ae63,23],['saloon',0xe7e8e9,18],
  ['saloon',0x193044,17],['coupe',0x9f2e42,22],['sedan',0x847374,16]
 ]
}
const spacing={lake:[312,456,119,535,250,416],hk:[77,199,121,293,90,166],sh:[133,286,355,98,234,297]}
export const trafficKey='ctrl-r.free.traffic'
export function createCruise(route,station,obstacles){
 const city=route.hk?'hk':route.sh?'sh':'lake',lane=route.hk?-1:1
 const gaps=spacing[city],fleet=fleets[city]
 let blocks=obstacles.filter(e=>e.kind==='block'),wait=0
 const cars=[],frontier=[0,0],last=[0,0],serial=[0,0]
 function laneAt(d,side){
  let width=4.78
  for(const b of blocks){
   let offset=d-b.d
   if(!route.sprint)offset-=route.L*Math.round(offset/route.L)
   if(Math.abs(offset)>74 || side*b.x<=0)continue
   const inner=b.x*side-b.half
   width-=ease((74-Math.abs(offset))/61)*Math.max(0,4.78-inner+1.59)
  }
  return side*width
 }
 function append(row,d){
  const dir=row?-1:1,i=serial[row]++,side=lane*dir
  const [kind,paint,pace]=fleet[(i+(row?1:0))%fleet.length]
  const half=kind==='bus'?4.75:kind==='saloon'?2.53:2.33
  const car={id:'road'+row+'-'+i,dir,kind,paint,half,side,d,x:laneAt(d,side),pace,vel:pace,
   braking:false,turn:0,passing:false,contact:false,progress:0}
  cars.push(car)
  return car
 }
 function fill(d){
  for(let row=0;row<2;row++){
   const lead=frontier[row]
   if(!lead||lead.d-d<355){
    let end=lead?lead.d:last[row]
    while(end-d<355){
     end+=gaps[(serial[row]+(row?2:0)-1)%gaps.length]*(row?1.18:1)
     if(route.sprint&&end>=route.L-15)break
     frontier[row]=append(row,end)
     last[row]=end
    }
   }
  }
  let tail=d
  for(const c of cars)if(c.dir>0&&c.d<tail)tail=c.d
  if(d-tail<165&&(!route.sprint||tail>215))append(0,tail-190)
 }
 // No vehicle appears in the player's blind spot at start, practice or re-enable.
 for(const [row,offset] of [[0,city==='hk'?60:82],[1,city==='hk'?119:207]]){
  const start=station+offset
  last[row]=start
  if(!route.sprint||start<route.L-12)frontier[row]=append(row,start)
  else serial[row]=1
 }
 fill(station)
 function step(dt,p){
  const {d,vel}=p
  wait=Math.max(0,wait-dt)
  let pass=null,hit=null
  for(const c of cars){
   const gap=c.d-d,dir=c.dir
   const turn=Math.abs(route.sample(c.d+dir*26).k)
   let target=Math.min(c.pace,Math.sqrt(3.8/Math.max(.0001,turn)))
   // Lift before a lane closure, so the following driver can read the
   // brake lights before the vehicle moves around the obstruction.
   const shift=Math.abs(laneAt(c.d+dir*39,c.side)-laneAt(c.d,c.side))
   target=Math.min(target,c.pace*(1-.26*ease(shift/3.5)))
   let ahead=1e6
   for(const v of cars){
    if(v.dir!==dir)continue
    const space=(v.d-c.d)*dir
    if(space<=0)continue
    ahead=Math.min(ahead,space-v.half-c.half)
    target=Math.min(target,Math.max(0,(space-v.half-c.half-4)*.62))
   }
   const clear=c.half+2.52
   const lane=laneAt(c.d,c.side)
   const inLane=Math.abs(lane-p.x)<2.38
   // A slower player can be followed. Approaching traffic yields toward the
   // passing lane early if the driver is occupying its outside lane.
   if(dir>0&&gap<0&&inLane){
    const space=-gap-clear
    ahead=Math.min(ahead,space)
    target=Math.min(target,Math.max(0,vel+(space-5)*.55))
   }
   if(dir<0&&gap>14&&gap<clamp((vel+c.vel)*1.8,42,143)&&inLane&&Math.abs(lane)>3.9)c.yielding=true
   if(gap< -14)c.yielding=false
   const relief=laneAt(c.d,-c.side)
   const yieldRoom=clamp((Math.abs(lane-relief)-5.86)/3.2,0,1)
   const wanted=c.yielding?lane-c.side*3.2*yieldRoom:lane
   const move=clamp(wanted-c.x,-dt*3.9,dt*3.9)
   c.turn+=(Math.atan2(move*dir,dt*Math.max(8,c.vel))-c.turn)*Math.min(1,dt*6)
   c.x+=move
   c.braking=c.vel>target+.65
   c.vel=Math.max(0,Math.min(c.vel+clamp(target-c.vel,-dt*7,dt*2.1),Math.max(0,ahead-.5)/dt))
   const delta=dir*c.vel*dt
   c.d+=delta
   c.progress+=Math.abs(delta)
   const next=c.d-p.next,dy=p.x-c.x
   const width=c.kind==='bus'?2.31:2.06
   if(Math.abs(next)<clear&&Math.abs(dy)<width){
    const side=Math.sign(dy)||-c.side
    if(!c.contact&&!wait){
     const force=clamp(Math.abs(vel-dir*c.vel)/53,.12,.78)
     hit={kind:dir<0?'会车擦碰':'擦碰车辆',side:-side,strength:force,end:next>0?1:-1}
     wait=.6
     p.vel*=1-.28*force
    }
    c.contact=true
    if(dir>0&&gap>=clear-.02&&next>0){
     p.next=Math.max(d,c.d-clear)
     p.vel=Math.min(p.vel,c.vel)
    }else{
     // Keep a full body's clearance even when the driver hugs a rail.
     const edge=c.x+side*width
     if(Math.abs(edge)<=6.68){
      p.x=edge
      p.dx=side*Math.max(0,side*p.dx)
     }else c.x=p.x-side*width
    }
   }
   if(gap>clear+.8)c.passing=true
   if(c.passing&&next< -clear){
    c.passing=false
    const relative=vel-dir*c.vel
    if(!c.contact&&relative>3&&vel>5){
     const amount=clamp(relative/48,.13,1)*clamp(1.22-Math.abs(dy)*.105,.22,1)
     pass={amount,side:Math.sign(c.x-p.x),overtake:dir>0}
    }
   }
   if(Math.abs(next)>clear+8)c.contact=false
  }
  for(let i=cars.length-1;i>=0;i--){
   const c=cars[i]
   if(c.d-d< -215||(c.d-d>560&&c.dir>0&&frontier[0]!==c)||(route.sprint&&c.d>route.L+18))cars.splice(i,1)
  }
  fill(d)
  return {pass,hit}
 }
 return {cars,step,layout(events){blocks=events.filter(e=>e.kind==='block')}}
}
