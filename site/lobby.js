(()=>{
const $=id=>document.getElementById(id),panel=document.querySelector('.panel'),body=document.body
for(const id of ['lamps','cabin'])$('lids458').before($(id))
for(const id of ['engine','drift'])$('parts').before($(id))
const regular=[['经典红','#ef2631'],['竞速黄','#ffc513'],['海蓝','#388bea'],['珍珠白','#f4f7fd'],['石墨灰','#49505c']]
const se=[regular[0],['原厂橙','#ff6c00'],regular[2],regular[3],['原厂灰 · Grigio Telesto','#787b7d']]
const mazda=[['复古红','#bd2330'],['亮黑','#17191f'],['翡翠青','#267b75'],regular[3],['深梅紫','#513c58']]
const lambo=[['螳螂绿','#83de19'],['珍珠黄','#ffc400'],['极光橙','#ff6200'],['天琴蓝','#00a6de'],['金属黑','#202127']]
const dots=regular.map((_,i)=>{
 const b=document.createElement('button');b.dataset.paint=i;b.setAttribute('aria-pressed',String(!i));$('colors').append(b);return b
})
const start=$('challenge'),tip=document.createElement('div')
// Pointer and keyboard activation both produce native click events. Keep
// repeated zoom/scene steps responsive and suppress accidental double toggles.
const garage=document.querySelector('main.layout')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const pulses=new WeakMap()
const toggles='#parts,#info,#challenge,#cabin,#engine,#drift,[data-car],#front458,#rear458'
let lastToggle,lastClick=0
garage.addEventListener('keydown',e=>{
 if(e.repeat&&(e.key==='Enter'||e.key===' ')&&e.target.closest(toggles))e.preventDefault()
})
garage.addEventListener('click',e=>{
 const b=e.target.closest('button:enabled:not(#lamps)')
 if(!b)return
 const now=e.timeStamp
 if(b===lastToggle&&(e.detail>1||now-lastClick<210)){
  e.preventDefault();e.stopImmediatePropagation();return
 }
 lastToggle=b.matches(toggles)?b:null
 lastClick=now
 pulses.get(b)?.cancel()
 const pulse=b.animate(reduced.matches
  ?[{filter:'brightness(1.4)'},{filter:'brightness(1)'}]
  :[{scale:'.95',filter:'brightness(1.5)'},{scale:'1.025',filter:'brightness(1.18)'},{scale:'1',filter:'brightness(1)'}],
  {duration:reduced.matches?120:235,easing:'ease-out'})
 pulses.set(b,pulse)
},true)
tip.id='driveTip';tip.hidden=true;tip.setAttribute('role','tooltip')
tip.textContent='请先选择车辆'
body.append(tip)
let timer
function hide(){clearTimeout(timer);tip.hidden=true}
function explain(){
 if(start.getAttribute('aria-disabled')!=='true'||start.disabled)return
 hide();tip.hidden=false
 const r=start.getBoundingClientRect()
 tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,r.left+(r.width-tip.offsetWidth)/2))+'px'
 tip.style.bottom=(innerHeight-r.top+10)+'px'
 timer=setTimeout(hide,3200)
}
start.onpointerenter=e=>{if(e.pointerType==='mouse')explain()}
start.onpointerleave=e=>{if(e.pointerType==='mouse')hide()}
start.onfocus=explain;start.onblur=hide
window.addEventListener('resize',hide)
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
let starLaunch, cancelLaunch
import('./start-drive.mjs?v=94').then(({createStart})=>{starLaunch=createStart(start)})
 .catch(()=>{/* Keep the regular drive button on devices without a 2D canvas. */})
