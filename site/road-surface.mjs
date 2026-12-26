// Two reusable maps in track metres. No frame-time canvas work or network assets.
function seeded(seed){
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
}

// Repeat the height field across both seams before taking central differences.
// R/G encode transverse and longitudinal slopes, B the aggregate reflectance.
export function aggregate(size=512){
  const h=new Uint8Array(size*size),data=new Uint8ClampedArray(size*size*4)
  const next=seeded(61031)
  for(let i=0;i<h.length;i++)h[i]=next()*256
  for(let y=0;y<size;y++){
    const row=y*size,back=((y+size-1)%size)*size,ahead=((y+1)%size)*size
    for(let x=0;x<size;x++){
      const i=row+x,p=i*4,a=h[row+(x+size-1)%size],b=h[row+(x+1)%size],c=h[back+x],d=h[ahead+x]
      data[p]=128+(a-b)*.48
      data[p+1]=128+(c-d)*.48
      data[p+2]=h[i]*.63+(a+b+c+d)*.0925
      data[p+3]=255
    }
  }
  return data
}

// R = wet film, G = tar repairs and rubber, B = worn outer edges. Keep a
// margin around the tile and let mip filtering remove subpixel cracks.
export function wearAtlas(ctx){
  const next=seeded(32451)
  ctx.fillStyle='#008080'
  ctx.fillRect(0,0,512,2048)
  for(let i=0;i<35;i++){
    const dx=19+next()*65,dy=dx*(.56+next()*.92)
    ctx.save()
    ctx.translate(dx+5+next()*(502-2*dx),dy+5+next()*(2038-2*dy))
    ctx.scale(dx,dy)
    const pool=ctx.createRadialGradient(0,0,0,0,0,1)
    pool.addColorStop(0,'#ff8080')
    pool.addColorStop(.43,'#bd8080')
    pool.addColorStop(1,'rgba(188,128,128,0)')
    ctx.fillStyle=pool
    ctx.fillRect(-1,-1,2,2)
    ctx.restore()
  }
  ctx.lineJoin=ctx.lineCap='round'
  function stroke(width,color){
    ctx.lineWidth=width
    ctx.strokeStyle=color
    ctx.stroke()
  }
  for(let i=0;i<12;i++){
    const x=12+next()*400,y=18+next()*1830,w=17+next()*70,l=22+next()*160
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.lineTo(x+w,y+next()*8)
    ctx.lineTo(x+w-2,y+l)
    ctx.lineTo(x+3,y+l-1)
    ctx.closePath()
    ctx.fillStyle=i%2?'rgba(12,58,85,.40)':'rgba(128,176,172,.28)'
    ctx.fill()
    stroke(1.45,'rgba(44,24,126,.55)')
  }
  function crack(x,y,angle,n,branch){
    const lines=[]
    ctx.beginPath()
    ctx.moveTo(x,y)
    for(let j=0;j<n;j++){
      const step=2+next()*5,a=angle+(next()-.5)*1.38
      x+=Math.cos(a)*step
      y+=Math.sin(a)*step
      if(x<5||x>507||y<8||y>2040)break
      ctx.lineTo(x,y)
      if(!branch&&next()<.115)lines.push([x,y,a+(next()<.5?-1:1),5+next()*7,true])
    }
    stroke(branch?1.2:2.8,'rgba(37,170,248,.35)')
    stroke(branch?.8:1.55,'rgba(18,6,119,.9)')
    for(const line of lines)crack(...line)
  }
  for(let i=0;i<42;i++)crack(16+next()*480,12+next()*2010,next()*6.28,9+next()*33,false)
  // Pairs of old braking marks. Live drift marks are a separate animated mesh.
  for(let i=0;i<7;i++){
    const x=108+next()*284,y=36+next()*1550,l=105+next()*314,drift=(next()-.5)*121
    const ink=ctx.createLinearGradient(0,y,0,y+l)
    ink.addColorStop(0,'rgba(0,16,128,0)')
    ink.addColorStop(.32,'rgba(0,16,128,.65)')
    ink.addColorStop(.78,'rgba(0,16,128,.40)')
    ink.addColorStop(1,'rgba(0,16,128,0)')
    for(const side of [-25,25])for(const groove of [-3,0,3]){
      const start=x+side+groove
      ctx.beginPath()
      ctx.moveTo(start,y)
      ctx.bezierCurveTo(start,y+l*.44,start+drift,y+l*.7,start+drift,y+l)
      stroke(2.5,ink)
    }
  }
}

export function roadSurfaces(Texture,anisotropy){
  function map(height,paint){
    const c=document.createElement('canvas')
    c.width=512
    c.height=height
    paint(c.getContext('2d'))
    const value=new Texture(c)
    value.wrapS=value.wrapT=1000
    value.anisotropy=Math.min(anisotropy,4)
    return {value}
  }
  return {
    asphalt:map(512,ctx=>{
      const pixels=ctx.createImageData(512,512)
      pixels.data.set(aggregate())
      ctx.putImageData(pixels,0,0)
    }),
    wearMap:map(2048,wearAtlas)
  }
}
