import {layout} from './challenges.mjs?v=107'
import {reflectOnRoad} from './street-reflection.mjs?v=67'

const paint={charge:'#22ffd8',speed:'#35cfff',slide:'#f377ff',block:'#ff8a23'}

// Make each sign in vector space once. The centre stays clear so the driver
// can look through the gate to read the next corner or obstruction.
function sign(e,texture,anisotropy){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=512
  const p=canvas.getContext('2d'),color=paint[e.kind]
  function poly(fill,...ps){
    p.beginPath()
    for(let i=0;i<ps.length;i+=2)p.lineTo(ps[i],ps[i+1])
    p.closePath();p.fillStyle=fill;p.fill()
  }
  function glow(x,y,r){
    const g=p.createRadialGradient(x,y,1,x,y,r)
    g.addColorStop(0,'#ffffffed');g.addColorStop(.16,color+'ba');g.addColorStop(1,color+'00')
    p.fillStyle=g;p.fillRect(x-r,y-r,r*2,r*2)
  }
  if(e.kind==='block'){
    for(let i=0;i<2;i++)glow(52+408*i,372,49)
    p.shadowColor=color;p.shadowBlur=9
    for(const x of [52,460]){
      p.fillStyle='#fff5cb';p.fillRect(x-7,367,14,10)
    }
  }else{
    p.shadowColor=color;p.shadowBlur=14
    for(let i=0;i<2;i++){
      p.save()
      if(i){p.translate(512,0);p.scale(-1,1)}
      poly(color+'97',54,492,54,164,118,100,150,100,77,180,77,492)
      poly('#ecffff',58,492,58,166,124,100,130,100,63,170,63,492)
      poly(color,42,494,42,429,81,409,81,494)
      for(let y=217;y<330;y+=33)poly('#e5ffff',55,y,55,y+12,74,y+2,74,y-10)
      glow(60,484,54);glow(63,170,36)
      p.restore()
    }
    poly(color,100,128,123,66,415,66,392,128)
    p.shadowBlur=0
    poly('#031929',105,124,125,69,410,69,390,124)
    for(const x of [127,139,151,356,368,380])
      poly(color,x-6,113,x+5,81,x+11,81,x,113)
    const label=e.kind==='charge'?'N₂O':e.kind==='slide'?'DRIFT':e.target+'+'
    p.textAlign='center';p.font='italic 1000 43px Arial'
    p.fillStyle='white';p.fillText(label,256,112,170)
    p.fillStyle=color;p.fillRect(192,134,128,4)
  }
  const map=new texture(canvas)
  map.colorSpace='srgb';map.anisotropy=Math.min(4,anisotropy)
  return map
}

const vertexShader=`
 varying vec2 st;
 void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
const runway=`
 varying vec2 st;
 uniform float phase,fade;
 uniform vec3 tint;
 void main(){
   float side=abs(st.x*2.-1.);
   float envelope=smoothstep(.0,.25,st.y)*(1.-smoothstep(.74,1.,st.y));
   float line=abs(side-.8);
   float track=.26*exp(-side*side*2.)+.34*exp(-line*18.);
   bool blocked=tint.r>.9 && tint.g<.65 && tint.b<.4;
   float y=st.y+(blocked?.16*st.x:.11*side);
   float chevron=1.-smoothstep(.015,.026,abs(fract(y*4.)-.53)*.25);
   chevron*=1.-smoothstep(.66,.74,side);
   float moving=.7+.3*sin(22.*y-phase*5.);
   float w=envelope*(track+.68*chevron*moving);
   float edge=(1.-smoothstep(.009,.028,line))*envelope;
   gl_FragColor=vec4(tint+.26*edge+.13*chevron,(w+edge*.78)*fade);
 }`

// Low, faceted water-filled barriers. Include their feet, chequered reflective
// band, end posts and warning lamps in one draw call per group.
function barriers(half,{geo,mesh,shader,Attr}){
  const positions=[],colors=[],idx=[]
  const face=(a,b,c,d,tint)=>{
    const n=positions.length/3
    for(const v of [a,b,c,d]){positions.push(...v);colors.push(tint>>16,(tint>>8)&255,tint&255)}
    idx.push(n,n+1,n+2,n,n+2,n+3)
  }
  const panel=(l,r,y,t,z,c)=>face([l,y,z],[r,y,z],[r,t,z],[l,t,z],c)
  const piece=(l,r)=>{
    panel(l,r,0,.16,.34,0x43252a)
    face([l,.16,.34],[r,.16,.34],[r,.42,.17],[l,.42,.17],0xc54823)
    panel(l,r,.42,.91,.17,0xff681f)
    face([l,.91,.17],[r,.91,.17],[r,.91,-.17],[l,.91,-.17],0xffb464)
    for(const x of [l,r])face([x,.16,.34],[x,.16,-.34],[x,.91,-.17],[x,.91,.17],0x9b391d)
    panel(l+.04,r-.04,.48,.83,.175,0x451e20)
    const span=(r-l-.18)/4
    for(let i=0;i<4;i++){
      const x=l+.085+span*i
      face([x,.5,.187],[x+span*.48,.5,.187],[x+span,.81,.187],[x+span*.52,.81,.187],0xfff3d9)
    }
    for(const x of [l+.09,r-.09])panel(x-.05,x+.05,.21,.39,.31,0xff7c2b)
  }
  const count=3,step=2*half/count
  for(let i=0;i<count;i++)piece(-half+i*step+.022,-half+(i+1)*step-.022)
  for(const x of [-half+.1,half-.1]){
    panel(x-.055,x+.055,.9,1.39,0,0x21202d)
    panel(x-.105,x+.105,1.35,1.49,.02,0xff8f19)
    panel(x-.08,x+.08,1.4,1.47,.04,0xfff9ad)
  }
  const geometry=geo(positions,[],idx)
  geometry.deleteAttribute('uv')
  geometry.setAttribute('tint',new Attr(new Float32Array(colors.map(n=>n/255)),3))
  return new mesh(geometry,new shader({side:2,
    vertexShader:`attribute vec3 tint;varying vec3 c;void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      c=mix(tint,vec3(.16,.21,.28),smoothstep(70.,218.,-p.z));
      gl_Position=projectionMatrix*p;
    }`,
    fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}`
  }))
}

