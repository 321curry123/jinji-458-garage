// A blue-hour interpretation of the Xuhui waterfront. All structures join
// the track's culled vertex-colour batches, without textures or new draw calls.
const cream=0xffdeaa,ice=0x89e7fb,iron=0x2c354d,rust=0xb35332,glow=0xff9155

// Rigid local frame for straight architectural beams on a curved road.
function parcel({sample,face},station,lateral){
 const o=sample(station,0,lateral),c=Math.cos(o.h),s=Math.sin(o.h)
 const point=(u,v,y)=>({x:o.x+u*s+v*c,y,z:o.z-u*c+v*s})
 const quad=(a,b,c,d,color)=>face(point(...a),point(...b),point(...c),point(...d),color)
 const wall=(a,b,x,y,h,col)=>quad([a,x,y],[b,x,y],[b,x,h],[a,x,h],col)
 const end=(u,l,r,y,h,col)=>quad([u,l,y],[u,r,y],[u,r,h],[u,l,h],col)
 const roof=(a,b,x,z,h,col)=>quad([a,x,h],[b,x,h],[b,z,h],[a,z,h],col)
 return {quad,wall,end,roof}
}

// Repeated concrete umbrella vaults over recessed, illuminated glazing.
function gallery(ctx,d){
 const {quad,wall,end,roof}=parcel(ctx,d,-13)
 wall(-36,36,-4,0,10,0x354a62)
 end(-36,-17,-4,0,10,iron);end(36,-17,-4,0,10,iron)
 roof(-36,36,-17,0,10.25,0x858799)
 for(let k=-36;k<36;k+=3){
  wall(k+.14,k+2.86,-3.97,.48,6.7,k%9===0?0x9d7957:0x554851)
  wall(k+.14,k+2.86,-3.91,6.38,6.6,cream)
  wall(k+.14,k+2.86,-3.91,.55,.67,glow)
 }
 for(let u=-36;u<=36;u+=12){
  wall(u-.56,u+.56,0,-.15,4.1,0x9194a3)
  end(u-.56,-4.5,0,-.15,4.1,0x535a72)
  end(u+.56,-4.5,0,-.15,4.1,0x666a81)
  for(const sign of [-1,1]){
   if(Math.abs(u+sign)>36)continue
   const edge=i=>[u+sign*(.56+5.44*(1-Math.cos(i*Math.PI/16))),0,4.1+5.06*Math.sin(i*Math.PI/16)]
   for(let j=0;j<8;j++){
    const a=edge(j),b=edge(j+1)
    quad(a,b,[b[0],0,10.25],[a[0],0,10.25],0x9294a1)
    quad(a,b,[b[0],-4,b[2]],[a[0],-4,a[2]],0x695246+j*0x050302)
    quad([a[0],.015,a[2]],[b[0],.015,b[2]],[b[0],.015,b[2]+.085],[a[0],.015,a[2]+.085],cream)
   }
  }
 }
 wall(-36,36,.03,10.02,10.18,ice)
 wall(9,36,-.5,10.25,14.8,0x696e88)
 end(9,-17,-.5,10.25,14.8,0x48516d)
 for(let x=10;x<36;x+=1.25)wall(x,x+.12,-.48,10.28,14.64,0xbabed3)
}

// A riveted dock crane. The boom cantilevers over the water, not the road.
function crane(ctx,d){
 const {quad,wall,end,roof}=parcel(ctx,d,17)
 function girder(a,b,width,col){
  const shift=(p,k)=>p.map((v,i)=>v+(i===k?width:0))
  for(const i of [0,1,2])quad(a,b,shift(b,i),shift(a,i),i===2?glow:col)
 }
 for(const s of [-1,1]){
  for(const t of [-1,1]){
   girder([s*4,t*3,-.4],[s*1.8,t*1.4,9.7],.62,rust)
   girder([s*3.85,t*3,1.9],[-s*1.85,t*1.4,9.6],.18,0x794337)
  }
  girder([s*1.9,-1,11],[s*.56,2,20.5],.44,rust)
  girder([s*.56,2,20.6],[-10,10,24.9],.065,cream)
  girder([s*.56,2,20.6],[6,-3,12.7],.09,iron)
 }
 roof(-3.6,3.6,-2.8,3,9.7,iron)
 for(const s of [-1,1]){
  end(s*3.6,-2.8,3,9.7,10.8,rust);end(s*3.62,-2.8,3,10.6,10.75,glow)
  wall(-3.6,3.6,s*2.8,9.7,10.8,rust);wall(-3.6,3.6,s*2.82,10.6,10.75,cream)
  end(s*2.4,-2,2,10.8,13.3,iron);end(s*2.43,-2,2,11.9,12.9,cream)
 }
 wall(-2.4,2.4,-2,10.8,13.3,rust);wall(-2.2,2.2,-2.02,11.9,12.9,cream)
 roof(-2.5,2.5,-2.1,2.1,13.3,rust)
 const boom=(i,h)=>[6-i, -3+i*.815,12.6+i*.73+h]
 for(const h of [0,1.1])girder(boom(0,h),boom(16,h),.33,rust)
 for(let i=0;i<16;i++)girder(boom(i,i%2),boom(i+1,1-i%2),.18,rust)
 girder(boom(16,0),[-10,10.04,9],.065,iron)
 end(-10,9.6,10.6,8.4,9.4,glow)
}

