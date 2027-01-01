// Two independent browser processes. Do not override WebRTC preferences,
// grant media permissions, add ICE servers or suppress mDNS candidates.
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {chromium,firefox,webkit} from 'playwright-core'
import jsQR from 'jsqr'
import {PNG} from 'pngjs'
import {temporaryTLS} from './tls.mjs'
import {startPages} from './pages.mjs'
import {COLUMNS} from '../site/online/protocol.mjs'

const mode=process.argv[2]||'firefox-host'
const preview=mode==='preview',fallback=mode==='fallback',camera=mode==='camera'
assert.ok(['firefox-host','firefox-guest','webkit','fallback','camera','preview'].includes(mode))
const engines=mode==='firefox-host'?['firefox','chromium']:mode==='webkit'?['webkit']:
  ['chromium',preview?'chromium':'firefox']
const port=Number(process.argv[3])
if(preview)assert.ok(Number.isInteger(port)&&port>1023&&port<65536,'Provide a loopback preview port')
const dir=resolve('.neon/face-qa',mode)
await mkdir(dir,{recursive:true})
const app=preview?null:await startPages(temporaryTLS(),dir)
const base=preview?'http://127.0.0.1:'+port+'/':app.url+'/'
const chrome=process.env.NEON_CHROME||(process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':undefined)
const report={mode,engines,versions:[],capabilities:[],sockets:0,external:0,errors:[],models:{packed:0,raw:0},passed:false}
const browsers=[],pages=[]
const started=Date.now(),log=(...args)=>console.log(Math.round((Date.now()-started)/1000)+'s',...args)
let stage='launch'
function observe({columns,fallback}) {
  if(fallback) {
    // Separate test for engines without image/video codecs, stream compression
    // or a usable camera. No privacy controls are relaxed.
    for(const key of ['BarcodeDetector','VideoEncoder','VideoDecoder','ImageDecoder','CompressionStream','DecompressionStream'])
      delete window[key]
    Object.defineProperty(navigator,'mediaDevices',{value:undefined,configurable:true})
  }
  const state=window.engineMetrics={opened:[],ice:[],connections:[],frames:0,inputs:0,go:[],countdown:[],closed:false}
  if(typeof RTCPeerConnection!=='function')return
  const proto=RTCPeerConnection.prototype,create=proto.createDataChannel
  proto.createDataChannel=function(...args) {
    if(window.testPeer!==this) {
      window.testPeer=this
      state.servers=this.getConfiguration().iceServers?.length||0
      this.addEventListener('iceconnectionstatechange',()=>state.ice.push(this.iceConnectionState))
      this.addEventListener('connectionstatechange',()=>state.connections.push(this.connectionState))
      this.addEventListener('icegatheringstatechange',()=>{
        if(this.iceGatheringState!=='complete')return
        const sdp=this.localDescription?.sdp||''
        state.iceComplete=true
        state.bytes=sdp.length
        state.candidates=sdp.split('\r\n').filter(line=>line.startsWith('a=candidate:')).map(line=>{
          const field=line.split(' ')
          return {transport:field[2].toLowerCase(),host:field[7]==='host',
            address:field[4].endsWith('.local')?'mDNS':field[4].includes(':')?'IPv6':'IPv4'}
        })
      })
    }
    const channel=create.apply(this,args)
    channel.addEventListener('open',()=>state.opened.push(channel.label))
    channel.addEventListener('message',event=>{
      const m=JSON.parse(event.data)
      if(m.type==='input')state.inputs++
      if(m.type==='frame') {
        state.frames++
        state.cars=m.cars.map(c=>({speed:c[columns.indexOf('vel')],ai:c[columns.indexOf('auto')]}))
      }
      if(m.type==='room'&&m.phase==='finished')state.result=m.result
    })
    if(channel.label==='room') {
      const send=channel.send
      channel.send=function(text) {
        const m=JSON.parse(text)
        if(m.type==='room'&&m.phase==='finished')state.result=m.result
        return send.call(this,text)
      }
    }
    return channel
  }
  document.addEventListener('DOMContentLoaded',()=>{
    const cue=document.getElementById('notice')
    if(!cue)return
    let last=''
    new MutationObserver(()=>{
      const word=cue.textContent
      if(word!==last&&word==='GO!')state.go.push(performance.timeOrigin+performance.now())
      if(word!==last&&/^[123]$/.test(word))state.countdown.push(+word)
      last=word
    }).observe(cue,{childList:true})
  })
}
async function driver(name) {
  const browser=await {chromium,firefox,webkit}[name].launch({
    headless:!(process.env.FACE_HEADED==='1'&&(preview||name!=='chromium')),
    args:preview?['--window-position='+(browsers.length?680:10)+',35','--window-size=670,760']:undefined,
    executablePath:name==='chromium'?chrome:{firefox,webkit}[name].executablePath()
  })
  browsers.push(browser)
  report.versions.push(browser.version())
  const p=await browser.newPage({
    // Only the ephemeral loopback TLS certificate is self-signed.
    ignoreHTTPSErrors:!preview,
    viewport:camera?(name==='firefox'?{width:320,height:568}:{width:390,height:844}):
      preview?{width:624,height:645}:{width:1100,height:720},
    isMobile:camera&&name==='chromium',hasTouch:camera,deviceScaleFactor:camera?3:1
  })
  pages.push(p)
  p.setDefaultTimeout(45000)
  await p.addInitScript(observe,{columns:COLUMNS,fallback})
  // Exercise the manual copy UI in the preview without touching the user's clipboard.
  if(preview)await p.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true}))
  await p.route('**/*',route=>{
    const u=route.request().url()
    if(!/^https?:/.test(u)||u.startsWith(base)&&!/^room(?:[/?]|$)|CR70[IA]\./.test(u.slice(base.length)))return route.continue()
    report.external++
    return route.abort()
  })
  p.on('request',r=>{
    if(/\.glb\.[a-f0-9]{16}\.bin$/.test(r.url()))report.models.packed++
    if(/\.glb(?:\?|$)/.test(r.url()))report.models.raw++
  })
  p.on('websocket',()=>report.sockets++)
  p.on('console',m=>{if(/CR70[IA]\.|ice-ufrag:|ice-pwd:|a=fingerprint:/i.test(m.text()))report.errors.push('credential in console')})
  p.on('response',r=>{if(r.status()>=400)report.errors.push('HTTP '+r.status())})
  p.on('pageerror',e=>report.errors.push('page '+e.name))
  await p.goto(base,{waitUntil:'domcontentloaded'})
  assert.equal(await p.getAttribute('meta[name=neon-room]','content'),'')
  const capabilities=await p.evaluate(()=>({
    secure:isSecureContext,rtc:typeof RTCPeerConnection==='function',camera:!!navigator.mediaDevices?.getUserMedia,
    webgl:!!document.createElement('canvas').getContext('webgl2'),nativeQR:'BarcodeDetector'in window,
    compression:'CompressionStream'in window,decompression:'DecompressionStream'in window,
    videoEncoder:'VideoEncoder'in window,videoDecoder:'VideoDecoder'in window,imageDecoder:'ImageDecoder'in window,
    subtle:!!crypto.subtle,worker:typeof Worker==='function',touchPoints:navigator.maxTouchPoints,
    width:innerWidth,height:innerHeight,pixelRatio:devicePixelRatio
  }))
  report.capabilities.push(capabilities)
  log(name,browser.version(),capabilities)
  assert.ok(capabilities.secure)
  return p
}
const click=(p,id)=>camera?p.locator('#'+id).tap():p.locator('#'+id).click()
const text=(p,id)=>p.locator('#'+id).textContent()
const wait=(p,id,timeout=30000)=>p.locator('#'+id).waitFor({state:'visible',timeout})
const metrics=p=>p.evaluate(()=>window.engineMetrics)
async function decode(p) {
  await wait(p,'faceVisual',15000)
  const png=PNG.sync.read(await p.locator('#faceQR').screenshot())
  const qr=jsQR(new Uint8ClampedArray(png.data),png.width,png.height,{inversionAttempts:'dontInvert'})
  assert.ok(qr,'Unreadable display')
  return {text:qr.data,info:{length:qr.data.length,pixels:png.width,modules:qr.version*4+25}}
}
async function copyText(p,expected) {
  await click(p,'faceCopy')
  await wait(p,'faceManual')
  const value=await p.locator('#faceManual').inputValue()
  assert.ok(value===expected,'Manual copy did not match displayed code')
  return value
}
async function acceptText(p,value) {
  await click(p,'facePaste')
  await p.locator('#faceInput').evaluate((input,v)=>{input.value=v},value)
  await click(p,'faceSubmit')
}
// Feed a real QR screenshot to an in-memory video track. Never invoke a
// device camera or grant browser permissions. Only this separate mode mocks it.
async function scan(from,to) {
  const image=await from.locator('#faceQR').screenshot()
  await to.evaluate(async src=>{
    const img=new Image()
    img.src='data:image/png;base64,'+src
    await img.decode()
    const state=window.engineMetrics
    state.cameraRequests=0
    state.touchStarts=0
    document.getElementById('faceScan').addEventListener('touchstart',e=>{
      if(e.isTrusted)state.touchStarts++
    },{once:true,passive:true})
    Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{
      async getUserMedia(options) {
        state.cameraRequests++
        state.videoOnly=!!options.video&&options.audio===false
        const canvas=document.createElement('canvas')
        canvas.width=960;canvas.height=1280
        const ctx=canvas.getContext('2d'),stream=canvas.captureStream(10)
        const track=window.videoTrack=stream.getVideoTracks()[0]
        const draw=()=>{
          if(track.readyState==='ended'){clearInterval(timer);return}
          ctx.fillStyle='#202020'
          ctx.fillRect(0,0,960,1280)
          const side=Math.min(392,img.width)
          ctx.drawImage(img,(960-side)/2,(1280-side)/2,side,side)
        }
        const timer=setInterval(draw,110)
        draw()
        return stream
      }
    }})
  },image.toString('base64'))
  assert.equal((await metrics(to)).cameraRequests,0)
  await click(to,'faceScan')
  assert.equal((await metrics(to)).touchStarts,1)
  await to.waitForFunction(()=>window.videoTrack?.readyState==='ended'&&!document.getElementById('facePreview').srcObject,
    null,{timeout:16000})
  const data=await metrics(to)
  assert.ok(data.cameraRequests===1&&data.videoOnly)
  assert.ok(await to.evaluate(()=>typeof window.jsQR==='function'))
}
async function match() {
  const [a,b]=pages
  stage='garage'
  for(const p of pages) {
    await p.waitForSelector('#challenge:enabled')
    await click(p,'onlinePlay')
    await wait(p,'roomSetup')
    await click(p,'faceOpen')
    await wait(p,'faceHome')
  }
  stage='invite'
  await click(a,'faceHost')
  const invite=await decode(a)
  assert.ok(invite.text.startsWith(base+'#face=CR70I.'))
  report.invite=invite.info
  log('Invitation QR',invite.info)
  stage='reply'
  if(mode==='firefox-guest') {
    await click(b,'roomClose')
    try {await b.goto(invite.text,{waitUntil:'domcontentloaded'})}catch{throw Error('Invitation navigation failed')}
    await wait(b,'faceAccept')
    assert.equal(new URL(b.url()).hash,'')
    await click(b,'faceAccept')
  } else {
    await click(b,'faceJoin')
    if(fallback) {
      await click(b,'faceScan')
      await b.waitForFunction(()=>document.getElementById('roomNote').textContent.includes('相机不可用'))
    }
    if(camera)await scan(a,b)
    else await acceptText(b,preview?await copyText(a,invite.text):invite.text)
  }
  const reply=await decode(b)
  assert.ok(reply.text.startsWith('CR70A.'))
  report.reply=reply.info
  log('Independent reply QR',reply.info)
  stage='answer on original host'
  if(fallback) {
    await click(a,'faceScan')
    await a.waitForFunction(()=>document.getElementById('roomNote').textContent.includes('相机不可用'))
    const file=b.waitForEvent('download')
    await click(b,'faceSave')
    const download=await file,chunks=[]
    for await(const part of await download.createReadStream())chunks.push(part)
    await download.delete()
    assert.ok(Buffer.concat(chunks).toString()===reply.text)
    await a.locator('#faceFile').setInputFiles({name:'answer.txt',mimeType:'text/plain',buffer:Buffer.concat(chunks)})
  } else if(camera)await scan(b,a)
  else await acceptText(a,preview?await copyText(b,reply.text):reply.text)
  stage='seating'
  await Promise.all(pages.map(p=>wait(p,'roomGrid',22000)))
  await a.waitForSelector('#roomStart:enabled',{timeout:75000})
  for(const [i,p] of pages.entries()) {
    const data=await metrics(p)
    assert.deepEqual(data.opened.sort(),['drive','room'])
    assert.equal(data.servers,0)
    assert.ok(data.iceComplete&&data.candidates?.length&&data.candidates.every(c=>c.host))
    assert.equal(await text(p,'mySeat'),i?'#17':'#01')
    assert.match(await text(p,'roomPing'),/WebRTC/)
    assert.equal(new URL(p.url()).hash,'')
    assert.equal(p.context().pages().length,1)
    assert.ok(await p.evaluate(()=>![...Object.values(localStorage),...Object.values(sessionStorage)].some(v=>/CR70[IA]\.|ice-pwd:|ice-ufrag:/.test(v))))
  }
  report.seated=true
  if(preview) {
    report.ready=[]
    for(const p of pages) {
      const labels=await p.locator('#roomSeats li').allTextContents()
      assert.ok(labels.length===4&&labels.slice(0,2).every(t=>t.includes('已就绪')))
      assert.ok(!await p.isVisible('#faceQR')&&!await p.isVisible('#faceManual'))
      await p.screenshot({path:resolve(dir,'seat-'+report.ready.length+'.png')})
      report.ready.push(await text(p,'mySeat'))
    }
    log('Ready',report.ready)
  }
  log('Both drivers seated, both channels open')
  if(!preview&&!camera) {
    stage='race'
    await click(a,'roomStart')
    await Promise.all(pages.map(p=>p.waitForFunction(()=>engineMetrics.countdown.length>0,null,{timeout:70000})))
    await a.keyboard.down('w')
    await Promise.all(pages.map(p=>p.waitForFunction(()=>engineMetrics.go.length>0)))
    await b.waitForFunction(()=>engineMetrics.cars?.[0].speed>12&&engineMetrics.cars[1].speed===0)
    await b.keyboard.down('w')
    await b.waitForFunction(()=>engineMetrics.cars?.[1].speed>12)
    const stats=await Promise.all(pages.map(metrics))
    for(const s of stats)assert.deepEqual(s.countdown.slice(-3),[3,2,1])
    report.skew=Math.round(Math.abs(stats[0].go[0]-stats[1].go[0]))
    assert.deepEqual(stats[1].cars.map(c=>c.ai),[0,0,1,1])
    assert.ok(stats[0].inputs>0&&stats[1].frames>0)
    log('Countdown and independent pedals; observed GO skew',report.skew,'ms')
    stage='results'
    await Promise.all(pages.map(p=>wait(p,'raceResult',215000)))
    for(const p of pages)await p.keyboard.up('w')
    const rows=await Promise.all(pages.map(p=>p.locator('#raceResult li').evaluateAll(items=>
      items.map(el=>Array.from(el.children,c=>c.textContent)))))
    assert.equal(rows[0].length,4)
    assert.deepEqual(rows[0],rows[1])
    const [left,right]=await Promise.all(pages.map(metrics))
    assert.deepEqual(left.result,right.result)
    assert.equal(left.result.length,4)
    assert.ok(left.result.filter(row=>row.slot<2).every(row=>row.time>0&&!row.assisted&&row.metres===4200))
    report.rows=rows[0]
    log('Same four results',rows[0])
    await Promise.all(pages.map(p=>click(p,'again37')))
    await a.waitForSelector('#roomStart:enabled')
    report.rematch=true
  }
  stage='leave'
  await click(a,'roomClose')
  await click(a,'leaveNow')
  await wait(b,'faceHome')
  await click(b,'roomClose')
  for(const p of pages)assert.ok(await p.evaluate(()=>testPeer.signalingState==='closed'))
}
async function checkWebKit() {
  const p=pages[0]
  stage='webkit entry'
  await p.setViewportSize({width:390,height:844})
  await click(p,'onlinePlay')
  report.entry=true
  if(!report.capabilities[0].rtc) {
    await wait(p,'roomOffline')
    assert.match(await text(p,'roomOffline'),/无法直连/)
    assert.ok(!await p.isVisible('#faceOpen'))
    await click(p,'roomOfflineBack')
    assert.ok(!await p.isVisible('#onlineRoom'))
    report.unsupportedHint=true
  } else {
    await wait(p,'roomSetup')
    await click(p,'faceOpen')
    await click(p,'faceHost')
    report.invite=(await decode(p)).info
    await click(p,'roomClose')
  }
  stage='webkit isolated QR'
  report.syntheticQR=await p.evaluate(async()=>{
    const {encode}=await import('./online/vendor/uqr.mjs?v=68')
    await import('./online/vendor/jsQR.js?v=1.4.0')
    const {readFrame}=await import('./online/scanner.mjs?v=115')
    const sample='WebKit-No-Meeting-Test-Only_0123456789'.repeat(24).slice(0,850)
    const {size,data}=encode(sample,{border:4,ecc:'M'})
    const canvas=document.createElement('canvas')
    canvas.width=canvas.height=size*4
    const ctx=canvas.getContext('2d')
    ctx.fillStyle='white'
    ctx.fillRect(0,0,canvas.width,canvas.height)
    ctx.fillStyle='#041020'
    data.forEach((row,y)=>row.forEach((v,x)=>{if(v)ctx.fillRect(4*x,4*y,4,4)}))
    const scan=document.createElement('canvas').getContext('2d',{willReadFrequently:true})
    const file=new File([sample],'sample.txt',{type:'text/plain'})
    return {length:sample.length,modules:size,decoded:readFrame(scan,canvas,0)===sample,
      file:(await file.text())===sample}
  })
  assert.ok(report.syntheticQR.decoded&&report.syntheticQR.file&&report.syntheticQR.length===850)
}
try {
  for(const name of engines)await driver(name)
  if(mode==='webkit')await checkWebKit()
  else await match()
  assert.equal(report.external+report.sockets,0)
  assert.deepEqual(report.errors,[])
  if(fallback) {
    assert.ok(report.models.raw>0&&report.models.packed===0)
    for(const caps of report.capabilities)for(const api of ['camera','nativeQR','compression','decompression','videoEncoder','videoDecoder','imageDecoder'])
      assert.equal(caps[api],false)
  } else if(report.rematch)assert.ok(report.models.packed>0&&report.models.raw===0)
  report.passed=true
  log('PASS',mode)
}catch(e) {
  report.failedAt=stage
  report.error=e.name
  // Never print invite text, raw SDP, candidate addresses or page URLs.
  log('Stopped at',stage,e.name,typeof e.stack==='string'?e.stack.match(/face-engines\.mjs:\d+/)?.[0]:'')
  process.exitCode=1
}finally {
  report.detail=[]
  for(const p of pages) {
    const info=await p.evaluate(()=>{
      const note=document.getElementById('roomNote')?.textContent||''
      const state=['未能连上','暂时不能直连','无法使用','收集','断开','过期','没认出','载入失败','加载失败'].find(x=>note.includes(x))
      return {metrics:window.engineMetrics,hint:state,closed:window.testPeer?.signalingState==='closed'}
    }).catch(()=>null)
    report.detail.push(info)
    if(!report.passed&&info)log('States',info.metrics?.ice,info.metrics?.candidates,info.hint)
  }
  await Promise.all(browsers.map(b=>b.close()))
  await app?.close()
  report.seconds=Math.round((Date.now()-started)/1000)
  await writeFile(resolve(dir,'results.json'),JSON.stringify(report,null,2))
}
