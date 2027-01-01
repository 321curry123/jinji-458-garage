// Real rendered invitation / reply pixels, synthetic camera projection.
// All codes stay in memory. Close their peers before processing any frames.
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {chromium,firefox} from 'playwright-core'
import {PNG} from 'pngjs'
import jsQR from 'jsqr'
import {temporaryTLS} from './tls.mjs'
import {startPages} from './pages.mjs'

const gecko=process.argv[3]==='firefox'
const dir=resolve('.neon/face-qa',gecko?'optics-firefox':'optics')
const repeats=Number(process.argv[2]||3)
assert.ok([1,2,3,4,5].includes(repeats))
await mkdir(dir,{recursive:true})
const app=await startPages(temporaryTLS())
const base=app.url+'/'
const browsers=[],samples=[]
const report={repeats,gecko,frames:[],external:0,sockets:0,passed:false}
const chrome=process.env.NEON_CHROME||(process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':undefined)
async function open(useGecko=false) {
  const b=useGecko?await firefox.launch({executablePath:firefox.executablePath()}):await chromium.launch({executablePath:chrome})
  browsers.push(b)
  const p=await b.newPage({ignoreHTTPSErrors:true,viewport:{width:390,height:844},isMobile:!useGecko,hasTouch:true,deviceScaleFactor:3})
  p.on('websocket',()=>report.sockets++)
  p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(base))report.external++})
  await p.goto(base,{waitUntil:'domcontentloaded'})
  await p.click('#onlinePlay')
  await p.click('#faceOpen')
  return p
}
async function sample(p,role,run) {
  await p.waitForSelector('#faceQR:visible')
  let text
  for(const [layout,width,height,mm] of [
    ['phone',390,844,65],['zoom',390,844,65],['small',320,568,52],['smallZoom',320,568,52],['tablet',768,1024,148]
  ]) {
    await p.setViewportSize({width,height})
    if(/zoom/i.test(layout))await p.click('#faceVisual')
    // Wait for button press feedback to settle before measuring the QR.
    await p.locator('#faceVisual').evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished.catch(()=>{}))))
    await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
    const qr=p.locator('#faceQR')
    const css=(await qr.boundingBox()).width
    if(/zoom/i.test(layout))assert.ok(css>=samples.at(-1).css-1,'Zoom made the code smaller')
    const png=await qr.screenshot()
    const img=PNG.sync.read(png)
    const result=jsQR(new Uint8ClampedArray(img.data),img.width,img.height,{inversionAttempts:'dontInvert'})
    assert.ok(result&&(!text||result.data===text),'screen QR mismatch')
    text=result.data
    const engine=p.context().browser().browserType().name()
    samples.push({layout,role,run,engine,css:Math.round(css),mm:css*mm/width,modules:17+result.version*4+8,
      chars:text.length,text,src:'data:image/png;base64,'+png.toString('base64')})
    if(/zoom/i.test(layout))await p.click('#faceVisual')
  }
  await p.setViewportSize({width:390,height:844})
  return text
}
// A 1280 × 960 camera looking at a planar screen. Project its actual pixels
// through a 65 degree horizontal field of view. Integrate four subpixels, then
// apply a separable Gaussian blur in sensor pixels. No real camera is queried.
async function project({src,text,mm,run}) {
  await import('./online/vendor/jsQR.js?v=1.4.0')
  const {readFrame}=await import('./online/scanner.mjs?v=115')
  const image=new Image()
  image.src=src
  await image.decode()
  function buffer(w,h) {
    const canvas=document.createElement('canvas')
    canvas.width=w;canvas.height=h
    return canvas.getContext('2d',{willReadFrequently:true})
  }
  const w=1280,h=960,source=buffer(image.width,image.height)
  source.drawImage(image,0,0)
  const pixels=source.getImageData(0,0,image.width,image.height).data
  const rad=Math.PI/180,f=w/(2*Math.tan(32.5*rad))
  const sensor=buffer(w,h),view=buffer(1,1)
  function capture(distance,angle,sigma) {
    const frame=sensor.createImageData(w,h)
    const brightness=new Float32Array(w*h).fill(30)
    const yaw=rad*angle,roll=rad*(angle?5:0),ca=Math.cos(yaw),sa=Math.sin(yaw),cr=Math.cos(roll),sr=Math.sin(roll)
    const cx=w/2+[.3,-27.45,40.7,-13.1,55.2][run],cy=h/2+[.6,17.05,-36.2,29.4,-8.9][run]
    const radius=Math.ceil(mm/distance*f*.79)+6
    const left=Math.max(0,Math.floor(cx)-radius),right=Math.min(w,Math.ceil(cx)+radius)
    const top=Math.max(0,Math.floor(cy)-radius),bottom=Math.min(h,Math.ceil(cy)+radius)
    for(let y=top;y<bottom;y++)for(let x=left;x<right;x++) {
      let sum=0
      for(let i=0;i<4;i++) {
        const dx=x+(i&1)*.5+.25-cx,dy=y+(i>>1)*.5+.25-cy
        const u=dx*cr+dy*sr,v=dy*cr-dx*sr
        const X=distance*u/(f*ca+u*sa)
        const Y=v*(distance-X*sa)/f
        const col=Math.floor((X/mm+.5)*image.width),row=Math.floor((Y/mm+.5)*image.height)
        sum+=col<0||col>=image.width||row<0||row>=image.height?30:
          20+.83*pixels[4*(row*image.width+col)+1]
      }
      brightness[y*w+x]=sum*.25
    }
    if(sigma) {
      const aux=brightness.slice(),r=Math.ceil(3*sigma)
      const kernel=Array.from({length:2*r+1},(_,i)=>Math.exp(-.5*((i-r)/sigma)**2))
      const weight=kernel.reduce((a,b)=>a+b)
      for(const stride of [1,w]) {
        const from=stride===1?brightness:aux,to=stride===1?aux:brightness
        for(let y=Math.max(r,top);y<Math.min(bottom,h-r);y++)for(let x=Math.max(r,left);x<Math.min(right,w-r);x++) {
          const index=y*w+x
          let sum=0
          for(let i=-r;i<=r;i++)sum+=from[index+i*stride]*kernel[i+r]
          to[index]=sum/weight
        }
      }
    }
    for(let i=0;i<brightness.length;i++) {
      frame.data[4*i]=frame.data[4*i+1]=frame.data[4*i+2]=brightness[i]
      frame.data[4*i+3]=255
    }
    sensor.putImageData(frame,0,0)
    const decode=attempt=>{
      const found=readFrame(view,sensor.canvas,attempt)
      if(found&&found!==text)throw Error('Unexpected payload')
      return !!found
    }
    const scaled=decode(0),magnify=decode(1),nativeCenter=decode(2),contrast=decode(3)
    return {distance,angle,sigma,pixels:Math.round(f*mm/distance),scaled,magnify,nativeCenter,contrast,
      decoded:scaled||magnify||nativeCenter||contrast}
  }
  return [
    [120,0,0],[120,15,.6],[150,0,.6],[150,15,.6],
    [180,0,.6],[180,15,.6],[180,20,.85],[220,20,.85]
  ].map(args=>capture(...args))
}
try {
  const [camera,other]=await Promise.all([open(),open(gecko)])
  for(let run=0;run<repeats;run++) {
    const [a,b]=run%2?[other,camera]:[camera,other]
    await a.click('#faceHost')
    await b.click('#faceJoin')
    const offer=await sample(a,'invite',run)
    await b.click('#facePaste')
    await b.locator('#faceInput').evaluate((el,value)=>{el.value=value},offer)
    await b.click('#faceSubmit')
    await sample(b,'reply',run)
    for(const p of [a,b])await p.click('#faceBack')
  }
  for(const p of [camera,other])await p.click('#roomClose')
  await camera.route(base+'optics.html',r=>r.fulfill({contentType:'text/html',body:'<!doctype html>'}))
  await camera.goto(base+'optics.html')
  for(const {src,text,...sample} of samples) {
    const frames=await camera.evaluate(project,{src,text,...sample})
    for(const frame of frames)report.frames.push({...sample,...frame})
    console.log(sample.run+1,sample.layout,sample.role,sample.modules,sample.css,
      frames.map(v=>v.scaled?'Y':v.magnify?'M':v.nativeCenter?'+':v.contrast?'C':'-').join(''))
  }
  assert.equal(report.external+report.sockets,0)
  const {frames}=report
  assert.equal(frames.length,repeats*2*5*8)
  const score=items=>({total:items.length,original:items.filter(f=>f.scaled).length,
    recovered:items.filter(f=>!f.scaled&&f.decoded).length,decoded:items.filter(f=>f.decoded).length})
  report.stats={all:score(frames),clear:score(frames.filter(f=>!f.sigma)),
    mild:score(frames.filter(f=>f.sigma===.6)),harder:score(frames.filter(f=>f.sigma>.6))}
  console.log(report.stats)
  assert.ok(report.stats.all.recovered>0,'Magnification did not recover any previously missed frames')
  for(const role of ['invite','reply'])for(const layout of ['zoom','smallZoom']) {
    assert.ok(frames.some(f=>f.role===role&&f.layout===layout&&f.sigma===.6&&f.decoded),
      'Enlarged code not readable in any mild frame')
  }
  report.passed=true
}finally {
  await Promise.all(browsers.map(b=>b.close()))
  await app.close()
  await writeFile(resolve(dir,'results.json'),JSON.stringify(report,null,2))
}
