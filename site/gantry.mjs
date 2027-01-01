import {reflectOnRoad} from './street-reflection.mjs?v=67'

// Match the three beats of the existing race clock. A paused clock leaves
// the lamps still, and a replay can start on either side of the green.
export function signalStep(clock) {
  return clock < -2 ? 1 : clock < -1 ? 2 : clock < 0 ? 3 : 4
}

// Keep the first start stripe clear of the car on pole. Once it is
// outside both cameras, every return uses the clock's actual lap seam.
export function stripeStart(progress) {
  return progress < 360 ? 3 : 0
}

const palettes = {
  xuhui: {rail:0x8de5ff, glow:'#94eaff', base:'#214891'},
  bund: {rail:0xff91bb, glow:'#ff91bb', base:'#7c3058'},
  lake: {rail:0x35f7e4, glow:'#46ffec', base:'#075452'},
  port: {rail:0xffab3c, glow:'#ffbd59', base:'#873617'},
  central: {rail:0x62caff, glow:'#8fdcff', base:'#153971'},
  crossing: {rail:0xffd490, glow:'#ffe3ad', base:'#764123'}
}

function panel(title, palette, Texture, anisotropy) {
  const canvas=document.createElement('canvas')
  canvas.width=1536
  canvas.height=160
  const ctx=canvas.getContext('2d')
  const grad=ctx.createLinearGradient(0,0,1536,0)
  for(const [x,c] of [[0,palette.base],[.26,'#071622'],[.74,'#071622'],[1,palette.base]])grad.addColorStop(x,c)
  ctx.fillStyle=grad
  ctx.fillRect(0,0,1536,160)
  ctx.fillStyle=palette.glow
  ctx.fillRect(0,0,1536,6)
  ctx.fillRect(0,154,1536,6)
  // A deep LED fascia with a pair of racing flags at the ends.
  for(const side of [-1,1]){
    ctx.save()
    ctx.translate(side<0?0:1536,0)
    ctx.scale(-side,1)
    ctx.transform(1,0,-.26,1,54,0)
    for(let x=0;x<6;x++)for(let y=0;y<4;y++){
      ctx.fillStyle=(x+y)%2?'#f0faff':'#05101c'
      ctx.fillRect(x*30,20+30*y,30,30)
    }
    for(let k=0;k<5;k++){
      ctx.fillStyle=palette.glow
      ctx.globalAlpha=.96-.17*k
      ctx.fillRect(202+k*23,20,14,120)
    }
    ctx.restore()
  }
  ctx.textAlign='center'
  ctx.shadowColor=palette.glow
  ctx.shadowBlur=14
  ctx.font='italic 900 120px Arial'
  ctx.fillStyle='#f6ffff'
  ctx.fillText(title,764,123,855)
  ctx.shadowBlur=0
  ctx.fillStyle='#03132736'
  for(let y=9;y<154;y+=5)ctx.fillRect(0,y,1536,1)
  const map=new Texture(canvas)
  map.colorSpace='srgb'
  map.anisotropy=Math.min(4,anisotropy)
  return map
}

