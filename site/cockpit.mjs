// Local coordinates are shared by the five trim, instrument and wheel layers.
// Each cut follows the windscreen sill and the inside edge of the spokes.
const cabins=[
 {
  x:408,y:314,r:181,
  sill:'M0 223L107 184L278 169L380 153L437 153L536 169L734 178L820 193',
  rim:'M232 365C203 240 290 135 408 135C530 135 614 240 587 365L549 365Q555 337 549 320L519 313L486 325L465 365H350L323 323L264 315L264 365Z',
  opening:'M266 276Q275 234 310 200Q349 160 408 158Q480 161 519 218Q540 244 548 278L513 282L475 272Q448 251 408 253Q373 251 343 272L306 279L282 285Z',
  leds:[380,149,58,6,2]
 },
 {
  x:408,y:313,r:179,
  sill:'M0 210L137 174L280 157L558 157L750 176L820 179',
  rim:'M235 365C223 300 231 244 275 189L309 160Q333 149 408 149Q482 149 506 160L541 188Q597 258 581 365H535L535 320L486 319L457 365H353L328 319L277 320L276 365Z',
  opening:'M266 272Q266 251 288 214L318 178Q339 165 408 165Q481 165 498 178L525 212Q552 257 551 273L523 277L475 272Q441 257 408 258Q370 258 348 271L290 279Z',
  leds:[361,162,94,14,1.7]
 },
 {
  x:410,y:325,r:194,
  sill:'M0 197L141 175L283 169H555L737 175L820 185',
  rim:'M218 365Q211 259 272 192Q317 151 339 151H475Q507 152 548 193Q599 242 601 365H563L554 338L503 347L482 365H335L310 346L257 337L252 365Z',
  opening:'M260 286L283 252L294 214L335 184L355 178L463 178L485 184L524 214L535 254L558 285L550 296L479 285L456 270H363L341 285L271 295Z'
 },
 {
  x:396,y:310,r:174,
  sill:'M0 214L118 165L269 154L525 154L744 164L820 163',
  rim:'M225 365C197 230 281 146 396 146Q485 147 536 214Q578 278 561 365L534 365L518 332L463 334L437 365H348L323 332L265 332L247 365Z',
  opening:'M260 271Q265 247 293 218L314 191Q345 174 396 174Q460 174 480 192L510 234L530 272L524 284L464 276L435 260H358L331 276L271 285Z'
 },
 {
  x:401,y:308,r:176,
  sill:'M0 209L129 166L285 148L526 148L773 160L820 160',
  rim:'M235 365C196 242 285 130 401 130C518 130 607 240 568 365L534 365L544 330L452 347L430 365H377L353 347L260 330L268 365Z',
  opening:'M260 277Q276 159 402 157Q522 158 545 277L530 284L448 284Q426 264 401 265Q373 264 353 284H279Z'
 }
]
// Draw only the opaque interior. The windshield always shows the live world.
export function trim(c,img,id){
 const car=cabins[id]
 const shell=new Path2D(car.sill+'V364H0Z')
 c.save()
 c.clip(shell)
 c.drawImage(img,0,0,820,364)
 // Replace the hidden column behind the moving wheel with a dark instrument hood.
 const shroud=c.createRadialGradient(car.x,275,58,car.x,291,190)
 shroud.addColorStop(0,'#020306');shroud.addColorStop(.76,'#0b0b10');shroud.addColorStop(.95,'#191820');shroud.addColorStop(1,'#0a0b10')
 const ring=new Path2D(car.rim+car.opening)
 c.fillStyle=shroud;c.fill(ring,'evenodd')
 // The column and dash behind the spoke controls stay stationary.
 const bottom=[258,260,270,267,274][id]
 c.beginPath()
 c.moveTo(car.x-149,bottom+25)
 c.lineTo(car.x-59,bottom)
 c.lineTo(car.x+59,bottom)
 c.lineTo(car.x+149,bottom+25)
 c.lineTo(car.x+151,364);c.lineTo(car.x-151,364);c.fill()
 if(id===0){c.beginPath();c.ellipse(408,164,50,10,0,0,Math.PI*2);c.fill()}
 c.strokeStyle='#111016';c.lineWidth=2;c.stroke(ring)
 c.restore()
 // Drain the A-pillars into the screen edge, even when the display is
 // taller than the texture. The slivers of glass also look into the live world.
 const left=[110,140,136,125,128][id],right=[747,746,741,712,758][id]
 function pillar(start,foot,depth,base){
   c.save();const g=c.createLinearGradient(-depth,0,0,0)
   g.addColorStop(0,'#111118');g.addColorStop(.15,'#08080b')
   g.addColorStop(.78,'#181820');g.addColorStop(.97,'#41414c');g.addColorStop(1,'#131319')
   c.translate(0,start);c.transform(1,0,foot/(base-start),1,0,0)
   c.fillStyle=g;c.fillRect(-depth,0,depth,base-start+10)
   c.fillStyle='#aabede66';c.fillRect(-1,0,.8,base-start+6)
   c.restore()
 }
 pillar(2,left,42,181)
 c.save();c.translate(820,0);c.scale(-1,1);pillar(48,820-right,32,182);c.restore()
 c.save()
 c.clip(new Path2D('M0 134Q39 136 44 181L61 192L81 187L127 177L130 238H0Z'))
 c.drawImage(img,0,0,820,364)
 c.restore()

}
export function grip(c,img,id){
 const car=cabins[id],{x,y,r}=car
 // The lower rim continues below the viewport and rotates into view on lock.
 c.save()
 const rubber=c.createRadialGradient(x,y,r-36,x,y,r)
 for(const [t,color] of [[0,'#060506'],[.46,'#222126'],[.86,'#141217'],[1,'#07070a']])rubber.addColorStop(t,color)
 c.strokeStyle=rubber;c.lineWidth=30;c.beginPath();c.arc(x,y,r-15,.18,Math.PI-.18);c.stroke()
 c.fillStyle='#0e0d11';c.beginPath();c.moveTo(x-56,356);c.lineTo(x-15,y+r-16)
 c.lineTo(x+15,y+r-16);c.lineTo(x+56,356);c.fill()
 c.clip(new Path2D(car.rim+car.opening),'evenodd')
 c.drawImage(img,0,0,820,364)
 c.restore()
}
function wheelLamps(ctx,id,rpm){
 const strip=cabins[id].leds
 if(!strip)return
 const [x,y,w,n,bow]=strip
 ctx.clearRect(x-4,y-6,w+8,14)
 ctx.save()
 for(let i=0;i<n;i++){
   const px=x+(i+.5)*w/n,py=y+bow*(2*(i+.5)/n-1)**2
   ctx.fillStyle='#100e14';ctx.fillRect(px-w/n*.53,py-3,w/n*1.08,6)
   const lit=rpm>.42+(i/n)*.55
   ctx.fillStyle=lit?(i>=n*.72||id===0?'#ff3935':'#e1f6ff'):'#372d34'
   ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=lit?6:0
   ctx.fillRect(px-w/n*.38,py-.9,w/n*.76,1.8)
   ctx.shadowBlur=0
 }
 ctx.restore()
}
// Hand-calibrated dial overlays in the 820 × 364 cockpit artwork.
export function panel(c,id,kph,gear,rpm,hot){
 c.save()
 c.textAlign='center';c.textBaseline='middle';c.lineCap='butt'
 const v=Math.max(0,Math.round(kph)),rev=Math.min(1,Math.max(0,rpm))
 const white='#f9fbff',black='#07080d',amber='#ffb82f',warning='#ff4935'
 const shift=rev>=.92?(hot||warning):null
 function type(str,x,y,size,col,max=size*3,slant=false){
  c.fillStyle=col;c.font=(slant?'italic ':'')+'bold '+size+'px Arial, sans-serif'
  c.fillText(str,x,y,max)
 }
 function poly(fill,...p){
  c.beginPath();c.moveTo(p[0],p[1])
  for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
  c.closePath();c.fillStyle=fill;c.fill()
 }
 function disc(x,y,r,col){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill()
 }
 function tone(x,y,r,middle,edge){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,middle);g.addColorStop(1,edge);return g
 }
 function mark(x,y,X,Y,w,col){
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 function hand(x,y,r,a,col){
  c.save();c.translate(x,y);c.rotate(a)
  poly('#0009',-4,.1,r,1,-4,2.4)
  poly(col,-4,-1.1,r,-.48,r,.48,-4,1.1)
  disc(0,0,2.25,'#19171d');disc(0,0,1.25,col);c.restore()
 }
 // The game reports revolutions normalized to each engine's shift limit.
 function scale(x,y,r,limit,start,end,ink,red,size,step=1){
  for(let i=0;i<=limit*5;i++){
   const a=start+(end-start)*i/(5*limit),u=Math.cos(a),s=Math.sin(a)
   const color=i>=red*5?warning:ink,major=i%5===0,inner=r-(major?3.9:1.8),labelRadius=inner-size*(step===1?.59:.83)
   mark(x+r*u,y+r*s,x+inner*u,y+inner*s,major?1.25:.6,color)
   if(major)type(i/5*step,x+labelRadius*u,y+labelRadius*s+.25,size,color)
  }
 }
 if(id===0){
  // Follow the edge of the yellow dial, preserving its original lower badge.
  const x=408.5,y=217
  c.save();c.beginPath();c.rect(366,175,85,78);c.clip()
  c.beginPath();c.arc(x,y,40.65,0,Math.PI*2);c.moveTo(418,238);c.ellipse(410,238,8,10.7,0,0,Math.PI*2)
  c.fillStyle=tone(399,250,77,'#eeaa03','#de9002');c.fill('evenodd')
  scale(x,y,39.8,10,2.4,6.95,'#221509',9,7.6)
  type('RPM',x,203.5,5.1,'#30210e');type('×1000',x,209,4,'#30210e')
  hand(x,y,39,2.4+4.55*.90*rev,'#e21d02');c.restore()
  poly('#080809',457,226,529,226,535,241,535,255,457,255)
  poly('#080809',455,208,503,208,521,228,455,228)
  mark(495,210,495,236,.65,'#49484a')
  type(v,473,221,22,white,39,true);type('KM/H',473,234,5.8,white)
  type(gear,506,225,17,shift||white,17,true)
 }else if(id===1||id===2){
  const hybrid=id===1
  if(hybrid)poly(tone(411,207,86,'#06070a','#080b11'),333,211,353,195,390,183,432,182,467,186,498,198,511,215,511,225,450,225,444,254,374,254,371,226,332,226)
  else poly('#0b0a0a',316,234,341,216,370,210,454,210,508,225,508,234,485,235,458,266,371,266,346,241.9,316,241.9)
  // Two distinct instruments: a swept hybrid arc and an angular shift band.
  const rx=hybrid?72:84
  function py(t){return hybrid?185+30*(2*t-1)**2:217.5+13*Math.abs(2*t-1)**2.65}
  const col=hybrid?'#adeeff':'#ffd029'
  for(let i=0;i<40;i++){
   const t=i/40,b=(i+1)/40,x=410+rx*(2*t-1),X=410+rx*(2*b-1),y=py(t),Y=py(b)
   const ink=i>=34?warning:col,lit=i<rev*40
   if(hybrid)mark(x,y,X,Y,lit?2.65:1,lit?ink:i>=34?'#952f27':'#607285')
   else poly(lit?ink:'#332917',x,y,X-.55,Y,x+7.25,Y-5.4,x+3.6,y-5.4)
   if(i%4===0||i===39){
    const j=i===39?10:i/4,u=410+rx*(j/5-1),z=py(j/10)
    mark(u,z+.7,u,z+2.6,.6,ink)
    type(j,u,z+6.15,6.8,i>=34?warning:white,10,true)
   }
  }
  if(hybrid){
   type(v,410,219.5,30,white,67,true);type('KM/H',410,235,6.4,white)
   poly(shift||'#1d3242',396,239,424,239,421,253,393,253)
   type(gear,409,246.5,14,shift?black:white,23,true)
  }else{
   type(v,400,244.5,27,white,55,true);type('KM/H',400,260.5,6.4,white)
   poly(shift||'#ffd624',436,237,461,237,456,256,431,256)
   type(gear,446,247,17,black,19,true)
  }
 }else if(id===3){
  for(const [x,boost] of [[330,false],[461.5,true]]){
   const y=237.25
   disc(x,y,30.45,tone(x,y,31,'#040408','#100d1d'))
   scale(x,y,29.3,boost?3:8,2.53,6.81,'#eeeaff',boost?4:7,6,boost?.5:1)
   type(boost?'×100 kPa':'×1000 rpm',x,y+19,5,'#d7cff5',30)
   // Estimate boost from road speed and normalized revs.
   const sweep=boost?Math.max(0,(rev-.15)/.85)*Math.min(v/42,1):rev*.85
   hand(x,y,29,2.53+sweep*4.28,'#bc92ff')
  }
  poly('#050409',369,215,381,202,415,202,426,215,426,255,369,255)
  poly(shift||'#483967',380,209,386,202,409,202,415,209,409,217,386,217)
  type(gear,397,210,14,shift?black:white,23,true)
  type(v,397,234,28,white,58,true);type('KM/H',397,251,6.4,white)
 }else if(id===4){
  const dial='#080606'
  disc(402.25,218.5,39.4,dial)
  scale(402.25,218.5,38.4,9,2.67,6.56,amber,8,7.1)
  type('×1000 r/min',402,206,4.6,amber,32)
  hand(402.25,218.5,37.8,2.67+3.89*(8/9)*rev,'#ff6a16')
  type(v,396,240,20,'#ffcf64',36);type('KM/H',396,251.5,5.5,amber)
  poly(shift||amber,416,232,431,232,431,246,416,246)
  type(gear,423.5,239.5,13,black,15)
  poly(dial,483,257,521,257,521,267,483,267)
  disc(498.5,244,28.5,dial)
  scale(498.5,244,27.7,8,2.79,6.63,amber,9,4.8,40)
  type('km/h',498,260.5,6.4,amber)
  hand(498.5,244,27.5,2.79+3.84*Math.min(v/320,1),'#ff711f')
 }
 c.restore()
}

