// Load only on the first HK start. Build two local sky atlases in the same
// angular layout used by the showroom clear coat and wet tarmac samplers.
import {reflectionAtlas} from './vehicle-finish.mjs?v=67'
function canvas(w,h){
 const el=document.createElement('canvas');el.width=w;el.height=h
 return el.getContext('2d')
}
function random(seed){return ()=>((seed=seed*16807%2147483647)/2147483647)}
function atlas(Texture,port,offset,S){
 const c=canvas(S,S/2),rnd=random(82431+offset)
 for(let i=0;i<2;i++){
  c.save();c.translate(0,i*S/4);c.scale(S/1600,S/1600)
  c.beginPath();c.rect(0,0,1600,400);c.clip()
  const floor=[294,289,294,299][i+offset]
  let g=c.createLinearGradient(0,0,0,floor)
  g.addColorStop(0,'#071a38');g.addColorStop(.62,'#153958');g.addColorStop(1,'#687382')
  c.fillStyle=g;c.fillRect(0,0,1600,400)
  // Short, layered peaks behind the ferry piers.
  for(let j=0;j<2;j++){
    c.fillStyle=j?'#1a2c41':'#253952'
    c.beginPath();c.moveTo(0,floor)
    for(let x=0;x<=1600;x+=7){
      // Same angular coordinates as shoreSample, including its overlap.
      const a=(offset+i)*Math.PI*.5+(x/1600-.5)/.526
      const h=47+Math.sin(a*5+j)*24+Math.sin(a*13)*9+Math.sin(a*39)*4
      c.lineTo(x,floor-39-h*(j?.7:1)-rnd()*4)
    }
    c.lineTo(1600,floor);c.fill()
  }
  c.fillStyle='#24354a';c.beginPath();c.moveTo(0,floor)
  for(let x=0;x<=1600;x+=12)c.lineTo(x,floor-42-Math.sin(x/185)*17-rnd()*7-Math.sin(x/67)*10)
  c.lineTo(1600,floor);c.fill()
  c.fillStyle='#10273c';c.fillRect(0,floor,1600,145)
  for(let j=0;j<2;j++)for(let x=-6;x<1600;){
   const w=11+rnd()*34,h=(.52+rnd())*(j?24:offset+i===0?43:55)*(.73+.3*Math.cos(x/115+offset+i))
   c.fillStyle=j?'#122131':'#253249';c.fillRect(x,floor-h,w,h)
   c.fillStyle=rnd()<.6?'#d6ad7c':'#6facc8';c.fillRect(x,floor-h,w,.85)
   for(let y=floor-h+4;y<floor;y+=4)for(let k=2;k<w-2;k+=4){
    if(rnd()<.44)continue
    c.fillStyle=['#ffcf8d','#5685a7','#fff8df','#6886a4','#95a8ba'][Math.floor(rnd()*5)]
    c.fillRect(x+k,y,2,1.5)
   }
   if(rnd()<.45){c.fillStyle='#ff647e';c.fillRect(x+w/2,floor-h-2,2,2)}
   x+=w+2
  }
  // Warm waterfront pin lights baked once into the panorama.
  for(let x=0;x<1600;x+=16){
    const y=floor-rnd()*6
    let g=c.createRadialGradient(x,y,0,x,y,11)
    g.addColorStop(0,'#ffe0a5');g.addColorStop(.13,'#ffaf5088');g.addColorStop(1,'#ff854000')
    c.fillStyle=g;c.fillRect(x-16,y-16,32,32)
  }
  for(let x=0;x<1600;x+=6){
    c.fillStyle=['#ffb258','#ffeecc','#93e4ff','#f85f75'][Math.floor(rnd()*4)]
    c.fillRect(x,floor,5,2)
    for(let j=1;j<60;j+=1.8){
      c.globalAlpha=.65*(1-j/60)*rnd()
      c.fillRect(x+rnd()*10-3,floor+j,rnd()*11,1.5)
    }
    c.globalAlpha=1
  }
  // Look back at Hong Kong Island only when facing south.
  if(offset+i===2&&port.image?.width){
   // Blend inside the sampler's 90° sector. Mask only the photo so a
   // grazing view sees a continuous skyline instead of an atlas boundary.
   const layer=canvas(S,S/4)
   layer.scale(S/1600,S/1600)
   layer.drawImage(port.image,0,floor-339.76,1600,620)
   layer.globalCompositeOperation='destination-in'
   const fade=layer.createLinearGradient(0,0,1600,0)
   for(const [t,a] of [[0,0],[.11,0],[.26,1],[.74,1],[.89,0],[1,0]])fade.addColorStop(t,'rgba(0,0,0,'+a+')')
   layer.fillStyle=fade;layer.fillRect(0,0,1600,400)
   const sky=layer.createLinearGradient(0,15,0,186)
   sky.addColorStop(0,'rgba(0,0,0,0)');sky.addColorStop(1,'#000')
   layer.fillStyle=sky;layer.fillRect(0,0,1600,400)
   c.drawImage(layer.canvas,0,0,1600,400)
  }
  c.restore()
 }
 const m=new Texture(c.canvas);m.colorSpace='srgb';m.generateMipmaps=false;m.minFilter=1006
 return m
}
export function harbourCity(texture,harbour,phone){
 const sky=[0,2].map(i=>atlas(texture,harbour,i,phone?1024:1536))
 return {sky,coast:sky.map(t=>reflectionAtlas(texture,t).value),edge,build}
}
function edge({d,end,i,strip,face,sample,district,drift}){
 if(district.within(d,district.tunnel))return
 for(let side of [-1,1]){
  const x=side*7.98,street=drift?0x392e53:0x91928f
  strip(d,end,x,.02,x,1.03,street)
  strip(d,end,x,1.03,x+.34*side,1.04,0xa8afb6)
  strip(d,end,x,0,x+1.6*side,-.13,0x182736)
  if(i%3===0){
    strip(d,d+.095,x,1,x,3.1,0x323f49)
    strip(d,d+.095,x,3.1,x-.38*side,3.65,0x57606e)
  }
  strip(d,end,x,3.09,x,3.13,0x505362)
  if(i%12===4){
   const a=(z,h)=>sample(d+z,h,x-side*.025)
   for(const u of [0,.64])face(a(u,.37),a(u+.41,.37),a(u+.7,.97),a(u+.29,.97),u?0x163653:0x27aeb1)
  }
 }
}
// Repeated office glazing in one atlas, no objects or lights per window.
function glass(Texture){
 const c=canvas(512,1024),rnd=random(415)
 c.fillStyle='#0d1929';c.fillRect(0,0,512,1024)
 for(let y=0;y<1024;y+=16){
   const light=rnd()
   c.fillStyle='#324557';c.fillRect(0,y,512,1)
   for(let x=0;x<512;x+=8){
    let f=rnd()*.6+light*.4
    c.fillStyle=f<.51?(f<.28?'#112233':'#1c3045'):f<.61?'#3f5363':f<.8?'#798b9b':rnd()>.55?'#debc8b':'#d1ddea'
    c.fillRect(x,y+3,7,11)
    if(f>.61){c.fillStyle=f>.79?'#fff6db':'#b3c6df';c.fillRect(x,y+3,7,1.8)}
    c.fillStyle='#00091665';c.fillRect(x,y+11,7,3)
   }
 }
 const m=new Texture(c.canvas);m.colorSpace='srgb';m.wrapS=m.wrapT=1000
 return m
}
function build({route,geo,mesh,shader,trackGroup,texture,Attr,phone,quad,material}){
 const {sample,L,key}=route,central=key==='central',crossing=key==='crossing',rnd=random(743)
 const city=new shader({side:2,uniforms:{walls:{value:glass(texture)}},
 vertexShader:`
 attribute vec3 tint;
 varying vec3 tone; varying vec2 st; varying float dist;
 void main(){
   vec4 v=modelViewMatrix*vec4(position,1.);
   st=uv;tone=tint;dist=length(v.xyz);
   gl_Position=projectionMatrix*v;
 }`,fragmentShader:`
 uniform sampler2D walls;
 varying vec3 tone; varying vec2 st; varying float dist;
 void main(){
   vec3 lit=texture2D(walls,st).rgb;
   vec3 a=tone.r<0.?(-tone):tone*(sqrt(lit)+.013);
   gl_FragColor=vec4(mix(a,vec3(.119,.188,.26),.58*smoothstep(90.,480.,dist)),1.);
 }`})
 // Dispose with the existing course cleanup.
 city.map=city.uniforms.walls.value
 const chunks=new Map()
 function face(a,b,c,d,col,u=1,v=1,w=0){
   const idx=Math.floor(a[0]/155)+':'+Math.floor(a[2]/155)
   if(!chunks.has(idx))chunks.set(idx,{p:[],t:[],uv:[],f:[]})
   const q=chunks.get(idx),n=q.p.length/3
   for(const ab of [a,b,c,d]){q.p.push(...ab);q.t.push(...col)}
   q.uv.push(w,0,w+u,0,w+u,v,w,v);q.f.push(n,n+1,n+2,n,n+2,n+3)
 }
 const gold=[-1,-.79,-.48],ice=[-.75,-.89,-1],red=[-1,-.15,-.22],steel=[-.16,-.2,-.27]
 function tower(x,z,w,h,N=4,rise=0,ifc=false){
   let a=rnd(),g=.67+rnd()*.30
   const corner=(i,y,r=w)=>[x+r*Math.sin(2*Math.PI*i/N+.785),y,z+r*Math.cos(2*Math.PI*i/N+.785)]
   for(let i=0;i<N;i++){
    let top=rise+h,p=corner(i,rise-.8),q=corner(i+1,rise-.8),u=corner(i+1,top),v=corner(i,top)
    let l=ifc?1.32:g*(.73+.24*(i%2))
    face(p,q,u,v,a<.36?[l*1.11,l*.92,l*.75]:[l*.96,l,l*1.06],2*w*Math.sin(Math.PI/N)/94,h/178,a+i*.358)
    face(v,u,corner(i+1,top+.5),corner(i,top+.5),ifc?ice:i%2?gold:steel)
    if(!crossing&&N===4&&h>63&&a<.56){
      const point=(f,y)=>[x+(p[0]-x+(q[0]-p[0])*f)*1.015,y,z+(p[2]-z+(q[2]-p[2])*f)*1.015]
      for(let n=0;n<4;n++){
        const y=n*h/4,a=n%2,b=1-a
        face(point(a,y),point(b,y+h/4),point(b,y+h/4+.63),point(a,y+.63),[-.66,-.87,-1])
      }
    }
    if(!ifc&&N===4){
      const at=(f,y)=>[p[0]+(q[0]-p[0])*f,y,p[2]+(q[2]-p[2])*f]
      const rim=(f,y)=>{const [X,Y,Z]=at(f,y);return [X+(X-x)*.008,Y,Z+(Z-z)*.008]}
      for(const y of [5,10,top*.83])face(rim(0,y),rim(1,y),rim(1,y+.22),rim(0,y+.22),a<.65?gold:ice)
      if(a>.62)for(let j=0;j<5;j++)face(rim(j/5,0),rim(j/5+.014,0),rim(j/5+.014,top),rim(j/5,top),steel)
    }
    if(ifc){
      const k=(r,y)=>corner(r,y,w+.08)
      face(k(i,rise),k(i+.037,rise),k(i+.037,top),k(i,top),[-.51,-.69,-.82])
      const tip=top+((i%4===1||i%4===2)?5:2)
      face(k(i,top),k(i+.35,top),corner(i+.35,tip,w*.92),corner(i,tip,w*.92),gold)
    }
   }
 }
 function wheel(x,z,R){
   const red2=[-1,-.56,-.53]
   const pos=(a,r,s=0)=>[x+r*Math.cos(a)*.38+s*.924,R+4+r*Math.sin(a),z+r*Math.cos(a)*.924-s*.38]
   for(let k=0;k<96;k++){
     let a=k*Math.PI/48,b=(k+1)*Math.PI/48
     for(let s of [-1.4,1.4])face(pos(a,R,s),pos(b,R,s),pos(b,R-.51,s),pos(a,R-.51,s),red)
     face(pos(a,R,-1.4),pos(a,R,1.4),pos(b,R,1.4),pos(b,R,-1.4),k%2?red2:steel)
     face(pos(a,3),pos(a+.004,3),pos(a+.004,R),pos(a,R),k%2?red2:ice)
     face(pos(a,0),pos(a,3),pos(b,3),pos(b,0),red)
     if(k%3===0){
       const [X,Y,Z]=pos(a,R+.85)
       for(let sign of [-1,1]){
         face([X-1,Y-1,Z+sign],[X+1,Y-1,Z+sign],[X+1,Y+.5,Z+sign],[X-1,Y+.5,Z+sign],ice)
         face([X+sign,Y-1,Z-1],[X+sign,Y-1,Z+1],[X+sign,Y+.5,Z+1],[X+sign,Y+.5,Z-1],red2)
       }
     }
   }
   for(let s of [-1,1])for(let side of [-1,1]){
    const f=(u,y)=>[x+s*u,y,z+side*u]
    face(f(10,0),f(11.2,0),f(2.1,R+4),f(1.5,R+4),gold)
   }
 }
 // Static architecture shares a single material and the existing grid batches.
 function box(x,z,w,b,h,d,col){
   const p=(i,y)=>[x+[-1,1,1,-1][i&3]*w/2,y,z+[-1,-1,1,1][i&3]*d/2]
   for(let i=0;i<4;i++){
     const c=col.map(v=>v*(i%2?.79:1))
     face(p(i,b),p(i+1,b),p(i+1,b+h),p(i,b+h),c)
   }
   face(p(0,b+h),p(1,b+h),p(2,b+h),p(3,b+h),col)
 }
 function terminal(x,z,n){
   // Glazed concourse and a row of illuminated folded canopy bays.
   const amber=[-.8,-.49,-.22]
   box(x+n*7,z,n*14,0,5.9,17,steel)
   for(let i=0;i<n;i++){
    const X=x+i*14
    box(X+7,z,13,1.1,3.86,17.2,amber)
    for(let j=0;j<7;j++)box(X+1+j*2,z,.19,.8,4.9,17.45,steel)
    for(let j=0;j<8;j++){
      const p=(k,t,y=0)=>[X+k*1.75,6.3+Math.sin(Math.PI*k/8)*2.65+y,z+t]
      face(p(j,-11),p(j+1,-11),p(j+1,11),p(j,11),[-.36,-.39,-.44])
      for(const t of [-11,11])face(p(j,t),p(j+1,t),p(j+1,t,-.29),p(j,t,-.29),gold)
    }
   }
 }
 function clockTower(x,z){
   const brick=[-.53,-.23,-.13],stone=[-.87,-.68,-.46]
   box(x,z,9,0,27,9,brick)
   for(const i of [-1,1])for(const j of [-1,1])box(x+i*4.25,z+j*4.25,.72,0,27,.72,stone)
   for(let y of [5,14,21,26,30,34])box(x,z,9.6,y,.65,9.6,stone)
   for(const s of [-1,1]){
     box(x,z+s*4.53,2.1,7,12,.15,steel)
     box(x+s*4.53,z,.15,7,12,2.1,steel)
   }
   box(x,z,8.5,26.4,8,8.5,stone)
   for(let i=0;i<4;i++){
    const u=Math.sin(i*Math.PI/2),v=Math.cos(i*Math.PI/2)
    const p=(a,b,t=.05)=>[x+u*(4.26+t)+v*a,30.44+b,z+v*(4.26+t)-u*a]
    const ring=(k,r)=>p(r*Math.sin(k*Math.PI/18),r*Math.cos(k*Math.PI/18))
    for(let j=0;j<36;j++){
      face(ring(j,2.71),ring(j+1,2.71),ring(j+1,2.36),ring(j,2.36),steel)
      face(ring(j,2.36),ring(j+1,2.36),p(0,0),p(0,0),[-1,-.94,-.72])
      if(j%3===0)face(ring(j,2.3),ring(j+.3,2.3),ring(j+.3,1.94),ring(j,1.94),steel)
    }
    face(p(-.12,0,.12),p(.12,0,.12),p(.12,1.84,.12),p(-.12,1.84,.12),steel)
    face(p(0,.13,.12),p(1.34,-.6,.12),p(1.34,-.88,.12),p(0,-.13,.12),steel)
   }
   for(let i=0;i<10;i++)box(x,z,9-i*.72,34.5+i*.55,.56,9-i*.72,[-.12,-.32,-.3])
   box(x,z,.24,40,5,.24,gold)
 }

 // Kowloon only. One atlas for all shopfronts, marquees and projecting signs.
 function kowloon(){
   const c=canvas(1024,1024),rand=random(43922)
   const names=['星河酒店','海港冰室','金龍茶樓','天星戲院','九龍鐘錶','明月餅家','南洋旅店','維港餐廳']
   const lights=['#ffb849','#56ffe5','#ff535c','#e798ff','#ffd878','#ff815a','#70ccff','#ff6a89']
   const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
   rect(0,0,1024,1024,'#151b26')
   for(let i=0;i<8;i++){
     const x=i*128,light=lights[i]
     rect(x+4,5,120,502,'#311a23')
     c.shadowBlur=15;c.shadowColor=light;c.strokeStyle=light;c.lineWidth=4;c.strokeRect(x+10,11,108,490)
     c.textAlign='center';c.font='bold 90px "PingFang TC","Noto Sans CJK TC",sans-serif'
     c.fillStyle=light
     ;[...names[i]].forEach((t,j)=>c.fillText(t,x+64,111+j*112,95))
     c.shadowBlur=0
   }
   // Two different facades, each covering six floors and a retail arcade.
   for(let j=0;j<2;j++){
     const X=j*512
     rect(X,512,512,512,j?'#75574a':'#6f6b64')
     for(let r=0;r<6;r++){
       const y=515+r*65
       rect(X,y,512,6,'#332d2c');rect(X,y+59,512,5,'#bba68a')
       for(let i=0;i<9;i++){
         const x=X+5+i*56
         rect(x,y+9,52,44,'#211e24')
         const v=rand()
         rect(x+2,y+10,48,39,v<.42?'#242334':v<.68?'#794938':v<.91?'#ffb76e':'#ffebbd')
         rect(x+2,y+10,48,rand()*22,'#392b30ab')
         rect(x+24,y+9,3,43,'#302832')
         if(rand()>.6){rect(x+31,y+43,20,13,'#b1a397');rect(x+33,y+45,9,9,'#635b56')}
       }
     }
     rect(X,904,512,120,'#271e23')
     for(let i=0;i<24;i++){
       const x=X+i*21
       rect(x+1,947,18,69,rand()>.35?(j?'#e6b578':'#bb967a'):'#4c3932')
       rect(x+2,960,16,45,j?'#522d27a0':'#152844b0')
     }
     rect(X,938,512,5,'#ffce7d')
     c.font='bold 22px sans-serif';c.fillStyle='#ffdaa0'
     c.fillText(j?'K O W L O O N    •    H O T E L':'H A R B O U R    •    A R C A D E',X+256,930)
   }
   const tex=new texture(c.canvas);tex.colorSpace='srgb'
   const mat=new material({map:tex,side:2,toneMapped:false})
   for(let base=5850;base<7280;base+=204){
     const p=[],uv=[],f=[]
     function plane(a,b,c,d,u,v,w,h){
      const k=p.length/3
      p.push(...a,...b,...c,...d);uv.push(u,v,w,v,w,h,u,h)
      f.push(k,k+1,k+2,k,k+2,k+3)
     }
     for(let d=base;d<base+204;d+=34)for(const side of [-1,1]){
      if(side===1&&d>6400)continue
      const height=19+rand()*18,lane=17+rand()*5
      const a=sample(d,0,side*lane)
      if(route.p.some((v,j)=>j%4===0&&Math.abs(j*2-d)>25&&(v.x-a.x)**2+(v.z-a.z)**2<32**2))continue
      const at=(s,b,x=0)=>{const v=sample(d+s,b,side*(lane+x));return [v.x,b,v.z]}
      const u=rand()<.5?0:.5
      plane(at(17*side,0),at(-17*side,0),at(-17*side,height),at(17*side,height),u+.003,.003,u+.497,.497)
      for(const i of [-17,17]){
        plane(at(i,0),at(i,0,10),at(i,height,10),at(i,height),u+.008,.123,u+.172,.494)
        const j=i+Math.sign(i)*.03
        for(const v of [1,4.2,8.7])face(at(j,0,v),at(j,0,v+.4),at(j,height,v+.4),at(j,height,v),steel)
      }
      for(const h of [height,height*.212]){
        face(at(-17,h,-1),at(17,h,-1),at(17,h+.27,-1),at(-17,h+.27,-1),gold)
        face(at(-17,h,-1),at(17,h,-1),at(17,h,1),at(-17,h,1),steel)
      }
      const name=((Math.floor(d/34)*3+(side>0?3:0))%8)/8,y=6+rand()*6
      const sign=(x,b)=>at(-9,b,side*x-2.6)
      plane(sign(-1.5,y),sign(1.5,y),sign(1.5,y+11),sign(-1.5,y+11),name+.001,.501,name+.124,.999)
      for(const h of [y+1,y+10])face(at(-9,h,-2),at(-9,h,0),at(-9,h+.17,0),at(-9,h+.17,-2),steel)
     }
     if(p.length)trackGroup.add(new mesh(geo(p,uv,f),mat))
   }
 }
 if(central){
  terminal(310,132,7)
  terminal(572,355,6)
  // Layer the upper floors beyond the street frontage.
  for(let j=0;j<10;j++)tower(290+j*46,577+rnd()*30,19+rnd()*10,68+rnd()*96,4)
  tower(390,560,21,138,8,0,true)

  wheel(436,240,32)
  tower(211,315,30,159,16,0,true)
  for(let i=0;i<20;i++)tower(190+i*37,510+rnd()*42,21,25+rnd()*68)
  for(let i=0;i<8;i++)tower(146+rnd()*23,182+i*35,22,48+rnd()*70)
  // Low temporary pit canopies on the infield.
  for(let i=0;i<16;i++){
   let x=523+i*13,z=390-(i>9?(i-9)*2:0)
   const a=[x,4,z],b=[x+13,4,z],u=[x+6,7,z-7],d=[x,4,z-14],f=[x+13,4,z-14]
   face([x,0,z],[x+13,0,z],b,a,[-.23,-.28,-.36]);face(a,b,u,u,ice);face(a,d,u,u,steel);face(b,f,u,u,gold);face(d,f,u,u,ice)
   face(a,b,[x+13,3.5,z],[x,3.5,z],gold)
  }
 }else if(!crossing){
  wheel(236,97,30);tower(-220,251,28,146,16,0,true)
  for(let i=0;i<14;i++)tower(-285+i*40,284+rnd()*35,22,30+rnd()*70)
 }else{
  wheel(446,597,31);tower(215,701,32,161,16,0,true)
  terminal(295,554,7)
  kowloon()
  clockTower(457,-1170)
  terminal(589,-1154,5)
  tower(-491,-2062,35,190,8,0,true)
  tower(823,-1321,26,76,8)
  tower(891,-1334,24,92,8)
  for(let d=-80;d<L+175;d+=41){
   if(d>2340&&d<4540)continue
   for(const sign of [-1,1]){
    if((d<2100||d>6400)&&sign>0)continue
    if(d>5850&&rnd()<.54||rnd()<.15)continue
    const a=sample(d,0,sign*(47+rnd()*20))
    // Reject towers in the inside of a hairpin or across another road.
    if(route.p.some((p,j)=>j%4===0&&(p.x-a.x)**2+(p.z-a.z)**2<41**2))continue
    tower(a.x,a.z,18+rnd()*5,21+rnd()*86,rnd()>.79?8:4)
   }
  }
 }
 for(const {p,t,uv,f} of chunks.values()){
  const g=geo(p,uv,f);g.setAttribute('tint',new Attr(new Float32Array(t),3));trackGroup.add(new mesh(g,city))
 }
 const signs=central?[[387,'中環','Central'],[821,'中環碼頭','Central Piers'],[1094,'天星碼頭','Star Ferry'],[1488,'龍和道','Lung Wo Road']]:
 crossing?[[220,'中環','Central'],[1110,'上環','Sheung Wan'],[2000,'西營盤','Sai Ying Pun'],[2410,'西區海底隧道','Western Harbour Crossing'],[4520,'西九龍','West Kowloon'],[5000,'佐敦道','Jordan Road'],[5880,'廣東道','Canton Road'],[6560,'尖沙咀','Tsim Sha Tsui'],[6900,'梳士巴利道','Salisbury Road']]:
 [[102,'中環碼頭','Central Piers'],[697,'海濱','Harbourfront']]
 for(const [d,name,en] of signs){
   let overhead=en.length>15,c=canvas(overhead?768:512,224),w=c.canvas.width
   c.fillStyle='#09326c';c.fillRect(0,0,w,224);c.strokeStyle='#f2fcff';c.lineWidth=6;c.strokeRect(6,6,w-12,212)
   c.fillStyle='#fff';c.font='bold 40px sans-serif';c.textAlign='center';c.fillText(en,w/2+39,87,w-140)
   c.font='bold 57px "PingFang TC", "Noto Sans CJK TC", sans-serif';c.fillText(name,w/2+39,169,w-145)
   c.beginPath();c.moveTo(65,164);c.lineTo(65,66);c.moveTo(37,96);c.lineTo(65,66);c.lineTo(93,96);c.lineWidth=12;c.stroke()
   let m=new texture(c.canvas);m.colorSpace='srgb'
   const sign=quad(overhead?8:4.5,overhead?2.35:1.97,new material({map:m,toneMapped:false}))
   const a=sample(d,overhead?6.5:3.93,overhead?0:-7.45)
   sign.position.set(a.x,a.y,a.z);sign.rotation.y=-a.h
   const rod=new material({color:0x4a5861,side:2})
   for(const i of overhead?[-1,1]:[0]){
    const support=quad(.16,a.y,rod);support.position.set(i*8.1,-a.y*.5,-.04);sign.add(support)
   }
   if(overhead){const girder=quad(16.5,.24,rod);girder.position.set(0,.6,-.05);sign.add(girder)}
   trackGroup.add(sign)
 }
}
