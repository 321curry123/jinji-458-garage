// Station-relative scenery, emitted into the road's existing batches. All
// lighting is vertex colour, including the windows and riveted bridge ribs.
const honey=0xffcc83,ivory=0xffebc1,rose=0xff9981,pearl=0xfef3ea

// Two equal steel spans. The higher chords carry the overhead cross-bracing.
// Keep the river visible through the open web on both sides of the deck.
function gardenBridge({sample,face,strip},start,stop,index){
 const step=(stop-start)/16,a=start+step*index,b=a+step
 const p=(d,x,h)=>sample(d,h,x)
 const top=i=>8.55+2.15*Math.sin(Math.PI*(i%8)/8)
 const h=top(index),H=top(index+1),pier=index%8===0
 const beam=0x5a5867,inside=0x33374e,flange=0x988079,rib=8.71
 function portal(d,y,heavy){
  const w=heavy?.63:.29
  // The upper and lower chords of each transverse beam enclose an open lattice.
  function cross(x,l,X,r,thick,col,forward=0){
   const s=d-forward
   face(p(s,x,l),p(s,X,r),p(s,X,r+thick),p(s,x,l+thick),col)
  }
  cross(-8.5,y-.2,8.5,y-.2,.39,flange)
  cross(-8.47,y-1.2,8.47,y-1.2,.29,beam)
  strip(d,d+.46,-8.51,y-1.2,8.51,y-1.2,inside)
  for(let k=0;k<10;k++){
   const x=-8.25+1.65*k
   cross(x,y-(k%2?.28:1.06),x+1.65,y-(k%2?1.06:.28),.13,beam)
  }
  for(const side of [-1,1]){
   const x=rib*side
   cross(x-w,-.1,x+w,-.1,y+.29,beam,.05)
   cross(x-.095,.32,x+.095,.32,y-.53,heavy?ivory:honey,.1)
   if(heavy){
    cross(x-w,1.16,x+w,1.16,.3,flange,.14)
    cross(x-w,y-3.62,x+w,y-3.62,.25,flange,.14)
    cross(x-w,y-.84,x+w,y-.84,.21,flange,.14)
    cross(x-w-.08,y+.15,x+w+.08,y+.15,.21,honey,.14)
   }
   cross(x,y-3.45,side*5.54,y-1.23,.48,flange)
   cross(x,y-3.58,side*5.54,y-1.36,.095,honey)
   strip(d,d+w*1.21,x-side*w,-.04,x-side*w,y+.19,inside)
   strip(d,d+w*1.21,x-side*w*1.02,1.01,x-side*w*1.02,y-3.57,0xb97e58)
   strip(d,d+.42,side*5.71,y-1.23,side*4.92,y-1.23,ivory)
  }
  if(heavy)cross(-7.98,y-1.34,7.98,y-1.34,.12,ivory)
 }
 portal(a,h,pier)
 if(index===15)portal(b,H,true)
 for(const side of [-1,1]){
  const x=side*rib
  function girder(l,r,thick){
   const f=x-side*.2,B=x+side*.23
   face(p(a,f,l),p(b,f,r),p(b,f,r+thick),p(a,f,l+thick),flange)
   face(p(a,f,l),p(b,f,r),p(b,B,r),p(a,B,l),inside)
   face(p(a,f,l+thick),p(b,f,r+thick),p(b,B,r+thick),p(a,B,l+thick),beam)
   face(p(a,f,l+thick),p(b,f,r+thick),p(b,f,r+thick+.078),p(a,f,l+thick+.078),honey)
  }
  girder(h-.22,H-.22,.45)
  girder(index%2?h-.51:.87,index%2?.87:H-.51,.51)
  strip(a,b,x,.06,x,1.17,inside)
  strip(a,b,x,1.17,x,1.25,honey)
  // Stagger the upper X braces slightly to avoid coplanar intersections.
  const bias=.12*side
  face(p(a,x,h+bias),p(a,x-side*.45,h+bias),p(b,-x,H+bias),p(b,-x+side*.45,H+bias),beam)
  face(p(a,x,h+bias),p(b,-x+side*.45,H+bias),p(b,-x+side*.45,H+bias-.17),p(a,x,h+bias-.17),inside)
 }
}

