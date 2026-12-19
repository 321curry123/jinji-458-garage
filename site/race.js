import {Drivetrain, isTuned} from './drivetrain.mjs'
import {readTune} from './tuning.js'

// A closed lakeshore spline sampled at equal distances, shared by HUD and physics.
const tau=Math.PI*2,N=768,clamp=(a,l,h)=>Math.max(l,Math.min(h,a))
function course(drift){
 const path=[],arc=[0],p=[],nodes=window.driftRoute
 for(let i=0;i<=N;i++){
  const a=tau*i/N,r=294+28*Math.cos(3*a)+14*Math.sin(5*a)+8*Math.cos(7*a)
  let v={x:-r*Math.cos(a),z:-r*Math.sin(a)*.86}
  if(drift){
   const t=i/N*nodes.length,j=Math.floor(t),f=t-j
   const A=nodes[j%nodes.length],B=nodes[(j+1)%nodes.length],C=nodes[(j+2)%nodes.length]
   const bez=k=>.5*((1-f)**2*(A[k]+B[k])+4*f*(1-f)*B[k]+f*f*(B[k]+C[k]))
   v={x:bez(0)*1.23,z:bez(1)*1.23}
  }
  if(i)arc.push(arc[i-1]+Math.hypot(v.x-path[i-1].x,v.z-path[i-1].z));path.push(v)
 }
 let j=1
 for(let i=0;i<N;i++){
  const d=i*arc[N]/N
  while(arc[j]<d)j++
  let b=path[j-1],c=path[j],f=(d-arc[j-1])/(arc[j]-arc[j-1])
  p.push({x:b.x+(c.x-b.x)*f,z:b.z+(c.z-b.z)*f})
 }
 const get=i=>p[(i+N)%N]
 p.forEach((v,i)=>{let a=get(i-1),b=get(i+1);v.h=Math.atan2(b.x-a.x,a.z-b.z)})
 p.forEach((v,i)=>{let x=get(i+1).h-get(i-1).h;v.k=Math.atan2(Math.sin(x),Math.cos(x))*N/(2*arc[N])})
 return {p,L:arc[N],sample(d,y=0,x=0){
  const u=(d/arc[N]%1+1)%1*N,i=Math.floor(u),a=get(i),b=get(i+1),f=u-i
  const h=a.h+Math.atan2(Math.sin(b.h-a.h),Math.cos(b.h-a.h))*f
  return {x:a.x+(b.x-a.x)*f+x*Math.cos(h),y,z:a.z+(b.z-a.z)*f+x*Math.sin(h),h,k:a.k+(b.k-a.k)*f}
 }}
}
const fmt=v=>v==null?'--:--.--':[Math.floor(v/60),Math.floor(v%60),Math.floor(v*100+1e-8)%100].map(n=>String(n).padStart(2,'0')).join(':').replace(/:(\d\d)$/,'.$1')
export function createRace({s,car,waterfront,eastbank,shadow,phone,budget,scene,cam,group,mesh,plane,material,shader,texture,light,hemi,vec,exit}){
 const $=id=>document.getElementById(id),root=$('race'),hud=$('hud'),overlay=$('overlay'),world=new scene(),camera=new cam(53,1,.08,350)
 let p,L,sample,check,road,entryGate,finishLine,trackGroup,loadedMode,loops,gates
 let free=false,mazda=false,view=0,zoom=0
 const accent={value:0},cruise={value:0},pulse={value:0},motion=matchMedia('(prefers-reduced-motion: reduce)')
 function setView(next){
  view=next
  racerc.visible=view!==2
  $('cockpit').hidden=view!==2
  const title='切换视角 C · 当前'+['跟车','远景','第一人称'][view]
  $('pov').title=title
  $('pov').setAttribute('aria-label',title)
 }
 $('pov').onclick=()=>setView((view+1)%3)
 let rxModel,bull=false

 function prepare(drift){
  if(loadedMode===drift)return
  if(trackGroup){
   world.remove(trackGroup)
   const materials=new Set()
   trackGroup.traverse(o=>{if(o.isMesh){o.geometry.dispose();materials.add(o.material)}})
   materials.forEach(m=>{m.map?.dispose();m.dispose()})
  }
  trackGroup=new group();world.add(trackGroup)
  ;({p,L,sample}=course(drift))
  check=[.25,.5,.75,1].map(v=>v*L)
  buildTrack(drift);loadedMode=drift
 }
 const racerc=new group();world.add(racerc);racerc.add(car);car.rotation.y=-Math.PI/2
 car.children.forEach(m=>{if(m.material.uniforms?.power){m.material=m.material.clone();m.material.uniforms.power.value=1}})
 const shade=shadow.clone();shade.rotation.z=Math.PI/2;racerc.add(shade)
 world.add(new hemi(0xe2efff,0x586188,2))
 for(const [color,x,y,z] of [[0xffdcc2,3,6,3],[0x8bcaff,-3,4,-5]]){
  let l=new light(color,3.4);l.position.set(x,y,z);world.add(l)
 }
 const quad=(w,h,m)=>new mesh(new plane(w,h),m)
 // Pan the lake painting with the camera, keeping the horizon level.
 const sky=quad(2,2,new shader({depthWrite:false,depthTest:false,uniforms:{lake:{value:waterfront},marina:{value:eastbank},purple:accent,cruise,bearing:{value:0},aspect:{value:1}},
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}`,
 fragmentShader:`uniform sampler2D lake,marina;uniform float cruise,purple,bearing,aspect;varying vec2 v;
 void main(){float a=bearing+atan((v.x-.5)*aspect);
 float u=.5+.48*sin(a-.33);
 float y=clamp(.65+(v.y-.59)*.59,.503,.998);
 vec3 c=texture2D(lake,vec2(u,y)).rgb;
 if(cruise>.5){
  float u2=.5+.44*sin(a-.79);
  c=texture2D(lake,vec2(u2,clamp(.164+(v.y-.585)*.91,.004,.496))).rgb*vec3(1.26,1.02,.92);
 }else if(purple>.5){
  c=texture2D(marina,vec2(.5+.48*sin(a+.06),clamp(.681+(v.y-.57)*.72,.505,.997))).rgb*vec3(1.22,.82,1.25);
 }
 c=mix(c,vec3(.009,.047,.092),smoothstep(cruise>.5?.865:.91,1.,y));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}))
 sky.frustumCulled=false;sky.renderOrder=-100;world.add(sky)
 const Attr=sky.geometry.attributes.position.constructor
 function geo(pos,uv,idx){
  const g=new plane(1,1);g.deleteAttribute('normal');g.setAttribute('position',new Attr(new Float32Array(pos),3));g.setAttribute('uv',new Attr(new Float32Array(uv),2));g.setIndex(idx);return g
 }
 function buildTrack(drift){
 const pos=[],uv=[],idx=[]
 for(let i=0;i<=N;i++){
  let d=L*i/N
  for(const x of [-8,8]){let v=sample(d,0,x);pos.push(v.x,0,v.z);uv.push(x,d)}
  if(i){let a=i*2;idx.push(a-2,a-1,a,a,a-1,a+1)}
 }
 road=new mesh(geo(pos,uv,idx),new shader({side:2,uniforms:{drift:accent,cruise,span:{value:L/4},pace:{value:0},lane:{value:0}},
 vertexShader:`varying vec2 v;varying float dep;void main(){v=uv;vec4 m=modelViewMatrix*vec4(position,1.);dep=-m.z;gl_Position=projectionMatrix*m;}`,
 fragmentShader:`varying vec2 v;varying float dep;uniform float span,lane,drift,cruise,pace;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 void main(){
 float x=v.x,y=v.y,r=abs(x),aa=clamp(fwidth(x)+.01,.01,.26);
 float noise=hash(floor(v*vec2(34.,82.)))-.5;
 float ripple=hash(floor(v*vec2(2.,39.)))-.5;
 ripple*=1.-pace*.56;
 float wet=x+noise*.26+ripple*.13+sin(y*4.)*.032;
 float n=noise*.06+.05*sin(33.*x+noise);
 vec3 c=vec3(.105,.142,.204)+noise*.065;
 c+=vec3(.1,.15,.19)*pow(max(0.,cos(x*1.6+n)),10.);
 float pool=pow(.5+.5*cos(y*.26+noise*.52),3.);
 c+=vec3(.92,.54,.21)*pool*exp(-abs(x+5.+n*5.)*.96);
 c+=vec3(.19,.49,.61)*pool*exp(-abs(x-6.+n*4.));
 float lamp=pow(.5+.5*cos(y*.34+noise*.64),3.);
 float spread=.65+noise*.32+ripple*.4;
 c+=spread*vec3(1.,.69,.29)*(lamp+.13)*(exp(-abs(wet+4.1)*3.)+exp(-abs(wet+6.72)*6.));
 c+=spread*vec3(.95,.7,.52)*(.35+pool)*exp(-abs(wet-4.5)*5.);
 c+=spread*vec3(.19,.52,.84)*(.32+lamp)*exp(-abs(wet-3.4)*4.);
 c+=vec3(.18,.19,.20)*exp(-abs(x-lane)*.44)*smoothstep(7.,14.,dep)*(1.-smoothstep(14.,43.,dep));
 c+=vec3(.75,.035,.02)*exp(-abs(abs(x-lane+n)-.71)*5.)*(1.-smoothstep(3.,6.,dep));
 float line=1.-smoothstep(.055,.055+aa,abs(r-2.5));
 c=mix(c,vec3(.74,.83,.91),max(line*step(6.,mod(y,10.)),1.-smoothstep(.09,.09+aa,abs(r-7.22))));
 float ahead=drift+cruise>.5?200.:y<32.?32.-y:mod(-y,span);
 vec3 tint=mix(vec3(.07,1.,.85),vec3(.91,.12,1.),drift);
 float gate=1.-smoothstep(0.,28.,ahead);
 c+=vec3(.07,1.,.86)*gate*exp(-abs(r-7.13+n*3.)*.95)*(.72+noise*.44);
 float arrow=abs(mod(y+abs(x)*.66,6.)-3.);
 c+=vec3(.1,1.,.85)*(1.-smoothstep(.24,.43,arrow))*(1.-smoothstep(1.32,1.52,r))*(1.-smoothstep(46.,72.,ahead))*(.65+noise*.28);
 c+=tint*exp(-abs(r-5.8+noise*.23)*1.5)*pow(.5+.5*cos(y*.37),3.)*(.18+noise*.14);
 if(drift>.5){
   float curb=smoothstep(6.85,6.91,r);
   c=mix(c,mix(vec3(.69,.04,.14),vec3(.92,.82,.9),step(.5,fract(y*.32))),curb*.91);
   c+=vec3(.95,.018,.77)*exp(-abs(r-6.14+noise*.25+ripple*.23)*1.64)*(.71+noise*.28);
   c+=vec3(.51,.032,.56)*exp(-abs(r-4.8+noise*.65)*1.8)*(.64+ripple*.38);
 }
 if(cruise>.5)c+=vec3(.88,.46,.11)*spread*(.21+lamp)*exp(-abs(abs(wet)-5.65)*1.35);
 if(drift+cruise<.5&&y>3.&&y<4.6)c=vec3(.09+.69*mod(floor(x*2.5)+floor((y-3.)*2.5),2.));
 c+=pace*vec3(.14,.18,.22)*pool*smoothstep(3.,7.,r)*(1.-smoothstep(5.,27.,dep));
 gl_FragColor=vec4(mix(c,vec3(.19,.28,.36),smoothstep(55.,200.,dep)),1.);
 }`}))
 trackGroup.add(road)
 // Finite chunks allow frustum culling of the promenade.
 for(let j=0;j<24;j++){
  const vertices=[],colors=[],indices=[],phases=[]
  function face(a,b,c,d,col,phase=-1){
   let i=vertices.length/3
   for(let v of [a,b,c,d]){vertices.push(v.x,v.y,v.z);phases.push(phase);colors.push(col>>16,(col>>8)&255,col&255)}
   indices.push(i,i+1,i+2,i,i+2,i+3)
  }
  function strip(d,end,x,y,X,Y,col){face(sample(d,y,x),sample(end,y,x),sample(end,Y,X),sample(d,Y,X),col)}
  const start=j*L/24
  for(let i=0;i<32;i++){
   let d=start+i*L/N,end=d+L/N
   strip(d,end,-8,0,drift?-12:-32,-.3,0x182531)
   for(let side of [-1,1]){
    const x=side*7.92
    if(drift){
     strip(d,end,x,.91,x,1.06,0xff4efa)
     strip(d,end,x,.96,x,1.01,0xffceff)
     strip(d,end,x,.33,x,.38,0xe91ffe)
    }
    // Continuous curb with a narrow bevel; keep the warm reflectors.
    strip(d,end,x,0,x,.35,i%4<2?0x283848:0x3b4c59)
    strip(d,end,x,.35,x+side*.24,.35,0x66727b)
    if(!drift&&side<0&&i%3===1){
     const h=.4+.42*Math.abs(Math.sin(d)),z=-9.8-.63*Math.cos(d)
     const a=sample(d,-.06,z+.8),b=sample(d+1.9,-.06,z+.68),c=sample(d+2.1,-.06,z-.8),e=sample(d,-.06,z-.55)
     const f=sample(d+.38,h,z+.33),g=sample(d+1.44,h*.79,z+.42),l=sample(d+1.68,h*.69,z-.48),m=sample(d+.31,h*.93,z-.34)
     face(a,b,g,f,0x28303b);face(b,c,l,g,0x161e27);face(c,e,m,l,0x202834);face(e,a,f,m,0x41404a);face(f,g,l,m,0x58545a)
    }
    if(!drift)strip(d,end,x,.97,x,1.04,0xa1aebb)
    strip(d,end,x,.64,x,.69,0x506073)
    strip(d,d+.1,x,0,x,1.05,0x26323c)
    if(i%2===0)strip(d,d+.44,x-.03*side,.19,x-.03*side,.27,0xffde96)
   }
   if(i%(drift?16:8)===0){
    strip(d,d+.19,-8.7,0,-8.7,6.7,0x1f2530);strip(d,d+.2,-8.7,6.7,-6,6.7,0xffeba5)
    strip(d,d+.6,-6.9,6.65,-5.8,6.65,0xffe9ac)
    strip(d,d+.25,7.83,1.03,7.83,1.24,0x71fff5)
   }
   const curve=sample(d+(drift?7:20)).k
   if(i%(drift?6:4)===0&&Math.abs(curve)>.003){
    let side=Math.sign(curve),x=-side*7.75
    let bias=0;const a=(dx,y)=>sample(d+side*dx*.6+bias,y,x+dx*.8)
    face(a(-1,1.1),a(1,1.1),a(1,2.56),a(-1,2.56),0x0a2438);bias=-.06
    for(const u of [-.65,.05])for(const v of [-1,1])face(a(side*u,1.83+v*.56),a(side*(u+.35),1.83+v*.56),a(side*(u+.8),1.83),a(side*(u+.45),1.83),i%8===0?0x4bffe0:0x49ffde,tau*(j*32+i)/(drift?120:112))
   }
  }
  const g=geo(vertices,[],indices);g.deleteAttribute('uv');g.setAttribute('color',new Attr(new Float32Array(colors.map(v=>v/255)),3))
  g.setAttribute('phase',new Attr(new Float32Array(phases),1))
  trackGroup.add(new mesh(g,new shader({side:2,uniforms:{purple:accent,cruise,pulse},vertexShader:`
    uniform float purple,cruise,pulse;
    attribute vec3 color;
    attribute float phase;
    varying vec3 c;
    void main(){
     vec4 p=modelViewMatrix*vec4(position,1.);
     vec3 base=color;
     if(phase>=0.){
      base=mix(color,vec3(1.,.23,1.),purple);
      base=mix(base,vec3(1.,.8,.39),cruise);
      if(pulse>=0.){
       float wave=.5+.5*cos(pulse-phase);
       base=mix(base*.54,mix(base,vec3(1.),.22),wave);
      }
     }
     c=mix(base,vec3(.12,.21,.31),smoothstep(50.,240.,-p.z));
     gl_Position=projectionMatrix*p;
    }`,fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}`})))

 }
 // A tiled, backlit canopy with a fixed seed. No per-frame foliage generation.
 {
  let seed=793
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const trees=document.createElement('canvas');trees.width=1536;trees.height=512
  const b=trees.getContext('2d')
  function glow(x,y,r,color){
   b.globalCompositeOperation='source-over';let g=b.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#ffc26500');b.fillStyle=g;b.fillRect(x-r,y-r,r*2,r*2);b.globalCompositeOperation='source-over'
  }
  // Three silhouettes, drawn once. Leave a clear gutter for mipmaps.
  for(let i=0;i<3;i++){
   const x=i*512+256,y=158+rand()*38
   b.fillStyle='#151921';b.fillRect(x-10,y,21,512-y)
   b.fillStyle='#805837';b.fillRect(x-9,y,3,512-y)
   for(let m=0;m<36;m++){
    const a=rand()*tau,r=Math.sqrt(rand()),u=x+Math.cos(a)*159*r,v=y+Math.sin(a)*105*r
    b.strokeStyle='#292327';b.lineWidth=5;b.beginPath();b.moveTo(x,341);b.quadraticCurveTo(x+(u-x)*.6,280,u,v);b.stroke()
    for(let k=0;k<145;k++){
     const t=rand()*tau,q=rand()*60,z=v+Math.sin(t)*q*.8
     b.fillStyle=['#091c20','#13302c','#172d28','#25382f','#112128','#091420'][Math.floor(rand()*6)]
     if(z>y+16&&rand()<.33)b.fillStyle=rand()<.17?'#ffc357':'#75562d'
     b.beginPath();b.ellipse(u+Math.cos(t)*q,z,3+rand()*9,2+rand()*4,t,0,tau);b.fill()
    }
   }
   glow(x,298,124,'#ffaf3531')
   for(let k=0;k<500;k++){
    const dx=rand()*432-216
    b.fillStyle=rand()<.09?'#82733a':rand()<.5?'#162a23':'#0d1e21'
    b.fillRect(x+dx,502-rand()*(58-Math.abs(dx)*.18),9,11)
   }
  }
  const tex=new texture(trees);tex.colorSpace='srgb'
  const mat=new material({map:tex,alphaTest:.48,side:2,toneMapped:false})
  for(let j=0;j<16;j++){
   const vs=[],us=[],ind=[]
   for(let i=0;i<16;i++){
    if(drift&&i%4!==3)continue
    const d=(16*j+i+.15+rand()*.7)*L/256
    const root=sample(d,0,-11.6-rand()*4),h=6.2+rand()*4.6
    const u=Math.floor(rand()*3)/3
    for(const angle of [.42,2.04]){
     const a=root.h+angle,dx=Math.cos(a)*h*.47,dz=Math.sin(a)*h*.47,n=vs.length/3
     for(const side of [-1,1])for(const y of [-.12,h]){
      vs.push(root.x+side*dx,y,root.z+side*dz);us.push(u+(side<0?.005:.328),y<0?0:1)
     }
     ind.push(n,n+1,n+2,n+2,n+1,n+3)
    }
   }
   trackGroup.add(new mesh(geo(vs,us,ind),mat))
  }
 }
 function gate(d,name){
  const a=sample(d),base=new group();base.position.set(a.x,0,a.z);base.rotation.y=-a.h;trackGroup.add(base)
  const board=document.createElement('canvas');board.width=1024;board.height=512;const b=board.getContext('2d')
  b.shadowColor='#00ffe5';b.shadowBlur=26;b.fillStyle='#072334';b.fillRect(114,120,796,78)
  b.fillStyle='#7efff6';b.fillRect(114,120,796,4);b.fillRect(114,194,796,4)
  for(let x of [114,900]){
   const g=b.createLinearGradient(0,0,0,490);g.addColorStop(0,'#00fff900');g.addColorStop(.35,'#33fff6aa');g.addColorStop(.96,'#00ffeeb0');g.addColorStop(1,'#0deeff00')
   b.fillStyle=g;b.fillRect(x-11,0,32,490)
   b.fillStyle='#aaffff';b.fillRect(x,124,5,320);b.fillRect(x+10,124,2,320)
   b.fillStyle='#00ffdb';b.fillRect(x-5,419,20,24)
  }
  b.shadowBlur=9;b.textAlign='center';b.font='italic 900 47px Arial';b.fillStyle='#8efff1';b.fillText(name,512,175)
  for(let i=0;i<6;i++)for(let j=0;j<4;j++)if((i+j)%2)for(let x of [129,789])b.fillRect(x+i*17-j*3,125+j*17,17,17)
  let tex=new texture(board);tex.colorSpace='srgb'
  const banner=quad(20,10,new material({map:tex,side:2,transparent:true,depthWrite:false,toneMapped:false}));banner.position.y=3.65;base.add(banner)
  return base
 }
 if(!drift){
 gates=check.slice(0,3).map((d,i)=>gate(d,'CHECKPOINT  '+(i+1)+'/3'))
 finishLine=gate(L,'FINISH')
 entryGate=gate(32,'JINJI LAKE');
 }
 }
 const ctx=$('track').getContext('2d')
 function map(){
  ctx.clearRect(0,0,320,210)
  ctx.save();ctx.translate(160,112);ctx.scale(drifting?.62:.347,drifting?.68:.32);ctx.lineWidth=13;ctx.strokeStyle='#dae5f0'
  ctx.beginPath();p.forEach(v=>ctx.lineTo(v.x,v.z));ctx.closePath();ctx.stroke()
  if(!drifting&&!free)check.forEach((d,i)=>{let a=sample(d);ctx.fillStyle=i<cp?'#44ffdc':'#bd76ff';ctx.beginPath();ctx.arc(a.x,a.z,21,0,tau);ctx.fill()})
  const v=sample(dist);ctx.translate(v.x,v.z);ctx.rotate(v.h);ctx.beginPath();ctx.moveTo(0,-38);ctx.lineTo(28,30);ctx.lineTo(0,19);ctx.lineTo(-28,30);ctx.closePath();ctx.strokeStyle='#002b36';ctx.stroke();ctx.fillStyle='#45ffe2';ctx.fill();ctx.restore()
 }
 let wind
 let open=false,paused=false,done,dist,x,vel,dx,cp,elapsed,prev,steer,slip,best,flash,until,clock,muted=false,ac,gain,osc
 const held=new Map(),buttons=[...hud.querySelectorAll('[data-btn]')],down=k=>{for(const v of held.values())if(v===k)return true;return false}
 let drifting,total,chain,combo,angle,grace,streak,peak,topChain,lapSplits,recordSplits,difference,wall,camSlip,skid
 const count=phone?48:88,indices=[],uvs=[]
 for(let j=0;j<count*2;j++){
  let i=j*4;indices.push(i,i+1,i+2,i+1,i+3,i+2);uvs.push(0,0,1,0,0,1,1,1)
 }
 const rubber=new mesh(geo(new Float32Array(count*24),uvs,indices),new shader({transparent:true,depthWrite:false,side:2,
 vertexShader:'varying float u;void main(){u=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying float u;void main(){gl_FragColor=vec4(.012,.009,.022,.63*smoothstep(0.,.17,min(u,1.-u))*(.85+.15*cos(u*45.)));}'}))
 rubber.frustumCulled=false;world.add(rubber)
 const cloud=document.createElement('canvas');cloud.width=cloud.height=96
 const pen=cloud.getContext('2d')
 for(let i=0;i<70;i++){
  let a=i*2.4,r=28*Math.sqrt(i/70),u=48+r*Math.cos(a),v=48+r*Math.sin(a)
  let g=pen.createRadialGradient(u,v,0,u,v,19);g.addColorStop(0,'#e5e9ff4a');g.addColorStop(1,'#daeaff00');pen.fillStyle=g;pen.fillRect(0,0,96,96)
 }
 const fogTex=new texture(cloud),puffs=[]
 let previous=null,slot=0,nextFog=0,nextMark=0
 function resetFX(){
  previous=null;nextFog=nextMark=slot=0;rubber.visible=false;rubber.geometry.attributes.position.array.fill(0)
  for(const q of puffs)q.visible=false
 }
 function effects(a,yaw){
  const sliding=angle>9&&vel>8
  if(!sliding)previous=null
  if(sliding&&elapsed>=nextMark){
   const ca=Math.cos(yaw),sa=Math.sin(yaw),pair=[]
   for(let i=0;i<2;i++){
    const w=(i-.5)*1.56,X=a.x-1.34*sa+w*ca,Z=a.z+1.34*ca+w*sa
    const edge=[X-.135*ca,.018,Z-.135*sa,X+.135*ca,.018,Z+.135*sa];pair.push(edge)
    if(previous){
     const pos=rubber.geometry.attributes.position,index=slot*24+i*12
     pos.array.set(previous[i],index);pos.array.set(edge,index+6);pos.needsUpdate=true;rubber.visible=true
    }
    if(elapsed>=nextFog){
     let q=puffs.find(f=>!f.visible)
     if(!q&&puffs.length<(phone?8:16)){
      q=quad(1,1,new shader({uniforms:{fogArt:{value:fogTex},power:{value:0}},transparent:true,depthWrite:false,
       vertexShader:`varying vec2 v;varying float h;void main(){v=uv;vec4 pos=modelMatrix*vec4(position,1.);h=pos.y;gl_Position=projectionMatrix*viewMatrix*pos;}`,
       fragmentShader:`varying vec2 v;varying float h;uniform sampler2D fogArt;uniform float power;void main(){gl_FragColor=vec4(.82,.79,.93,texture2D(fogArt,v).a*power*smoothstep(.01,.28,h));}`}));world.add(q);puffs.push(q)
     }
     if(q){q.visible=true;q.birth=elapsed;q.position.set(X-.32*sa,.2,Z+.32*ca);q.spin=Math.random()*6;q.strength=Math.min(.54,angle*.025)}
    }
   }
   if(elapsed>=nextFog)nextFog=elapsed+(phone?.115:.065)
   slot=(slot+1)%count;previous=pair;nextMark=elapsed+.018
  }
  for(let q of puffs)if(q.visible){
   let age=(elapsed-q.birth)/.53
   if(age>=1){q.visible=false;continue}
   q.position.y=.2+.45*age;q.scale.setScalar(1.14+age*2.48);q.quaternion.copy(camera.quaternion);q.rotateZ(q.spin+age*.5);q.material.uniforms.power.value=q.strength*(1-age)
  }
 }
 function tireAudio(){
  const buf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),data=buf.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  const src=ac.createBufferSource(),filter=ac.createBiquadFilter()
  src.buffer=buf;src.loop=true;filter.type='bandpass';filter.frequency.value=1700;filter.Q.value=2
  skid=ac.createGain();skid.gain.value=0;src.connect(filter);
  const air=ac.createBiquadFilter();air.type='lowpass';air.frequency.value=670
  wind=ac.createGain();wind.gain.value=0;src.connect(air);air.connect(wind);wind.connect(ac.destination);filter.connect(skid);skid.connect(ac.destination);src.start()
 }
 function bank(){
  const pts=Math.round(chain)
  total+=pts;topChain=Math.max(topChain,pts)
  if(pts){flash='+'+pts+'　已入账';until=clock+.85}
  chain=grace=streak=0;combo=1
 }
 let drive,tune,baseFov=49,rush=0
 function accelerate(dt,gas,brake,loss){
  vel=drive.step(dt,vel,gas,brake,down('boost'),loss)
 }
 function slidePhysics(dt,gas,brake,curve){
  const latch=down('slide')&&vel>(mazda?6.5:8)
  const target=latch?clamp(steer*(mazda?1.08:.92)+clamp(curve*vel,-1,1)*.32+slip*.39,-1,1):steer*Math.min(.55,vel*.011+Math.abs(curve)*5)
  const grip=tune.grip/100
  slip+=(clamp(target/grip,-1,1)-slip)*(1-Math.exp(-dt*(latch?(mazda?5.6:4.6):(mazda?2.15:2.55))))
  const load=Math.abs(slip)
  accelerate(dt,gas,brake,load*5+(latch?2.4:0))
  const side=steer*Math.min(11,vel*.54)*(1-load*.55)-clamp(curve*vel*vel*.129/grip,-8,8)+slip*1.35
  dx+=(side-dx)*(1-Math.exp(-dt*(5.2-3.45*load)))
  angle=load*tune.angle;if(free)return;wall=Math.max(0,wall-dt)
  if(angle>12&&vel>9&&wall===0){
   streak+=dt;grace=1.35;combo=Math.min(5,1+Math.floor(streak/.75)*.5)
   chain+=dt*(angle-8)*vel*.52*combo;peak=Math.max(peak,combo)
  }else if(grace>0&&(grace-=dt)<=0)bank()
 }
 let storage='jinji.458.tt.1'
 function input(id,value){if(value)held.set(id,value);else held.delete(id);buttons.forEach(b=>b.classList.toggle('on',down(b.dataset.btn)))}
 function clear(){held.clear();input(-1)}
 buttons.forEach(b=>{
  b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);input(e.pointerId,b.dataset.btn)}
  b.onlostpointercapture=b.onpointercancel=b.onpointerup=e=>input(e.pointerId)
 })
 const keys={ArrowUp:'gas',KeyW:'gas',ArrowDown:'brake',KeyS:'brake',ArrowLeft:'left',KeyA:'left',KeyD:'right',ArrowRight:'right',Space:'slide',ShiftLeft:'boost',ShiftRight:'boost'}
 function shift(direction){
  if(open&&!paused&&!done&&clock>=0&&tune.manual)drive.shift(direction,vel)
 }
 $('shiftDown').onclick=()=>shift(-1)
 $('shiftUp').onclick=()=>shift(1)
 window.addEventListener('keydown',e=>{
  if(!open||e.ctrlKey||e.metaKey||e.altKey)return
  if((e.code==='KeyE'||e.code==='KeyQ')&&!e.repeat)shift(e.code==='KeyE'?1:-1)
  if(e.code==='KeyC'&&!paused&&!done&&!e.repeat){$('pov').click();return}
  if(e.code==='Escape'&&!done&&!e.repeat){paused?resume():pause();return}
  if(keys[e.code]&&!paused&&!done&&(keys[e.code]!=='boost'||tune.nitro)){e.preventDefault();input(e.code,keys[e.code])}
 })
 window.addEventListener('keyup',e=>{if(open)input(e.code)})
 // Edvvc, Ferrari 458 Italia (Goodwood 2010), CC BY-SA 3.0
 // https://commons.wikimedia.org/wiki/File:Ferrari_458_Italia.ogg
 // Trim, downmix and overlap once. Only the two mono loops survive decoding.
 let v8Load,v8Loops,v8Voices,lastGear=0,shiftEnd=0
 function engineLoop(recording,start,seconds){
  const hz=recording.sampleRate,n=Math.round(seconds*hz),offset=Math.round(start*hz),fade=Math.round(.085*hz)
  const loop=ac.createBuffer(1,n,hz),out=loop.getChannelData(0)
  for(let ch=0;ch<recording.numberOfChannels;ch++){
   const data=recording.getChannelData(ch)
   for(let i=0;i<n;i++){
    const w=i<fade?.5+.5*Math.cos(Math.PI*i/fade):0
    out[i]+=((1-w)*data[offset+i]+w*data[offset+n+i])/recording.numberOfChannels
   }
  }
  return loop
 }
 function prepareV8(){
  if(mazda||bull||muted||v8Load||v8Loops)return
  v8Load=fetch(new URL('./458-italia.mp3',import.meta.url))
   .then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()})
   .then(bytes=>ac.decodeAudioData(bytes))
   .then(b=>{
    if(b.duration<4.9)throw Error('Short 458 sample')
    v8Loops=[engineLoop(b,.82,.96),engineLoop(b,3.87,.87)]
   }).catch(()=>{v8Load=null})
 }
 function stopV8(){
  if(!v8Voices)return
  for(const {src,amp} of v8Voices){
   amp.gain.setTargetAtTime(0,ac.currentTime,.012)
   src.stop(ac.currentTime+.07)
  }
  v8Voices=null;lastGear=shiftEnd=0
 }
 function playV8(t,rpm,gear,cut,gas,auto,slide){
  if(!v8Voices){
   gain.gain.setTargetAtTime(0,t,.025)
   v8Voices=v8Loops.map(buffer=>{
    const src=ac.createBufferSource(),amp=ac.createGain()
    src.buffer=buffer;src.loop=true;amp.gain.value=0
    src.connect(amp);amp.connect(ac.destination);src.start(t)
    return {src,amp}
   })
  }
  if(lastGear&&gear>lastGear)shiftEnd=t+.092
  lastGear=gear
  const shifting=cut>0||t<shiftEnd
  const speedRatio=auto&&gear>1?.56+.44*rpm:rpm
  const rev=clamp(Math.max(speedRatio,gas?.24:0)+(gas?.15*slide:0),0,1)
  const mix=clamp((rev-.28)/.32,0,1)
  const load=shifting?.32:gas?1:.37
  const low=v8Voices[0],high=v8Voices[1]
  low.src.playbackRate.setTargetAtTime(.49+2.46*rev,t,.08)
  high.src.playbackRate.setTargetAtTime(.166+.834*rev,t,.08)
  low.amp.gain.setTargetAtTime((.41+.56*rev)*load*Math.cos(mix*Math.PI/2),t,.04)
  high.amp.gain.setTargetAtTime((.24+.15*rev)*load*Math.sin(mix*Math.PI/2),t,.04)
 }
 function audio(){
  try{
   if(!ac){ac=new AudioContext();gain=ac.createGain();gain.gain.value=0;gain.connect(ac.destination)
    osc=ac.createOscillator();osc.type='triangle';osc.connect(gain);osc.start();tireAudio()
    const second=ac.createOscillator();second.type='sine';second.frequency.value=49;second.connect(gain);second.start()
   }
   ac.resume().catch(()=>{});prepareV8()
  }catch{}
 }
 function quiet(){stopV8();if(wind)wind.gain.setTargetAtTime(0,ac.currentTime,.015);if(skid)skid.gain.setTargetAtTime(0,ac.currentTime,.015);if(gain)gain.gain.setTargetAtTime(0,ac.currentTime,.015)}
 $('mute').onclick=()=>{muted=!muted;document.body.dataset.mute=muted?'1':'0';$('mute').textContent=muted?'×':'♫';if(muted)quiet();else audio()}
 const page=$('overlay')
 function modal(title,stats){
  quiet();clear();page.hidden=false;$('rt').textContent=title;$('stats').textContent=stats;$('resume').hidden=done;hud.hidden=true
  $(done?'retry':'resume').focus()
 }
 function pause(){
  if(!open||done||paused)return
  paused=true;modal('已暂停',free?'自由驾驶　·　'+((loops*L+dist)/1000).toFixed(2)+' km\n不限圈数　·　空格漂移　·　C 切换视角':drifting?'漂移挑战　'+total+' 分　 /　 '+Math.ceil(90-elapsed)+' 秒\n按住油门，转向时按手刹，松开回正\n空格手刹 · 擦碰会丢失未结算分数':fmt(elapsed)+'　 /　检查点 '+cp+' / 3\n方向键或 WASD 驾驶 · 空格漂移')
 }
 function resume(){paused=false;page.hidden=true;hud.hidden=false;prev=performance.now();audio()}
 function restart(){
  resetResult()
  drive.reset();rush=0
  loops=0;resetFX();total=chain=angle=grace=streak=topChain=wall=camSlip=0;combo=peak=1;lapSplits=[];difference=null
  dist=x=vel=dx=cp=elapsed=steer=slip=until=0;clock=free?0:-3;done=false;flash='';clear();resume();prev=0
 }
 const victory=$('victory'),burst=victory.querySelector('.burst')
 let countFrame,clearBurst
 function resetResult(){
  cancelAnimationFrame(countFrame);clearTimeout(clearBurst);burst.replaceChildren()
  victory.hidden=true;page.classList.remove('finished')
 }
 $('again37').onclick=restart
 $('lobby37').onclick=()=>$('back').click()
 function celebrate(pb){
  quiet();clear();hud.hidden=true;page.hidden=false;page.classList.add('finished');victory.hidden=false
  const score=$('score37'),value=drifting?total:elapsed
  const par=mazda?45:40
  $('grade').textContent=drifting?(total>=20000?'S':total>=10000?'A':total>=3500?'B':'C'):(elapsed<=par?'S':elapsed<=par+10?'A':elapsed<=par+25?'B':'C')
  $('badge').textContent=pb?'NEW RECORD　///':drifting?'DRIFT　///':'TIME ATTACK　///'
  $('pts').hidden=!drifting
  $('summary37').textContent=drifting?'最高连击　×'+peak.toFixed(1)+'　 /　 最佳漂移　'+topChain.toLocaleString('en-US'):'检查点　3/3　 /　 个人最佳　'+fmt(best)
  $('again37').focus({preventScroll:true})
  const display=v=>score.textContent=drifting?Math.round(v).toLocaleString('en-US'):fmt(v)
  display(value)
  if(!muted&&ac&&gain){
   for(const [i,hz] of [523,659,784,1047].entries()){
    const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.095
    o.frequency.value=hz;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.055,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.32)
    o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.33)
   }
  }
  if(motion.matches)return
  const start=performance.now()+400
  function count(now){
   const t=clamp((now-start)/700,0,1)
   display(value*(1-(1-t)**3))
   if(t<1)countFrame=requestAnimationFrame(count)
  }
  count(performance.now())
  for(let i=0;i<(phone?20:28);i++){
   const bit=document.createElement('i'),side=i%2?1:-1
   bit.style.cssText='left:'+(side<0?4:96)+'%;top:'+(36+Math.random()*30)+'%;--x:'+side*(6+Math.random()*12)+'vw;--y:-'+(12+Math.random()*30)+'vh;animation-delay:'+(.2+Math.random()*.16)+'s'
   burst.append(bit)
  }
  clearBurst=setTimeout(()=>burst.replaceChildren(),1850)
 }

 function finish(){
  done=true
  if(drifting){
   bank()
   const pb=total>0&&(best==null||total>best)
   if(pb){best=total;try{localStorage.setItem(storage,String(best))}catch{}}
   celebrate(pb);return
  }
  const pb=best==null||elapsed<best
  if(pb){best=elapsed;recordSplits=lapSplits;try{localStorage.setItem(storage+'.cp',JSON.stringify(lapSplits));localStorage.setItem(storage,String(best))}catch{}}
   celebrate(pb);return
 }
 $('hold').onclick=pause;$('resume').onclick=resume;$('retry').onclick=restart
 $('back').onclick=()=>{resetResult();open=false;clear();quiet();root.hidden=true;document.body.classList.remove('driving');document.querySelector('main').inert=false;exit()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});window.addEventListener('blur',pause)
 function size(){
  if(!open)return
  const W=root.clientWidth,H=root.clientHeight
  camera.aspect=W/H;camera.fov=baseFov=Math.max(49,Math.atan(.67/camera.aspect)*360/Math.PI);camera.updateProjectionMatrix()
  sky.material.uniforms.aspect.value=Math.min(2,camera.aspect)
  s.setDrawingBufferSize(W,H,Math.min(devicePixelRatio,1.5,Math.sqrt(Math.min(budget,phone?760000:1200000)/(W*H))))
 }
 new ResizeObserver(size).observe(root)
 function start(mode,rx,id){
  stopV8();bull=id===2;mazda=id===4;free=mode==='free';cruise.value=+free
  if(rxModel!==rx){
   if(rxModel)racerc.remove(rxModel)
   if(rx){rx.rotation.y=-Math.PI/2;racerc.add(rx)}
   rxModel=rx
  }
  car.visible=!rx
  root.classList.toggle('cruise',free);setView(0);zoom=0
  $('retry').textContent=free?'回到起点':'重新挑战'
  root.querySelector('.sheet small').textContent='JINJI LAKE　 /　 '+(mazda?'RX-7 FD':bull?'HURACÁN':'458 ITALIA')

  drifting=mode==='drift';storage=drifting?'jinji.458.drift90.1':'jinji.458.tt.1'
  if(bull)storage=storage.replace('.458.','.huracan.')
  if(mazda)storage=storage.replace('.458.','.rx7.')
  drive=new Drivetrain(id,readTune(id),drifting)
  tune=drive.tune
  if(isTuned(id,tune))storage+='.custom'
  root.setAttribute('aria-label',free?'金鸡湖自由驾驶':drifting?'滨水漂移挑战':'金鸡湖计时挑战')
  $('shifts').hidden=!tune.manual
  $('nitro').hidden=!tune.nitro
  root.classList.toggle('sliding',drifting)
  $('kind').textContent=free?'自由驾驶　 FREE DRIVE':drifting?'漂移挑战　 DRIFT':'计时挑战　 TIME ATTACK'
  recordSplits=[];try{recordSplits=JSON.parse(localStorage.getItem(storage+'.cp'))||[]}catch{}
  accent.value=drifting?1:0;prepare(drifting);if(!drifting)gates.forEach(g=>g.visible=!free)
  open=true;document.body.classList.add('driving');root.hidden=false;document.querySelector('main').inert=true;root.prepend(s.domElement)
  best=null;try{best=Number(localStorage.getItem(storage))||null}catch{}
  size();restart()
 }
 function update(dt){
  clock+=dt
  if(clock<0)return
  dt=Math.min(dt,clock,drifting?90-elapsed:Infinity)
  const gas=down('gas'),brake=down('brake'),turn=+down('right')-down('left'),curve=sample(dist).k
  const stability=drifting?0:clamp((vel-42)/36,0,1)
  steer+=(turn*tune.steering/100*(1-.14*stability)-steer)*(1-Math.exp(-(mazda?11:bull?9.8:9)*dt))
  if(drifting||free)slidePhysics(dt,gas,brake,curve)
  else{
  slip+=((down('slide')&&vel>9?steer*.36*100/tune.grip:0)-slip)*(1-Math.exp(-5*dt))
  accelerate(dt,gas,brake,5*Math.abs(slip))
  const side=steer*Math.min(14,vel*.63)-clamp(curve*vel*vel*.167*100/tune.grip,-10,10)+slip*2
  dx+=(side-dx)*(1-Math.exp(-dt*(8-2*Math.abs(slip))))
  }
  x+=dx*dt
  if(Math.abs(x)>6.68){
   if(drifting){
    if(wall===0){flash=chain>0?'擦碰 · 连漂中断':'擦碰护栏';until=clock+.8}
    wall=.55;chain=streak=grace=slip=angle=0;combo=1
   }
   x=Math.sign(x)*6.68;dx*=-.27;vel=Math.max(Math.min(vel,13),vel*Math.exp(-1.35*dt))
   if(!drifting&&vel>15){flash='擦碰护栏';until=clock+.4}
  }
  const step=vel*dt*(1-.08*Math.abs(steer))/(1-curve*x)
  dist+=step;elapsed+=dt
  if(free){if(dist>=L){dist-=L;loops++}return}
  if(drifting){
   if(dist>=L){dist-=L;loops++}
   if(elapsed>=90-1e-7){elapsed=90;finish()}
   return
  }
  if(dist>=check[cp]){
   if(cp===3){elapsed-=dt*(dist-L)/step;dist=L;finish();return}
   lapSplits.push(elapsed)
   if(recordSplits[cp]!=null)difference=elapsed-recordSplits[cp]
   cp++;flash='CHECKPOINT  '+cp+'/3';until=clock+1.25
  }
 }
 function frame(){
  if(!open||paused||done)return
  const now=performance.now(),delta=prev?(now-prev)/1000:0;prev=now
  if(delta>2){if(clock<0)return;pause();return}
  for(let r=delta;r>0&&!done;r-=1/90)update(Math.min(r,1/90))
  zoom+=((view===1?1:0)-zoom)*(1-Math.exp(-delta*5))
  camSlip+=((drifting||free?slip:0)-camSlip)*(1-Math.exp(-delta*4))
  const fast=clamp((vel-48)/24,0,1),pace=clamp(vel/90,0,1)
  const target=motion.matches||drifting?0:Math.min(1,pace*.67+fast*fast*(3-2*fast)*.33)
  rush+=(target-rush)*(1-Math.exp(-delta*4))
  const fov=baseFov+Math.min(9,Math.max(0,100-baseFov))*rush
  if(Math.abs(fov-camera.fov)>.035){camera.fov=fov;camera.updateProjectionMatrix()}
  road.material.uniforms.pace.value=rush
  const kick=motion.matches?0:drive.cut*.53
  const a=sample(dist,0,x)
  const camPos=view===2?sample(dist+.25,1.12,x-.32):sample(dist-(drifting?5.81:5.45)-vel*.009-zoom*2.65-rush*.36+kick,(drifting?1.64:1.5)+zoom*1.63,x*.87-camSlip*1.24)
  const aim=view===2?sample(dist+12,.95,x-.32+steer*.85+camSlip*3):sample(dist+8,.6,x*.82+camSlip*2.6)
  if(view===2)$('wheel').style.transform='rotate('+steer*68+'deg)'
  racerc.position.set(a.x,0,a.z);racerc.rotation.y=-a.h-steer*.115-slip*(drifting||free?(mazda?.84:.76):.26)*tune.angle/drive.car.angle
  camera.position.set(camPos.x,camPos.y,camPos.z);camera.lookAt(aim.x,aim.y,aim.z)
  sky.material.uniforms.bearing.value=a.h-p[0].h+camSlip*.18
  road.material.uniforms.lane.value=x
  if(drifting||free)effects(a,-racerc.rotation.y)
  if(skid&&!muted&&!done)skid.gain.setTargetAtTime((drifting||free)&&vel>8?angle*.004:0,ac.currentTime,.06)
  pulse.value=motion.matches?-1:tau*(clock+4)/(drifting?2.15:2.45)
  if(!drifting){entryGate.visible=!free&&dist<48;finishLine.visible=!free&&cp===3;}s.render(world,camera)
  if(delta===0)prev=performance.now()
  const {gear,cut}=drive
  const driftAuto=drifting&&!tune.manual
  const shown=driftAuto?1+Math.floor(vel/12):gear
  const rpm=driftAuto?vel%12/12:clamp(vel*3.6/drive.gears[gear-1],0,1)
  if(tune.nitro){
   $('charge').textContent=Math.round(drive.charge*100)+'%'
   $('nitro').style.setProperty('--fuel',drive.charge*100+'%')
   $('nitro').classList.toggle('active',drive.boosting)
   $('nitro').classList.toggle('cooling',drive.cooldown>0)
  }
  if(wind&&!muted&&!done)wind.gain.setTargetAtTime(.13*pace*pace,ac.currentTime,.18)
  if(ac&&gain&&!muted&&!done){
   const gas=down('gas')||drive.boosting
   if(!mazda&&!bull&&v8Load){if(v8Loops)playV8(ac.currentTime,rpm,shown,cut,gas,driftAuto,clamp(angle/35,0,1))}
   else {
    gain.gain.setTargetAtTime(cut>0?.025:gas?.064:.031,ac.currentTime,.07)
    osc.frequency.setTargetAtTime((mazda?82:bull?68:54)+rpm*(mazda?138:bull?118:94)+vel,ac.currentTime,.06)
   }
  }
  $('speed').textContent=String(Math.round(vel*3.6)).padStart(3,'0');$('gear').textContent=(tune.manual?'M':'')+shown
  $('rpm').style.transform='scaleX('+(.2+rpm*.8)+')'
  if(free){
   $('notice').classList.remove('count')
   $('notice').textContent=clock<6&&vel===0?'按住油门 ↑':clock<until?flash:''
   map();return
  }
  $('lap').textContent=drifting?(chain?'+'+Math.floor(chain):String(total)):fmt(elapsed)
  $('split').textContent=drifting?'×'+combo.toFixed(1):difference==null?'CP '+cp+'/3':(difference>0?'+':'')+difference.toFixed(2)+'s'
  $('split').classList.toggle('behind',!drifting&&difference>0)
  const left=Math.ceil(90-elapsed)
  const display=drifting?String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0'):''
  if($('remain').textContent!==display)$('remain').textContent=display
  $('remain').classList.toggle('urgent',left<=10)
  const recordLabel=drifting?'总分 '+total+'  /  BEST '+(best||0):'BEST  '+fmt(best)
  if($('pb').textContent!==recordLabel)$('pb').textContent=recordLabel
  $('chain').style.transform='scaleX('+Math.max(0,grace/1.35)+')'
  $('angle').textContent=drifting&&chain?Math.round(angle)+'°':''

  $('notice').textContent=clock<0?Math.ceil(-clock):clock<1?'GO!':clock<4&&vel===0?'按住油门 ↑':drifting&&clock<5&&!chain&&clock>=until?'转向 + 手刹漂移':clock<until?flash:''
  $('notice').classList.toggle('count',clock<1)
  map()
 }
 return {start,frame}
}
