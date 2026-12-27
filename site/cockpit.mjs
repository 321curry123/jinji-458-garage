// Texture coordinates in the original 750 x 524 reference space. Only the
// dashboard between the two control banks is sampled. The road stays in WebGL.
const fit=[
 [372,562,257,220,326,'#ff483d'],[375,608,258,225,345,'#62c5ff'],
 [374,577,260,217,325,'#ffb824'],[374,604,273,231,319,'#c082ff'],
 [373,587,243,206,393,'#ffad37']
]
const tau=2*Math.PI
function box(c,x,y,w,h,r,fill){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()
}
function line(c,x,y,X,Y,w,color){
 c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=w;c.stroke()
}
function gradient(c,x,y,X,Y,...colors){
 const g=c.createLinearGradient(x,y,X,Y)
 colors.forEach((t,i)=>g.addColorStop(i/(colors.length-1),t));return g
}
function arc(c,x,y,r,start,end,w,col){
 c.beginPath();c.arc(x,y,r,start,end);c.strokeStyle=col;c.lineWidth=w;c.stroke()
}
export function trim(c,img,id){
 const [x,y,R,r,top,accent]=fit[id]
 c.save()
 const skin=gradient(c,0,top-5,0,522,'#4d4244','#201e24','#101017','#06060b')
 c.beginPath();c.moveTo(-225,top-14);c.quadraticCurveTo(250,top+3,375,top+3)
 c.quadraticCurveTo(650,top+3,975,top-14);c.lineTo(975,550);c.lineTo(-225,550);c.closePath()
 c.fillStyle=skin;c.fill();c.lineWidth=2;c.strokeStyle='#726979';c.stroke();c.clip()
 for(let j=0;j<2;j++){
  c.save();if(j){c.translate(750,0);c.scale(-1,1)}
  const a=top+30
  for(let k=0;k<2;k++)line(c,-230,a+k*3,240,a+12+k*3,1,k?accent+'74':'#05050a')
  box(c,-58,a+18,174,54,15,'#07080d');c.strokeStyle='#8d8787';c.lineWidth=1.7;c.stroke()
  for(let k=0;k<5;k++)box(c,-50,a+25+k*9,158,6,2,gradient(c,0,a+25+k*9,0,a+31+k*9,'#645d60','#16171b','#000'))
  box(c,18,a+35,30,11,2,'#49474c');line(c,20,a+36,46,a+36,2,'#b2acaa')
  line(c,-230,a+97,200,a+104,3,accent+'85')
  c.restore()
 }
 c.restore()
 // A single offscreen blend, only on vehicle change.
 const part=document.createElement('canvas');part.width=970;part.height=460
 const d=part.getContext('2d')
 d.drawImage(img,260,588,970,460,0,0,970,460)
 d.globalCompositeOperation='destination-in'
 d.fillStyle=gradient(d,0,0,970,0,'#0000','#000','#000','#000','#000','#000','#000','#000','#0000')
 d.fillRect(0,0,970,460)
 c.save();c.beginPath()
 c.moveTo(130,top+1);c.lineTo(615,top+1);c.lineTo(615,530);c.lineTo(130,530);c.closePath()
 c.arc(x,y,R-1,0,tau)
 c.clip();c.drawImage(part,130,294,485,230);c.restore()
 // Hide fixed timing and speed readouts in the concept art.
 if(id===0)box(c,444,422,94,51,6,'#09090b')
 if(id===1)box(c,323,446,116,45,5,'#07080b')
 if(id===2){box(c,317,441,117,47,6,'#0b0b0d');box(c,270,423,196,14,2,'#111115')}
 if(id===3)box(c,325,422,100,66,5,'#08070d')
 if(id===4)box(c,313,461,100,46,5,'#0b090a')
 // Carbon rim underside. The grip is drawn on a separate rotating layer.
 arc(c,x,y,(R+r)/2,Math.PI,tau,R-r+1,'#0d0c0e')
}
export function grip(c,img,id){
 const [x,y,R,r]=fit[id],mid=(R+r)/2
 c.save()
 const shade=c.createRadialGradient(x,y,r,x,y,R)
 for(const [k,v] of [[0,'#060407'],[.35,'#211c21'],[.75,'#453d3f'],[.93,'#272329'],[1,'#080708']])shade.addColorStop(k,v)
 arc(c,x,y,mid,0,tau,R-r,shade)
 c.save()
 // Mirror the leather around the horizontal axis below the control bank.
 const a=id===3?.59:.55
 for(let j=0;j<2;j++){
  c.save();if(j){c.translate(0,2*y);c.scale(1,-1)}
  c.beginPath();c.arc(x,y,R,Math.PI+a,tau-a);c.arc(x,y,r,tau-a,Math.PI+a,true);c.closePath();c.clip()
  c.drawImage(img,0,0,750,524);c.restore()
 }
 c.restore()
 c.setLineDash([2.4,2]);arc(c,x,y,r+4,0,tau,1,fit[id][5]+'80');c.setLineDash([])
 arc(c,x,y,r,0,tau,2,'#08080bd6')
 c.restore()
}
function label(c,msg,x,y,size,color,italic=true){
 c.fillStyle=color;c.font=(italic?'italic ':'')+'900 '+size+'px Arial, sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillText(msg,x,y)
}
export function panel(c,id,kph,gear,rpm,hot){
 const accent=fit[id][5]
 if([0,1,4].includes(id)){
  const [x,y,r]=id===0?[365,427,61]:id===1?[378,478,82]:[360,470,66]
  c.save();c.translate(x,y)
  const yellow=id===0
  if(yellow){c.beginPath();c.arc(0,0,r,0,tau);c.fillStyle="#f8b514";c.fill()}
  const a=yellow?2.38:3.03,b=yellow?6.65:6.39
  c.beginPath();c.arc(0,0,r,a-.03,b+.03);c.lineTo(0,0);c.closePath()
  c.fillStyle=yellow?gradient(c,-r,0,r,r,'#e49a0f','#ffda4e','#f4a915'):'#0a090d';c.fill()
  for(let i=0;i<=50;i++){
   const t=a+(b-a)*i/50,s=Math.sin(t),v=Math.cos(t),n=i%5?3:7
   const color=i>39?'#ff4127':yellow?'#211619':id===1?'#e4f2ff':'#ffbc41'
   line(c,v*(r-1),s*(r-1),v*(r-1-n),s*(r-1-n),i%5?.75:1.6,color)
   if(!(i%5))label(c,i/5,v*(r-15),s*(r-15),yellow?10:8,color,false)
  }
  const t=a+(b-a)*rpm
  line(c,0,0,(r-5)*Math.cos(t),(r-5)*Math.sin(t),2.8,yellow?'#b71c0e':accent)
  arc(c,0,0,3,0,tau,5,'#373741')
  if(yellow)label(c,'RPM × 1000',0,19,6,'#161015',false)
  c.restore()
 }
 if(id===2||id===3){
  const w=id===2?190:97,y=id===2?429:427
  for(let i=0;i<32;i++)box(c,374-w/2+w*i/32,y,w/32-1,id===2?9:3,.4,i>=rpm*32?'#34303a':i>=27?'#fc4546':accent)
 }
 const [x,y]=[[480,444],[368,467],[363,461],[364,460],[351,482]][id]
 box(c,x-37,y-17,90,37,5,'#09090c')
 label(c,Math.round(kph),x,y-2,27,'#fff')
 label(c,'KM/H',x,y+13,7,'#ededff',false)
 box(c,x+32,y-6,21,18,4,hot);label(c,gear,x+42,y+4,(''+gear).length>1?11:14,'#0a0c10')
}
export function mountDash(el){
 let current=-1,mask=null,instruments,last='',mark,shade,serial=0,latest=[0,1,0,0]
 function layer(name,w,h,u,v){
  const cv=document.createElement('canvas');cv.width=w*2;cv.height=h*2;cv.className=name
  cv.style.cssText='position:absolute;left:'+((u+225)/12)+'%;top:'+((v-264)/2.6)+'%;width:'+w/12+'%;height:'+h/2.6+'%;bottom:auto;transform:none'
  el.append(cv);const c=cv.getContext('2d');c.scale(2,2);c.translate(-u,-v);return c
 }
 function update(speed,gear,rpm,steer){
  if(!mask){latest=[speed,gear,rpm,steer];return}
  const key=Math.round(speed)+'/'+gear+'/'+Math.round(rpm*140)
  if(last!==key){
   instruments.clearRect(235,340,320,182)
   panel(instruments,current,speed,gear,rpm,shade);last=key
  }
  const turn=Math.round(steer*680)/10
  if(mark!==turn){mask.style.transform='rotate('+turn+'deg)';mark=turn}
 }
 function show(id){
  const my=++serial
  el.hidden=id<0
  if(id<0){
   if(!el.classList.contains('ready'))current=-1
   return
  }
  shade=document.body.dataset.course==='hk'?'#ff8939':'#deff35';last=''
  if(current===id&&mask)return
  el.classList.remove('ready');el.replaceChildren();mask=null;current=id;mark=null
  const img=new Image()
  img.onload=()=>{
   if(serial!==my||el.hidden)return
   const [x,y,R]=fit[id]
   trim(layer('trim',1200,260,-225,264),img,id)
   instruments=layer('cluster',320,182,235,340)
   const rim=layer('rim',2*R,2*R,x-R,y-R);grip(rim,img,id)
   mask=rim.canvas;el.classList.add('ready');update(...latest)
  }
  img.src=new URL('./dash/'+id+'.webp',import.meta.url).href
 }
 function release(){
  ++serial;el.hidden=true;el.classList.remove('ready');el.replaceChildren()
  current=-1;mask=null;instruments=null;latest=[0,1,0,0]
 }
 return {show,update,release}
}
