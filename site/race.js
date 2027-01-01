import {mountDash} from './cockpit.mjs?v=103'
import {BodyFeedback, createJets} from './feedback.mjs?v=67'
import {createBrakeLights} from './brake-lights.mjs?v=73'
import {cornering} from './handling.mjs?v=67'
import {createRollingWheels} from './rolling.mjs?v=61'
import {contactMaterial,fitContact} from './contact-shadow.mjs?v=61'
import {RaceAudio} from './race-audio.js?v=100'
import {Drivetrain, isTuned} from './drivetrain.mjs?v=67'
import {readTune} from './tuning.js?v=83'
import {course, courseMap} from './course.mjs?v=107'
import {detailTexture, panorama, pavement} from './shores.mjs?v=100'
import {createNightLights,markCasters,locateLights} from './night-lights.mjs?v=100'
import {roadSurfaces} from './road-surface.mjs?v=61'
import {loadCanopy, plantAvenue, lampHalo, exposureTravel} from './avenue.mjs?v=60'
import {districts, districtBuilder, finishStructures} from './landmarks.mjs?v=107'
import {RaceClock, recordKey, lapCount, formatTime as fmt, formatGap, validTrace} from './session.mjs?v=67'
import {ChallengeRun, gateLabel, raceGrade, bypass, layout} from './challenges.mjs?v=107'
import {createRivals,RIVALS} from './rivals.mjs?v=107'
import {reflectOnRoad,streetReflection} from './street-reflection.mjs?v=67'
import {buildGantry,buildStart,stripeStart} from './gantry.mjs?v=107'
import {awareness} from './awareness.mjs?v=100'
import {createImpacts} from './impacts.mjs?v=58'
import {createHighlights, replayFrame, shotCamera} from './highlights.mjs?v=58'
import {bindReactions} from './rival-reactions.mjs?v=66'
import {heading} from './traffic.mjs?v=78'
import {bindControls} from './drive-controls.mjs?v=105'
import {bindGuidePause} from './driving-guide.mjs?v=55'
import {createOpponents, liveries, resultRows} from './opponents.mjs?v=79'
import {buildChallenges} from './course-props.mjs?v=107'
import {buildGuide,guideModes} from './guide.mjs?v=107'