// One opaque batch per gantry including both feet, the lattice, metal
// returns and light strips. All structural supports sit behind the rails.
export function framework(rail) {
  const positions=[],colors=[],indices=[]
  function face(a,b,c,d,rgb){
    const start=positions.length/3
    for(const p of [a,b,c,d]){
      positions.push(...p)
      colors.push((rgb>>16)/255,((rgb>>8)&255)/255,(rgb&255)/255)
    }
    indices.push(start,start+1,start+2,start,start+2,start+3)
  }
  function bar(x,y,end,top,w,z,rgb){
    const dx=end-x,dy=top-y,scale=w*.5/Math.hypot(dx,dy)
    const u=dy*scale,v=-dx*scale
    face([x+u,y+v,z],[end+u,top+v,z],[end-u,top-v,z],[x-u,y-v,z],rgb)
  }
  function box(l,b,r,t,z,back){
    face([l,b,z],[r,b,z],[r,t,z],[l,t,z],0x192738)
    face([l,b,back],[r,b,back],[r,t,back],[l,t,back],0x283749)
    for(const x of [l,r])face([x,b,z],[x,b,back],[x,t,back],[x,t,z],0x354a5d)
    for(const y of [b,t])face([l,y,z],[r,y,z],[r,y,back],[l,y,back],0x425468)
  }
  // The lower edge clears the far chase camera. Keep the lettering
  // below the real-time mirror when approaching in the main chase view.
  box(-8.63,3.9,8.63,5.76,.47,-.57)
  for(const y of [3.97,5.69])bar(-8.66,y,8.66,y,.055,.5,rail)
  for(const z of [-.42,.18]){
    for(let j=-4;j<4;j++){
      const l=j*2+.11,r=l+1.78
      face([l,3.88,z],[r,3.88,z],[r,3.88,z+.15],[l,3.88,z+.15],rail)
    }
  }
  for(const s of [-1,1]){
    const x=s*8.49
    box(8*s,0,9.01*s,1.22,.71,-.73)
    box(8.03*s,1.22,8.94*s,6.04,.54,-.65)
    for(let i=0;i<6;i++){
      const y=1.26+i*.74,k=i%2?.31:-.31
      bar(x+k,y,x-k,y+.74,.12,.56,0x4b6475)
    }
    for(const l of [8.10,8.86])bar(s*l,1.2,s*l,5.96,.071,.61,rail)
    for(let j=0;j<3;j++)bar(8*s,.22+.29*j,9*s,.22+.29*j,.099,.73,rail)
    bar(s*8.21,2.66,s*6.52,4.22,.32,.39,0x2a394c)
    bar(s*8.15,2.79,s*6.79,4.03,.064,.415,rail)
    bar(s*7.57,3.82,s*5.66,3.82,.088,.41,0xfff2d5)
    bar(s*7.57,5.89,s*5.66,5.89,.088,.41,0xeeffff)
    for(let i=0;i<3;i++)bar(s*8.21,5.1+.26*i,s*8.75,5.1+.26*i,.16,.64,0xf1ffff)
  }
  return {positions,colors,indices}
}