// Converted oil tanks, lit at the roof rim and grounded on dark plinths.
function tank(ctx,d,r,h){
 const {quad}=parcel(ctx,d,-r-14)
 const pt=(i,y,a=r)=>[Math.sin(Math.PI*i/16)*a,Math.cos(Math.PI*i/16)*a,y]
 for(let i=-16;i<16;i++){
  const arc=(y,Y,a,col)=>quad(pt(i,y,a),pt(i+1,y,a),pt(i+1,Y,a),pt(i,Y,a),col)
  const v=Math.round(99+43*Math.cos(i*.196+.85))
  arc(-.3,h,r,(v<<16)+((v+8)<<8)+v+22)
  arc(.18,.45,r+.05,ice);arc(h-.46,h-.25,r+.05,cream)
  arc(h,h+.46,r,iron)
  if(i%4===0)arc(.8,h-.7,r+.06,0x7d8598)
  if(Math.abs(i)<2)arc(.18,4.25,r+.09,0xffb773)
  quad(pt(i,h),pt(i+1,h),[0,0,h],[0,0,h],iron)
 }
}

function shed(ctx,d,side,index){
 const {wall,end,roof}=parcel(ctx,d,side*16)
 const h=8+index%4*2.1,a=side*13
 wall(-19,19,0,-.4,h,0x3e485f)
 for(const u of [-19,19])end(u,0,a,-.4,h,iron)
 roof(-19,19,0,a,h,0x393b52)
 wall(-19,19,-side*.05,h-.38,h-.25,index%3?ice:cream)
 for(let u=-18;u<19;u+=3){
  wall(u,u+1.95,-side*.04,1,h-1,(u+index)%5?0x243550:0xaa7851)
  wall(u,u+1.95,-side*.08,h-2,h-1.5,(u+index)%3?0x567190:0xffc88b)
 }
}

export function westEdge(ctx){
 const {d,end,strip,sample,face}=ctx
 const river=d<2020||d>=5270
 const emit=m=>m>=d&&m<end
 strip(d,end,-8,0,-34,-.16,0x1c2637)
 strip(d,end,8,0,river?12.5:30,-.12,0x1b2437)
 strip(d,end,8.16,1.09,8.16,1.17,ice)
 if(river){
  strip(d,end,10.1,.04,10.5,.04,0x628da8)
  const s=10*Math.ceil(d/10)
  if(emit(s)){
   strip(s,s+.22,10.3,0,10.3,1.46,iron)
   strip(s,s+.23,10.3,1.3,10.3,1.46,cream)
  }
 }
 for(const m of [81,860,1690,3820])if(emit(m))gallery(ctx,m)
 for(const m of [104,233,672,1158,1232,1835,5490])if(emit(m))crane(ctx,m)
 for(const m of [384,437,1280,1328,1380,2690,2740,2790])if(emit(m))tank(ctx,m,14+(m%5),13+(m%8))
 const u=54*Math.ceil(d/54)
 if(emit(u)&&Math.abs(sample(u).k)<.014){
  if((u>195&&u<330)||(u>508&&u<787)||(u>940&&u<1190)||(u>1460&&u<1610)||
     (u>1770&&u<2620)||(u>2870&&u<3730)||(u>3920&&u<5480))shed(ctx,u,-1,u/54)
  if(!river&&u%108===0)shed(ctx,u,1,u/54+3)
 }
 // Remnants of the overhead coal conveyors mark the return to the wharf.
 const cross=Math.ceil(d/18)*18
 if(emit(cross)&&(cross>=2850&&cross<2990||cross>=5340&&cross<5450)){
  for(const side of [-1,1])strip(cross,cross+.65,side*9.4,0,side*9.4,8.6,iron)
  const p=(x,h)=>sample(cross,h,x)
  for(const h of [7.38,8.49])face(p(-9.5,h),p(9.5,h),p(9.5,h+.16),p(-9.5,h+.16),h<8?cream:rust)
  for(let j=0;j<12;j++){
   const x=-9.4+j*18.8/12,y=j%2?7.5:8.5
   face(p(x,y),p(x+1.57,16-y),p(x+1.57,16.14-y),p(x,y+.14),rust)
  }
 }
 return false
}