const tau=Math.PI*2,clamp=(a,l,h)=>Math.max(l,Math.min(h,a))
export async function createRace({s,car,shanghaiViews,harbour,waterfront,eastbank,surfaceView,reflectedCoast,shadow,phone,quality,target,scene,cam,group,mesh,plane,material,shader,texture,light,hemi,vec,exit}){
 const anisotropy=s.capabilities.getMaxAnisotropy()
 const trees=await loadCanopy(texture,anisotropy)
 const $=id=>document.getElementById(id),root=$('race'),hud=$('hud'),overlay=$('overlay'),world=new scene(),camera=new cam(53,1,.08,350)
 let p,L,sample,check,bends,road,entryGate,finishLine,lapLine,trackGroup,loadedMode,loops,gates
 let route,raceClock,laps,challenges,props,district,recordTrace,rival,online
 let onlineMessage='',crossed=false
 const radioColors={...liveries}
 let guide,guideMode=1,startLights
 let hongKong,shanghai,westBund
 const suzhou=[reflectedCoast.waterfront.value,reflectedCoast.eastbank.value]
 function setWorld(city){
  const [a,b]=city?.sky??[waterfront,eastbank]
  sky.material.uniforms.lake.value=a
  sky.material.uniforms.marina.value=b
  ;[reflectedCoast.waterfront.value,reflectedCoast.eastbank.value]=city?.coast??suzhou
 }
 try{
  const saved=localStorage.getItem('jinji.race.guide')
  if(['0','1','2'].includes(saved))guideMode=+saved
 }catch{}
 let earnedText=''
 let free=false,mazda=false,view=0,zoom=0
 const accent={value:0},cruise={value:0},pulse={value:0},motion=matchMedia('(prefers-reduced-motion: reduce)')
 const dashboard=mountDash($('cockpit'))
 function setView(next){
  view=next
  racerc.visible=view!==2
  dashboard.show(view===2?driverId:-1)
  const title='切换视角 C · 当前'+['跟车','远景','第一人称'][view]
  $('pov').title=title
  $('pov').setAttribute('aria-label',title)
 }
 $('pov').onclick=()=>setView((view+1)%3)
 let rxModel

 function prepare(drift){
  if(loadedMode===route.key)return
  if(trackGroup){
   startLights=null
   world.remove(trackGroup)
   const materials=new Set()
   trackGroup.traverse(o=>{if(o.isMesh){o.geometry.dispose();materials.add(o.material)}})
   materials.forEach(m=>{m.map?.dispose();m.dispose()})
  }
  trackGroup=new group();world.add(trackGroup)
  ;({p,L,sample,check,bends}=route)
  district=districts(route.key)
  prepareMap(drift)
  setWorld(route.hk?hongKong:route.west?westBund:route.sh?shanghai:null)
  buildTrack(drift)
  props=buildChallenges({route,group,mesh,material,shader,texture,geo,quad,trackGroup,vec,anisotropy,wind,Attr})
  guide=drift?null:buildGuide({route,mesh,geo,shader,trackGroup,Attr})
  loadedMode=route.key
 }
 const racerc=new group(),suspension=new group()
 world.add(racerc);racerc.add(suspension);suspension.add(car);car.rotation.y=-Math.PI/2
 car.children.forEach(m=>{if(m.material.uniforms?.power){m.material=m.material.clone();m.material.uniforms.power.value=1}})
 // The three 458s share one material, independent of the player's axles and lamp offset.
 function makeShadow(){
  const patch=new mesh(shadow.geometry,new shader(contactMaterial(vec)))
  patch.rotation.set(-Math.PI/2,0,Math.PI/2)
  patch.position.set(0,.015,0)
  return patch
 }
 const contactShadow=makeShadow(),shadowOffset=contactShadow.material.uniforms.offset
 racerc.add(contactShadow)
 const moon=new hemi(0xd6e9ff,0x4a5271,1.91)
 world.add(moon)
 const overhead=new light(0xffdfb0,3.4),fill=new light(0x8bcaff,3.4)
 overhead.position.set(3,6,3);fill.position.set(-3,4,-5)
 world.add(overhead);world.add(fill)
 const night=createNightLights(s,world,overhead,target,shader)
 const reflection=streetReflection(s,world,cam,target)
 function illuminate(cars,d,brake,power){
  locateLights(night.uniforms,racerc,brake,power,cars,route,d,quality.config.trafficLights)
  night.cast(quality.config,racerc,surfaceView.value.y)
 }
 // Follow the nearest lamp without a discontinuity as it passes the roof.
 // Only scene lighting reads the session clock. No second panorama, timer or render pass.
 const twilight={value:0}
 function syncDusk(seconds){
  const t=Math.max(0,Math.min(1,(seconds-4)/(drifting?75:110)))
  twilight.value=route.hk?0:route.west?.14-.1*t*t*(3-2*t):route.sh?.34-.24*t*t*(3-2*t):1-t*t*(3-2*t)
 }
 function streetLight(station,heading,offset,sunTime=elapsed){
  syncDusk(sunTime)
  const gap=road.material.uniforms.spacing.value
  const phase=tau*station/gap,across=-6.36-offset,along=-gap*.19*Math.sin(phase)
  const c=Math.cos(heading),s=Math.sin(heading)
  overhead.position.set(across*c+along*s,6.7,across*s-along*c)
  const strength=motion.matches?0:(.5+.5*Math.cos(phase))/(1+.013*across*across)
  const cover=district.shade(station)
  const shade=cover*cover*(3-2*cover)
  surfaceView.value.y=shade
  // A short offset away from the street lamp keeps the shadow under
  // the wheels, even when the suspension lifts or the car slides.
  const cast=strength*(1-shade)
  shadowOffset.value.set(-.029*along*cast,.024*across*cast,0)
  // Follow the road heading so the rim light sweeps across the body in a turn.
  fill.position.set(-3*c+5*s,4,-3*s-5*c)
  overhead.intensity=(2.39+strength*1.58)*(1-.48*shade)
  moon.intensity=1.91-.86*shade
  fill.intensity=3.14+shade*1.43
  fill.color.set(route.key==='port'?0xffb77d:route.west?0x9ebcff:route.sh?0xffa8cb:drifting?0xd59aff:0x83cfff)
  const warmth=twilight.value*(1-shade)
  if(warmth>0){
   fill.color.r+=(1-fill.color.r)*warmth
   fill.color.g+=(.49-fill.color.g)*warmth
   fill.color.b+=(.27-fill.color.b)*warmth
   moon.intensity+=.42*warmth
  }
 }
 const quad=(w,h,m)=>new mesh(new plane(w,h),m)
 const grain={value:detailTexture(texture,anisotropy)}
 const surfaces=roadSurfaces(texture,anisotropy),wetDetail={value:0},startSignal={value:vec()}
 const travel={value:vec()},viewport={value:vec()}
 const wind={value:0},bearing={value:0}
 const sky=quad(2,2,new shader({depthWrite:false,depthTest:false,
  uniforms:{twilight,lake:{value:waterfront},marina:{value:eastbank},purple:accent,cruise,bearing,wind,grain},
  ...panorama}))
 sky.frustumCulled=false;sky.renderOrder=-100;world.add(sky)
 const Attr=sky.geometry.attributes.position.constructor
 function geo(pos,uv,idx){
  const g=new plane(1,1);g.deleteAttribute('normal');g.setAttribute('position',new Attr(new Float32Array(pos),3));g.setAttribute('uv',new Attr(new Float32Array(uv),2));g.setIndex(idx);return g
 }
 function buildTrack(drift){
 const N=route.segments,interval=drift?16:12
 const begin=route.sprint?-48:0,endIndex=route.sprint?N+96:N
 const pos=[],uv=[],idx=[],corners=[]
 for(let i=begin;i<=endIndex;i++){
  let d=L*i/N
  for(const x of [-8,8]){
    let v=sample(d,0,x);pos.push(v.x,0,v.z);uv.push(x,d);corners.push(v.k)
  }
  if(i>begin){let a=(i-begin)*2;idx.push(a-2,a-1,a,a,a-1,a+1)}
 }
 const geometry=geo(pos,uv,idx)
 geometry.setAttribute('corner',new Attr(new Float32Array(corners),1))
 road=new mesh(geometry,new shader({side:2,
  uniforms:{twilight,...night.uniforms,...reflection.uniforms,...surfaces,harbourRoad:{value:route.hk?1:0},wetDetail,bearing,lake:reflectedCoast.waterfront,marina:reflectedCoast.eastbank,
     drift:accent,cruise,grain,startSignal,stripeStart:{value:0},span:{value:L/4},spacing:{value:interval*L/N},pace:{value:0},
    cover:{value:vec(...district.tunnel,route.sprint?.62:+(route.key==='port'))}},
  ...pavement}))
 trackGroup.add(road)
 // Batch lamp flares and railings by distance so far sections are culled.
 const block=48,halos=new shader(lampHalo)
 let promenade
 for(let start=begin;start<endIndex;start+=block){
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
  function strip(d,end,x,y,X,Y,col,phase){face(sample(d,y,x),sample(end,y,x),sample(end,Y,X),sample(d,Y,X),col,phase)}
  const scenery=districtBuilder({key:route.key,district,sample,face,strip})
  const bank=route.west?westBund:shanghai
  for(let i=start;i<Math.min(endIndex,start+block);i++){
   const d=i*L/N,end=(i+1)*L/N
   const special=route.sh?bank.edge({d,end,i,strip,face,sample,district,drift}):scenery(d,end,i)
   if(route.hk)hongKong.edge({d,end,i,strip,face,sample,district,drift})
   else if(!route.sh){
    strip(d,end,-8,0,drift?-12:-32,-.3,0x182531)
    if(!district.open(d))strip(d,end,8,0,10.9,-.15,0x152330)
   }
   for(let side of [-1,1]){
    const x=side*7.92
    if(drift){
     strip(d,end,x,.91,x,1.06,0xff4efa)
     strip(d,end,x,.96,x,1.01,0xffceff)
     strip(d,end,x,.33,x,.38,0xe91ffe)
    }
    // Continuous curb with a narrow bevel; keep the warm reflectors.
    strip(d,end,x,0,x,.35,i%4<2?0x283848:0x3b4c59,-3)
    strip(d,end,x,.35,x+side*.24,.35,0x66727b,-3)
    if(!route.hk&&!route.sh&&!drift&&side<0){
     strip(d,end,-9.42,.02,-9.42,.39,0x293235)
     strip(d,end,-9.42,.39,-9.65,.39,0x56605b)
     strip(d,end,-9.44,.39,-12.45,.42,0x162622)
    }
    if(!drift)strip(d,end,x,.97,x,1.04,0xa1aebb,-2)
    strip(d,end,x,.64,x,.69,0x506073,-2)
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
  promenade??=new shader({side:2,defines:{NORTH_BUND:!!route.sh&&!route.west},uniforms:{...night.uniforms,purple:accent,cruise,pulse,grain,
    neon:{value:route.west?vec(.32,.69,.95):route.sh?vec(1.,.44,.53):route.sprint?vec(.98,.82,.59):drift?vec(.98,.25,.93):route.key==='port'?vec(1,.53,.23):vec(.18,.68,.94)}},vertexShader:`
    uniform float purple,cruise,pulse;
    attribute vec3 color;
    attribute float phase;
    varying vec3 c;
    varying vec3 local;
    varying float depth,trim;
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
     trim=max(0.,-phase-1.);
     local=position;
     depth=-p.z;
     gl_Position=projectionMatrix*p;
    }`,fragmentShader:finishStructures})
  trackGroup.add(reflectOnRoad(new mesh(g,promenade)))
  if(lamps.length)trackGroup.add(reflectOnRoad(new mesh(geo(lamps,corners,quads),halos)))
 }
 if(route.hk)hongKong.build({route,geo,mesh,shader,trackGroup,texture,Attr,phone,wind,quad,material})
 plantAvenue({L,sample,drift,phone,wind,travel,viewport,trackGroup,geo,mesh,shader,trees,Attr,clear:district.open})
 if(!drift){
  const ctx={route,group,trackGroup,geo,mesh,shader,Attr,material,quad,texture,anisotropy,grain,startSignal}
  gates=check.slice(0,3).map((d,i)=>buildGantry(ctx,d,'CHECKPOINT  '+(i+1)+'/3'))
  finishLine=buildGantry(ctx,L,'FINISH')
  lapLine=buildGantry(ctx,L,'LAP')
  entryGate=buildGantry(ctx,32,route.banner)
  startLights=buildStart(ctx,RIVALS,liveries)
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
  if(!route.sprint)mapPath.closePath()
 }
 // Text nodes on the touch HUD can trigger layout and glass layer repaint.
 // Keep updates at simulation speed, only commit changed values to the DOM.
 function hudText(id,value){
  const el=$(id),next=String(value)
  if(el.textContent!==next)el.textContent=next
 }
 function signalEvent(){
  const e=challenges.next,call=$('routeCall')
  const range=e?e.d-dist:Infinity
  const show=clock>=0&&range<Math.min(230,Math.max(drifting?65:105,vel*3.3))
  if(call.hidden===show)call.hidden=!show
  if(!show)return
  const hazard=e.kind==='block'
  const delta=e.x-x
  const safe=hazard&&Math.abs(delta)>e.half+1.15
  const direction=hazard?(safe?0:e.x===0&&Math.abs(x)>1?Math.sign(x):Math.sign(bypass(e,sample)))
    :Math.abs(delta)<e.half*.71?0:Math.sign(delta)
  if(call.dataset.kind!==e.kind)call.dataset.kind=e.kind
  hudText('eventArrow',hazard&&safe?'✓':direction<0?'◀':direction>0?'▶':'◆')
  hudText('eventLabel',gateLabel(e))
  hudText('eventRange',Math.max(1,Math.ceil(range/5))*5+' m')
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
 // The small touch minimap needs far fewer samples than the steering loop.
 let lastMap=-Infinity
 function map(now){
  if((phone||quality.device==='tablet')&&now-lastMap<1000/30-.5&&!done)return
  lastMap=now
  ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height)
  ctx.save()
  ctx.lineJoin='round'
  ctx.strokeStyle='#041721';ctx.lineWidth=9;ctx.stroke(mapPath)
  ctx.strokeStyle='#d6e7ec';ctx.lineWidth=4.3;ctx.stroke(mapPath)
  ctx.beginPath()
  for(let i=0;i<=440;i+=10){
   const ahead=project(sample(route.sprint?Math.min(L,dist+i):dist+i))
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
  ctx.lineWidth=5;ctx.strokeStyle='#002b36';ctx.stroke();ctx.fillStyle=radioColors.player;ctx.fill();ctx.restore()
 }
 const sound=new RaceAudio(),body=new BodyFeedback()
 const impactCue=$('impactCue')
 const impacts=createImpacts({world,mesh,geo,shader,phone})
 const rear=awareness({$,s,scene,cam,target,shader,quad,world,racerc,phone,quality,viewport,colors:liveries})
 let cueUntil=0,recorder=null,shots=[],reel=null
 function showImpact(label,side,strength,end=0,block){
  const hit={d:dist,x,speed:vel,time:elapsed,side,strength,end,block}
  if(!motion.matches)impacts.emit(hit,sample)
  recorder?.impact(hit)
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
  showImpact(kind,side,strength,event.end)
  if(!muted)sound.hit(strength*.68)
 }
 markCasters(car)
 const opponents=createOpponents({world,car,shadow:makeShadow(),group,mesh,plane,vec,quad,shader,geo,grain})
 let rivals=null,field=[],order=[],gridDepth=0
 // Traffic has its own clock and pool. Never enter it into race standings.
 let traffic,street,cruiseModule,trafficOn=true,wake=0,wakeTime=0
 const trafficButton=$('roadTraffic')
 function startTraffic(d){
  street?.clear()
  wake=0
  traffic=free&&trafficOn?cruiseModule.createCruise(route,d,challenges.events):null
  trafficButton.hidden=!free
  trafficButton.textContent='城市车流　'+(trafficOn?'开':'关')
  trafficButton.setAttribute('aria-pressed',String(trafficOn))
  rear.show(!!(rivals||traffic))
 }
 trafficButton.onclick=()=>{
  if(!paused||!free||done)return
  trafficOn=!trafficOn
  try{localStorage.setItem(cruiseModule.trafficKey,trafficOn?'1':'0')}catch{}
  startTraffic(dist+loops*L)
 }
 function driveTraffic(dt,step){
  const d=dist+loops*L
  const pose={d,x,dx,vel,next:d+step}
  const {hit,pass}=traffic.step(dt,pose)
  x=pose.x;dx=pose.dx;vel=pose.vel
  if(hit)contact({event:hit})
  if(pass){
   wakeTime=elapsed;wake=pass.amount*pass.side
   if(!muted)sound.slipstream(pass.side,pass.amount)
  }
  return Math.max(0,pose.next-d)
 }
 function streetView(delta){
  const d=dist+loops*L
  const visible=traffic.cars.filter(c=>Math.abs(c.d-d)<325)
  visible.sort((a,b)=>Math.abs(a.d-d)-Math.abs(b.d-d))
  illuminate(visible,d,down('brake'),body.boost)
  rear.update(visible,d,x,vel,route,clock,street)
  street.update(visible,route,d,delta,camera.position)
  const closest=visible[0]
  if(!closest||Math.abs(closest.d-d)>36)return
  const gap=closest.d-d
  return {speed:closest.vel,gap,lateral:closest.x-x,closing:clamp(Math.sign(gap)*(vel-closest.dir*closest.vel),-18,45)}
 }
 const reactions=bindReactions($('passCue'),$('passToggle'),radioColors,$('passVolume'),
  (kind,lead,level,line)=>{if(!muted)sound.pass(kind,lead,level,line)})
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
  if(online)return '联机 '+online.label+'　LAP '+raceClock.lap+' / '+laps
  if(route.sprint)return (rivals?'四车竞速':'计时挑战')+'　单程冲刺'
  return (rivals?'四车竞速':'计时挑战')+'　 LAP '+raceClock.lap+' / '+laps
 }
 const jets=createJets({quad,shader,group,chassis:racerc,geo,mesh,world})
 camera.layers.enable(1)
 const brakes=createBrakeLights({quad,shader,geo,mesh,chassis:racerc,grain})
 const wheels=createRollingWheels({group,mesh,vec,plane})
 let driverId=0
 let open=false,paused=false,done,dist,x,vel,dx,cp,elapsed,prev,steer,slip,best,flash,until,clock,muted=false
 const help=$('drivingGuide')
 const driving=bindGuidePause(help,()=>open&&!paused&&!done,
  ()=>{reactions.interrupt();clear();quiet();online?.menu(true)},()=>{online?.menu(false);quality.resetTiming();prev=performance.now();audio()})
 help.addEventListener('close',()=>{
  // Blur may have hidden the HUD launcher while the dialog owned focus.
  if(open&&paused&&!help.open&&!page.contains(document.activeElement))$('resume').focus()
 })
 const {input,down,clear,axis}=bindControls(hud,()=>driving()&&!crossed,action=>{
  if(action==='boost'&&!muted&&tune.nitro&&clock>=0&&Math.round(drive.charge*100)===0)sound.nitro('empty')
 },read=>online?.input(read))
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
  fragmentShader:'varying vec2 ink;void main(){float u=ink.x;float tread=.86+(.21*cos(u*31.416)+.06*cos(u*62.832))*(1.-smoothstep(.025,.115,fwidth(u)));gl_FragColor=vec4(.009,.007,.015,ink.y*smoothstep(0.,.14,min(u,1.-u))*tread);}'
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
  impacts.reset()
  previous=null;nextFog=nextMark=slot=0;rubber.visible=false
  stamps.array.fill(0);stamps.needsUpdate=true
  for(const q of puffs)q.visible=false
 }
 function effects(a,yaw,now=elapsed,speed=vel,driftAngle=angle){
  impacts.update(now,motion.matches)
  markClock.value=now
  const sliding=driftAngle>6&&speed>6
  if(!sliding)previous=null
  if(sliding){
   const ca=Math.cos(yaw),sa=Math.sin(yaw),pair=[]
   for(let i=0;i<2;i++){
    const w=(i-.5)*jets.track,X=a.x-jets.rear*sa+w*ca,Z=a.z+jets.rear*ca+w*sa
    const edge=[X-.135*ca,.018,Z-.135*sa,X+.135*ca,.018,Z+.135*sa];pair.push(edge)
    if(previous){
     const pos=rubber.geometry.attributes.position,index=slot*24+i*12
     pos.array.set(previous[i],index);pos.array.set(edge,index+6);pos.needsUpdate=true;rubber.visible=true
     for(let j=0;j<4;j++)stamps.setXY(slot*8+i*4+j,now,clamp(.26+driftAngle*.023,0,.93))
     stamps.needsUpdate=true
    }
    if(now>=nextFog){
     let q=puffs.find(f=>!f.visible)
     if(!q&&puffs.length<(phone?8:16)){
      q=quad(1,1,new shader({uniforms:{fogArt:{value:fogTex},power:{value:0}},transparent:true,depthWrite:false,
       vertexShader:`varying vec2 v;varying float h;void main(){v=uv;vec4 pos=modelMatrix*vec4(position,1.);h=pos.y;gl_Position=projectionMatrix*viewMatrix*pos;}`,
       fragmentShader:`varying vec2 v;varying float h;uniform sampler2D fogArt;uniform float power;void main(){gl_FragColor=vec4(.82,.79,.93,texture2D(fogArt,v).a*power*smoothstep(.01,.28,h));}`}));world.add(q);puffs.push(q)
     }
     if(q){q.visible=true;q.birth=now;q.position.set(X-.32*sa,.2,Z+.32*ca);q.spin=Math.random()*6;q.strength=Math.min(.54,driftAngle*.025)}
    }
   }
   if(now>=nextFog)nextFog=now+(phone?.115:.065)
   // Extend the live segment to the wheels every frame, including at 100 m/s.
   if(!previous||now>=nextMark){
    slot=(slot+1)%count;previous=pair;nextMark=now+.03
   }
  }
  for(let q of puffs)if(q.visible){
   let age=(now-q.birth)/.53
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
 let drive,tune,recovery=0,baseFov=49,rush=0,lean=0,gain=0,earnedUntil=0,travelled=0
 function drivePhysics(dt,gas,brake,turn,curve){
  // Average only for the steering force. Use the path's exact curvature for
  // distance integration to keep lane radius and checkpoint timing consistent.
  const bend=drifting?curve:(sample(dist-7).k+curve*2+sample(dist+7).k)*.25
  const ty=cornering(dt,driverId,tune,drifting,vel,bend,turn,down('slide'),brake,gas,steer,slip,dx,recovery)
  ;({steer,slip,dx,angle,recovery}=ty)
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
  if(!open||help.open||$('qualityDialog').open||e.ctrlKey||e.metaKey||e.altKey)return
  if(reel){
   if(!e.repeat&&e.code==='Escape')stopReel()
   if(e.code==='Space'){e.preventDefault();if(!e.repeat)toggleReel()}
   return
  }
  if(e.code==='KeyM'&&(rivals||traffic)&&!done&&!e.repeat){$('mirrorMode').click();return}
  if((e.code==='KeyE'||e.code==='KeyQ')&&!e.repeat)shift(e.code==='KeyE'?1:-1)
  if(e.code==='KeyC'&&!paused&&!done&&!e.repeat){$('pov').click();return}
  if(e.code==='KeyL'&&guide&&!done&&!e.repeat){toggleGuide();return}
  if(e.code==='Escape'&&!done&&!e.repeat){paused?resume():pause();return}
  if(keys[e.code]&&!e.repeat&&driving()&&!crossed&&(keys[e.code]!=='boost'||tune.nitro)){e.preventDefault();input(e.code,keys[e.code])}
 })
 window.addEventListener('keyup',e=>{if(open)input(e.code)})
 function audio(){if(!muted&&!crossed)sound.start(driverId,!!rivals&&!online?.paired&&!reel&&reactions.radioOn())}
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
  if(reel){if(!reel.paused)toggleReel();return}
  if(!open||done||paused)return
  reactions.interrupt()
  $('practice').hidden=!free
  $('practice').textContent=route.sprint?'从西隧前出发':route.west?'从滨江吊机前出发':route.sh?'从外白渡桥前出发':route.hk?'练习发夹弯':'练习 S 弯'
  $('guide').hidden=!guide
  $('guide').textContent='辅助线　'+guideModes[guideMode]+'　(L)'
  if(online){
   paused=true
   online.menu(true)
   modal('联机菜单',route.title+'　'+online.label+' · '+laps+' 圈\n'+(crossed?'已冲线，正在等待其余车手':'比赛继续，AI 临时代驾。继续驾驶即可接手。'))
   return
  }
  const info=free?route.title+'　·　自由驾驶　·　'+(travelled/1000).toFixed(2)+' km'
   :drifting?'漂移挑战　'+total+' 分　 /　 '+Math.ceil(90-elapsed)+' 秒'
   :route.sprint?route.title+'　单程 · 检查点 '+cp+' / 3　'+fmt(elapsed)
   :route.title+'　'+raceClock.lap+' / '+laps+' 圈　·　检查点 '+cp+' / 3\n总计 '+fmt(elapsed)+'　最快圈 '+fmt(raceClock.bestLap)
  const tip=route.west?'沿江长弯 · 过吊机后进入工业街区':drifting?(tune.nitro?'侧滑穿紫门补氮 · ':'')+'擦碰会丢失连漂分数'
   :(tune.nitro?'穿青门补氮 · ':'')+'避开橙色路障'+(guideMode?' · 红线减速':'')
  paused=true;modal('已暂停',(rivals?'四车竞速　P'+rank()+' / 4\n':'')+info+'\n'+tip)
 }
 function resume(){online?.menu(false);paused=false;page.hidden=true;hud.hidden=false;quality.resetTiming();prev=performance.now();audio()}
 function restart(offset=0){
  lastMap=-Infinity
  resetResult()
  recorder=rivals&&!online?createHighlights(L*laps):null
  // Direct family races never switch on speech or overwrite solo preferences.
  reactions.reset(!!rivals&&!online?.paired)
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
  startTraffic(offset)
  guide?.place(tune,challenges.events)
  $('routeCall').hidden=true
  $('lapLive').hidden=!raceClock
  $('kind').textContent=free?'自由驾驶　 FREE DRIVE':drifting?'漂移挑战　 DRIFT':lapLabel()
  dist=offset;x=vel=dx=cp=elapsed=steer=slip=recovery=until=0;clock=free?0:-3;done=false;flash='';clear();resume();prev=0
  if(online){
   gridDepth=14
   updateOnline(0,performance.now())
   opponents.reset(field)
  }else if(rivals){
   rivals.reset()
   refreshOrder()
   gridDepth=Math.max(0,...field.map(c=>-c.d))
   opponents.reset(field)
   recordStep(field)
  }
 }
 const victory=$('victory'),burst=victory.querySelector('.burst')
 let countFrame,clearBurst
 function resetResult(){
  reel=recorder=null;shots=[]
  $('cinema').hidden=$('watchRace').hidden=true
  cancelAnimationFrame(countFrame);clearTimeout(clearBurst);burst.replaceChildren()
  $('raceResult').hidden=true;$('raceResult').replaceChildren()
  victory.hidden=true;page.classList.remove('finished')
 }
 $('again37').onclick=()=>online?online.again():restart()
 $('lobby37').onclick=()=>$('back').click()
 // Record post-contact poses including the interpolated finish. Playback
 // reads only these frames and never advances the official race clock.
 function recordStep(cars){
  const d=raceClock.finished?L*laps:loops*L+dist
  recorder.sample(elapsed,{d,x,vel,steer,slip,angle,braking:down('brake'),
   boost:body.boost,boosting:drive.boosting,gas:down('gas'),rpm:drive.rpm,
   gear:drive.gear,pitch:body.pitch,roll:body.roll},cars,raceClock.finished)
 }
 $('watchRace').onclick=()=>{
  if(!done||!shots.length||reel)return
  clear();quiet()
  reel={time:0,total:shots.reduce((n,c)=>n+c.duration,0),index:-1,last:0,paused:false}
  page.hidden=true
  $('cinema').hidden=false
  $('reelPause').textContent='暂停'
  $('reelPause').focus({preventScroll:true})
  audio()
 }
 function stopReel(){
  quiet()
  reel=null
   setView(view)
  $('cinema').hidden=true
  page.hidden=false
  $('watchRace').focus({preventScroll:true})
 }
 function toggleReel(){
  reel.paused=!reel.paused
  reel.last=0
  $('reelPause').textContent=reel.paused?'继续':'暂停'
  if(reel.paused)quiet();else audio()
 }
 $('reelPause').onclick=toggleReel
 $('reelExit').onclick=stopReel
 function showGantry(progress,time){
  entryGate.visible=!free&&progress<48
  startLights(entryGate.visible,time,!!rivals,!!rivals&&!motion.matches)
  road.material.uniforms.stripeStart.value=stripeStart(progress)
  finishLine.visible=free?!!route.sprint:progress>=laps*L-L/4
  lapLine.visible=!free&&!finishLine.visible&&progress%L>=L*.75
 }
 function replayTick(){
  if(reel.paused&&!resizePending)return
  if(resizePending){size();resizePending=false}
  const now=performance.now()
  const dt=reel.last&&!reel.paused?Math.min(.25,(now-reel.last)/1000):0
  reel.last=now
  reel.time+=dt
  const {shot,index,t,player:v,field:cars,fraction}=replayFrame(shots,reel.time)
  if(index!==reel.index){
   reel.index=index;reel.previous=shot.start-.05
   // Keep the lens below the tunnel roof throughout the cut, including
   // approaches across a lap seam. Don't snap down at the tunnel mouth.
   reel.underCover=shot.frames.some(f=>district.within(f.player.d%L,district.tunnel,30))
   resetFX();brakes.reset()
   reel.props=layout(route.key,0,tune.nitro)
   props.place(reel.props)
   $('shotName').textContent=(index+1)+' / '+shots.length+'　'+shot.title
  }
  for(const f of shot.frames){
   if(!f.hit||f.t<=reel.previous||f.t>t)continue
   if(!motion.matches)impacts.emit(f.hit,sample)
   if(f.hit.block!=null){
    const barrier=reel.props.find(e=>e.d===f.hit.block)
    if(barrier){barrier.hitAt=f.t;barrier.direction=f.hit.side}
   }
   if(!muted&&!reel.paused)sound.hit(f.hit.strength*.68)
  }
  reel.previous=t
  const station=v.d===laps*L?L:v.d%L
  const {eye,aim,fov}=shotCamera(shot.view,v,fraction,sample,motion.matches,shot.flank,reel.underCover)
  camera.fov=Math.max(baseFov,fov);camera.updateProjectionMatrix()
  camera.position.set(eye.x,eye.y,eye.z);camera.lookAt(aim.x,aim.y,aim.z)
  const a=sample(station,0,v.x)
  racerc.visible=true
  racerc.position.set(a.x,0,a.z);racerc.rotation.y=-a.h-heading(v)
  suspension.rotation.set(-v.pitch,0,v.roll)
  streetLight(station,a.h,v.x,t)
  brakes.update(dt,t>0&&v.braking)
  wheels.update(v.d,v.steer,v.slip,false)
  jets.update(t,v.boost,v.vel,0,true)
  opponents.update(cars,route,station,dt,camera.position)
  const shutter=exposureTravel(v.vel,motion.matches)
  travel.value.set(Math.sin(a.h)*shutter,0,-Math.cos(a.h)*shutter)
  wind.value=motion.matches?0:t
  bearing.value=route.sh?-p[0].h-.34:route.hk?0:-p[0].h+(route.key==='port'?-2.15:-.29)+.18*Math.sin(station*tau/L)
  illuminate(cars,station,t>0&&v.braking,v.boost)
  road.material.uniforms.pace.value=0
  pulse.value=motion.matches?-1:tau*(t+4)/2.45
  showGantry(v.d,t)
  props.update(station,t,motion.matches)
  guide.update(station,v.vel,0)
  effects(a,-racerc.rotation.y,t,v.vel,v.angle)
  treeViewport()
  reflection.draw(camera,quality.config.reflectionSize)
  quality.finish(camera,now,false,surfaceView.value.y)
  if(!muted&&!reel.paused)sound.update({dt,speed:v.vel,rpm:v.rpm,gear:v.gear,gas:v.gas,view:0,
    lane:v.x,steer:v.steer,distance:station,brake:v.braking,boosting:v.boosting,slip:clamp((v.angle-3)/28,0,1),scrape:0,cut:0})
  $('reelSpeed').textContent=Math.round(v.vel*3.6)+' km/h'
  $('reelProgress').style.transform='scaleX('+Math.min(1,reel.time/reel.total)+')'
  if(reel.time>=reel.total)stopReel()
 }
 function celebrate(pb){
  quiet();clear();hud.hidden=true;page.hidden=false;page.classList.add('finished');victory.hidden=false
  const score=$('score37'),value=drifting?total:elapsed
  // Extra braking zones on the lake return add time even on a clean lap.
  const par=route.sh?(mazda?104:96):route.sprint?(mazda?147:128):route.hk?(mazda?74:67):route.key==='port'?(mazda?105:93):(mazda?152:133)
  const average=elapsed/laps
  $('grade').textContent=drifting?(total>=20000?'S':total>=10000?'A':total>=3500?'B':'C'):raceGrade(average,par,challenges,laps)
  $('badge').textContent=pb?'NEW RECORD　///':drifting?'DRIFT　///':'TIME ATTACK　///'
  $('pts').hidden=!drifting
  $('summary37').textContent=drifting?'最高连击　×'+peak.toFixed(1)+'　 /　 最佳漂移　'+topChain.toLocaleString('en-US')
    :route.sprint?route.title+' · 单程　/　PB '+fmt(best)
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

 function finishRace(networkRows){
  // A finisher already heard the cue on crossing. The last unreliable
  // snapshot can also arrive after the results, so retain a fallback here.
  const sounded=networkRows&&crossed
  shots=recorder?.finish()||[]
  recorder=null
  $('watchRace').hidden=!shots.length
  if(!sounded)quiet()
  clear();hud.hidden=true;page.hidden=false;page.classList.add('finished');victory.hidden=false
  $('lapsResult').hidden=true
  victory.querySelector('.finishTitle').firstChild.textContent=networkRows?'联机竞速　P'+networkRows.find(r=>r.you).rank+' ':'四车竞速　P'+rank()+' '
  const list=$('raceResult')
  for(const row of networkRows||resultRows(order,L*laps)){
   const item=document.createElement('li')
   item.style.setProperty('--paint',liveries[row.id])
   item.classList.toggle('you',row.you??(row.id==='player'))
   const place=document.createElement('b'),label=document.createElement('span'),time=document.createElement('span')
   place.textContent=row.rank
   label.textContent=row.name
   time.textContent=row.time
   item.append(place,label,time)
   list.append(item)
  }
  list.hidden=false
  $('again37').focus({preventScroll:true})
  if(!muted&&!sounded)sound.finish()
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
 $('hold').onclick=pause;$('resume').onclick=resume;$('retry').onclick=()=>{if(!online)restart()}
 $('practice').onclick=()=>{if(free&&paused)restart(route.practice)}
 $('back').onclick=()=>online?online.leave():exitRace()
 function exitRace(){
  online=null;crossed=false;onlineMessage=''
  if($('roomRaceNote'))$('roomRaceNote').hidden=true
  if(help.open)help.close()
  if($('qualityDialog').open)$('qualityDialog').close()
  resetResult();open=false;clear();quiet();opponents.detach()
  rear.show(false)
  traffic=null;street?.clear();trafficButton.hidden=true
  night.release()
  reflection.release()
  reactions.reset(false)
  rivals=null;field=[];order=[]
  dashboard.release()
  root.hidden=true;document.body.classList.remove('driving');document.querySelector('main').inert=false;exit()
 }
 document.addEventListener('visibilitychange',()=>{
  if(!online){if(document.hidden)pause();return}
  clear()
  if(document.hidden){reactions.interrupt();quiet()}
  else if(driving()&&!crossed){prev=performance.now();quality.resetTiming();audio()}
 })
 window.addEventListener('blur',()=>{if(!online)pause()})
 function treeViewport(){
  surfaceView.value.x=bearing.value
  surfaceView.value.z=route.key==='port'?2:1
  wetDetail.value=+quality.config.wetReflection
  const {width,height}=s.domElement
  viewport.value.set(width,height,Math.min(phone?10:18,width*.017))
 }
 function size(reset=false){
  if(!open)return
  const W=root.clientWidth,H=root.clientHeight
  if(!W||!H)return
  if(reset||camera.aspect!==W/H){
   camera.aspect=W/H
   camera.fov=baseFov=Math.max(49,Math.atan(.67/camera.aspect)*360/Math.PI)
   camera.updateProjectionMatrix()
  }
  const scale=quality.ratio(W,H)
  if(reset||s.getPixelRatio()!==scale||s.domElement.width!==Math.floor(W*scale)||s.domElement.height!==Math.floor(H*scale))
   s.setDrawingBufferSize(W,H,scale)
  rear.resize()
 }
 // Resizing clears WebGL's drawing buffer. Keep the last frame behind help
 // and the pause menu until we can resize and redraw in the same frame.
 let resizePending=false
 new ResizeObserver(()=>{resizePending=true}).observe(root)
 function start(mode,rx,id,paint,link=null){
  online=link
  crossed=false
  onlineMessage=''
  Object.assign(radioColors,liveries)
  $('again37').disabled=false
  $('again37').textContent=online?'再来一局':'⟳　再来一次'
  $('lobby37').lastChild.textContent=online?(online.host?'结束房间':'退出房间'):'返回大厅'
  $('back').textContent=online?(online.host?'结束房间':'退出房间'):'返回车库'
  $('retry').hidden=!!online
  $('hold').setAttribute('aria-label',online?'联机菜单，AI 临时代驾':'暂停')
  if(online){
   const key=['player','ai1','ai2','ai3'][online.slot]
   radioColors.player=liveries[key]
   radioColors[key]=liveries.player
   online.bind({clear,exit:exitRace,finish(rows){
    done=true;paused=false
    if(help.open)help.close()
    if($('qualityDialog').open)$('qualityDialog').close()
    reactions.reset(false)
    finishRace(rows)
   },vote(ready,n,total){
    $('again37').disabled=ready
    $('again37').textContent=(ready?'等候车手':'再来一局')+(n?' '+n+'/'+total:'')
   }})
  }
  night.uniforms.playerLamp.value.set(id===4?[1,.72,.41]:id===0?[.97,.98,1]:[.88,.95,1])
  driverId=id;jets.setCar(id,rx||car)
  mazda=id===4;free=mode==='free';cruise.value=+free
  if(rxModel!==rx){
   if(rxModel)suspension.remove(rxModel)
   if(rx){rx.rotation.y=-Math.PI/2;suspension.add(rx)}
   rxModel=rx
  }
  car.visible=!rx
  brakes.setCar(id,rx||car,paint)
  fitContact(contactShadow,wheels.setCar(id,rx||car))
  markCasters(rx||car)
  root.classList.toggle('cruise',free);setView(0);zoom=0
  $('retry').textContent=free?'回到起点':'重新挑战'
  const menu=$('modes')
  drifting=mode==='drift'
  route=course(drifting,online?.rules.route||menu.dataset.route)
  document.body.dataset.course=route.sh?"sh":route.hk?"hk":"sz"
  laps=route.sprint||route.key==='pier'||route.key==='bundDrift'?1:lapCount(online?.rules.laps||menu.dataset.laps)
  root.querySelector('.sheet small').textContent=route.banner+'　 /　 '+['458 ITALIA','SF90 SPIDER','HURACÁN','URUS SE','RX-7 FD'][id]
  drive=new Drivetrain(id,online?null:readTune(id),drifting)
  tune=drive.tune
  rivals=online||(mode==='race'?createRivals({route,laps,playerId:id,playerTune:tune,difficulty:menu.dataset.difficulty,eventsForLap:()=>layout(route.key,0,tune.nitro)}):null)
  root.classList.toggle('gridRace',!!rivals)
  victory.querySelector('.finishTitle').firstChild.textContent=rivals?'四车竞速 ':'恭喜通关！ '
  storage=rivals?null:recordKey(id,route.key,laps,isTuned(id,tune))
  root.setAttribute('aria-label',route.title+' · '+(free?'自由驾驶':drifting?'漂移挑战':rivals?'四车竞速':'计时挑战'))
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
  quality.enter(true);size(true);restart()
 }
 function crossEvent(step,previousX){
  const event=challenges.cross(dist,dist+step,previousX,x,vel,angle,body.contact>0)
  if(!event)return
  const {e,force,side,miss,amount}=event
  if(force){
   reactions.contact(clock)
   body.obstruction(force,side)
   showImpact('撞上路障',side,force,1,e.d)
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
  }
 }
 function nextLayout(){
  challenges.begin(rivals?0:loops)
  traffic?.layout(challenges.events)
  props.place(challenges.events)
  guide?.place(tune,challenges.events)
 }
 function update(dt,intermediate){
  clock+=dt
  if(clock<0){
   drive.stage(dt,down('gas'),down('brake'))
   return
  }
  dt=Math.min(dt,clock,drifting?90-elapsed:Infinity)
  // Use the same tick for all four cars, including the player's finish tick.
  const start=rivals&&dt>0?playerState():null
  const gas=down('gas'),brake=down('brake'),turn=axis(),curve=sample(dist).k
  drivePhysics(dt,gas,brake,turn,curve)
  body.step(dt,vel,steer*.8+lean*.38,brake,drive.boosting,drive.accel)
  const previousX=x
  x+=dx*dt
  if(Math.abs(x)>6.68){
   reactions.contact(clock)
   if(drifting){
    if(wall===0){flash=chain>0?'擦碰 · 连漂中断':'擦碰护栏';until=clock+.8}
    wall=.55;chain=streak=grace=slip=angle=recovery=0;combo=1
   }
   const side=Math.sign(x),hit=body.collide(dt,vel,dx,side)
   x=side*6.68;dx=hit.lateral;vel=hit.speed
   challenges.scrape(dt,hit.strength>0)
   if(hit.strength>.025&&!muted)sound.hit(hit.strength)
   if(hit.strength>.025)showImpact(hit.strength>.62?'撞击护栏':'擦碰护栏',side,hit.strength)
  }
  let step=vel*dt*(1-.08*Math.abs(steer))/(1-curve*x)
  if(traffic&&dt>0)step=driveTraffic(dt,step)
  let stepField
  if(start){
   start.motion={d:dist+step,x,dx,vel,steer,slip,angle,carId:driverId}
   stepField=rivals.step(dt,start,hit=>{
    reactions.contact(clock)
    ;({x,dx,vel}=hit)
    step=Math.max(0,hit.d-dist)
    contact(hit)
   })
  }
  // Compare after boost consumption. A drift and a gate on the same step
  // share one fill sound. Passing a gate with a full tank stays silent.
  const before=drive.charge
  if(drive.collect(dt,vel,angle,down('slide'),body.contact>0)>0){
   gain=Math.round(drive.charge*100)-Math.round(before*100)
   if(gain>0){earnedText='漂移完成　N₂O +'+gain+'%';earnedUntil=clock+1.38}
  }
  crossEvent(step,previousX)
  if(!muted&&drive.charge>before)sound.nitro('fill')
  travelled+=step
  if(!raceClock){
   dist+=step;elapsed+=dt
   if(route.sprint&&dist>=L){
    dist=L;done=true;paused=true;vel=0
    $('practice').hidden=true;trafficButton.hidden=true;rear.show(false)
    modal('抵达尖沙咀','维港穿越　·　自由驾驶　'+(travelled/1000).toFixed(2)+' km')
    return
   }
   if(dist>=L){dist-=L;loops++;nextLayout()}
   if(drifting&&elapsed>=90-1e-7){elapsed=90;finish()}
   return
  }
  const split=raceClock.advance(step,dt)
  ;({dist,elapsed,cp,completed:loops}=raceClock)
  // The final step is observed with the HUD's official order below.
  if(stepField&&intermediate)reactions.observe(clock,loops*L+dist,x,stepField)
  if(stepField&&(raceClock.finished||recorder.due(elapsed)))recordStep(stepField)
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
 // This branch only presents snapshots and acknowledged events. The
 // single-player integrator, recorder and PB storage never run in a room.
 function updateOnline(delta,now){
  const state=online.render(now),me=state.me
  clock=state.time
  onlineMessage=state.message
  field=state.field
  // The radio identifies its listener as "player" on every device. Meshes,
  // the map and final standings always keep the original slot identities.
  order=state.order.map(c=>({...c,id:c.slot===online.slot?'player':c.slot===0?me.id:c.id}))
  if(me.completed!==loops&&!me.finished)nextLayout()
  raceClock=me
  ;({dist,x,dx,vel,steer,slip,recovery,lean,angle,elapsed,cp,completed:loops}=me)
  travelled=me.d
  for(const key of ['gear','rpm','cut','boosting','charge','cooldown','slideTime'])drive[key]=me[key]
  challenges.index=me.index
  if(me.finished){
   if(!crossed){crossed=true;clear();quiet();reactions.interrupt();if(!muted)sound.finish()}
   vel=drive.rpm=0
   drive.boosting=false
  }
  body.step(delta,vel,steer*.8+lean*.38,me.braking,drive.boosting)
  body.scrape=me.scrape
  for(const event of state.cues){
   if(event.kind==='impact'){
    const {side,strength,label,end,block}=event
    reactions.contact(clock)
    body.obstruction(strength,side)
    showImpact(label,side,strength,end,block)
    const obstacle=challenges.events.find(e=>e.d===block)
    if(obstacle){obstacle.hitAt=elapsed;obstacle.direction=side}
    if(!muted)sound.hit(strength)
   }else if(event.kind==='fill'){
    earnedText=(event.streak>1?'连穿 ×'+event.streak:event.streak?'穿门成功':'漂移完成')+
     (event.amount?'　N₂O +'+event.amount+'%':'　氮气已满')
    earnedUntil=clock+1.28
    if(event.amount&&!muted)sound.nitro('fill')
   }else{
    if(event.kind==='lap')flash='第 '+event.lap+' 圈　'+fmt(event.time)
    if(event.kind==='split')flash='CHECKPOINT  '+event.cp+'/3'
    if(event.kind==='miss')flash=event.target?'未达 '+event.target+' km/h':'漂移角度不足'
    until=clock+1.2
   }
  }
  const note=$('roomRaceNote')
  const remaining=Math.max(0,Math.ceil(state.limit-clock))
  const text=onlineMessage || (crossed?'你已冲线　P'+rank()+'　·　'+fmt(me.finishTime)+'\n'+
   (state.driversLeft?'等待 '+state.driversLeft+' 位车手　·　最多 '+remaining+' s':
    '真人已完赛　·　'+(remaining>0&&remaining<=3?remaining+' s 后结算':'正在结算')):
   remaining<=30?'完赛倒计时　'+remaining+' s':state.status)
  if(note.textContent!==text)note.textContent=text
  note.hidden=!text
  $('kind').textContent=lapLabel()
 }
 function frame(){
  if(reel){replayTick();return}
  if(!driving())return
  const now=performance.now()
  let delta=prev?(now-prev)/1000:0;prev=now
  if(online)delta=Math.min(.15,delta)
  if(delta>2){if(clock<0)return;pause();return}
  if(resizePending||quality.pending){size();resizePending=false}
  if(online)updateOnline(delta,now)
  else for(let r=delta;r>0&&!done;r-=1/90)update(Math.min(r,1/90),r>1/90)
  if(clock>=cueUntil){if(!impactCue.hidden)impactCue.hidden=true}
  else if(!impactCue.hidden)impactCue.style.opacity=motion.matches?'1':String(Math.min(1,(cueUntil-clock)/.2))
  if(rivals&&!online&&!done)refreshOrder()
  zoom+=((view===1?1:0)-zoom)*(1-Math.exp(-delta*5))
  // Catch the rear promptly on release without adding camera shake.
  const follow=recovery>0&&!down('slide')&&!motion.matches ? 10 : 5.1
  camSlip+=(slip-camSlip)*(1-Math.exp(-delta*follow))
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
  const suv=driverId===3
  const camPos=view===2?sample(dist+.25,suv?1.39:1.12,x-.32):sample(dist-(suv?.86:0)-(drifting?5.81:5.45)-vel*.009-zoom*2.65-rush*.36+kick-pullback,(drifting?1.64:1.5)+(suv?.56:0)+zoom*1.63+gridView*(3.5+gridDepth*.5),x*.87-camSlip*1.24)
  const lead=motion.matches?0:lean*(.42+.52*pace)
  const aim=view===2?sample(dist+12,suv?1.22:.95,x-.32+steer*.85+camSlip*3+lead):sample(dist+8-gridView*(6+gridDepth*.5),suv?.87:.6,x*.82+camSlip*2.6+lead)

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
  const gust=wake&&elapsed-wakeTime<.34?wake*.24*Math.sin((elapsed-wakeTime)*34)*Math.exp((wakeTime-elapsed)*9):0
  const shake=motion.matches?0:(swing+gust)*(view===2?.5:1)
  camera.position.set(camPos.x+.095*shake*Math.cos(a.h),camPos.y+.055*shake,camPos.z+.095*shake*Math.sin(a.h))
  camera.lookAt(aim.x,aim.y,aim.z)
  // The driver looks through the clear area above the binnacle. Preserve
  // chase cameras and avoid pitching the narrow portrait view too far.
  if(view===2){
    const pitch=clamp((camera.aspect-.9)*.185,0,.23)
    camera.rotateX(-Math.atan(pitch*2*Math.tan(camera.fov*Math.PI/360)))
  }
  camera.rotateZ(.023*shake-(motion.matches?0:.018*lean))
  wind.value=motion.matches?0:elapsed
  bearing.value=route.sh?-p[0].h-.34:route.hk?0:-p[0].h+(route.key==='port'?-2.15:free?Math.PI*.5-.58:drifting?Math.PI-.11:-.29)+.18*Math.sin(dist*tau/L)
  effects(a,-racerc.rotation.y)
  pulse.value=motion.matches?-1:tau*(clock+4)/(drifting?2.15:2.45)
  if(!drifting)showGantry(raceClock?.finished?laps*L:loops*L+dist,clock)
  props.update(dist,elapsed,motion.matches)
  guide?.update(dist,vel,guideMode)
  treeViewport()
  let nearby
  if(traffic&&!done)nearby=streetView(delta)
  else illuminate(field,dist,clock>=0&&down('brake'),body.boost)
  if(rivals){
   if(!done)nearby=rear.update(field,dist,x,vel,route,clock,opponents)
   opponents.update(field,route,dist,delta,camera.position,crossed?x:null)
  }
  reflection.draw(camera,quality.config.reflectionSize)
  // Shader compilation and the starting grid do not represent driving load.
  quality.finish(camera,now,!done && clock>=0,surfaceView.value.y)
  if((rivals||traffic)&&!done)rear.draw()
  if(delta===0)prev=performance.now()
  const {gear,cut,rpm}=drive
  if(tune.nitro){
   hudText('charge',Math.round(drive.charge*100)+'%')
   $('nitro').style.setProperty('--fuel',drive.charge*100+'%')
   $('nitro').classList.toggle('active',drive.boosting)
   $('nitro').classList.toggle('cooling',drive.cooldown>0)
  }
  updateAdvice()
  const shiftNow=drive.needsShift(vel)
  root.classList.toggle('upshift',shiftNow)
  const hideShift=!shiftNow&&drive.perfect<=0
  if($('shiftHint').hidden!==hideShift)$('shiftHint').hidden=hideShift
  hudText('shiftHint',drive.perfect>0?'完美升挡':'↑ E 升挡')
  root.classList.toggle('boosting',drive.boosting)
  if(!muted&&!done&&!crossed)sound.update({dt:delta,speed:vel,rpm,gear,view,lane:x,steer,distance:dist,corner:lean,nearby,
    gas:down('gas')||(clock>=0&&tune.nitro&&down('boost')),spacing:road.material.uniforms.spacing.value,tunnel:district.shade(dist),
    brake:clock>=0&&down('brake'),boosting:drive.boosting,slip:clamp((angle-3)/28,0,1),scrape:body.scrape,cut})
  hudText('speed',String(Math.round(vel*3.6)).padStart(3,'0'))
  hudText('gear',crossed?'N':(tune.manual?'M':'')+gear)
  if($('progress71').dataset.step!=cp)$('progress71').dataset.step=String(cp)
  if(view===2)dashboard.update(vel*3.6,$('gear').textContent,rpm,steer)
  $('gear').classList.toggle('manual71',tune.manual)
  $('rpm').style.strokeDashoffset=String(Math.round(100-100*rpm))
  root.classList.toggle('perfect',drive.perfect>0)
  if(free){
   $('notice').classList.toggle('count',false)
   hudText('notice',clock<6&&vel===0?'按住油门 ↑':clock<until?flash:'')
   map(now);return
  }
  hudText('lap',drifting?(chain?'+'+Math.floor(chain):String(total)):fmt(elapsed))
  if(raceClock){
   rival=rivals?null:raceClock.pace(recordTrace)
   if(rival)difference=rival.gap
   hudText('lapLive',route.sprint?'剩余 '+((L-dist)/1000).toFixed(2)+' km':'本圈 '+fmt(raceClock.currentLapTime)+'　'+(rival&&!recordTrace?'◆ ':'')+'最快 '+fmt(raceClock.bestLap))
  }
  hudText('split',crossed?'FINISH':drifting?'×'+combo.toFixed(1):difference==null?'CP '+cp+'/3':formatGap(difference))
  $('split').classList.toggle('behind',!drifting&&difference>=.005)
  const left=Math.ceil(90-elapsed)
  const display=drifting?String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0'):''
  if($('remain').textContent!==display)$('remain').textContent=display
  $('remain').classList.toggle('urgent',left<=10)
  const recordLabel=rivals?'名次　P'+rank()+' / 4':drifting?'总分 '+total+'  /  BEST '+(best||0):(recordTrace?'◆ ':'')+'BEST  '+fmt(best)
  if($('rankText').textContent!==recordLabel)$('rankText').textContent=recordLabel
  $('chain').style.transform='scaleX('+Math.max(0,grace/1.35)+')'
  hudText('angle',drifting&&chain?Math.round(angle)+'°':'')

  hudText('notice',clock<0?Math.ceil(-clock):clock<1?'GO!':clock<4&&vel===0?'按住油门 ↑':drifting&&clock<5&&!chain&&clock>=until?'转向 + 手刹漂移':clock<until?flash:'')
  $('notice').classList.toggle('count',clock<1)
  if(online){
   if(onlineMessage||crossed)$('notice').textContent=''
   online.rendered()
  }
  if(rivals&&!done)reactions.update(clock,order)
  map(now)
 }
 async function loadDistrict(key,withTraffic=false){
  if(withTraffic&&!street){
   const [logic,{cityCars}]=await Promise.all([import('./cruise.mjs?v=100'),import('./city-cars.mjs?v=100')])
   cruiseModule=logic
   try{trafficOn=localStorage.getItem(logic.trafficKey)!=='0'}catch{}
   street=cityCars({world,mesh,geo,Attr,shader,vec,makeShadow,group})
  }
  if(!westBund&&key==='xuhui'){
   const [{shanghaiCity},{westEdge},[pudong,bund]]=await Promise.all([
    import('./shanghai-sky.mjs?v=107'),import('./west-bund.mjs?v=107'),shanghaiViews()
   ])
   westBund=shanghaiCity(texture,pudong,bund,phone,westEdge)
  }
  if(!shanghai&&(key==='bund'||key==='bundDrift')){
   const [{shanghaiCity},[pudong,bund]]=await Promise.all([import('./shanghai-sky.mjs?v=107'),shanghaiViews()])
   shanghai=shanghaiCity(texture,pudong,bund,phone)
  }
  if(!hongKong&&(key==='central'||key==='crossing')){
    const {harbourCity}=await import('./hk-city.mjs?v=77')
    hongKong=harbourCity(texture,harbour,phone)
  }
 }
 return {start,frame,loadDistrict}
}