export function buildGantry(ctx, station, title) {
  const {route,group,trackGroup,geo,mesh,shader,Attr,material,quad,texture,anisotropy}=ctx
  const palette=palettes[route.key], p=route.sample(station)
  const base=new group()
  base.position.set(p.x,0,p.z)
  base.rotation.y=-p.h
  const {positions,colors,indices}=framework(palette.rail)
  const frame=geo(positions,[],indices)
  frame.deleteAttribute('uv')
  frame.setAttribute('tint',new Attr(new Float32Array(colors),3))
  const steel=new mesh(frame,new shader({side:2,
    vertexShader:`attribute vec3 tint;varying vec3 c;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        c=mix(tint,vec3(.12,.21,.31),smoothstep(95.,272.,-p.z));
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:'varying vec3 c; void main(){gl_FragColor=vec4(c,1.);}'
  }))
  const map=panel(title,palette,texture,anisotropy)
  const board=quad(16,1.63,new material({map,toneMapped:false}))
  board.position.set(0,4.83,.52)
  base.add(reflectOnRoad(steel),reflectOnRoad(board))
  trackGroup.add(base)
  return base
}

// Paint the brackets on the actual staggered grid using the physical
// starting positions. A single mesh covers both sides of the lap seam.
export function gridPaint(route, slots, liveries) {
  const positions=[],colors=[],indices=[]
  for(const {id,x,back} of [{id:'player',x:0,back:0},...slots]){
    const paint=parseInt(liveries[id].slice(1),16)
    function rect(l,b,r,t,col){
      const n=positions.length/3
      for(const [u,v] of [[l,b],[r,b],[r,t],[l,t]]){
        const p=route.sample(v-back,.011,x+u)
        positions.push(p.x,p.y,p.z)
        colors.push((col>>16)/255,((col>>8)&255)/255,(col&255)/255)
      }
      indices.push(n,n+1,n+2,n,n+2,n+3)
    }
    const white=0xe0eef7
    rect(-1.44,2.52,1.44,2.67,white)
    rect(-.61,2.69,.61,2.8,paint)
    for(const s of [-1,1]){
      rect(1.32*s,1.23,1.44*s,2.52,white)
      rect(1.32*s,-2.45,1.44*s,-1.77,white)
      rect(.79*s,-2.45,1.32*s,-2.33,white)
      rect(1.31*s,-1.43,1.45*s,.87,paint)
    }
  }
  return {positions,colors,indices}
}

const postShader=`
 varying vec2 v;
 uniform float stepNumber;
 void main(){
   vec2 p=(v-.5)*vec2(2.2,5.4);
   float index=clamp(floor(1.5-p.y/1.04),0.,2.);
   float r=length(vec2(p.x,p.y+(index-1.)*1.04));
   float aa=clamp(fwidth(r),.005,.09);
   // The board is anchored to a metal foot behind the guardrail.
   if(p.y< -1.81){
     float w=p.y< -2.38?.52:.21;
     float rim=smoothstep(w-.065,w,abs(p.x));
     vec3 foot=mix(vec3(.095,.14,.19),vec3(.5,.64,.71),rim);
     if(p.y< -2.43 && p.y> -2.57)foot=vec3(.97,.63,.23);
     gl_FragColor=vec4(foot,1.-smoothstep(w,w+.04,abs(p.x)));
     return;
   }
   float trim=abs(p.x)+.64*max(0.,abs(p.y)-1.42);
   float casing=max(trim-.68,abs(p.y)-1.82);
   float mask=1.-smoothstep(-aa,aa,casing);
   vec3 body=mix(vec3(.021,.038,.065),vec3(.32,.41,.46),
                 smoothstep(-.092,-.055,casing)*(1.-smoothstep(-.04,.0,casing)));
   body+=vec3(.13,.17,.19)*(1.-smoothstep(.04,.09,abs(r-.48)));
   float lit=step(index+.5,stepNumber);
   vec3 tint=stepNumber>3.5?vec3(.025,1.,.59):vec3(1.,.034,.012);
   float diode=cos(p.x*66.)*cos(p.y*66.)*(1.-smoothstep(.018,.061,aa));
   float lens=1.-smoothstep(.399-aa,.399+aa,r);
   vec3 bulb=mix(vec3(.14,.119,.15),tint*(.78+.21*diode)+.27*(1.-smoothstep(.08,.42,r)),lit);
   vec3 col=mix(body,bulb,lens);
   col+=lit*tint*.42*exp(-3.7*r*r);
   float glow=lit*.42*exp(-2.9*r*r);
   gl_FragColor=vec4(mix(tint,col,mask),max(mask,glow));
 }`

export function buildStart(ctx,slots,liveries) {
  const {route,trackGroup,geo,mesh,Attr,shader,quad,grain,startSignal}=ctx
  const {positions,colors,indices}=gridPaint(route,slots,liveries)
  const g=geo(positions,[],indices)
  g.deleteAttribute('uv')
  g.setAttribute('tint',new Attr(new Float32Array(colors),3))
  const marks=new mesh(g,new shader({side:2,transparent:true,depthWrite:false,
    polygonOffset:true,polygonOffsetUnits:-1,polygonOffsetFactor:-1,uniforms:{grain},
    vertexShader:`attribute vec3 tint; varying vec3 c; varying vec2 ground;
      void main(){
        c=tint; ground=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`uniform sampler2D grain; varying vec3 c; varying vec2 ground;
      void main(){
        vec2 grit=texture2D(grain,ground*.045).rg;
        gl_FragColor=vec4(c*(.83+.24*grit.x),.65+.3*grit.y);
      }`
  }))
  trackGroup.add(marks)
  const stepNumber={value:1}
  const signal=new shader({transparent:true,depthWrite:false,uniforms:{stepNumber},
    vertexShader:`varying vec2 v;
      void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:postShader})
  const lights=[-1,1].map(side=>{
    const board=reflectOnRoad(quad(1.98,4.86,signal))
    trackGroup.add(board)
    return {board,side}
  })
  let station
  return (visible,clock,grid,wideStart)=>{
    marks.visible=visible&&grid
    // Place the pair outside the mirror in the high grid shot. Time
    // trials and reduced-motion races start at the regular chase distance.
    const d=wideStart?4.7:13
    for(const {board,side} of lights){
      if(d!==station){
        const p=route.sample(d,2.43,side*8.62)
        board.position.set(p.x,p.y,p.z)
        board.rotation.y=-p.h-side*.34
      }
      board.visible=visible
    }
    station=d
    stepNumber.value=signalStep(clock)
    startSignal.value.set(visible?d:0,stepNumber.value,+(visible&&grid))
  }
}