// Tangent frame for each parcel. Keeping the walls planar prevents a curved
// street from stretching the window grid or deflecting the cornice.
function building({sample,face},station,side,seed,kind){
 const origin=sample(station),dx=Math.sin(origin.h),dz=-Math.cos(origin.h)
 const old=kind==='bund',plaza=kind==='magnolia'
 const landmark=old&&(seed===8||seed===13)
 const near=plaza?16:landmark?13:old?15.2+seed%4:18.8+(seed%4)*1.63
 const half=plaza?31:old?21:15+seed%6
 const depth=plaza?28:old?14:16
 // u runs along the street and v measures distance into the building.
 function p(u,v,y){
  const offset=(near+v)*side
  return {x:origin.x+dx*u-dz*offset,y,z:origin.z+dz*u+dx*offset}
 }
 function panel(a,b,y,h,col,v=0){
  face(p(a,v,y),p(b,v,y),p(b,v,h),p(a,v,h),col)
 }
 function endwall(u,a,b,y,h,col){
  face(p(u,a,y),p(u,b,y),p(u,b,h),p(u,a,h),col)
 }
 function ledge(y,h,w,col){
  panel(-half,half,y,y+h,col,-w)
  endwall(-half-w*.1,-w,depth,y,y+h,col)
  face(p(-half,-w,y),p(half,-w,y),p(half,0,y),p(-half,0,y),0x463b4a)
 }
 const floors=landmark?6:old?3+seed%3:plaza?2:3+(seed*7)%8
 const roof=5.2+floors*3.35
 const stone=old?[0x996950,0xb37f5a,0x8a5950][seed%3]:0x28304a
 const shadow=old?0x674746:0x202740
 panel(-half,half,-.32,roof,stone)
 endwall(-half,0,depth,-.32,roof,shadow)
 endwall(half,0,depth,-.32,roof,shadow)
 panel(-half,half,-.32,roof,shadow,depth)
 face(p(-half,0,roof),p(half,0,roof),p(half,depth,roof),p(-half,depth,roof),shadow)
 const columns=plaza?12:old?8:6,bay=2*half/columns
 for(let i=0;i<columns;i++){
  const a=i*bay-half,b=a+bay
  // Deep ground-floor glazing, with a second register of lights under the eaves.
  panel(a+.35,b-.35,.24,4.33,0x191e32,-.11)
  panel(a+.55,b-.55,.56,3.65,(i+seed)%3?0x815351:0x43536e,-.17)
  panel(a+.55,b-.55,3.45,3.73,i%3?ivory:rose,-.19)
  if(old){
   panel(a+.53,b-.53,5.23,roof-.48,0xc38a5d,-.17)
   panel(a-.2,a+.2,.3,roof-.3,0xeaaa68,-.25)
   panel(a-.34,a+.34,roof-1.03,roof-.62,honey,-.33)
   // Chamfered keystones and recessed arched shop windows.
   face(p(a+.35,-.12,3.77),p(b-.35,-.12,3.77),p(b-1.18,-.12,4.64),p(a+1.18,-.12,4.64),0x3b2934)
   panel(a+bay*.5-.14,a+bay*.5+.14,3.94,4.73,ivory,-.25)
  }else panel(a,a+.18,4.91,roof-.46,0x57678c,-.12)
  for(let r=0;r<floors;r++){
   const y=5.45+r*3.35,k=(i*7+r*11+seed*13+i*r)%19
   const light=k<3?(k===0?0xffcf89:0xb7907c):old?0x372b35:k<8?0x516082:0x353a58
   const inset=old?1.21:.33
   panel(a+inset,b-inset,y,y+2.36,light,old?-.23:-.08)
   if(old)panel(a+.9,b-.9,y-.14,y+.05,0xe5a96d,-.32)
  }
 }
 const ends=plaza?6:3
 for(let i=0;i<ends;i++){
  const v=depth*i/ends,w=depth/ends
  endwall(-half-.1,v+.32,v+w-.32,.27,4.27,0x292437)
  endwall(-half-.16,v+.39,v+w-.39,3.63,3.9,old||plaza?honey:0xff9996)
  if(plaza||old)endwall(-half-.19,v,v+.19,.32,4.77,ivory)
  if(plaza){
   endwall(-half-.15,v+.47,v+w-.47,.52,3.5,i%2?0x925557:0xd7955d)
   endwall(-half-.19,v+w*.5-.09,v+w*.5+.09,.52,3.5,0x3b3343)
  }else if(old){
   endwall(-half-.18,v+.12,v+.53,5.03,roof-.73,0xe4a46e)
   endwall(-half-.2,v-.08,v+.73,roof-1,roof-.63,honey)
  }
 }
 for(let r=0;r<floors;r++){
  const y=5.45+3.35*r
  for(let i=0;i<ends;i++){
   const v=1+i*depth/ends
   endwall(-half-.12,v,v+2.76,y,y+2.28,(i*5+r*3+seed)%7===2?0xffbb7e:old?0x332c3b:0x475575)
  }
 }
 ledge(4.76,.28,.89,old||plaza?ivory:seed%2?rose:0x98c8fb)
 ledge(roof-.39,.45,.5,old?honey:0x9e91ad)
 if(old){
  ledge(roof+.12,.42,.28,0x906147)
  // A raised pavilion over the central bays, topped by a stone pediment.
  panel(-7,7,roof+.15,roof+1.83,0x98644d,-.14)
  face(p(-7,-.17,roof+1.83),p(7,-.17,roof+1.83),p(.45,-.17,roof+4),p(-.45,-.17,roof+4),0xffc17b)
  if(seed%3===1||landmark){
   // Project the stone portico beyond the display windows.
   for(let i=-3;i<=3;i++){
    const u=i*bay
    panel(u-.46,u+.46,.27,roof-1.4,0xd08d56,-.77)
    panel(u-.36,u-.16,.27,roof-1.4,0xffd993,-.8)
    endwall(u-.46,-.77,-.28,.27,roof-1.4,0x754538)
    panel(u-.68,u+.68,roof-1.44,roof-.79,0xeec080,-.84)
   }
   panel(-3*bay-.81,3*bay+.81,roof-.79,roof-.52,ivory,-.86)
  }
  if(landmark){
   // Clock tower and the adjacent domed rotunda.
   const clock=seed===8
   const rings=clock?[[6,roof],[6,roof+8],[4.7,roof+8],[4.7,roof+18],[5,roof+18],[5,roof+18.6],[.18,roof+22]]:
    [[8,roof],[8,roof+3],[8.4,roof+3.55],[8,roof+4],[7.5,roof+6],[6,roof+8.4],[3,roof+10.1],[.65,roof+10.7],[.3,roof+13]]
   const n=clock?4:12
   const point=(i,[r,y])=>{
    const theta=(i+.5)*2*Math.PI/n
    return p(r*Math.sin(theta),7-r*Math.cos(theta),y)
   }
   for(let j=1;j<rings.length;j++)for(let i=0;i<n;i++){
    const lo=rings[j-1],hi=rings[j]
    face(point(i,lo),point(i+1,lo),point(i+1,hi),point(i,hi),j===2||j===5&&clock?honey:[0xa07150,0x835340,0xba8053][i%3])
   }
   if(clock)for(const front of [false,true]){
    function dial(x,y){return front?p(x,3.46,roof+13+y):p(-3.54,7+x,roof+13+y)}
    for(let i=0;i<8;i++){
     const l=(i+.5)*Math.PI/9,r=(i+1.5)*Math.PI/9
     const edge=(a,s)=>dial(2.38*Math.cos(a),s*2.38*Math.sin(a))
     face(edge(l,-1),edge(r,-1),edge(r,1),edge(l,1),ivory)
    }
    if(front){panel(-.12,.12,roof+13,roof+14.7,0x32293a,3.33);panel(-1.49,.12,roof+12.85,roof+13.1,0x32293a,3.33)}
    else{endwall(-3.67,6.88,7.12,roof+13,roof+14.7,0x32293a);endwall(-3.67,5.51,7.12,roof+12.85,roof+13.1,0x32293a)}
   }
  }
 }
 if(!plaza)return
 // White Magnolia Plaza. Offset glazed tiers sit above a continuous amber arcade.
 ledge(7.65,.22,1.25,ivory)
 ledge(8.1,.14,1.12,rose)
 for(let j=0;j<4;j++){
  const low=j?12+32*j:roof,high=44+32*j,w=19-j*1.43,v=3+j*1.55
  panel(-w,w,low,high,0x39456a,v)
  endwall(-w,v,depth,low,high,0x242f53)
  endwall(w,v,depth,low,high,0x252b45)
  for(let i=0;i<11;i++){
   const u=-w+i*w/5
   panel(u-.14,u+.14,low,high,i%5?0x7d83a2:0xffebcd,v-.17)
   for(let k=1;k<9&&i<10;k++){
    const y=low+k*3.35
    if((i*k+j*3)%8<3)panel(u+.32,u+w*.2-.32,y,y+1.58,(i+k)%4?0x8692ac:0xffcc91,v-.1)
   }
  }
  for(let k=0;k<9;k++){
   const a=v+(depth-v)*k/9
   endwall(-w-.13,a,a+.28,low,high,k%4?0x5c6592:0xbdcde4)
   for(let r=1;r<9;r++)if((k*3+r*7+j)%5<2)
    endwall(-w-.09,a+.29,a+(depth-v)/9-.2,low+r*3.35,low+r*3.35+1.67,r%3?0x827386:ivory)
  }
  panel(-w,w,high-.55,high,ivory,v-.22)
  endwall(-w-.18,v,depth,high-.55,high,honey)
 }
}