export function mountDash(el){
 let current=-1,serial=0,view=null,last='',prevAngle=0,latest=[0,1,0,0]
 // Repaint only the small live instrument surfaces. The trim and textured
 // rim are drawn once on entry and the entire steering assembly pivots as one.
 function layer(parent,name,x,y,w,h){
  const cv=document.createElement('canvas')
  cv.className=name;cv.width=w*2;cv.height=h*2
  cv.style.cssText='position:absolute;left:'+100*x/820+'%;top:'+100*y/364+'%;width:'+100*w/820+'%;height:'+100*h/364+'%;bottom:auto;transform:none'
  parent.append(cv)
  const c=cv.getContext('2d');c.scale(2,2);c.translate(-x,-y);return c
 }
 function update(speed,gear,rpm,steer){
  if(!view){latest=[speed,gear,rpm,steer];return}
  const key=Math.round(speed)+'/'+gear+'/'+Math.round(rpm*160)
  if(last!==key){
    view.gauges.clearRect(280,166,262,120)
    panel(view.gauges,current,speed,gear,rpm,view.accent)
    if(view.lamps)wheelLamps(view.lamps,current,rpm)
    last=key
  }
  const angle=Math.round(steer*(current===0?170:305))*.1
  if(angle!==prevAngle){
    view.column.style.transform='rotate('+angle+'deg)'
    prevAngle=angle
  }
 }
 function show(id){
  el.hidden=id<0
  if(id<0){++serial;if(!view)current=-1;return}
  if(current===id&&view)return
  release();el.hidden=false
  const my=serial,img=new Image(),car=cabins[id]
  current=id
  img.onload=()=>{
   if(my!==serial||el.hidden)return
   trim(layer(el,'trim',0,0,820,364),img,id)
   const gauges=layer(el,'cluster',280,166,262,120)
   const column=document.createElement('div')
   column.className='column'
   column.style.transformOrigin=100*car.x/820+'% '+100*car.y/364+'%'
   el.append(column)
   grip(layer(column,'rim',196,115,420,400),img,id)
   const lamps=car.leds?layer(column,'revLights',350,138,116,34):null
   view={gauges,column,lamps,accent:({hk:'#ff8939',sh:'#ff91bb'})[document.body.dataset.course]||'#deff35'}
   el.classList.add('ready')
   update(...latest)
  }
  img.onerror=()=>{if(my===serial)release()}
  img.src=new URL('./dash/'+id+'.webp?v=103',import.meta.url).href
 }
 function release(){
  ++serial;el.hidden=true;el.classList.remove('ready');el.replaceChildren()
  current=-1;view=null;prevAngle=0;last='';latest=[0,1,0,0]
 }
 return {show,update,release}
}
