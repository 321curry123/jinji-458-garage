// Relative positions use the shorter arc even when the cars are a lap apart.
export function nearby(cars, d, x, speed, length) {
  const result = []
  for (const car of cars) {
    if (car.finished) continue
    const delta = car.d - d
    const gap = delta - Math.round(delta / length) * length
    if (gap < -90 || gap > 4) continue
    const lateral = car.x - x
    const closing = Math.max(0, car.vel - speed)
    const blind = gap >= -Math.min(22, 9 + closing*.6) && Math.abs(lateral) > 1.15
    result.push({id:car.id, lane:car.x, speed:car.vel, color:car.dir ? (car.dir>0?"#ffa55b":"#a5deff") : null, gap, lateral, closing, blind})
  }
  return result.sort((a,b)=>Math.abs(a.gap)-Math.abs(b.gap))
}

function drawRadar(ctx, cars, x, colors) {
  ctx.clearRect(0,0,400,82)
  ctx.strokeStyle='#74dbfb55'
  ctx.beginPath()
  for (const lane of [-7,-3.5,0,3.5,7]) {
    ctx.moveTo(200+lane*26,0)
    ctx.lineTo(200+lane*26,82)
  }
  for (const y of [38,65]) {ctx.moveTo(18,y); ctx.lineTo(382,y)}
  ctx.stroke()
  for (const c of cars) {
    ctx.fillStyle=c.color||colors[c.id]
    const y=14+Math.max(0,-c.gap/90)**.58*60
    ctx.fillRect(200+c.lane*26-7,y-7,14,14)
  }
  ctx.fillStyle='#fff'
  ctx.beginPath()
  ctx.moveTo(200+x*26,3)
  ctx.lineTo(211+x*26,21)
  ctx.lineTo(189+x*26,21)
  ctx.fill()
}

// The rear camera shares the race scene. Composite its cached texture in
// clip space: no second renderer, readPixels or DOM copy on the hot path.
export function awareness({$, s, scene, cam, target, shader, quad, world, racerc, phone, quality, viewport, colors}) {
  const box=$('rear'), canvas=box.querySelector('canvas'), button=$('mirrorMode')
  const left=$('blindLeft'), right=$('blindRight'), ctx=canvas.getContext('2d')
  const modes=['实时','雷达','关闭'], key='jinji.race.rear'
  let mode=phone?1:0, active=false, monitor, next=0, dirty=true
  try {
    const value=localStorage.getItem(key)
    if(['0','1','2'].includes(value)) mode=Number(value)
  }catch{}
  function show(on) {
    active=on
    button.hidden=!on
    box.hidden=!on||mode===2
    canvas.hidden=mode!==1
    box.classList.toggle('radar',mode===1)
    button.textContent='后视镜　'+modes[mode]+'　(M)'
    left.hidden=right.hidden=true
    next=0; dirty=true
    if(monitor && (!on || mode!==0)){
      monitor.buffer.dispose()
      monitor.surface.geometry.dispose();monitor.surface.material.dispose()
      monitor=null
    }
  }
  button.onclick=()=>{
    mode=(mode+1)%3
    try{localStorage.setItem(key,String(mode))}catch{}
    show(active)
  }
  function mirrorBuffer(){
    const {width,height,samples}=quality.config
    const buffer=new target(width,height)
    buffer.samples=Math.min(samples,s.capabilities.maxSamples)
    return buffer
  }
  function createMonitor(){
    const buffer=mirrorBuffer()
    const rear=new cam(25,4.5,.12,190)
    const screen=new scene(), rect={value:[0,0,0,0]}
    const surface=quad(2,2,new shader({
      uniforms:{frame:{value:buffer.texture},rect},
      depthTest:false, depthWrite:false,
      vertexShader:`uniform vec4 rect; varying vec2 v;
        void main(){v=vec2(1.-uv.x,uv.y); gl_Position=vec4(rect.xy+position.xy*rect.zw,0.,1.);}`,
      fragmentShader:`uniform sampler2D frame; varying vec2 v;
        void main(){gl_FragColor=texture2D(frame,v);}`
    }))
    surface.frustumCulled=false;screen.add(surface)
    return {buffer,rear,screen,rect,surface,original:viewport.value.clone()}
  }
  function update(cars,dist,x,vel,route,time,opponents){
    const near=nearby(cars,dist,x,vel,route.L)
    for(const el of [left,right]){
      const car=near.find(c=>c.blind && (c.lateral<0)===(el===left))
      el.hidden=!car
      if(car)el.style.setProperty('--warning',car.color||colors[car.id])
    }
    if(mode===1)drawRadar(ctx,near,x,colors)
    if(mode===0&&(dirty||time>=next)){
      monitor??=createMonitor()
      const {width,height,hz}=quality.config
      if(monitor.buffer.width!==width||monitor.buffer.height!==height){
        monitor.buffer.dispose()
        monitor.buffer=mirrorBuffer()
        monitor.surface.material.uniforms.frame.value=monitor.buffer.texture
      }
      const {rear,buffer,rect,original}=monitor
      if(dirty){
        const b=box.getBoundingClientRect(), a=s.domElement.getBoundingClientRect()
        rect.value=[(b.left+b.right-2*a.left)/a.width-1,1-(b.top+b.bottom-2*a.top)/a.height,
          b.width/a.width,b.height/a.height]
        dirty=false
      }
      next=time+1/hz
      const seat=route.sample(dist-.25,1.62,x)
      const back=route.sample(dist-19,.67,x*.82)
      rear.position.set(seat.x,seat.y,seat.z)
      rear.lookAt(back.x,back.y,back.z)
      const visible=racerc.visible, prior=s.getRenderTarget()
      original.copy(viewport.value)
      try{
        // Foliage integrates motion in pixels. A main-view trail can cover
        // an entire tree in this much smaller render target.
        viewport.value.set(buffer.width,buffer.height,1.5)
        racerc.visible=false
        // Include cars normally culled for being inside the chase camera.
        opponents.update(cars,route,dist,0)
        s.setRenderTarget(buffer)
        s.render(world,rear)
      }finally{
        viewport.value.copy(original)
        s.setRenderTarget(prior)
        racerc.visible=visible
      }
    }
    return near.find(c=>c.gap>=-35 && c.speed>3)
  }
  function draw(){
    if(!active||mode!==0||!monitor)return
    const clear=s.autoClear
    try{s.autoClear=false;s.render(monitor.screen,monitor.rear)}
    finally{s.autoClear=clear}
  }
  return {show,update,draw,resize(){dirty=true}}
}
