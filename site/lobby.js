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
 const outline=document.querySelector('#outline'),points=[[-143,7],[-107,-63],[-46,-98],[-7,-64],[-35,-21],[10,-7],[68,-86],[125,-92],[162,-45],[146,18],[80,8],[27,79],[-42,89],[-98,48],[-160,80],[-177,36]]
 window.driftRoute=points
 function select(mode){
  const drift=mode==='drift',free=mode==='free',go=document.querySelector('#goRace')
  go.disabled=false
  go.textContent='进入赛道　❯❯'
  menu.dataset.choice=mode
  options.forEach(a=>a.setAttribute('aria-pressed',String(a.dataset.mode===mode)))
  document.querySelector('#courseTitle').textContent=free?'金鸡湖　/　自由驾驶':drift?'滨水赛道　/　90 SEC':'金鸡湖　/　1 LAP'
  document.querySelector('#rule').textContent=free?'湖滨大道　·　不限圈数':drift?'1.15 km　·　连续漂移得分':'1.79 km　 ·　 3 个检查点'
  let d='M'
  for(let i=0;i<128;i++){
   const a=i*Math.PI/64,r=294+28*Math.cos(3*a)+14*Math.sin(5*a)+8*Math.cos(7*a)
   d+=Math.round(-r*Math.cos(a))+' '+Math.round(-r*Math.sin(a)*.86)+' '
  }
  if(drift){
   d='M'
   points.forEach(([x,y],i)=>{const [X,Y]=points[(i+1)%points.length];d+=(x+X)+' '+(y+Y)+' Q'+2*X+' '+2*Y+' '})
   d+=points[0].map((v,i)=>v+points[1][i]).join(' ')
  }
  outline.setAttribute('d',d+'Z')
  outline.nextElementSibling.setAttribute('transform',drift?'translate(88 -56) rotate(27 -338 0)':'')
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