function abortLaunch(){
 if(!cancelLaunch)return
 cancelLaunch()
 cancelLaunch=null
}
window.addEventListener('keydown',e=>{if(e.key==='Escape')abortLaunch()})
document.addEventListener('click',e=>{if(!start.contains(e.target))abortLaunch()},true)
window.syncGarage=id=>{
 abortLaunch()
 hide()
 const locked=![0,1,2,3,4].includes(id)
 start.setAttribute('aria-disabled',String(locked))
 if(locked)start.setAttribute('aria-describedby',tip.id)
 else start.removeAttribute('aria-describedby')
 dots.forEach((b,i)=>{
  const [name,color]=(id===4?mazda:id===2?lambo:id===3?se:regular)[i]
  b.title=name;b.setAttribute('aria-label',name);b.style.background=color
 })
}
window.syncGarage(0)
function inspect(active){body.classList.toggle('inspecting',active);$('parts').setAttribute('aria-expanded',String(active));if(active)panel.scrollTop=0}
$('info').onclick=$('parts').onclick=()=>inspect(true)
$('shut').onclick=()=>{if(+$('explode').value)$('reset').click();inspect(false)}
start.onclick=()=>{
 if(start.getAttribute('aria-disabled')==='true'){explain();return}
 if(cancelLaunch||start.disabled||$('modes').open)return
 function show(){
  cancelLaunch=null
  if(!start.disabled&&start.getAttribute('aria-disabled')!=='true')$('modes').showModal()
 }
 if(!starLaunch||reduced.matches)show()
 else cancelLaunch=starLaunch(show)
}
$('cancelModes').onclick=()=>$('modes').close()
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('modes').open&&!body.classList.contains('driving')&&body.classList.contains('inspecting'))$('shut').click()})
new MutationObserver(()=>{if(!$('study').hidden)inspect(true)}).observe($('study'),{attributes:true,attributeFilter:['hidden']})
})()
;(()=>{
 if(location.protocol==='file:')return // The static fallback has no race menu.
 const menu=document.querySelector('#modes'),options=menu.querySelectorAll('[data-mode]')
 let audio
 function chime(notes){
  if(isMuted()||!window.AudioContext)return
  try{
   audio??=new AudioContext()
   if(audio.state==='suspended')audio.resume().catch(()=>{})
   notes.forEach((hz,i)=>{
    const t=audio.currentTime+i*.052,o=audio.createOscillator(),g=audio.createGain()
    o.frequency.value=hz;o.type='sine';g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.067,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+.14)
    o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.15)
   })
  }catch{}
 }
 function isMuted(){return document.body.dataset.mute==='1'}
 const outline=document.querySelector('#outline')
 const routes=import('./course.mjs?v=107')
 const preferences=import('./session.mjs?v=67')
 const routeButtons=menu.querySelectorAll('button[data-route]')
 const levels=[...menu.querySelectorAll('[data-pace]')]
 const counter=menu.querySelector('#lapCount')
 const down=menu.querySelector('#lapDown'),up=menu.querySelector('#lapUp')
 const saved=key=>{try{return localStorage.getItem('jinji.race.'+key)}catch{return null}}
 const save=(key,value)=>{try{localStorage.setItem('jinji.race.'+key,value)}catch{}}
 // The order follows the three showroom scenes. Keep the existing route preferences.
 const regions=[
  {id:'sz',name:'金鸡湖',pref:'route',choices:[['lake','金鸡湖','8.0'],['port','星港码头','4.2']]},
  {id:'hk',name:'维多利亚港',pref:'hkRoute',choices:[['central','中环夜赛','1.86'],['crossing','维港穿越','7.2']]},
  {id:'sh',name:'上海北外滩',pref:'shRoute',choices:[['xuhui','滨江蓝调','5.6'],['bund','浦江暮色','4.8']]}
 ]
 const district=menu.querySelector('#district')
 let region
 function setRegion(next=regions[document.querySelector('#scene-menu')?.dataset.scene]){
  region=next||regions[0]
  const {id,pref}=region
  // The free-drive cover previews the route that will open, even from the race grid.
  const choices=id==='sh'&&menu.dataset.choice!=='free'
    ?region.choices.filter(([key])=>key==='bund'):region.choices
  menu.dataset.region=id
  const previous=saved(pref)
  const preferred=region.choices.some(([key])=>key===previous)?previous:region.choices[0][0]
  menu.dataset.freeRoute=preferred
  menu.dataset.route=choices.some(([key])=>key===preferred)?preferred:choices[0][0]
  districtName()
  routeButtons.forEach((btn,i)=>{
   btn.hidden=btn.disabled=!choices[i]
   if(btn.hidden){
    delete btn.dataset.route
    btn.textContent=''
    btn.setAttribute('aria-pressed','false')
    return
   }
   const [key,title,km]=choices[i]
   btn.dataset.route=key
   btn.innerHTML=title+' <small>'+km+' km</small>'
  })
 }
 setRegion()
 preferences.then(({lapCount,MAX_LAPS})=>{
  function setLaps(value){
   const laps=lapCount(value)
   menu.dataset.laps=laps
   counter.textContent=laps+' 圈'
   down.disabled=laps===1;up.disabled=laps===MAX_LAPS
   preview(menu.dataset.choice)
  }
  setLaps(saved('laps'))
  for(const btn of [down,up])btn.onclick=()=>{
   if(menu.classList.contains('entering'))return
   setLaps(+menu.dataset.laps+(btn===up?1:-1))
   save('laps',menu.dataset.laps)
   chime([btn===up?880:587])
  }
 })
 routeButtons.forEach(btn=>btn.onclick=()=>{
  if(btn.disabled||menu.classList.contains('entering'))return
  menu.dataset.route=btn.dataset.route
  if(region.id!=='sh'||menu.dataset.choice==='free'){
   menu.dataset.freeRoute=menu.dataset.route
   save(region.pref,menu.dataset.route)
  }
  if(region.id==='sh')districtName()
  preview(menu.dataset.choice);chime([554,831])
 })
 function districtName(){
  const title=menu.dataset.route==='xuhui'?'徐汇滨江':region.name
  district.querySelector('span').textContent=title
  district.setAttribute('aria-label','切换赛区，当前为'+title)
 }
 function routeHint(){
  const drift=menu.dataset.choice==='drift',port=menu.dataset.route==='port'
  const hk=menu.dataset.region==='hk'
  const tip=menu.dataset.route==='xuhui'?'滨江蓝调 · 龙美术馆出发，沿江长弯接工业街区':menu.dataset.region==='sh'?(drift?'北外滩 · 沿江连续漂移穿紫门':'浦江暮色 · 沿江直道加速，入弯前减速')
   :hk?(drift?'中环码头 · 连续换向穿紫门':menu.dataset.route==='crossing'?'中环 → 西隧 → 尖沙咀':'龙和道直路 · 码头发夹弯前减速')
   :drift?'连续换向 · 侧滑穿紫门补氮':port?'发卡弯接隧道 S 弯 · 提前减速':'3.2 km 直道 · 回程连弯逐渐收紧'
  const noBoost=drift?'氮气已关闭 · 连续漂移得分':'氮气已关闭 · 避开橙色路障'
  document.querySelector('#routeTip').textContent=menu.dataset.nitro==='off'?noBoost:tip
 }
 menu.addEventListener('tunechange',routeHint)
 async function preview(mode){
  const {course,courseMap}=await routes
  if(mode!==menu.dataset.choice||!menu.dataset.laps)return
  const route=menu.dataset.route,laps=+menu.dataset.laps
  const drift=mode==='drift',free=mode==='free',{L,title,sprint}=course(drift,route)
  menu.dataset.sprint=sprint?'yes':'no'
  routeButtons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.route===route)))
  document.querySelector('#courseTitle').textContent=title+' / '+(sprint?(free?'自由驾驶 · 单程':'单程冲刺'):free?'自由驾驶':drift?'90 SEC':laps+' 圈')
  const distance=((free||drift||sprint?1:laps)*L/1000).toFixed(drift||route==='central'?2:1)
  const selected=levels.find(b=>b.dataset.pace===menu.dataset.difficulty)
  const pace=selected?.dataset.pace==='legend'?'车神同调校'
    : selected&&selected.dataset.pace!=='smart'?selected.textContent+'难度':'赛前匹配性能'
  const rule=sprint?(mode==='race'?pace:'中环 → 西隧 → 尖沙咀'):free?'不限圈数':drift?'连续漂移得分':mode==='race'?pace:'每圈 3 个检查点'
  document.querySelector('#rule').textContent=distance+' km　·　'+rule
  const details=menu.querySelector('.modeFoot > span')
  details.dataset.length=distance+' KM'
  details.dataset.label=drift?'赛道长度':sprint?'单程':free?'单圈':'总里程'
  menu.querySelector('#raceOptions').dataset.note=drift?title:sprint?'中环 → 西隧 → 尖沙咀':free?'不限圈数':''
  routeHint()
  const {points}=courseMap(drift,800,670,72,route)
  const svg=outline.ownerSVGElement
  svg.setAttribute('viewBox','0 0 800 670')
  svg.setAttribute('aria-label',title+'赛道图')
  outline.setAttribute('d','M'+points.map(v=>Math.round(v.x)+' '+Math.round(v.y)).join('L')+(sprint?'':'Z'))
  const start=points[0],arrow=outline.nextElementSibling
  arrow.setAttribute('d','M0 -55L40 45 0 24 -40 45Z')
  arrow.setAttribute('transform','translate('+start.x+' '+start.y+') rotate('+(start.h*180/Math.PI)+')')
 }
 function select(mode){
  const go=document.querySelector('#goRace')
  go.disabled=false
  go.textContent='进入赛道　❯❯'
  menu.dataset.choice=mode
  if(region.id==='sh')setRegion(region)
  options.forEach(a=>a.setAttribute('aria-pressed',String(a.dataset.mode===mode)))
  preview(mode)
 }
 const picks=menu.querySelectorAll('[data-driver]')
 function setPace(value){
  menu.dataset.difficulty=value
  for(const b of levels)b.setAttribute('aria-pressed',String(b.dataset.pace===value))
 }
 const preference=saved('difficulty')
 setPace(levels.some(b=>b.dataset.pace===preference)?preference:'smart')
 for(const b of levels)b.onclick=()=>{
  if(menu.classList.contains('entering')||menu.dataset.difficulty===b.dataset.pace)return
  setPace(b.dataset.pace)
  save('difficulty',b.dataset.pace)
  preview(menu.dataset.choice)
 }
 function driver(id){
  menu.dataset.driver=id
  picks.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.driver===id)))
 }
 menu.addEventListener('cancel',e=>{if(menu.classList.contains('entering'))e.preventDefault()})
 function stepRegion(delta){
  if(menu.classList.contains('entering'))return
  setRegion(regions[(regions.indexOf(region)+delta+regions.length)%regions.length])
  preview(menu.dataset.choice)
 }
 district.onclick=e=>{
  const box=district.getBoundingClientRect()
  stepRegion(e.detail&&e.clientX<box.left+box.width*.25?-1:1)
 }
 district.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   stepRegion(e.key==='ArrowLeft'?-1:1)
  }
 }
 menu.querySelectorAll('[data-step]').forEach(el=>el.onclick=()=>{
  if(!menu.classList.contains('entering'))picks[(Number(menu.dataset.driver)+Number(el.dataset.step)+picks.length)%picks.length].click()
 })
 const start=document.querySelector('#challenge')
 start.addEventListener('click',()=>{
  if(start.disabled||start.getAttribute('aria-disabled')==='true'||menu.open)return
  setRegion()
  driver(document.querySelector('[data-car][aria-pressed=true]').dataset.car)
  select('race')
 },{capture:true}) // Set the driver before reduced motion opens the modal synchronously.
 picks.forEach(b=>b.onclick=()=>{if(!menu.classList.contains('entering')){driver(b.dataset.driver);chime([587,880])}})
 select('race')
 menu.querySelector('[data-mode=race]').addEventListener('keydown',e=>{
  if(e.repeat&&(e.key==='Enter'||e.key===' '))e.preventDefault()
 })
 options.forEach(b=>b.onclick=()=>{
  if(b.disabled||menu.classList.contains('entering'))return
  const mode=b.dataset.mode==='race'&&menu.dataset.choice==='race'?'time':b.dataset.mode
  select(mode);chime(mode==='time'?[660,990]:[523,784])
 })
 document.querySelector('#goRace').addEventListener('click',()=>chime([440,660,880]))
})()
