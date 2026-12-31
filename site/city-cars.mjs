// Small traffic-only meshes. One indexed shell per vehicle style including
// glass, trim, wheels and lamps, independent of the showroom GLB loader.
import {reflectOnRoad} from './street-reflection.mjs?v=67'
const coat=0,glass=1,dark=2,chrome=3,tail=4,head=5,signal=6,roof=7,rubber=8
export function coachwork(kind){
 const bus=kind==='bus',taxi=kind==='taxi',fast=kind==='coupe'
 const L=bus?4.75:kind==='saloon'?2.53:2.33,W=bus?1.18:fast?1:.946,H=bus?3.9:fast?1.23:taxi?1.53:1.44
 const positions=[],details=[],indices=[],hubs=[]
 let axle=null
 function panel(a,b,c,d,finish){
  const i=positions.length/3
  positions.push(...a,...b,...c,...d)
  details.push(finish,finish,finish,finish)
  for(let j=0;j<4;j++)hubs.push(...(axle||[0,0]))
  indices.push(i,i+1,i+2,i+2,i+3,i)
 }
 function box(x,y,z,w,h,l,f){
  const a=x-w/2,b=x+w/2,u=y-h/2,v=y+h/2,r=z-l/2,t=z+l/2
  for(const z of [r,t])panel([a,u,z],[b,u,z],[b,v,z],[a,v,z],f)
  for(const x of [a,b])panel([x,u,r],[x,v,r],[x,v,t],[x,u,t],f)
  for(const y of [u,v])panel([a,y,r],[a,y,t],[b,y,t],[b,y,r],f)
 }
 if(bus){
  box(0,1.98,0,W*2-.05,3.56,2*L-.06,coat)
  box(0,3.79,0,2.19,.13,9.26,roof)
  box(0,2.21,0,W*2,.147,9.47,roof)
  for(const y of [1.51,2.97]){
   box(0,y,0,2.364,.99,9.509,glass)
   for(let j=-4;j<=4;j++)box(0,y,j*1.09,2.38,1.015,.095,dark)
   for(const s of [-1,1]){
    box(s*1.17,y,0,.049,.99,9.52,dark)
    for(let j=0;j<8;j++)box(s*1.198,y+.016,(j-3.5)*1.12,.01,.887,.991,glass)
    box(0,y+.40,s*(L+.013),2.16,.045,.024,signal)
   }
  }
  // Split windscreen, destination blind and amber corner markers.
  for(const sign of [-1,1]){
   box(sign*1.18,2.03,-4.738,.068,3.39,.08,dark)
   box(sign*1.234,2.03,-4.796,.269,.047,.084,dark)
   box(sign*1.338,1.91,-4.806,.093,.297,.111,dark)
   box(sign*.975,.718,-4.732,.41,.284,.109,dark)
   box(sign*1.006,3.646,-4.734,.142,.046,.09,signal)
   box(sign*1.17,.88,0,.034,.037,9.34,chrome)
   box(sign*1.17,.816,0,.04,.058,9.34,dark)
   for(const z of [-3.02,1.94,3.13])box(sign*1.153,.59,z,.085,.457,1.09,dark)
  }
  box(0,1.49,-4.765,.058,1.02,.048,dark)
  box(0,.70,-4.749,1.211,.20,.076,dark)
  box(0,.726,-4.79,.34,.042,.013,chrome)
  box(0,.398,-4.776,.461,.119,.048,roof)
  for(const side of [-1,1]){
   panel([.05*side,1.04,-4.78],[.09*side,1.04,-4.78],[.875*side,1.24,-4.78],[.84*side,1.24,-4.78],dark)
   box(side*1.199,1.68,-3.871,.017,1.69,.127,dark)
  }
  box(0,.44,0,2.38,.19,9.55,dark)
  box(0,2.45,-L,1.54,.28,.043,dark)
  for(let i=-10;i<=10;i++)box(i*.064,2.45,-L-.025,.039,.12-(i%3)*.014,.014,signal)
  for(let j=0;j<5;j++)box(0,.64+j*.064,L,.98,.031,.055,dark)
 }else{
  // Cross sections run from the nose to the boot. Sweep upper glass
  // separately to let the shoulder catch low, grazing city light.
  const sections=[[-1,.83,.375],[-.96,.943,.456],[-.81,.994,.533],[-.62,1,.55],[-.39,.99,.577],[-.15,.986,.59],[.23,.99,.61],[.54,1,.624],[.72,1,.621],[.91,.973,.602],[1,.901,.558]]
  let prior
  for(const [z,w,y] of sections){
   const points=[[0,.105],[.85,.105],[.975,.19],[1,y-.087],[.97,y-.035],[.87,y],[.65,y+.009],[0,y+.024]]
   const ring=points.map(([x,h])=>[x*w*W,h*H,z*L])
   for(const s of [-1,1]){
    const side=([x,y,z])=>[s*x,y,z]
    for(let j=1;j<ring.length;j++){
     if(prior)panel(side(prior[j-1]),side(prior[j]),side(ring[j]),side(ring[j-1]),j===1?dark:coat)
     if(z===-1||z===1){
      const a=side(ring[j-1]),b=side(ring[j])
      panel(a,b,[0,b[1],b[2]],[0,a[1],a[2]],j<3?dark:coat)
     }
    }
   }
   prior=ring
  }
  const rows=[[-.47,.88,.546],[-.412,.87,.65],[-.092,.71,.964],[-.033,.7,.99],[.32,.69,1],[.395,.704,.966],[fast?.815:.737,.86,.591]]
  for(let i=1;i<rows.length;i++)for(const s of [-1,1]){
   const cross=([z,w,h])=>[[0,H*h,z*L],[s*w*W*.926,H*(h-.021),L*z],[s*w*W,H*(h-.042),L*z],[s*W*.92,H*(.56+.045*z),L*z]]
   const a=cross(rows[i-1]),b=cross(rows[i])
   for(let j=0;j<3;j++)panel(a[j],b[j],b[j+1],a[j+1],j===2?glass:i===2||i===6?glass:taxi?roof:coat)
  }
  for(const s of [-1,1]){
   for(const i of [1,5]){
    const [z,w,h]=rows[i]
    const [v,r,k]=rows[i===1?2:6]
    panel([s*w*W,h*H-.044,z*L],[s*r*W,k*H-.044,v*L],[s*(r*W+.028),k*H-.087,v*L],[s*(w*W+.026),h*H-.095,z*L],coat)
   }
   if(!fast)panel([s*W*.93,.562*H,.4],[s*W*.93,.562*H,.29],[s*W*.71,.96*H,.29],[s*W*.71,.96*H,.40],dark)
   box(s*W*.998,.62*H,-.665,.237,.095,.145,coat)
   box(s*W*1.035,.62*H,-.591,.144,.062,.014,glass)
   box(s*.661,.232,L,.235,.08,.051,chrome)
   box(s*.661,.232,L+.028,.2,.056,.016,dark)
   box(s*.876,.254,.015,.11,.06,1.78,dark)
   for(const z of (fast?[.05]:[.03,1.03]))box(s*W*.99,H*.491,z,.035,.026,.156,chrome)
   panel([s*W*.961,H*.521,-1.09],[s*W*.993,H*.552,1.69],[s*W*.993,H*.563,1.69],[s*W*.961,H*.533,-1.09],chrome)
   box(s*.84,H*.495,L-.04,.067,.068,.202,tail)
   box(s*.63,H*.489,L+.066,.347,.013,.012,signal)
   box(s*.625,.247,L-.016,.24,.016,.052,tail)
  }
  box(0,H*.285,-L,1.16,.165,.08,dark)
  box(0,H*.557,L-.012,1.572,.021,.079,coat)
  box(0,H*.405,L+.012,.092,.029,.015,chrome)
  box(0,H*.347,L+.021,1.59,.012,.023,chrome)
  for(let j=-2;j<=2;j++)box(0,H*.286+j*.028,-L-.045,.987,.008,.01,chrome)
  box(0,H*.34,L,1.63,.087,.042,dark)
  box(0,H*.49,L+.012,1.64,.075,.022,dark)
  if(fast||kind==='saloon')box(0,H*.507,L+.036,1.52,.023,.015,tail)
  if(taxi){
   box(0,H+.071,.022,.49,.138,.22,roof)
   box(0,H+.076,.139,.42,.086,.012,signal)
   for(let i=-1;i<=1;i++)box(i*.084,H+.076,.148,.032,.067,.01,dark)
  }
 }
 box(0,.39,L+.035,.421,.105,.021,roof)
 for(let j=-3;j<=3;j++)box(j*.042,.391,L+.048,.025,.051,.009,dark)
 for(const s of [-1,1]){
  axle=null
  const h=bus?.77:.49*H
  const x=bus?.98:.621
  box(s*x,h,L+.04,bus?.203:.415,bus?.34:.073,.046,tail)
  box(s*x,h-.092,L+.046,.258,.028,.022,tail)
  box(s*x,bus?.67:H*.337,-L-.018,bus?.336:.354,.082,.08,head)
  box(s*x,bus?.78:H*.396,-L-.014,.34,.022,.065,head)
  const radius=bus?.50:fast?.335:.344
  for(const z of bus?[-3.02,1.94,3.13]:[-L*.619,L*.602]){
   axle=[z,radius]
   const pt=(i,r,w)=>[s*(W+w),radius+Math.cos(i*Math.PI/10)*r,z+Math.sin(i*Math.PI/10)*r]
   for(let i=0;i<20;i++){
    for(const [outer,inner,w,f] of [[1.095,1,.027,dark],[1,.747,.04,rubber],[.747,.693,.048,chrome],[.693,.19,.049,dark],[.19,0,.055,chrome]]){
     panel(pt(i,outer*radius,w),pt(i+1,outer*radius,w),pt(i+1,inner*radius,w),pt(i,inner*radius,w),f)
    }
    panel(pt(i,radius,-.184),pt(i+1,radius,-.184),pt(i+1,radius,.039),pt(i,radius,.039),rubber)
    if(i%2===0)panel(pt(i,radius*.695,.054),pt(i+.45,radius*.695,.054),pt(i+1.4,radius*.18,.057),pt(i+.47,radius*.18,.057),chrome)
   }
  }
 }
 return {positions,details,indices,hubs}
}

