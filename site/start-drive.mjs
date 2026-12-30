// Reuse the same cloud field in each palette. Only the button redraws during launch.
function nebula(random) {
  const width=390, height=100
  const palettes=[
    [21, 6, 46, 100, 49, 149], // garage
    [ 1,22, 22,   5,125, 64], // Jinji Lake
    [46,10,  2, 161, 70, 15], // Victoria Harbour
    [33,12, 45, 178, 65,107]  // North Bund
  ]
  const skies=palettes.map(()=>{
    const sky=document.createElement('canvas')
    sky.width=width;sky.height=height
    const ctx=sky.getContext('2d')
    return {sky,ctx,pixels:ctx.createImageData(width,height)}
  })
  const grid = Float32Array.from({length:65536},random)
  function noise(x,y) {
    const i=Math.floor(x), j=Math.floor(y), k=i+j*256
    const a=x-i, b=y-j, t=a*a*(3-2*a), s=b*b*(3-2*b)
    return ((1-t)*grid[k&65535]+t*grid[(k+1)&65535])*(1-s)
         + ((1-t)*grid[(k+256)&65535]+t*grid[(k+257)&65535])*s
  }
  function layers(x,y) {
    let sum=0, weight=.5
    for(let i=0;i<6;i++){
      sum+=weight*noise(x,y)
      const next=x*1.71-y*1.22+8
      y=y*1.71+x*1.22
      x=next
      weight*=.52
    }
    return sum
  }
  for(let j=0;j<height;j++)for(let i=0;i<width;i++){
    const x=i/width, y=j/height, p=4*(i+j*width), u=x*5.4, v=y*2.3
    const cloud=layers(u,v), wisps=layers(u*1.5+cloud*3,v+cloud*3)
    const curve=y-.5-.13*Math.sin(6.28*x+.6)-.5*(cloud-.5)
    const energy=Math.exp(-Math.pow((x-.5)*3.55,2)-Math.pow((y-.48)*1.15,2))
    const glow=energy*(.79+cloud*.64)+.57*Math.exp(-curve*curve*10)*wisps*wisps
    const grain=(random()-.5)*5
    for(let k=0;k<skies.length;k++){
      const rgb=palettes[k],data=skies[k].pixels.data
      data[p]=rgb[0]+glow*rgb[3]+grain
      data[p+1]=rgb[1]+glow*rgb[4]+grain
      data[p+2]=rgb[2]+glow*rgb[5]+grain
      data[p+3]=255
    }
  }
  return skies.map(({sky,ctx,pixels})=>{ctx.putImageData(pixels,0,0);return sky})
}

export function createStart(button){
  let seed=458
  const random=()=> (seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
  const field=document.createElement('canvas')
  const width=field.width=936, height=field.height=240
  const ctx=field.getContext('2d')
  if(!ctx)return
  const [sky,lake,harbour,bund]=nebula(random)
  let hk=false,sh=false
  const stars=Array.from({length:211},()=>{
    const x=random(), y=random(), r=.6+2.8*Math.pow(random(),4)
    const behindText=x>.14&&x<.86&&y>.19&&y<.85
    return [x,y,r,(.24+.68*random())*(behindText?.42:1)]
  })
  for(const [x,y,r] of [[.101,.45,2.4],[.272,.22,2.1],[.917,.375,2.8],[.796,.82,2.2],[.366,.855,1.6]]){
    stars.push([x,y,r,.94,true])
  }

  function draw(t){
    ctx.globalAlpha=1
    ctx.globalCompositeOperation='source-over'
    const u=Math.max(0,Math.min(1,(t-.08)/.44))
    const mix=u*u*(3-2*u)
    if(mix<1)ctx.drawImage(sky,0,0,width,height)
    if(mix>0){
      ctx.globalAlpha=mix
      ctx.drawImage(sh?bund:hk?harbour:lake,0,0,width,height)
    }
    const beamTint=mix<.45?'#dbb6ff':sh?'#ff91bb':hk?'#ffae65':'#8effbb'
    const haloTint=mix<.45?'#dfbaff48':sh?'#ff91bb48':hk?'#ffbb7a48':'#bcffde48'
    ctx.globalCompositeOperation='lighter'
    const pulse=Math.sin(Math.PI*t)
    const zoom=1+1.35*t*t
    for(const [u,v,r,alpha,flare] of stars){
      const dx=(u-.5)*width*zoom, dy=(v-.5)*height*zoom
      const x=width/2+dx, y=height/2+dy
      const streak=pulse*(.12+.10*r)
      if(streak>0){
        const x0=x-dx*streak,y0=y-dy*streak
        const beam=ctx.createLinearGradient(x0,y0,x,y)
        beam.addColorStop(0,'transparent')
        beam.addColorStop(.62,r<1.1?'#fffbf4':beamTint)
        beam.addColorStop(1,'white')
        ctx.globalAlpha=Math.min(1,alpha*2)*pulse
        ctx.strokeStyle=beam
        ctx.lineWidth=1+r*.83
        ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x,y);ctx.stroke()
      }
      const halo=ctx.createRadialGradient(x,y,0,x,y,6*r)
      halo.addColorStop(0,'#e9ffffaa')
      halo.addColorStop(.22,haloTint)
      halo.addColorStop(1,'transparent')
      ctx.globalAlpha=alpha
      ctx.fillStyle=halo
      ctx.fillRect(x-6*r,y-6*r,12*r,12*r)
      ctx.fillStyle='white'
      ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
      if(flare){
        ctx.beginPath()
        for(let i=0;i<8;i++){
          const a=i*Math.PI/4, s=r*(i%2?.53:i%4?5.1:3.9)
          ctx.lineTo(x+Math.cos(a)*s,y+Math.sin(a)*s)
        }
        ctx.closePath();ctx.fill()
      }
    }
  }
  draw(0)
  field.setAttribute('aria-hidden','true')
  button.prepend(field)
  button.classList.add('cosmic')
  let frame
  const stop=()=>{
    cancelAnimationFrame(frame)
    button.classList.remove('ignition')
    delete button.dataset.launch
    draw(0)
  }
  return function launch(finish){
    hk=document.getElementById('scene-menu')?.dataset.scene==='1'
    sh=document.getElementById('scene-menu')?.dataset.scene==='2'
    button.dataset.launch=sh?'sh':hk?'hk':'sz'
    const start=performance.now()
    const tick=now=>{
      const t=Math.min(1,Math.max(0,(now-start)/480))
      if(t>=1){finish();stop();return}
      draw(t)
      frame=requestAnimationFrame(tick)
    }
    button.classList.add('ignition')
    frame=requestAnimationFrame(tick)
    return stop
  }
}