// Use metre stations instead of the segment index for landmarks. A change to
// the physics sampling rate then leaves the bridge portals and towers in place.
export function bundEdge(ctx){
 const {d,end,strip,face,sample,district,drift}=ctx
 const next=(first,spacing)=>first+Math.ceil((d-first)/spacing)*spacing
 const [start,stop]=district.bridge||[1450,1640]
 if(!drift&&end>start&&d<=stop){
  const step=(stop-start)/16,index=Math.max(0,Math.ceil((d-start)/step))
  if(index<16&&start+step*index<end)gardenBridge(ctx,start,stop,index)
 }
 const bridge=!drift&&d>=start&&d<stop
 if(bridge)return true
 const shore=drift||d<2980||d>=4620
 // Low continuous river-side light line; no trees or high walls above it.
 strip(d,end,-8,.015,-34,-.16,0x24263b)
 strip(d,end,8,.015,shore?12.7:35,-.12,0x29273c)
 if(shore){
  strip(d,end,8.22,1.07,8.22,1.14,drift?0xff8fd9:honey)
  const s=next(0,10)
  if(s<end){
   strip(s,s+.34,8.22,.18,8.22,1.33,0x453e51)
   const a=(x,y)=>sample(s,y,x)
   face(a(8.09,1.23),a(8.37,1.23),a(8.37,1.38),a(8.09,1.38),pearl)
   strip(s,s+.35,8.08,1.23,8.08,1.38,ivory)
  }
 }
 if(drift){
  const s=next(64,92)
  // Skip the inside of hairpins, including the far edge of each parcel.
  if(s>=64&&s<end&&[-36,-18,0,18,36].every(delta=>sample(s+delta).k>-.036))
   building(ctx,s,-1,Math.round(s/92),'street')
  return false
 }
 if(d<=112&&end>112)building(ctx,112,-1,0,'magnolia')
 if(d<start){
  const s=next(192,62)
  if(s>=192&&s<end&&s<start-36)building(ctx,s,-1,(s-192)/62,'street')
 }else if(d>=stop&&d<2980){
  const s=next(1773,51)
  if(s>=1773&&s<=2870&&s<end)building(ctx,s,-1,(s-1773)/51,'bund')
 }else{
  for(const side of [-1,1]){
   const first=side<0?2990:3030,s=next(first,69)
   if(s<end&&s<(side<0?4770:4610)&&sample(s).k*side<.024)
    building(ctx,s,side,(s-first)/69,'street')
  }
 }
 return false
}