const vertexShader=`
attribute float finish;
attribute vec2 hub;
uniform float spin;
varying float kind;
varying vec3 norm,eye,pos;
void main(){
 vec3 loc=position,N=normal;
 if(hub.y>0.){
   mat2 roll=mat2(cos(spin),-sin(spin),sin(spin),cos(spin));
   loc.yz=roll*(loc.yz-hub.yx)+hub.yx;
   N.yz=roll*N.yz;
 }
 vec4 p=modelViewMatrix*vec4(loc,1.);
 pos=loc;norm=normalMatrix*N;eye=-p.xyz;kind=finish;
 gl_Position=projectionMatrix*p;
}`
const fragmentShader=`
varying float kind;
varying vec3 norm,eye,pos;
uniform vec3 tint,ambient;
uniform float stopLamp;
void main(){
 vec3 v=normalize(eye),n=normalize(norm);
 n=faceforward(n,-v,n);
 float d=length(eye),reflection=reflect(-v,n).y;
 float rim=pow(1.-max(0.,dot(v,n)),3.);
 float horizon=exp(-abs(reflection-.13)*15.);
 float stream=smoothstep(-.65,.65,sin(pos.z*1.34+pos.y*.9+v.x*4.));
 float belt=exp(-abs(reflection-.06)*29.);
 float neon=exp(-abs(reflection-.17+.048*pos.z)*34.);
 vec3 glint=mix(vec3(.23,.54,.95),vec3(1.,.61,.32),stream);
 vec3 color=tint;
 if(kind>6.5)color=vec3(.89,.87,.78);
 vec3 c=color*(.45+.31*max(0.,n.y)+.11*abs(n.z)) + .11*ambient +glint*(.17*horizon+.18*rim+.02+.21*neon+.25*belt);
 if(kind>0.5&&kind<1.5)c=vec3(.026,.041,.065)+glint*(.16*horizon+.20*rim+.19*neon)+ambient*(.12+.33*smoothstep(.01,.48,reflection));
 if(kind>0.5&&kind<1.5&&abs(pos.z)>4.73){
   float b=fract(pos.y-1.015+(pos.y>2.?-.46:0.));
   c+=vec3(.95,.61,.32)*smoothstep(.69,.98,b)*.31;
   c+=vec3(.055,.081,.126)*smoothstep(-.30,1.,pos.x+pos.y*.3-.8);
 }
 if(kind>1.5&&kind<2.5)c=vec3(.036,.045,.07)+.07*rim;
 if(kind>2.5&&kind<3.5)c=vec3(.31,.34,.4)+.36*abs(n.y)+glint*(.35*horizon+.21*rim);
 if(kind>3.5&&kind<4.5)c=mix(vec3(.95,.031,.022),vec3(1.,.39,.15),stopLamp);
 if(kind>4.5&&kind<5.5)c=vec3(.89,.98,1.);
 if(kind>5.5&&kind<6.5)c=vec3(1.,.72,.33);
 if(kind>7.5)c=vec3(.035,.039,.052);
 float fog=smoothstep(60.,320.,d);
 gl_FragColor=vec4(mix(c,ambient,fog*.82),1.);
}`

