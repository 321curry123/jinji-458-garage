import {BodyFeedback, createJets} from './feedback.mjs?v=44'
import {createBrakeLights} from './brake-lights.mjs?v=49'
import {cornering} from './handling.mjs?v=43'
import {createRollingWheels} from './rolling.mjs?v=43'
import {RaceAudio} from './race-audio.js?v=57'
import {Drivetrain, isTuned} from './drivetrain.mjs?v=44'
import {readTune} from './tuning.js?v=44'
import {course, courseMap} from './course.mjs?v=46'
import {detailTexture, panorama, pavement} from './shores.mjs?v=48'
import {loadCanopy, plantAvenue, lampHalo, exposureTravel} from './avenue.mjs?v=45'
import {districts, districtBuilder, finishStructures} from './landmarks.mjs?v=44'
import {RaceClock, recordKey, lapCount, formatTime as fmt, formatGap, validTrace} from './session.mjs?v=46'
import {ChallengeRun, gateLabel, raceGrade, bypass, layout} from './challenges.mjs?v=46'
import {createRivals} from './rivals.mjs?v=53'
import {bindReactions} from './rival-reactions.mjs?v=57'
import {heading} from './traffic.mjs?v=53'
import {bindControls} from './drive-controls.mjs'
import {bindGuidePause} from './driving-guide.mjs?v=55'
import {createOpponents, liveries, resultRows} from './opponents.mjs?v=53'
import {buildChallenges} from './course-props.mjs?v=46'
import {buildGuide,guideModes} from './guide.mjs?v=46'

