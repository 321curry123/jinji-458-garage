(()=>{
const $=id=>document.getElementById(id),panel=document.querySelector('.panel'),body=document.body
for(const id of ['lamps','cabin','engine','drift'])$('parts').before($(id))
const regular=[['经典红','#ef2631'],['竞速黄','#ffc513'],['海蓝','#388bea'],['珍珠白','#f4f7fd'],['石墨灰','#49505c']]
const mazda=[['复古红','#bd2330'],['亮黑','#17191f'],['翡翠青','#267b75'],regular[3],['深梅紫','#513c58']]
const lambo=[['螳螂绿','#83de19'],['珍珠黄','#ffc400'],['极光橙','#ff6200'],['天琴蓝','#00a6de'],['金属黑','#202127']]
const dots=regular.map((_,i)=>{
 const b=document.createElement('button');b.dataset.paint=i;b.setAttribute('aria-pressed',String(!i));$('colors').append(b);return b
})
const start=$('challenge'),tip=document.createElement('div')
tip.id='driveTip';tip.hidden=true;tip.setAttribute('role','tooltip')
tip.textContent='该车型暂未开放驾驶，请选择 458、小牛或 RX-7'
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
window.syncGarage=id=>{
 hide()
 const locked=![0,2,4].includes(id)
 start.setAttribute('aria-disabled',String(locked))
 if(locked)start.setAttribute('aria-describedby',tip.id)
 else start.removeAttribute('aria-describedby')
 dots.forEach((b,i)=>{
  const [name,color]=(id===4?mazda:id===2?lambo:regular)[i]
  b.title=name;b.setAttribute('aria-label',name);b.style.background=color
 })
}
window.syncGarage(0)
function inspect(active){body.classList.toggle('inspecting',active);$('parts').setAttribute('aria-expanded',String(active));if(active)panel.scrollTop=0}
$('info').onclick=$('parts').onclick=()=>inspect(true)
$('shut').onclick=()=>{if(+$('explode').value)$('reset').click();inspect(false)}
start.onclick=()=>{if(start.getAttribute('aria-disabled')==='true'){explain();return} $('modes').showModal()}
$('cancelModes').onclick=()=>$('modes').close()
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('modes').open&&!body.classList.contains('driving')&&body.classList.contains('inspecting'))$('shut').click()})
new MutationObserver(()=>{if(!$('study').hidden)inspect(true)}).observe($('study'),{attributes:true,attributeFilter:['hidden']})
})()
;(()=>{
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
 const routes=import('./course.mjs?v=43')
 async function preview(mode){
  const {course,courseMap}=await routes
  if(mode!==menu.dataset.choice)return
  const drift=mode==='drift', {L,check}=course(drift)
  const rule=mode==='free'?'不限圈数':drift?'连续漂移得分':(check.length-1)+' 个检查点'
  document.querySelector('#rule').textContent=(L/1000).toFixed(2)+' km　·　'+rule
  const {points}=courseMap(drift,800,670,72)
  const svg=outline.ownerSVGElement
  svg.setAttribute('viewBox','0 0 800 670')
  svg.setAttribute('aria-label',drift?'滨水漂移赛道':'金鸡湖高速环湖赛道')
  outline.setAttribute('d','M'+points.map(v=>Math.round(v.x)+' '+Math.round(v.y)).join('L')+'Z')
  const start=points[0],arrow=outline.nextElementSibling
  arrow.setAttribute('d','M0 -55L40 45 0 24 -40 45Z')
  arrow.setAttribute('transform','translate('+start.x+' '+start.y+') rotate('+(start.h*180/Math.PI)+')')
 }
 function select(mode){
  const drift=mode==='drift',free=mode==='free',go=document.querySelector('#goRace')
  go.disabled=false
  go.textContent='进入赛道　❯❯'
  menu.dataset.choice=mode
  options.forEach(a=>a.setAttribute('aria-pressed',String(a.dataset.mode===mode)))
  document.querySelector('#courseTitle').textContent=free?'金鸡湖　/　自由驾驶':drift?'滨水赛道　/　90 SEC':'金鸡湖　/　1 LAP'
  preview(mode)
 }
 const picks=menu.querySelectorAll('[data-driver]')
 function driver(id){
  menu.dataset.driver=id
  picks.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.driver===id)))
 }
 menu.addEventListener('cancel',e=>{if(menu.classList.contains('entering'))e.preventDefault()})
 document.querySelector('#challenge').addEventListener('click',()=>{
  if(menu.open)driver(document.querySelector('[data-car][aria-pressed=true]').dataset.car)
 })
 picks.forEach(b=>b.onclick=()=>{if(!menu.classList.contains('entering')){driver(b.dataset.driver);chime([587,880])}})
 select('time')
 options.forEach(b=>b.onclick=()=>{
  if(b.disabled||menu.classList.contains('entering'))return
  select(b.dataset.mode);chime(b.dataset.mode==='time'?[660,990]:[523,784])
 })
 document.querySelector('#goRace').addEventListener('click',()=>chime([440,660,880]))
})()