export function cityCars({world,mesh,geo,Attr,shader,vec,makeShadow,group}){
 const shapes=new Map(),slots=[]
 function shape(kind){
  if(shapes.has(kind))return shapes.get(kind)
  const {positions,details,indices,hubs}=coachwork(kind)
  const g=geo(positions,[],indices)
  g.deleteAttribute('uv')
  g.setAttribute('finish',new Attr(new Float32Array(details),1))
  g.setAttribute('hub',new Attr(new Float32Array(hubs),2))
  g.computeVertexNormals()
  shapes.set(kind,g)
  return g
 }
 function make(kind){
  const uniforms={tint:{value:vec()},ambient:{value:vec()},stopLamp:{value:0},spin:{value:0}}
  const body=reflectOnRoad(new mesh(shape(kind),new shader({uniforms,vertexShader,fragmentShader,side:2})))
  const rig=new group(),shade=makeShadow()
  shade.material.uniforms.front.value.set(1.44,.86,.14)
  shade.material.uniforms.rear.value.set(-1.44,.86,.14)
  rig.add(body,shade)
  world.add(rig)
  return {rig,body,uniforms,shade}
 }
 function update(cars,route,d,dt,camera){
  let count=0
  for(const c of cars){
   const p=route.sample(c.d,0,c.x)
   if(camera && Math.hypot(camera.x-p.x,camera.z-p.z)<c.half+.72)continue
   const {rig,body,uniforms,shade}=slots[count++]??=make(c.kind)
   rig.visible=true
   rig.position.set(p.x,0,p.z)
   rig.rotation.y=-p.h-c.turn+(c.dir<0?Math.PI:0)
   body.geometry=shape(c.kind)
   shade.scale.set(c.half/2.33,c.kind==='bus'?1.24:1,1)
   uniforms.tint.value.set(c.paint>>16,(c.paint>>8)&255,c.paint&255).multiplyScalar(1/255)
   uniforms.ambient.value.set(...(route.sh?[.37,.29,.44]:[.12,.21,.31]))
   uniforms.stopLamp.value=+c.braking
   uniforms.spin.value=c.progress/(c.kind==="bus"?.50:c.kind==="coupe"?.335:.344)
  }
  for(let i=count;i<slots.length;i++)slots[i].rig.visible=false
 }
 return {update,clear(){for(const {rig} of slots)rig.visible=false}}
}