export function buildChallenges(ctx){
  const {route,group,mesh,material,shader,texture,geo,quad,trackGroup,vec,anisotropy,wind}=ctx
  const maps=new Map()
  const props=new Map()
  for(const e of layout(route.key)){
    const id=e.kind+e.target
    if(!maps.has(id))maps.set(id,sign(e,texture,anisotropy))
    const root=new group()
    trackGroup.add(root)
    const blocked=e.kind==='block',width=blocked?(e.half-.1)*512/204:e.half*512/196
    const picture=quad(width,blocked?5.17:5.4,new material({map:maps.get(id),transparent:true,depthWrite:false,toneMapped:false}))
    picture.position.set(0,blocked?2.585:2.51,.03)
    root.add(reflectOnRoad(picture))
    const wall=blocked?barriers(e.half,ctx):null
    if(wall)root.add(reflectOnRoad(wall))
    const color=parseInt(paint[e.kind].slice(1),16)
    const tint=vec((color>>16)/255,((color>>8)&255)/255,(color&255)/255)
    const fade={value:1}
    const positions=[],st=[],idx=[]
    const mat=new shader({side:2,transparent:true,depthWrite:false,blending:2,uniforms:{fade,phase:wind,tint:{value:tint}},
      vertexShader,fragmentShader:runway})
    for(let i=0;i<=12;i++){
      for(const side of [-1,1]){positions.push(0,.026,0);st.push(side*.5+.5,i/12)}
      if(i){const j=i*2;idx.push(j-2,j-1,j,j,j-1,j+1)}
    }
    const pad=new mesh(geo(positions,st,idx),mat)
    trackGroup.add(pad)
    props.set(e.d,{root,picture,wall,pad,fade})
  }
  let visible=[]
  function place(events){
    visible=[]
    for(const item of props.values())item.root.visible=item.pad.visible=false
    for(const e of events){
      const item=props.get(e.d)
      const {root,wall,pad}=item
      const a=route.sample(e.d,0,e.x)
      root.position.set(a.x,0,a.z);root.rotation.y=-a.h
      const p=pad.geometry.attributes.position
      for(let j=0;j<p.count;j++){
        const v=route.sample(e.d+(Math.floor(j/2)-9)*1.45,.026,e.x+(j%2?1:-1)*e.half/.8)
        p.setXYZ(j,v.x,v.y,v.z)
      }
      p.needsUpdate=true
      pad.geometry.computeBoundingSphere()
      if(wall){wall.rotation.set(0,0,0);wall.position.set(0,0,0)}
      item.e=e
      visible.push(item)
    }
  }
  function update(d,time,reduced){
    for(const {e,root,pad,picture,wall,fade} of visible){
      const range=e.d-d
      root.visible=pad.visible=range>=-7&&range<232
      if(!root.visible)continue
      fade.value=Math.max(0,Math.min(1,(226-range)/75,(range+4)/4))
      picture.material.opacity=fade.value*(wall&&!reduced?.7+.3*Math.sin(time*9):1)
      if(wall&&e.hitAt!=null){
        const t=Math.min(1,(time-e.hitAt)*4)
        if(reduced){root.visible=false;continue}
        wall.rotation.x=-t*1.4;wall.rotation.z=e.direction*t*.43
        wall.position.set(e.direction*t*1.25,Math.sin(t*Math.PI)*.67,-t*3)
        picture.visible=false
      }else picture.visible=true
    }
  }
  return {place,update}
}