const tau=Math.PI*2,clamp=(a,l,h)=>Math.max(l,Math.min(h,a))
export async function createRace({s,car,waterfront,eastbank,shadow,phone,budget,scene,cam,group,mesh,plane,material,shader,texture,light,hemi,vec,exit}){
 const anisotropy=s.capabilities.getMaxAnisotropy()
 const trees=await loadCanopy(texture,anisotropy)
 const $=id=>document.getElementById(id),root=$('race'),hud=$('hud'),overlay=$('overlay'),world=new scene(),camera=new cam(53,1,.08,350)
 let p,L,sample,check,bends,road,entryGate,finishLine,lapLine,trackGroup,loadedMode,loops,gates
 let route,raceClock,laps,challenges,props,district,recordTrace,rival
 let guide,guideMode=1
 try{
  const saved=localStorage.getItem('jinji.race.guide')
  if(['0','1','2'].includes(saved))guideMode=+saved
 }catch{}
 let earnedText=''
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
  if(loadedMode===route.key)return
  if(trackGroup){
   world.remove(trackGroup)
   const materials=new Set()
   trackGroup.traverse(o=>{if(o.isMesh){o.geometry.dispose();materials.add(o.material)}})
   materials.forEach(m=>{m.map?.dispose();m.dispose()})
  }
  trackGroup=new group();world.add(trackGroup)
  ;({p,L,sample,check,bends}=route)
  district=districts(route.key)
  prepareMap(drift)
  buildTrack(drift)
  props=buildChallenges({route,group,mesh,material,shader,texture,geo,quad,trackGroup,vec,anisotropy,wind,Attr})
  guide=drift?null:buildGuide({route,mesh,geo,shader,trackGroup,Attr})
  loadedMode=route.key
 }
 const racerc=new group(),suspension=new group()
 world.add(racerc);racerc.add(suspension);suspension.add(car);car.rotation.y=-Math.PI/2
 car.children.forEach(m=>{if(m.material.uniforms?.power){m.material=m.material.clone();m.material.uniforms.power.value=1}})
 // Reuse the showroom quad. A soft chassis footprint and all four tyre
 // contacts share this one pass, with no shadow map or texture reads.
 const shadowOffset={value:vec()}
 const contactShadow=new mesh(shadow.geometry,new shader({
  transparent:true,depthWrite:false,uniforms:{offset:shadowOffset},
  vertexShader:`
   varying vec2 ground;
   void main(){
    ground=position.xy;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   uniform vec3 offset;
   varying vec2 ground;
   void main(){
    vec2 d=max(abs(ground-offset.xy)-vec2(1.54,.59),0.);
    float body=1.-smoothstep(.06,.93,length(d*vec2(.77,1.14)));
    vec2 tyre=(abs(ground)-vec2(1.31,.82))*vec2(2.55,3.83);
    float contact=1.-smoothstep(.1,1.3,length(tyre));
    gl_FragColor=vec4(.004,.007,.016,max(.86*body,.98*contact));
   }`
 }))
 contactShadow.rotation.set(-Math.PI/2,0,Math.PI/2)
 contactShadow.position.set(0,.015,0)
 racerc.add(contactShadow)
 world.add(new hemi(0xe2efff,0x586188,2))
 const overhead=new light(0xffdfb0,3.4),fill=new light(0x8bcaff,3.4)
 overhead.position.set(3,6,3);fill.position.set(-3,4,-5)
 world.add(overhead);world.add(fill)
 // Follow the nearest lamp without a discontinuity as it passes the roof.
 function streetLight(station,heading,offset){
  const gap=road.material.uniforms.spacing.value
  const phase=tau*station/gap,across=-6.36-offset,along=-gap*.19*Math.sin(phase)
  const c=Math.cos(heading),s=Math.sin(heading)
  overhead.position.set(across*c+along*s,6.7,across*s-along*c)
  const strength=motion.matches?0:(.5+.5*Math.cos(phase))/(1+.013*across*across)
  const shade=district.shade(station)
  // A short offset away from the street lamp keeps the shadow under
  // the wheels, even when the suspension lifts or the car slides.
  const cast=strength*(1-shade)
  shadowOffset.value.set(-.029*along*cast,.024*across*cast,0)
  overhead.intensity=(2.55+strength*1.32)*(1-.37*shade)
  fill.intensity=3.4+shade*.94
  fill.color.set(route.key==='port'?0xffbd8a:drifting?0xc7a1ff:0x8bcaff)
 }
 const quad=(w,h,m)=>new mesh(new plane(w,h),m)
 const grain={value:detailTexture(texture,anisotropy)}
 const travel={value:vec()},viewport={value:vec()}
 const wind={value:0},bearing={value:0}
 const sky=quad(2,2,new shader({depthWrite:false,depthTest:false,
  uniforms:{lake:{value:waterfront},marina:{value:eastbank},purple:accent,cruise,bearing,wind,grain},
  ...panorama}))
 sky.frustumCulled=false;sky.renderOrder=-100;world.add(sky)
 const Attr=sky.geometry.attributes.position.constructor
 function geo(pos,uv,idx){
  const g=new plane(1,1);g.deleteAttribute('normal');g.setAttribute('position',new Attr(new Float32Array(pos),3));g.setAttribute('uv',new Attr(new Float32Array(uv),2));g.setIndex(idx);return g
 }
 function buildTrack(drift){
 const N=route.segments,interval=drift?16:12
 const pos=[],uv=[],idx=[],corners=[]
 for(let i=0;i<=N;i++){
  let d=L*i/N
  for(const x of [-8,8]){
    let v=sample(d,0,x);pos.push(v.x,0,v.z);uv.push(x,d);corners.push(v.k)
  }
  if(i){let a=i*2;idx.push(a-2,a-1,a,a,a-1,a+1)}
 }
 const geometry=geo(pos,uv,idx)
 geometry.setAttribute('corner',new Attr(new Float32Array(corners),1))
 road=new mesh(geometry,new shader({side:2,
  uniforms:{drift:accent,cruise,grain,span:{value:L/4},spacing:{value:interval*L/N},pace:{value:0},lane:{value:0},
    cover:{value:vec(...district.tunnel,+(route.key==='port'))}},
  ...pavement}))
 trackGroup.add(road)
 // Batch lamp flares and railings by distance so far sections are culled.
 const block=48,halos=new shader(lampHalo)
 let promenade
 for(let start=0;start<N;start+=block){
  const vertices=[],colors=[],indices=[],phases=[]
  const lamps=[],corners=[],quads=[]
  function halo(d,h,x){
   const v=sample(d,h,x),n=lamps.length/3
   for(let j=0;j<4;j++){lamps.push(v.x,h,v.z);corners.push(j%2,j>>1)}
   quads.push(n,n+1,n+2,n+1,n+3,n+2)
  }
  function face(a,b,c,d,col,phase=-1){
   let i=vertices.length/3
   for(let v of [a,b,c,d]){vertices.push(v.x,v.y,v.z);phases.push(phase);colors.push(col>>16,(col>>8)&255,col&255)}
   indices.push(i,i+1,i+2,i,i+2,i+3)
  }
  function strip(d,end,x,y,X,Y,col){face(sample(d,y,x),sample(end,y,x),sample(end,Y,X),sample(d,Y,X),col)}
  const scenery=districtBuilder({key:route.key,district,sample,face,strip})
  for(let i=start;i<Math.min(N,start+block);i++){
   const d=i*L/N,end=(i+1)*L/N
   const special=scenery(d,end,i)
   strip(d,end,-8,0,drift?-12:-32,-.3,0x182531)
   if(!district.open(d))strip(d,end,8,0,10.9,-.15,0x152330)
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
    if(!drift&&side<0){
     strip(d,end,-9.42,.02,-9.42,.39,0x293235)
     strip(d,end,-9.42,.39,-9.65,.39,0x56605b)
     strip(d,end,-9.44,.39,-12.45,.42,0x162622)
    }
    if(!drift)strip(d,end,x,.97,x,1.04,0xa1aebb)
    strip(d,end,x,.64,x,.69,0x506073)
    strip(d,d+.1,x,0,x,1.05,0x26323c)
    if(i%2===0)strip(d,d+.44,x-.03*side,.19,x-.03*side,.27,0xffde96)
   }
   if(!special&&i%interval===0){
    strip(d,d+.16,-8.7,0,-8.7,6.78,0x263344)
    face(sample(d,0,-8.7),sample(d,0,-8.54),sample(d,6.78,-8.54),sample(d,6.78,-8.7),0x17232f)
    face(sample(d,6.72,-8.65),sample(d,6.72,-5.78),sample(d,6.8,-5.78),sample(d,6.8,-8.65),0x35404c)
    strip(d,d+.23,-8.7,6.78,-5.79,6.78,0x516071)
    strip(d,d+.46,-6.95,6.68,-5.78,6.68,0xffe9ac)
    strip(d,d+.25,7.83,1.03,7.83,1.24,0x91fff4)
    halo(d,6.67,-6.36);halo(d,1.16,7.81)
   }
   const curve=sample(d+(drift?7:route.key==='port'?16:24)).k
   if(i%(drift?6:10)===0&&Math.abs(curve)>(drift?.003:.0033)){
    let side=Math.sign(curve),x=-side*7.75
    let bias=0;const a=(dx,y)=>sample(d+side*dx*.6+bias,y,x+dx*.8)
    face(a(-1,1.1),a(1,1.1),a(1,2.56),a(-1,2.56),0x0a2438);bias=-.06
    for(const u of [-.65,.05])for(const v of [-1,1])face(a(side*u,1.83+v*.56),a(side*(u+.35),1.83+v*.56),a(side*(u+.8),1.83),a(side*(u+.45),1.83),i%8===0?0x4bffe0:0x49ffde,tau*i/(drift?120:112))
   }
  }
  const g=geo(vertices,[],indices);g.deleteAttribute('uv');g.setAttribute('color',new Attr(new Float32Array(colors.map(v=>v/255)),3))
  g.setAttribute('phase',new Attr(new Float32Array(phases),1))
  promenade??=new shader({side:2,uniforms:{purple:accent,cruise,pulse,grain,
    neon:{value:drift?vec(.98,.25,.93):route.key==='port'?vec(1,.53,.23):vec(.18,.68,.94)}},vertexShader:`
    uniform float purple,cruise,pulse;
    attribute vec3 color;
    attribute float phase;
    varying vec3 c;
    varying vec3 local;
    varying float depth;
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
     c=base;
     local=position;
     depth=-p.z;
     gl_Position=projectionMatrix*p;
    }`,fragmentShader:finishStructures})
  trackGroup.add(new mesh(g,promenade))
  if(lamps.length)trackGroup.add(new mesh(geo(lamps,corners,quads),halos))
 }
 plantAvenue({L,sample,drift,phone,wind,travel,viewport,trackGroup,geo,mesh,shader,trees,Attr,clear:district.open})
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
  lapLine=gate(L,'LAP')
  entryGate=gate(32,route.banner)
  const signs=new Map(),post=new material({color:0x627881,side:2})
  function distanceSign(metres,turn){
   const key=metres*turn
   if(signs.has(key))return signs.get(key)
   const board=document.createElement('canvas');board.width=384;board.height=192
   const b=board.getContext('2d')
   const stripe=metres>300?'#ffdf79':metres>100?'#ff9439':'#ff414c'
   b.fillStyle='#071320';b.fillRect(0,0,384,192)
   b.fillStyle=stripe;b.fillRect(0,0,384,15);b.fillRect(0,177,384,15)
   b.fillStyle='#fff';b.font='900 129px Arial';b.textAlign='right';b.fillText(metres,227,140,210)
   b.textAlign='left'
   b.font='bold 45px Arial';b.fillText('m',234,139)
   b.fillStyle=stripe
   if(turn<0){b.translate(647,0);b.scale(-1,1)}
   b.beginPath();b.moveTo(281,40);b.lineTo(316,40);b.lineTo(366,96)
   b.lineTo(316,152);b.lineTo(281,152);b.lineTo(330,96);b.closePath();b.fill()
   const tex=new texture(board);tex.colorSpace='srgb'
   const sign=new material({map:tex,toneMapped:false})
   signs.set(key,sign)
   return sign
  }
  // Place the same reference used by the HUD on the outside of each turn.
  // In a chicane don't show the next arrow until past the previous apex.
  for(const [i,bend] of bends.entries()){
   const runway=i===0&&route.key==='lake'
   const clear=bend.entry-(i?bends[i-1].apex+20:50)
   const distances=runway?[600,400,300,200,100]:[300,200,100,50]
   for(const metres of distances){
    if(metres>clear)continue
    const d=bend.entry-metres
    if(check.some(cp=>Math.abs(cp-d)<14))continue
    const sign=distanceSign(metres,bend.turn)
    const tunnel=district.within(d,district.tunnel)
    for(const side of runway?[-1,1]:[-bend.turn]){
     // Tunnel walls sit at ±8.72 m. Mount panels inboard and above the
     // chevrons so both the number and the direction remain visible.
     const raised=tunnel||!runway
     const a=sample(d,raised?3.46:1.97,side*(tunnel?6.95:8.1))
     const panel=raised?quad(3,1.5,sign):quad(3.8,1.9,sign)
     if(raised){
      const pole=quad(.18,1.9,post)
      pole.position.set(tunnel?side*1.1:0,-1.58,-.06)
      panel.add(pole)
     }
     panel.position.set(a.x,a.y,a.z);panel.rotation.y=-a.h-side*.1
     trackGroup.add(panel)
    }
   }
  }
 }
 }
 const ctx=$('track').getContext('2d')
 let mapPath,project
 function prepareMap(drift){
  const view=courseMap(drift,ctx.canvas.width,ctx.canvas.height,22,route.key)
  project=view.project
  mapPath=new Path2D()
  for(const a of view.points)mapPath.lineTo(a.x,a.y)
  mapPath.closePath()
 }
 function signalEvent(){
  const e=challenges.next,call=$('routeCall')
  const range=e?e.d-dist:Infinity
  const show=clock>=0&&range<Math.min(230,Math.max(drifting?65:105,vel*3.3))
  call.hidden=!show
  if(!show)return
  const hazard=e.kind==='block'
  const delta=e.x-x
  const safe=hazard&&Math.abs(delta)>e.half+1.15
  const direction=hazard?(safe?0:e.x===0&&Math.abs(x)>1?Math.sign(x):Math.sign(bypass(e,sample)))
    :Math.abs(delta)<e.half*.71?0:Math.sign(delta)
  call.dataset.kind=e.kind
  $('eventArrow').textContent=hazard&&safe?'✓':direction<0?'◀':direction>0?'▶':'◆'
  $('eventLabel').textContent=gateLabel(e)
  $('eventRange').textContent=Math.max(1,Math.ceil(range/5))*5+' m'
 }
 function updateAdvice(){
  signalEvent()
  // Hand off just after the apex, before the next chicane sign comes into view.
  const next=bends.find(b=>b.apex>=dist-12)
  const note=$('paceNote')
  const approach=next&&next.entry-dist
  const show=!!next&&approach<Math.max(240,vel*5.2)
  if(note.hidden===show)note.hidden=!show
  if(show){
   const target=5*Math.round(next.advisory*Math.sqrt(tune.grip/100)/5)
   const label=approach>0?Math.ceil(approach/10)*10+' m':next.apex-dist>60?'弯中':'弯心'
   if($('arcRange').textContent!==label)$('arcRange').textContent=label
   const limit=target+' km/h'
   if($('arcSpeed').textContent!==limit)$('arcSpeed').textContent=limit
   note.classList.toggle('left',next.turn<0)
   note.classList.toggle('slow',vel*3.6>target+8)
  }
  const earned=clock>=0&&clock<earnedUntil
  const active=drive.slideTime>=.32
  const empty=drive.charge<.01&&!drive.boosting
  const text=!tune.nitro?'':earned?earnedText:active?'漂移中　回正收氮':empty?'漂移回正或穿门补氮':''
  const panel=$('earn')
  if(panel.textContent!==text){panel.textContent=text;panel.hidden=!text}
  panel.classList.toggle('reward',earned)
 }
 function map(){
  ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height)
  ctx.save()
  ctx.lineJoin='round'
  ctx.strokeStyle='#041721';ctx.lineWidth=9;ctx.stroke(mapPath)
  ctx.strokeStyle='#d6e7ec';ctx.lineWidth=4.3;ctx.stroke(mapPath)
  ctx.beginPath()
  for(let i=0;i<=440;i+=10){
   const ahead=project(sample(dist+i))
   ctx.lineTo(ahead.x,ahead.y)
  }
  ctx.strokeStyle='#45ffe2';ctx.lineWidth=7;ctx.stroke()
  if(!drifting&&!free)check.forEach((d,i)=>{
   const a=project(sample(d))
   ctx.fillStyle=i<cp?'#44ffdc':'#bd76ff'
   ctx.beginPath();ctx.arc(a.x,a.y,7,0,tau);ctx.fill()
  })
  for(const e of challenges.events.slice(challenges.index,challenges.index+3)){
   if(e.d-dist>650)break
   const a=project(sample(e.d))
   ctx.fillStyle=e.kind==='block'?'#ff8c36':e.kind==='slide'?'#fb7aff':'#18fff1'
   ctx.beginPath();ctx.arc(a.x,a.y,5,0,tau)
   ctx.lineWidth=2;ctx.strokeStyle='#041721';ctx.stroke();ctx.fill()
  }
  if(rival){
   const a=project(sample(rival.station))
   ctx.beginPath();ctx.moveTo(a.x,a.y-11);ctx.lineTo(a.x+9,a.y);ctx.lineTo(a.x,a.y+11);ctx.lineTo(a.x-9,a.y);ctx.closePath()
   ctx.lineWidth=4;ctx.strokeStyle='#10172a';ctx.stroke();ctx.fillStyle='#ffcd64';ctx.fill()
  }
  const v=project(sample(dist))
  if(rivals){
   // Fan out the pack when several cars occupy the same map pixel.
   const used=[v]
   for(const car of field){
    if(car.finished)continue
    const a=project(sample(car.d,0,car.x))
    const point={x:a.x,y:a.y}
    for(let i=0;i<24&&used.some(p=>Math.hypot(point.x-p.x,point.y-p.y)<(p===v?21:15));i++){
     const angle=i*Math.PI/4-a.h,radius=21+Math.floor(i/8)*16
     point.x=clamp(a.x+Math.cos(angle)*radius,9,ctx.canvas.width-9)
     point.y=clamp(a.y+Math.sin(angle)*radius,9,ctx.canvas.height-9)
    }
    used.push(point)
    ctx.strokeStyle='#061521';ctx.lineWidth=3;ctx.fillStyle=liveries[car.id]
    ctx.beginPath();ctx.arc(point.x,point.y,8,0,tau);ctx.fill();ctx.stroke()
   }
  }
  ctx.translate(v.x,v.y);ctx.rotate(v.h)
  ctx.beginPath();ctx.moveTo(0,-15);ctx.lineTo(11,12);ctx.lineTo(0,8);ctx.lineTo(-11,12);ctx.closePath()
  ctx.lineWidth=5;ctx.strokeStyle='#002b36';ctx.stroke();ctx.fillStyle='#45ffe2';ctx.fill();ctx.restore()
 }
 const sound=new RaceAudio(),body=new BodyFeedback()
 const impactCue=$('impactCue')
 let cueUntil=0
 function showImpact(label,side,strength){
  impactCue.dataset.side=side>0?'right':'left'
  impactCue.classList.toggle('heavy',strength>=.8)
  impactCue.firstElementChild.textContent=label
  impactCue.hidden=false
  cueUntil=clock+.58
 }
 function contact({event}){
  if(!event)return
  const {kind,side,strength}=event
  body.obstruction(strength*.55,side)
  drive.resetSlide()
  showImpact(kind,side,strength)
  if(!muted)sound.hit(strength*.68)
 }
 const opponents=createOpponents({world,car,shadow,group,mesh,plane,vec,quad,shader,geo,grain})
 let rivals=null,field=[],order=[],gridDepth=0
 const reactions=bindReactions($('passCue'),$('passToggle'),liveries,$('passVolume'),
  (kind,lead,level)=>{if(!muted)sound.pass(kind,lead,level)})
 function playerState(){
  const {lap,completed,finished}=raceClock
  return {id:'player',dist,x,dx,vel,lap,completed,finished,elapsed,finishTime:finished?elapsed:null}
 }
 function refreshOrder(){
  order=rivals.standings(playerState())
  field=rivals.snapshot()
 }
 function rank(){return order.findIndex(c=>c.id==='player')+1}
 function lapLabel(){
  return (rivals?'四车竞速':'计时挑战')+'　 LAP '+raceClock.lap+' / '+laps
 }
 const jets=createJets({quad,shader,group,chassis:racerc,geo,mesh,world})
 const brakes=createBrakeLights({quad,shader,geo,mesh,chassis:racerc,grain})
 const wheels=createRollingWheels({group,mesh,vec,plane})
 let driverId=0
 let open=false,paused=false,done,dist,x,vel,dx,cp,elapsed,prev,steer,slip,best,flash,until,clock,muted=false
 const help=$('drivingGuide')
 const driving=bindGuidePause(help,()=>open&&!paused&&!done,
  ()=>{reactions.interrupt();clear();quiet()},()=>{prev=performance.now();audio()})
 help.addEventListener('close',()=>{
  // Blur may have hidden the HUD launcher while the dialog owned focus.
  if(open&&paused&&!help.open&&!page.contains(document.activeElement))$('resume').focus()
 })
 const {input,down,clear}=bindControls(hud,driving)
 let drifting,total,chain,combo,angle,grace,streak,peak,topChain,recordSplits,difference,wall,camSlip
 const count=phone?240:480,indices=[],uvs=[]
 for(let j=0;j<count*2;j++){
  let i=j*4;indices.push(i,i+1,i+2,i+1,i+3,i+2);uvs.push(0,0,1,0,0,1,1,1)
 }
 const markGeometry=geo(new Float32Array(count*24),uvs,indices)
 const stamps=new Attr(new Float32Array(count*16),2)
 markGeometry.setAttribute('stamp',stamps)
 const markClock={value:0}
 const rubber=new mesh(markGeometry,new shader({transparent:true,depthWrite:false,side:2,
  uniforms:{now:markClock},polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
  vertexShader:'attribute vec2 stamp;uniform float now;varying vec2 ink;void main(){ink=vec2(uv.x,stamp.y*(1.-smoothstep(3.,7.,now-stamp.x)));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 ink;void main(){float u=ink.x;float tread=.85+.15*cos(u*45.);gl_FragColor=vec4(.009,.007,.015,ink.y*smoothstep(0.,.14,min(u,1.-u))*tread);}'
 }))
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
  previous=null;nextFog=nextMark=slot=0;rubber.visible=false
  stamps.array.fill(0);stamps.needsUpdate=true
  for(const q of puffs)q.visible=false
 }
 function effects(a,yaw){
  markClock.value=elapsed
  const sliding=angle>6&&vel>6
  if(!sliding)previous=null
  if(sliding){
   const ca=Math.cos(yaw),sa=Math.sin(yaw),pair=[]
   for(let i=0;i<2;i++){
    const w=(i-.5)*jets.track,X=a.x-jets.rear*sa+w*ca,Z=a.z+jets.rear*ca+w*sa
    const edge=[X-.135*ca,.018,Z-.135*sa,X+.135*ca,.018,Z+.135*sa];pair.push(edge)
    if(previous){
     const pos=rubber.geometry.attributes.position,index=slot*24+i*12
     pos.array.set(previous[i],index);pos.array.set(edge,index+6);pos.needsUpdate=true;rubber.visible=true
     for(let j=0;j<4;j++)stamps.setXY(slot*8+i*4+j,elapsed,clamp(.26+angle*.023,0,.93))
     stamps.needsUpdate=true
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
   // Extend the live segment to the wheels every frame, including at 100 m/s.
   if(!previous||elapsed>=nextMark){
    slot=(slot+1)%count;previous=pair;nextMark=elapsed+.03
   }
  }
  for(let q of puffs)if(q.visible){
   let age=(elapsed-q.birth)/.53
   if(age>=1){q.visible=false;continue}
   q.position.y=.2+.45*age;q.scale.setScalar(1.14+age*2.48);q.quaternion.copy(camera.quaternion);q.rotateZ(q.spin+age*.5);q.material.uniforms.power.value=q.strength*(1-age)
  }
 }
 function bank(){
  const pts=Math.round(chain)
  total+=pts;topChain=Math.max(topChain,pts)
  if(pts){flash='+'+pts+'　已入账';until=clock+.85}
  chain=grace=streak=0;combo=1
 }
 let drive,tune,baseFov=49,rush=0,lean=0,gain=0,earnedUntil=0,travelled=0
 function drivePhysics(dt,gas,brake,turn,curve){
  // Average only for the steering force. Use the path's exact curvature for
  // distance integration to keep lane radius and checkpoint timing consistent.
  const bend=drifting?curve:(sample(dist-7).k+curve*2+sample(dist+7).k)*.25
  const ty=cornering(dt,driverId,tune,drifting,vel,bend,turn,down('slide'),brake,gas,steer,slip,dx)
  ;({steer,slip,dx,angle}=ty)
  vel=drive.step(dt,vel,gas,brake,down('boost'),ty.loss,ty.load)
  lean+=(ty.load-lean)*(1-Math.exp(-dt*4.2))
  if(!drifting)return
  wall=Math.max(0,wall-dt)
  if(angle>12&&vel>9&&wall===0){
   streak+=dt;grace=1.35;combo=Math.min(5,1+Math.floor(streak/.75)*.5)
   chain+=dt*(angle-8)*vel*.52*combo;peak=Math.max(peak,combo)
  }else if(grace>0&&(grace-=dt)<=0)bank()
 }
 let storage
 const keys={ArrowUp:'gas',KeyW:'gas',ArrowDown:'brake',KeyS:'brake',ArrowLeft:'left',KeyA:'left',KeyD:'right',ArrowRight:'right',Space:'slide',ShiftLeft:'boost',ShiftRight:'boost'}
 function shift(direction){
  if(driving()&&clock>=0&&tune.manual)drive.shift(direction,vel)
 }
 $('shiftDown').onclick=()=>shift(-1)
 $('shiftUp').onclick=()=>shift(1)
 window.addEventListener('keydown',e=>{
  if(!open||help.open||e.ctrlKey||e.metaKey||e.altKey)return
  if((e.code==='KeyE'||e.code==='KeyQ')&&!e.repeat)shift(e.code==='KeyE'?1:-1)
  if(e.code==='KeyC'&&!paused&&!done&&!e.repeat){$('pov').click();return}
  if(e.code==='KeyL'&&guide&&!done&&!e.repeat){toggleGuide();return}
  if(e.code==='Escape'&&!done&&!e.repeat){paused?resume():pause();return}
  if(keys[e.code]&&!e.repeat&&driving()&&(keys[e.code]!=='boost'||tune.nitro)){e.preventDefault();input(e.code,keys[e.code])}
 })
 window.addEventListener('keyup',e=>{if(open)input(e.code)})
 function audio(){if(!muted)sound.start(driverId)}
 function quiet(){sound.quiet()}
 $('mute').onclick=()=>{muted=!muted;document.body.dataset.mute=muted?'1':'0';$('mute').textContent=muted?'×':'♫';if(muted)quiet();else audio()}
 const page=$('overlay')
 function toggleGuide(){
  guideMode=(guideMode+1)%guideModes.length
  try{localStorage.setItem('jinji.race.guide',String(guideMode))}catch{}
  $('guide').textContent='辅助线　'+guideModes[guideMode]+'　(L)'
  flash='辅助线　'+guideModes[guideMode];until=clock+1.15
 }
 $('guide').onclick=toggleGuide
 function modal(title,stats){
  quiet();clear();page.hidden=false;$('rt').textContent=title;$('stats').textContent=stats;$('resume').hidden=done;hud.hidden=true
  $(done?'retry':'resume').focus()
 }
 function pause(){
  if(!open||done||paused)return
  reactions.interrupt()
  $('practice').hidden=!free
  $('guide').hidden=!guide
  $('guide').textContent='辅助线　'+guideModes[guideMode]+'　(L)'
  const info=free?route.title+'　·　自由驾驶　·　'+(travelled/1000).toFixed(2)+' km'
   :drifting?'漂移挑战　'+total+' 分　 /　 '+Math.ceil(90-elapsed)+' 秒'
   :route.title+'　'+raceClock.lap+' / '+laps+' 圈　·　检查点 '+cp+' / 3\n总计 '+fmt(elapsed)+'　最快圈 '+fmt(raceClock.bestLap)
  const tip=drifting?(tune.nitro?'侧滑穿紫门补氮 · ':'')+'擦碰会丢失连漂分数'
   :(tune.nitro?'穿青门补氮 · ':'')+'避开橙色路障'+(guideMode?' · 红线减速':'')
  paused=true;modal('已暂停',(rivals?'四车竞速　P'+rank()+' / 4\n':'')+info+'\n'+tip)
 }
 function resume(){paused=false;page.hidden=true;hud.hidden=false;prev=performance.now();audio()}
 function restart(offset=0){
  resetResult()
  reactions.reset(!!rivals)
  impactCue.hidden=true
  drive.reset();body.reset();brakes.reset()
  rush=lean=gain=earnedUntil=travelled=0
  $('earn').hidden=$('paceNote').hidden=true
  root.classList.remove('boosting','upshift','perfect')
  loops=0;resetFX();total=chain=angle=grace=streak=topChain=wall=camSlip=0;combo=peak=1;difference=null
  raceClock=free||drifting?null:new RaceClock(route,laps)
  rival=null
  challenges=new ChallengeRun(route.key,tune.nitro,offset)
  props.place(challenges.events)
  guide?.place(tune,challenges.events)
  $('routeCall').hidden=true
  $('lapLive').hidden=!raceClock
  $('kind').textContent=free?'自由驾驶　 FREE DRIVE':drifting?'漂移挑战　 DRIFT':lapLabel()
  dist=offset;x=vel=dx=cp=elapsed=steer=slip=until=0;clock=free?0:-3;done=false;flash='';clear();resume();prev=0
  if(rivals){
   rivals.reset()
   refreshOrder()
   gridDepth=Math.max(0,...field.map(c=>-c.d))
   opponents.reset(field)
  }
 }
 const victory=$('victory'),burst=victory.querySelector('.burst')
 let countFrame,clearBurst
 function resetResult(){
  cancelAnimationFrame(countFrame);clearTimeout(clearBurst);burst.replaceChildren()
  $('raceResult').hidden=true;$('raceResult').replaceChildren()
  victory.hidden=true;page.classList.remove('finished')
 }
 $('again37').onclick=()=>restart()
 $('lobby37').onclick=()=>$('back').click()
 function celebrate(pb){
  quiet();clear();hud.hidden=true;page.hidden=false;page.classList.add('finished');victory.hidden=false
  const score=$('score37'),value=drifting?total:elapsed
  // Extra braking zones on the lake return add time even on a clean lap.
  const par=route.key==='port'?(mazda?105:93):(mazda?152:133)
  const average=elapsed/laps
  $('grade').textContent=drifting?(total>=20000?'S':total>=10000?'A':total>=3500?'B':'C'):raceGrade(average,par,challenges,laps)
  $('badge').textContent=pb?'NEW RECORD　///':drifting?'DRIFT　///':'TIME ATTACK　///'
  $('pts').hidden=!drifting
  $('summary37').textContent=drifting?'最高连击　×'+peak.toFixed(1)+'　 /　 最佳漂移　'+topChain.toLocaleString('en-US')
    :route.title+' '+laps+' 圈　/　最快 '+fmt(raceClock.bestLap)+'　/　PB '+fmt(best)
  $('runSummary').textContent=(tune.nitro?'穿门 '+challenges.passed+'　连穿最高 ×'+challenges.peak+'　 /　 ':'')
    +(challenges.hits===0?'无碰撞':'碰撞 '+challenges.hits+' 次')
  const results=$('lapsResult')
  results.hidden=drifting||laps===1
  results.replaceChildren()
  if(!results.hidden)raceClock.times.forEach((time,i)=>{
   const tile=document.createElement('span')
   tile.classList.toggle('fastest',time===raceClock.bestLap)
   tile.textContent='L'+(i+1)+'　'+fmt(time)
   results.append(tile)
  })
  $('again37').focus({preventScroll:true})
  const display=v=>score.textContent=drifting?Math.round(v).toLocaleString('en-US'):fmt(v)
  display(value)
  if(!muted)sound.finish()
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

 function finishRace(){
  quiet();clear();hud.hidden=true;page.hidden=false;page.classList.add('finished');victory.hidden=false
  $('lapsResult').hidden=true
  victory.querySelector('.finishTitle').firstChild.textContent='四车竞速　P'+rank()+' '
  const list=$('raceResult')
  for(const row of resultRows(order,L*laps)){
   const item=document.createElement('li')
   item.style.setProperty('--paint',liveries[row.id])
   item.classList.toggle('you',row.id==='player')
   const place=document.createElement('b'),label=document.createElement('span'),time=document.createElement('span')
   place.textContent=row.rank
   label.textContent=row.name
   time.textContent=row.time
   item.append(place,label,time)
   list.append(item)
  }
  list.hidden=false
  $('again37').focus({preventScroll:true})
  if(!muted)sound.finish()
 }
 function finish(){
  done=true
  reactions.reset(false)
  if(rivals){refreshOrder();finishRace();return}
  if(drifting){
   bank()
   const pb=total>0&&(best==null||total>best)
   if(pb){best=total;try{localStorage.setItem(storage,String(best))}catch{}}
   celebrate(pb);return
  }
  const pb=best==null||elapsed<best
  if(pb){
   best=elapsed;recordSplits=raceClock.splits;recordTrace=raceClock.trace
   try{
    localStorage.setItem(storage,String(best))
    localStorage.setItem(storage+'.cp',JSON.stringify(recordSplits))
    localStorage.setItem(storage+'.trace',JSON.stringify(recordTrace))
   }catch{}
  }
   celebrate(pb);return
 }
 $('hold').onclick=pause;$('resume').onclick=resume;$('retry').onclick=()=>restart()
 $('practice').onclick=()=>{if(free&&paused)restart(route.practice)}
 $('back').onclick=()=>{
  resetResult();open=false;clear();quiet();opponents.detach()
  reactions.reset(false)
  rivals=null;field=[];order=[]
  root.hidden=true;document.body.classList.remove('driving');document.querySelector('main').inert=false;exit()
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});window.addEventListener('blur',pause)
 function size(){
  if(!open)return
  const W=root.clientWidth,H=root.clientHeight
  camera.aspect=W/H;camera.fov=baseFov=Math.max(49,Math.atan(.67/camera.aspect)*360/Math.PI);camera.updateProjectionMatrix()
  s.setDrawingBufferSize(W,H,Math.min(devicePixelRatio,phone?1.6:2,Math.sqrt(budget/(W*H))))
 }
 // Resizing clears WebGL's drawing buffer. Keep the last frame behind help
 // and the pause menu until we can resize and redraw in the same frame.
 let resizePending=false
 new ResizeObserver(()=>{resizePending=true}).observe(root)
 function start(mode,rx,id,paint){
  driverId=id;jets.setCar(id,rx||car)
  bull=id===2;mazda=id===4;free=mode==='free';cruise.value=+free
  if(rxModel!==rx){
   if(rxModel)suspension.remove(rxModel)
   if(rx){rx.rotation.y=-Math.PI/2;suspension.add(rx)}
   rxModel=rx
  }
  car.visible=!rx
  brakes.setCar(id,rx||car,paint)
  wheels.setCar(id,rx||car)
  root.classList.toggle('cruise',free);setView(0);zoom=0
  $('retry').textContent=free?'回到起点':'重新挑战'
  const menu=$('modes')
  drifting=mode==='drift'
  route=course(drifting,menu.dataset.route)
  laps=lapCount(menu.dataset.laps)
  root.querySelector('.sheet small').textContent=route.banner+'　 /　 '+(mazda?'RX-7 FD':bull?'HURACÁN':'458 ITALIA')
  drive=new Drivetrain(id,readTune(id),drifting)
  tune=drive.tune
  rivals=mode==='race'?createRivals({route,laps,difficulty:menu.dataset.difficulty,eventsForLap:()=>layout(route.key,0,tune.nitro)}):null
  root.classList.toggle('gridRace',!!rivals)
  victory.querySelector('.finishTitle').firstChild.textContent=rivals?'四车竞速 ':'恭喜通关！ '
  storage=rivals?null:recordKey(id,route.key,laps,isTuned(id,tune))
  root.setAttribute('aria-label',route.title+(free?'自由驾驶':drifting?'漂移挑战':rivals?'四车竞速':'计时挑战'))
  $('shifts').hidden=!tune.manual
  $('nitro').hidden=!tune.nitro
  root.classList.toggle('sliding',drifting)
  recordSplits=[]
  if(storage)try{
   const saved=JSON.parse(localStorage.getItem(storage+'.cp'))
   if(Array.isArray(saved)&&saved.length===laps*route.check.length&&saved.every(Number.isFinite))recordSplits=saved
  }catch{}
  accent.value=drifting?1:0;prepare(drifting);if(!drifting)gates.forEach(g=>g.visible=!free)
  open=true;document.body.classList.add('driving');root.hidden=false;document.querySelector('main').inert=true;root.prepend(s.domElement)
  best=recordTrace=null
  if(storage)try{
   const time=Number(localStorage.getItem(storage))
   if(Number.isFinite(time)&&time>0)best=time
   if(!drifting&&!free&&best){
    const trace=JSON.parse(localStorage.getItem(storage+'.trace'))
    if(validTrace(trace,L*laps,best))recordTrace=trace
   }
  }catch{}
  size();restart()
 }
 function crossEvent(step,previousX){
  const event=challenges.cross(dist,dist+step,previousX,x,vel,angle,body.contact>0)
  if(!event)return
  const {e,force,side,miss,amount}=event
  if(force){
   reactions.contact(clock)
   body.obstruction(force,side)
   showImpact('撞上路障',side,force)
   vel*=1-.37*force
   dx=dx*.35-side*force*3.8
   e.hitAt=elapsed;e.direction=side
   drive.resetSlide()
   if(!muted)sound.hit(force)
  }else if(miss){
   if(event.aligned&&e.kind!=='charge'){
    flash=e.kind==='slide'?'漂移角度不足':'未达 '+e.target+' km/h'
    until=clock+.85
   }
  }else{
   const was=drive.charge
   drive.charge=Math.min(1,was+amount)
   const received=Math.round((drive.charge-was)*100)
   earnedText=(challenges.streak>1?'连穿 ×'+challenges.streak:'穿门成功')+'　'+(received?'N₂O +'+received+'%':'氮气已满')
   earnedUntil=clock+1.28
   if(!muted)sound.reward(challenges.streak)
  }
 }
 function nextLayout(){
  challenges.begin(rivals?0:loops)
  props.place(challenges.events)
  guide?.place(tune,challenges.events)
 }
 function update(dt){
  clock+=dt
  if(clock<0){
   drive.stage(dt,down('gas'),down('brake'))
   return
  }
  dt=Math.min(dt,clock,drifting?90-elapsed:Infinity)
  // Use the same tick for all four cars, including the player's finish tick.
  const start=rivals&&dt>0?playerState():null
  const gas=down('gas'),brake=down('brake'),turn=+down('right')-down('left'),curve=sample(dist).k
  drivePhysics(dt,gas,brake,turn,curve)
  body.step(dt,vel,steer*.8+lean*.38,brake,drive.boosting,drive.accel)
  const previousX=x
  x+=dx*dt
  if(Math.abs(x)>6.68){
   reactions.contact(clock)
   if(drifting){
    if(wall===0){flash=chain>0?'擦碰 · 连漂中断':'擦碰护栏';until=clock+.8}
    wall=.55;chain=streak=grace=slip=angle=0;combo=1
   }
   const side=Math.sign(x),hit=body.collide(dt,vel,dx,side)
   x=side*6.68;dx=hit.lateral;vel=hit.speed
   challenges.scrape(dt,hit.strength>0)
   if(hit.strength>.025&&!muted)sound.hit(hit.strength)
   if(hit.strength>.025)showImpact(hit.strength>.62?'撞击护栏':'擦碰护栏',side,hit.strength)
  }
  let step=vel*dt*(1-.08*Math.abs(steer))/(1-curve*x)
  if(start){
   start.motion={d:dist+step,x,dx,vel,steer,slip,angle,carId:driverId}
   rivals.step(dt,start,hit=>{
    reactions.contact(clock)
    ;({x,dx,vel}=hit)
    step=Math.max(0,hit.d-dist)
    contact(hit)
   })
  }
  const before=Math.round(drive.charge*100)
  if(drive.collect(dt,vel,angle,down('slide'),body.contact>0)>0){
   gain=Math.round(drive.charge*100)-before
   if(gain>0){earnedText='漂移完成　N₂O +'+gain+'%';earnedUntil=clock+1.38}
  }
  crossEvent(step,previousX)
  travelled+=step
  if(!raceClock){
   dist+=step;elapsed+=dt
   if(dist>=L){dist-=L;loops++;nextLayout()}
   if(drifting&&elapsed>=90-1e-7){elapsed=90;finish()}
   return
  }
  const split=raceClock.advance(step,dt)
  ;({dist,elapsed,cp,completed:loops}=raceClock)
  if(split!=null){
   if(raceClock.finished){finish();return}
   const reference=recordSplits[raceClock.splits.length-1]
   difference=reference==null?null:split-reference
   if(cp===0){
    nextLayout()
    $('kind').textContent=lapLabel()
    flash='第 '+loops+' 圈　'+fmt(raceClock.times.at(-1))
   }else flash='CHECKPOINT  '+cp+'/3'
   until=clock+(cp===0?2.25:1.25)
  }
 }
 function frame(){
  if(!driving())return
  const now=performance.now(),delta=prev?(now-prev)/1000:0;prev=now
  if(delta>2){if(clock<0)return;pause();return}
  if(resizePending){size();resizePending=false}
  for(let r=delta;r>0&&!done;r-=1/90)update(Math.min(r,1/90))
  if(clock>=cueUntil)impactCue.hidden=true
  else if(!impactCue.hidden)impactCue.style.opacity=motion.matches?'1':String(Math.min(1,(cueUntil-clock)/.2))
  if(rivals&&!done)refreshOrder()
  zoom+=((view===1?1:0)-zoom)*(1-Math.exp(-delta*5))
  camSlip+=((slip-camSlip)*(1-Math.exp(-delta*5.1)))
  const fast=clamp((vel-48)/24,0,1),pace=clamp(vel/90,0,1)
  const target=motion.matches||drifting?0:Math.min(1,pace*.67+fast*fast*(3-2*fast)*.33)
  rush+=(target-rush)*(1-Math.exp(-delta*4))
  const boost=motion.matches?0:body.boost
  const ignition=motion.matches?0:body.ignition
  const fov=baseFov+Math.min(Math.max(0,108-baseFov),9*rush+6*boost+3*ignition)
  if(Math.abs(fov-camera.fov)>.035){camera.fov=fov;camera.updateProjectionMatrix()}
  road.material.uniforms.pace.value=rush
  const kick=motion.matches?0:drive.cut*.53
  const a=sample(dist,0,x)
  // The travel direction follows the track, even through bends and camera changes.
  const shutter=exposureTravel(vel,motion.matches)
  travel.value.set(Math.sin(a.h)*shutter,0,-Math.cos(a.h)*shutter)
  streetLight(dist,a.h,x)
  // Frame the entire starting grid, then ease into the selected chase view.
  const intro=rivals&&!motion.matches?clamp(1-clock/2.5,0,1):0
  const gridView=intro*intro*(3-2*intro)
  const pullback=.41*boost+.19*ignition+gridView*(7+1.45*gridDepth)
  const camPos=view===2?sample(dist+.25,1.12,x-.32):sample(dist-(drifting?5.81:5.45)-vel*.009-zoom*2.65-rush*.36+kick-pullback,(drifting?1.64:1.5)+zoom*1.63+gridView*(3.5+gridDepth*.5),x*.87-camSlip*1.24)
  const lead=motion.matches?0:lean*(.42+.52*pace)
  const aim=view===2?sample(dist+12,.95,x-.32+steer*.85+camSlip*3+lead):sample(dist+8-gridView*(6+gridDepth*.5),.6,x*.82+camSlip*2.6+lead)
  if(view===2)$('wheel').style.transform='rotate('+steer*68+'deg)'
  racerc.position.set(a.x,0,a.z)
  racerc.rotation.y=-a.h-heading({steer,vel,slip,angle})
  const impact=motion.matches?0:body.side*body.kick, swing=Math.sin(body.time*27)*impact
  // Keep impact roll and pitch, but do not swing a bumper through another hull.
  if(!rivals)racerc.rotation.y+=impact*.13+swing*.06
  suspension.rotation.x=-body.pitch
  suspension.rotation.z=body.roll+(motion.matches?0:.058*swing)
  brakes.update(delta,clock>=0&&down('brake'))
  wheels.update(travelled,steer,slip,down('slide'))
  jets.update(elapsed,body.boost,vel,ignition,motion.matches)
  const shake=motion.matches?0:swing*(view===2?.5:1)
  camera.position.set(camPos.x+.095*shake*Math.cos(a.h),camPos.y+.055*shake,camPos.z+.095*shake*Math.sin(a.h))
  if(rivals)opponents.update(field,route,dist,delta,camera.position)
  camera.lookAt(aim.x,aim.y,aim.z)
  camera.rotateZ(.023*shake-(motion.matches?0:.018*lean))
  wind.value=motion.matches?0:elapsed
  bearing.value=-p[0].h+(route.key==='port'?-2.15:free?Math.PI*.5-.58:drifting?Math.PI-.11:-.29)+.18*Math.sin(dist*tau/L)
  road.material.uniforms.lane.value=x
  effects(a,-racerc.rotation.y)
  pulse.value=motion.matches?-1:tau*(clock+4)/(drifting?2.15:2.45)
  if(!drifting){
   entryGate.visible=!free&&loops===0&&dist<48
   finishLine.visible=!free&&cp===3&&loops===laps-1
   lapLine.visible=!free&&cp===3&&loops<laps-1
  }
  props.update(dist,elapsed,motion.matches)
  guide?.update(dist,vel,guideMode)
  const surface=s.domElement
  viewport.value.set(surface.width,surface.height,Math.min(phone?19:32,surface.width*.029))
  s.render(world,camera)
  if(delta===0)prev=performance.now()
  const {gear,cut,rpm}=drive
  if(tune.nitro){
   $('charge').textContent=Math.round(drive.charge*100)+'%'
   $('nitro').style.setProperty('--fuel',drive.charge*100+'%')
   $('nitro').classList.toggle('active',drive.boosting)
   $('nitro').classList.toggle('cooling',drive.cooldown>0)
  }
  updateAdvice()
  const shiftNow=drive.needsShift(vel)
  root.classList.toggle('upshift',shiftNow)
  $('shiftHint').hidden=!shiftNow&&drive.perfect<=0
  $('shiftHint').textContent=drive.perfect>0?'完美升挡':'↑ E 升挡'
  root.classList.toggle('boosting',drive.boosting)
  if(!muted&&!done)sound.update({dt:delta,speed:vel,rpm,gear,view,lane:x,steer,distance:dist,corner:lean,
    gas:down('gas')||(clock>=0&&tune.nitro&&down('boost')),spacing:road.material.uniforms.spacing.value,tunnel:district.shade(dist),
    brake:clock>=0&&down('brake'),boosting:drive.boosting,slip:clamp((angle-3)/28,0,1),scrape:body.scrape,cut})
  $('speed').textContent=String(Math.round(vel*3.6)).padStart(3,'0');$('gear').textContent=(tune.manual?'M':'')+gear
  $('rpm').style.transform='scaleX('+rpm+')'
  root.classList.toggle('perfect',drive.perfect>0)
  if(free){
   $('notice').classList.remove('count')
   $('notice').textContent=clock<6&&vel===0?'按住油门 ↑':clock<until?flash:''
   map();return
  }
  $('lap').textContent=drifting?(chain?'+'+Math.floor(chain):String(total)):fmt(elapsed)
  if(raceClock){
   rival=rivals?null:raceClock.pace(recordTrace)
   if(rival)difference=rival.gap
   $('lapLive').textContent='本圈 '+fmt(raceClock.currentLapTime)+'　'+(rival&&!recordTrace?'◆ ':'')+'最快 '+fmt(raceClock.bestLap)
  }
  $('split').textContent=drifting?'×'+combo.toFixed(1):difference==null?'CP '+cp+'/3':formatGap(difference)
  $('split').classList.toggle('behind',!drifting&&difference>=.005)
  const left=Math.ceil(90-elapsed)
  const display=drifting?String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0'):''
  if($('remain').textContent!==display)$('remain').textContent=display
  $('remain').classList.toggle('urgent',left<=10)
  const recordLabel=rivals?'名次　P'+rank()+' / 4':drifting?'总分 '+total+'  /  BEST '+(best||0):(recordTrace?'◆ ':'')+'BEST  '+fmt(best)
  if($('rankText').textContent!==recordLabel)$('rankText').textContent=recordLabel
  $('chain').style.transform='scaleX('+Math.max(0,grace/1.35)+')'
  $('angle').textContent=drifting&&chain?Math.round(angle)+'°':''

  $('notice').textContent=clock<0?Math.ceil(-clock):clock<1?'GO!':clock<4&&vel===0?'按住油门 ↑':drifting&&clock<5&&!chain&&clock>=until?'转向 + 手刹漂移':clock<until?flash:''
  $('notice').classList.toggle('count',clock<1)
  if(rivals&&!done)reactions.update(clock,order)
  map()
 }
 return {start,frame}
}
