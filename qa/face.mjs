// Independent browser processes and throwaway profiles. Only a loopback
// static HTTPS mount is running. Never persist a code, SDP, camera or QR.
import assert from 'node:assert/strict'
import {createHash,X509Certificate} from 'node:crypto'
import {mkdir,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {chromium} from 'playwright-core'
import jsQR from 'jsqr'
import {PNG} from 'pngjs'
import {temporaryTLS} from './tls.mjs'
import {startPages} from './pages.mjs'
import {drivingTouch} from './touch.mjs'
import {COLUMNS} from '../site/online/protocol.mjs'
import {nativeChrome} from './native.mjs'

const scenario=process.argv[2]||'peer'
assert.ok(['peer','screens','series','reverse','desktops','touch','pairing','timing','controls','return','lifecycle','delayed','packed'].includes(scenario))
const dir=resolve('.neon/face-qa',scenario)
const tls=temporaryTLS()
const key=new X509Certificate(tls.cert).publicKey.export({type:'spki',format:'der'})
const args=['--enable-gpu','--no-first-run','--ignore-certificate-errors-spki-list='+createHash('sha256').update(key).digest('base64')]
if(process.platform==='win32')args.push('--use-angle=d3d11')
const chrome=process.env.NEON_CHROME||(process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':undefined)
const soloPages=new Set()
const browsers=[],report={scenario,browsers:[],sockets:0,unexpected:0,errors:[],passed:false}
const app=await startPages(tls,scenario==='packed'?dir:null),base=app.url+'/'
const start=Date.now()
const log=(...data)=>console.log(Math.round((Date.now()-start)/1000)+'s',...data)
const records={
  'jinji.race.reactions':'1','jinji.race.passVolume':'1','jinji.458.tt.port.1.v46':'81.123',
  'neon.friends.rules.1':JSON.stringify({route:'lake',laps:9,level:'legend'}),'jinji.display.mode':'smooth'
}
function observe({columns,records}) {
  const metrics=window.metrics={connections:0,closed:0,workers:0,frames:0,inputs:0,cues:0,impacts:0,go:[],result:[],
    countdown:[],invalid:0,camera:0,visibility:[],radio:0,storage:0}
  document.addEventListener('visibilitychange',()=>metrics.visibility.push(document.visibilityState))
  for(const [k,v] of Object.entries(records))localStorage.setItem(k,v)
  const Peer=RTCPeerConnection,WorkerClass=Worker
  window.RTCPeerConnection=class extends Peer {
    constructor(config){
      super(config)
      if(config?.iceServers?.length!==0)metrics.invalid++
      window.activePeer=this
      metrics.connections++
    }
    createDataChannel(label,options) {
      const channel=super.createDataChannel(label,options)
      if(label==='room')channel.addEventListener('message',e=>{
        const m=JSON.parse(e.data)
        if(m.type==='room'&&m.phase==='finished'&&metrics.result.at(-1)?.round!==m.round)
          metrics.result.push({round:m.round,result:m.result})
      })
      return channel
    }
    close(){if(this.signalingState!=='closed')metrics.closed++;super.close()}
  }
  window.Worker=class extends WorkerClass {
    constructor(...args){super(...args);metrics.workers++}
    terminate(){if(!this.ended)metrics.workers--;this.ended=true;super.terminate()}
  }
  const send=RTCDataChannel.prototype.send
  RTCDataChannel.prototype.send=function(text) {
    const m=JSON.parse(text)
    if(m.type==='frame') {
      metrics.frames++
      metrics.tick=m.tick
      metrics.cars=m.cars.map(row=>Object.fromEntries(['d','vel','x','mask','auto','completed','ack','cp'].map(k=>[k,row[columns.indexOf(k)]])))
    }
    if(m.type==='input')metrics.inputs++
    if(m.type==='cue'){metrics.cues++;if(m.event.kind==='impact')metrics.impacts++}
    if(m.type==='room'){
      metrics.phase=m.phase
      metrics.hold=m.hold
      if(m.phase==='finished'&&metrics.result.at(-1)?.round!==m.round)metrics.result.push({round:m.round,result:m.result})
    }
    if(window.dropPackets||(window.withholdRoom&&m.type==='room'))return
    send.call(this,text)
  }
  const set=Storage.prototype.setItem
  Storage.prototype.setItem=function(k,v) {
    if(/CR70[IA]\.|ice-ufrag:|ice-pwd:|a=fingerprint:/i.test(String(v)))metrics.storage++
    set.call(this,k,v)
  }
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.copied=text}}})
  // Simulate permission and video sources only. QR detection runs in the
  // shipped scanner, using pixels from the other browser's actual canvas.
  Object.defineProperty(window,'BarcodeDetector',{configurable:true,value:undefined})
  window.testCamera={getUserMedia:async options=>{
    metrics.camera++
    if(options.audio!==false||!options.video)metrics.invalid++
    if(!window.cameraImage)throw new DOMException('Permission denied','NotAllowedError')
    const image=new Image()
    image.src=window.cameraImage
    await image.decode()
    const canvas=document.createElement('canvas')
    canvas.width=960
    canvas.height=720
    const ctx=canvas.getContext('2d')
    const stream=canvas.captureStream(12)
    const track=window.cameraTrack=stream.getVideoTracks()[0]
    const draw=()=>{
      ctx.fillStyle='white'
      ctx.fillRect(0,0,960,720)
      ctx.imageSmoothingEnabled=false
      const w=image.width*(image.width<320?2:1)
      ctx.drawImage(image,(960-w)/2,(720-w)/2,w,w)
    }
    draw()
    const timer=setInterval(()=>{if(track.readyState==='ended')clearInterval(timer);else draw()},100)
    if(window.deferCamera)await new Promise(resolve=>window.grantCamera=resolve)
    return stream
  }}
  Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:window.testCamera})
  document.addEventListener('DOMContentLoaded',()=>{
    const notice=document.getElementById('notice')
    if(!notice)return
    let last=''
    new MutationObserver(()=>{
      const word=notice.textContent
      if(word==='GO!'&&last!==word)metrics.go.push(performance.timeOrigin+performance.now())
      if(/^[123]$/.test(word)&&word!==last)metrics.countdown.push(+word)
      last=word
    }).observe(notice,{childList:true})
    const cue=document.getElementById('passCue')
    new MutationObserver(()=>{if(!cue.hidden)metrics.radio++}).observe(cue,{attributes:true,attributeFilter:['hidden']})
  })
}
async function driver(touch=false) {
  const executablePath=browsers.length%2&&process.env.FACE_SECOND||chrome
  const browser=scenario==='lifecycle'?await nativeChrome(dir,executablePath,args):
    await chromium.launch({executablePath,headless:true,args})
  browsers.push(browser)
  report.browsers.push(browser.version())
  const viewport=touch?{width:390,height:844}:{width:1100,height:720}
  const p=browser.page||await browser.newPage({viewport,hasTouch:touch,isMobile:touch,deviceScaleFactor:1})
  if(browser.page)await p.setViewportSize(viewport)
  p.setDefaultTimeout(45000)
  if(scenario!=='peer')await p.addInitScript(observe,{columns:COLUMNS,records})
  p.on('websocket',()=>report.sockets++)
  p.on('pageerror',e=>report.errors.push('page '+e.name))
  p.on('console',m=>{if(m.type()==='error'||/CR70[IA]\.|ice-ufrag:|ice-pwd:|a=fingerprint:/i.test(m.text()))report.errors.push('console '+m.type())})
  p.on('response',r=>{if(r.status()>=400)report.errors.push(r.status()+' '+new URL(r.url()).pathname)})
  p.on('request',r=>{
    const url=r.url()
    if(/\/online\/(?:direct\.mjs|vendor\/peerjs\.min\.js)/.test(url))report.errors.push('unexpected PeerJS dependency')
    if(scenario==='packed'&&/\.glb\.[\da-f]{16}\.bin$/.test(url))report.packedModels=(report.packedModels||0)+1
    if(scenario==='packed'&&/\.glb(?:\?|$)/.test(url))report.errors.push('unexpected model fallback '+new URL(url).pathname)
    if(!soloPages.has(p)&&/\/(?:race-radio|player-pass)\.mp3/.test(url))report.errors.push('direct speech request')
    if(/^https?:/.test(url)&&(!url.startsWith(base)||/^room(?:[/?]|$)|CR70[IA]\./.test(url.slice(base.length))))report.unexpected++
  })
  return p
}
async function decode(p,selector) {
  const img=PNG.sync.read(await p.locator(selector).screenshot())
  const qr=jsQR(Uint8ClampedArray.from(img.data),img.width,img.height,{inversionAttempts:'dontInvert'})
  assert.ok(qr,'screen QR must decode at '+img.width+'×'+img.height)
  return {text:qr.data,width:img.width}
}
const visible=(p,id)=>p.locator('#'+id).waitFor({state:'visible'})
const click=(p,id)=>p.locator('#'+id).click()
async function openFace(p) {
  await click(p,'onlinePlay')
  await visible(p,'roomSetup')
  assert.ok(await p.isVisible('#roomCreate')&&!await p.isVisible('#moreRaces'))
  await click(p,'faceOpen')
  await visible(p,'faceHome')
}
async function shot(p,label) {
  await p.screenshot({path:resolve(dir,label+'.png'),mask:[p.locator('#faceQR:visible,#faceInput:visible,#faceManual:visible,#facePreview:visible')],maskColor:'#cedae0'})
}
async function garage(p) {
  await p.goto(base,{waitUntil:'domcontentloaded'})
  assert.equal(await p.getAttribute('meta[name=neon-room]','content'),'')
  await p.waitForSelector('#challenge:enabled')
  const gl=await p.evaluate(()=>{
    const gl=document.querySelector('#stage canvas').getContext('webgl2')
    const ext=gl.getExtension('WEBGL_debug_renderer_info')
    return {version:gl.getParameter(gl.VERSION),renderer:ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)}
  })
  assert.match(gl.version,/WebGL 2/)
  report.webgl=gl
}
const text=(p,id)=>p.locator('#'+id).textContent()
const stats=p=>p.evaluate(()=>window.metrics)
async function verify(p,closed=false) {
  const summary=await stats(p)
  assert.equal(summary.invalid+summary.storage+summary.radio,0)
  if(closed) {
    assert.equal(summary.closed,summary.connections)
    assert.equal(summary.workers,0)
  }
  assert.ok(await p.evaluate(records=>Object.entries(records).every(([k,v])=>localStorage.getItem(k)===v)&&
    ![...Object.values(sessionStorage),...Object.values(localStorage)].some(s=>/CR70[IA]\.|ice-ufrag:|ice-pwd:|a=fingerprint:/.test(s)),records))
}
async function paste(p,value) {
  await click(p,'facePaste')
  await p.locator('#faceInput').evaluate((el,v)=>{el.value=v},value)
  await p.locator('#faceInput').press('Enter')
}
async function paired(a,b) {
  for(const [i,p] of [a,b].entries()) {
    await visible(p,'roomGrid')
    assert.match(await text(p,'roomTrack'),/星港码头 · 1 圈/)
    assert.match(await text(p,'raceRules'),/2 名真人 · 2 辆 AI（休闲）/)
    assert.equal(await text(p,'mySeat'),i?'#17':'#01')
    assert.equal(await p.locator('#roomSeats li.vacant').count(),2)
    assert.match(await text(p,'roomPing'),/WebRTC/)
    assert.equal(await p.isVisible('#roomCreate'),false)
    assert.equal(await p.isVisible('#roomAdmin'),false)
    assert.equal(await p.isVisible('#roomStart'),i===0)
    assert.ok(await p.evaluate(()=>document.getElementById('faceQR').width===1&&!document.getElementById('faceInput').value))
    await verify(p)
  }
  await a.waitForSelector('#roomStart:enabled')
}
async function link(a,b) {
  const t=Date.now()
  await openFace(a)
  await click(a,'faceHost')
  await visible(a,'faceVisual')
  const first=await decode(a,'#faceQR')
  assert.ok(first.text.startsWith(base+'#face=CR70I.'))
  try {await b.goto(first.text,{waitUntil:'domcontentloaded'})}
  catch {throw Error('Could not open the invitation page')}
  await visible(b,'faceAccept')
  assert.equal(new URL(b.url()).hash.length,0)
  assert.ok(await b.evaluate(()=>!performance.getEntriesByType('resource').some(x=>/garage31|[.]glb/.test(x.name))))
  await click(b,'faceAccept')
  await visible(b,'faceVisual')
  const second=await decode(b,'#faceQR')
  assert.ok(second.text.startsWith('CR70A.'))
  await paste(a,second.text)
  await paired(a,b)
  report.link={offerLength:first.text.length,replyLength:second.text.length,readyMs:Date.now()-t}
  log('Two screens ready',report.link)
}
async function closeRoom(a,b) {
  await click(a,'roomClose')
  await click(a,'leaveNow')
  await visible(b,'faceHome')
  await click(b,'roomClose')
  for(const p of [a,b]) {
    await p.waitForFunction(()=>metrics.connections===metrics.closed&&metrics.workers===0)
    await verify(p,true)
  }
}
async function content(p) {
  await visible(p,'faceVisual')
  await click(p,'faceCopy')
  await p.waitForFunction(()=>!!window.copied)
  return p.evaluate(()=>{const value=window.copied;window.copied=null;return value})
}
async function sendImage(from,to) {
  await visible(from,'faceVisual')
  const bytes=await from.locator('#faceQR').screenshot()
  await to.evaluate(data=>{window.cameraImage='data:image/png;base64,'+data;window.cameraTrack=null},bytes.toString('base64'))
  await click(to,'faceScan')
  if(!await to.evaluate(()=>!!window.deferCamera))
    await to.waitForFunction(()=>window.cameraTrack?.readyState==='ended'&&!document.getElementById('facePreview').srcObject,null,{timeout:12000})
}
async function exportFile(p) {
  const download=p.waitForEvent('download')
  await click(p,'faceSave')
  const file=await download
  const chunks=[]
  for await(const chunk of await file.createReadStream())chunks.push(chunk)
  await file.delete()
  const payload={name:file.suggestedFilename(),mimeType:'text/plain',buffer:Buffer.concat(chunks)}
  assert.ok(payload.buffer.length<24576)
  return payload
}
async function checkNote(p,word) {
  await p.waitForFunction(w=>document.getElementById('roomNote').textContent.includes(w),word,{timeout:5000})
}
async function openPair(a,b) {
  await Promise.all([a,b].map(p=>openFace(p)))
  await Promise.all([click(a,'faceHost'),click(b,'faceJoin')])
}
async function pairing() {
  const a=await driver(),b=await driver(true)
  await Promise.all([garage(a),garage(b)])
  await openFace(a)
  await a.waitForSelector('#faceHost:focus')
  await a.keyboard.press('Enter')
  await openFace(b)
  await click(b,'faceJoin')
  const first=await content(a)
  for(const p of [a,b])assert.equal((await stats(p)).camera,0)
  await click(b,'faceScan')
  await checkNote(b,'没有相机权限')
  assert.equal((await stats(b)).camera,1)
  await b.evaluate(()=>Object.defineProperty(navigator,'mediaDevices',{value:undefined,configurable:true}))
  await click(b,'faceScan')
  await checkNote(b,'相机不可用')
  await b.evaluate(()=>{
    Object.defineProperty(navigator,'mediaDevices',{value:window.testCamera,configurable:true})
    window.deferCamera=true
  })
  await sendImage(a,b)
  await b.waitForFunction(()=>!!window.grantCamera)
  await b.keyboard.press('Escape')
  await b.evaluate(()=>{window.grantCamera();window.deferCamera=false})
  await b.waitForFunction(()=>cameraTrack.readyState==='ended')
  await b.locator('#faceFile').setInputFiles({name:'oversize.txt',mimeType:'text/plain',buffer:Buffer.alloc(24577)})
  await checkNote(b,'太长')
  await paste(b,'no invitation')
  await checkNote(b,'没认出')
  await paste(a,first)
  await checkNote(a,'用错码')
  await sendImage(a,b)
  const stale=await content(b)
  await click(a,'faceBack')
  await click(a,'faceHost')
  await visible(a,'faceVisual')
  await paste(a,stale)
  await checkNote(a,'不属于')
  await click(b,'faceBack')
  await click(b,'faceJoin')
  await paste(b,first)
  await checkNote(b,'已经用过')
  log('Keyboard, denied / absent / late camera, size, wrong role, stale reply and duplicate OK')
  await sendImage(a,b)
  await a.evaluate(()=>Object.defineProperty(window,'BarcodeDetector',{
    configurable:true,value:class{async detect(){window.nativeMiss=true;return []}}
  }))
  await sendImage(b,a)
  await paired(a,b)
  assert.ok(await a.evaluate(()=>window.nativeMiss))
  for(const p of [a,b])assert.ok(await p.evaluate(()=>typeof jsQR==='function'&&cameraTrack.readyState==='ended'))
  await closeRoom(a,b)
  log('Bundled scanner decoded both screen images and released both test tracks')
  // Keep both documents alive, alternating the two cameras on each attempt.
  // A simulated video track contains the other browser's rendered QR.
  report.scanCycles=[]
  for(let i=0;i<10;i++){
    const [host,guest]=i%2?[a,b]:[b,a]
    await openPair(host,guest)
    await sendImage(host,guest)
    await sendImage(guest,host)
    await paired(host,guest)
    for(const p of [host,guest]){
      assert.ok(!await p.isVisible('#roomToast'))
      assert.ok(await p.evaluate(()=>cameraTrack.readyState==='ended'&&!document.getElementById('facePreview').srcObject))
    }
    await closeRoom(host,guest)
    report.scanCycles.push({host:i%2?'desktop':'phone',released:true})
  }
  log('Ten consecutive two-way video scans with swapped roles and no refresh')
  await openPair(a,b)
  await paste(b,await content(a))
  await a.evaluate(()=>{window.withholdRoom=true})
  await paste(a,await content(b))
  await visible(b,'roomPrompt')
  assert.match(await text(b,'promptTitle'),/正在入座/)
  await click(b,'promptAction')
  for(const p of [a,b]) {
    await visible(p,'faceHome')
    await verify(p,true)
    await click(p,'roomClose')
  }
  await a.evaluate(()=>{window.withholdRoom=false})
  log('Cancel between channel opening and seating released both peers')
  await openPair(b,a)
  for(const p of [a,b]) {
    await p.evaluate(()=>{window.cameraImage=null})
    await click(p,'faceScan')
    await checkNote(p,'没有相机权限')
    for(const id of ['facePaste','faceImport'])await visible(p,id)
    assert.ok(await p.evaluate(()=>!document.getElementById('facePreview').srcObject))
  }
  const invitation=await exportFile(b)
  const chooser=a.waitForEvent('filechooser')
  await click(a,'faceImport')
  await (await chooser).setFiles(invitation)
  await visible(a,'faceVisual')
  const reply=await exportFile(a)
  await b.evaluate(text=>{
    const dataTransfer=new DataTransfer()
    dataTransfer.items.add(new File([text],'reply.txt',{type:'text/plain'}))
    document.getElementById('roomTitle').dispatchEvent(new DragEvent('drop',{dataTransfer,bubbles:true,cancelable:true}))
  },reply.buffer.toString())
  await paired(b,a)
  await click(b,'roomEdit')
  await b.click('[data-track=lake]')
  await click(b,'roomPlus')
  await b.click('[data-level=expert]')
  await click(b,'applyRules')
  await a.waitForFunction(()=>document.getElementById('roomTrack').textContent.includes('金鸡湖 · 2 圈'))
  await b.waitForSelector('#roomStart:enabled')
  await verify(b)
  log('File chooser and drop, swapped host and rules without persisting preferences')
  await a.evaluate(()=>activePeer.close())
  await Promise.all([a,b].map(p=>visible(p,'faceHome')))
  for(const p of [a,b]) {
    assert.match(await text(p,'roomNote'),/断开|离开/)
    await verify(p,true)
  }
  await click(a,'faceHost')
  await click(b,'faceJoin')
  await visible(a,'faceVisual')
  await click(b,'faceScan')
  await checkNote(b,'没有相机权限')
  await a.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:undefined}))
  await click(a,'faceCopy')
  await visible(a,'faceManual')
  await paste(b,await a.locator('#faceManual').inputValue())
  await paste(a,await content(b))
  await paired(a,b)
  await closeRoom(a,b)
  log('Broken peer, manual clipboard fallback and successful fresh pairing')
  // Simulate a long local description without removing any real ICE lines.
  await a.evaluate(()=>{
    window.RTCPeerConnection=class extends RTCPeerConnection {
      get localDescription() {
        const d=super.localDescription
        return d&&{type:d.type,sdp:d.sdp+('a=x-padding:'+'x'.repeat(750)+'\r\n').repeat(4)}
      }
    }
  })
  await openPair(a,b)
  await checkNote(a,'二维码放不下')
  assert.ok(!await a.isVisible('#faceVisual'))
  const long=await exportFile(a)
  assert.ok(long.buffer.length>3000)
  await b.locator('#faceFile').setInputFiles(long)
  await paste(a,await content(b))
  await paired(a,b)
  await a.reload({waitUntil:'domcontentloaded'})
  await visible(b,'faceHome')
  assert.match(await text(b,'roomNote'),/断开|离开/)
  await verify(b,true)
  await click(b,'roomClose')
  assert.equal(new URL(a.url()).hash,'')
  log('Large SDP via file, host refresh released guest and left no invite')
  await b.evaluate(()=>{window.RTCPeerConnection=undefined})
  await openFace(b)
  await checkNote(b,'不能直连')
  for(const id of ['faceHost','faceJoin'])assert.ok(await b.isDisabled('#'+id))
  await click(b,'faceSolo')
  await b.waitForSelector('#challenge:enabled')
  assert.ok(!await b.isVisible('#onlineRoom'))
  report.coverage=['keyboard','denied then file','denied then paste','permission denied','no camera','late grant','oversize','bad code','wrong role','mismatch',
    'duplicate','local jsQR video ×2','native detector misses','cancel during seating','file download / chooser / drop','role swap','rules','disconnect','manual copy','re-pair','large SDP file fallback','host reload','no WebRTC']
}
async function timing() {
  const runs=report.pairings=[]
  for(const [first,second] of [[false,false],[false,true],[true,false],[true,true]]) {
    const a=await driver(first),b=await driver(second)
    await Promise.all([garage(a),garage(b)])
    const times=[]
    for(let attempt=0;attempt<10;attempt++) {
      const t=Date.now()
      await openPair(a,b)
      await paste(b,await content(a))
      await paste(a,await content(b))
      await paired(a,b)
      times.push(Date.now()-t)
      await closeRoom(a,b)
    }
    const summary={touchHost:first,touchGuest:second,ms:times,under30s:times.filter(v=>v<=30000).length}
    log('Automatic text exchange, ready to start',summary)
    runs.push(summary)
    assert.ok(summary.under30s>=9)
    await Promise.all([a,b].map(p=>p.context().browser().close()))
  }
}
async function returnToSolo() {
  const a=await driver(),b=await driver(),pages=[a,b]
  await garage(a)
  await link(a,b)
  await click(a,'roomStart')
  for(const p of pages) {
    await p.waitForFunction(()=>metrics.go.length===1)
    assert.ok(await p.evaluate(()=>document.getElementById('passToggle').hidden))
  }
  await click(a,'hold')
  await click(a,'back')
  await click(a,'leaveNow')
  await visible(b,'faceHome')
  await click(b,'roomClose')
  const drives=report.solo=[]
  for(const p of pages) {
    await p.waitForSelector('#challenge:enabled')
    await verify(p,true)
    soloPages.add(p)
    await click(p,'challenge')
    await p.waitForSelector('#modes[open]')
    await p.click('button[data-route=port]')
    await click(p,'goRace')
    await visible(p,'race')
    await p.keyboard.down('w')
    await p.waitForFunction(()=>+document.getElementById('speed').textContent>22)
    await p.keyboard.up('w')
    await click(p,'hold')
    assert.equal(await p.getAttribute('#passToggle','aria-pressed'),'true')
    assert.ok(await p.isVisible('#passToggle'))
    assert.match(await text(p,'passVolume'),/轻柔/)
    assert.doesNotMatch(await text(p,'kind'),/联机/)
    drives.push({speed:+await text(p,'speed'),mode:await text(p,'kind')})
    await click(p,'back')
    assert.equal((await stats(p)).connections,1)
    await verify(p,true)
  }
  log('Warm host and invitation-only guest both returned to solo with their preferences',drives)
}
async function controls() {
  const a=await driver(true),b=await driver(true),pages=[a,b]
  const sessions=await Promise.all(pages.map(p=>p.context().newCDPSession(p)))
  const rate=4
  for(const [index,p] of pages.entries()) {
    p.setDefaultTimeout(100000)
    await sessions[index].send('Emulation.setCPUThrottlingRate',{rate})
  }
  const start=Date.now()
  await Promise.all(pages.map(garage))
  const garageMs=Date.now()-start
  await openPair(a,b)
  await paste(b,await content(a))
  await paste(a,await content(b))
  await paired(a,b)
  const pairedMs=Date.now()-start-garageMs
  await a.setViewportSize({width:667,height:375})
  await b.setViewportSize({width:844,height:390})
  await click(a,'roomStart')
  await Promise.all(pages.map(p=>p.waitForFunction(()=>metrics.go.length===1)))
  const goMs=Date.now()-start-garageMs-pairedMs
  log('Emulated slow CPU ×'+rate,{garageMs,pairedMs,goMs})
  const [one,two]=await Promise.all(pages.map((p,i)=>drivingTouch(p,sessions[i])))
  const waitMasks=(one,two)=>a.waitForFunction(([one,two])=>
    metrics.cars[0].mask===one&&metrics.cars[1].mask===two,[one,two],{timeout:8000})
  for(const pad of [one,two]) {
    await pad.touch('touchStart',pad.gas)
    await pad.touch('touchStart',pad.gas,pad.center)
    await pad.touch('touchMove',pad.gas,pad===one?pad.left:pad.right)
  }
  await Promise.all([one.axis(-100),two.axis(100)])
  await waitMasks(5,9)
  await two.touch('touchStart',two.gas,two.right,two.boost)
  await waitMasks(5,41)
  await Promise.all(pages.map((p,i)=>shot(p,'multitouch-'+i)))
  await two.touch('touchEnd')
  await one.touch('touchMove',one.brake,one.right)
  await waitMasks(10,0)
  await one.touch('touchEnd')
  await Promise.all([one.axis(0),two.axis(0)])
  await waitMasks(0,0)
  for(const p of pages)assert.equal(await p.locator('[data-btn].on').count(),0)
  await click(a,'hold')
  await click(a,'back')
  await click(a,'leaveNow')
  await visible(b,'faceHome')
  await click(b,'roomClose')
  for(const p of pages) {
    await p.waitForFunction(()=>metrics.connections===metrics.closed&&metrics.workers===0)
    await verify(p,true)
  }
  report.throttling={rate,garageMs,pairedMs,goMs}
  report.coverage=['opposite steering','gas with steering and boost','brake slide','release all','quit while racing']
}
async function lifecycle() {
  const a=await driver(),b=await driver(),pages=[a,b]
  await Promise.all(pages.map(garage))
  const switchTab=async(p,check)=>{
    const other=await p.context().newPage()
    try {await other.bringToFront();await check()}
    finally {await p.bringToFront();await other.close()}
    await p.waitForFunction(()=>metrics.visibility.at(-1)==='visible')
    assert.deepEqual((await stats(p)).visibility.slice(-2),['hidden','visible'])
  }
  await openFace(b)
  await click(b,'faceJoin')
  await b.evaluate(()=>{window.cameraImage=document.createElement('canvas').toDataURL()})
  const scanning=async()=>{
    await click(b,'faceScan')
    await b.waitForFunction(()=>window.cameraTrack?.readyState==='live'&&document.getElementById('facePreview').srcObject!==null)
  }
  const stopped=()=>b.waitForFunction(()=>cameraTrack.readyState==='ended'&&!document.getElementById('facePreview').srcObject)
  await scanning()
  await switchTab(b,stopped)
  await visible(b,'faceScan')
  await paste(b,'invalid')
  await checkNote(b,'没认出')
  await switchTab(b,()=>a.waitForTimeout(7700))
  assert.ok(await b.isVisible('#roomToast'))
  assert.match(await text(b,'roomToast'),/没认出/)
  await scanning()
  assert.ok(!await b.isVisible('#roomToast'))
  report.alertSurvivedHiddenTab=true
  await click(b,'roomClose')
  await stopped()
  log('Scan tracks stopped on tab switch and close')
  await openPair(a,b)
  await paste(b,await content(a))
  await paste(a,await content(b))
  await paired(a,b)
  await click(a,'roomStart')
  for(const p of pages)await p.waitForFunction(()=>metrics.go.length===1)
  async function drive() {
    await Promise.all(pages.map(async p=>{await p.keyboard.up('w');await p.keyboard.down('w')}))
    await a.waitForFunction(()=>metrics.cars.slice(0,2).every(c=>c.mask===1&&!c.auto))
  }
  await drive()
  await switchTab(b,()=>a.waitForFunction(()=>metrics.cars[1].auto===1))
  await a.waitForFunction(()=>metrics.cars[1].auto===0&&metrics.cars[1].mask===0)
  await drive()
  await switchTab(a,async()=>{
    await b.waitForFunction(()=>document.getElementById('roomRaceNote').textContent.includes('等待房主'))
    await b.waitForTimeout(180)
    const before=await text(b,'lap')
    await b.waitForTimeout(1000)
    assert.equal(await text(b,'lap'),before)
    report.paused=before
  })
  await a.waitForFunction(()=>!metrics.hold&&metrics.cars.slice(0,2).every(c=>!c.mask))
  await drive()
  log('Real tab switches: guest autopilot, host hold, both resume')
  await Promise.all(pages.map(p=>p.evaluate(()=>{window.dropPackets=true})))
  await Promise.all(pages.map(p=>p.waitForFunction(()=>document.getElementById('roomRaceNote').textContent.includes('连接中断'),null,{timeout:12000})))
  const tick=(await stats(a)).tick
  await a.waitForTimeout(800)
  assert.ok((await stats(a)).tick-tick<=3)
  await Promise.all(pages.map(p=>p.evaluate(()=>{window.dropPackets=false})))
  await a.waitForFunction(t=>metrics.tick>t+20&&metrics.cars.slice(0,2).every(c=>!c.mask),tick)
  await drive()
  for(const p of pages)assert.equal((await stats(p)).connections,1)
  log('Simulated transient packet outage: held then resumed, same channels')
  await a.evaluate(()=>activePeer.close())
  for(const p of pages){
    await visible(p,'faceHome')
    assert.ok(!await p.isVisible('#race'))
    await verify(p,true)
  }
  report.coverage=['camera stop on hide and exit','real hidden tabs','guest AI','host clock hold','packet loss + resume','closed peer during race']
}
async function delayed() {
  const a=await driver(),b=await driver()
  await Promise.all([garage(a),garage(b)])
  await openPair(a,b)
  await paste(b,await content(a))
  const answer=await content(b)
  const begin=Date.now()
  log('Waiting for a real scanner timeout before sending the text reply')
  await a.evaluate(()=>{window.cameraImage=document.createElement('canvas').toDataURL()})
  await click(a,'faceScan')
  await a.waitForFunction(()=>document.getElementById('roomNote').textContent.includes('扫码超时')&&
    cameraTrack.readyState==='ended'&&!document.getElementById('facePreview').srcObject,null,{timeout:55000})
  report.replyDelay=Date.now()-begin
  assert.ok(report.replyDelay>=44900)
  report.scannerReleased=true
  report.waiting=await b.evaluate(()=>({ice:activePeer.iceConnectionState,closed:metrics.closed}))
  log('Guest after a realistic file transfer delay',report.waiting)
  assert.equal(report.waiting.closed,0)
  await paste(a,answer)
  await paired(a,b)
  await closeRoom(a,b)
  log('Delayed reply connected')
  await openPair(a,b)
  const invitation=await content(a)
  const start=Date.now()
  await a.locator('#faceHome').waitFor({state:'visible',timeout:190000})
  await checkNote(a,'过期')
  report.expiry=Date.now()-start
  await paste(b,invitation)
  await checkNote(b,'过期')
  for(const p of [a,b])await verify(p,true)
  log('Expired offer rejected on both devices',report.expiry)
}
async function series(hostTouch,guestTouch) {
  const a=await driver(hostTouch),b=await driver(guestTouch),pages=[a,b]
  const modes=report.touch=[hostTouch,guestTouch]
  await garage(a)
  await link(a,b)
  const pedals=await Promise.all(pages.map(async(p,i)=>{
    if(!modes[i])return {down:()=>p.keyboard.down('w'),up:()=>p.keyboard.up('w')}
    const tablet=hostTouch&&guestTouch&&i===1
    await p.setViewportSize(tablet?{width:1024,height:768}:{width:844,height:390})
    const touch=await p.context().newCDPSession(p)
    return {
      async down(){
        const r=await p.locator('[data-btn=gas]').boundingBox()
        await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{id:1,x:r.x+r.width/2,y:r.y+r.height/2}]})
      },
      up:()=>touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
    }
  }))
  const rounds=report.rounds=[]
  for(let round=1;round<=3;round++) {
    await a.waitForSelector('#roomStart:enabled')
    await click(a,'roomStart')
    await Promise.all(pages.map(p=>p.waitForFunction(n=>metrics.countdown.length>=n*3-2,round)))
    const index=Number(hostTouch===!!(round%2))
    await pedals[index].down()
    await Promise.all(pages.map(p=>p.waitForFunction(n=>metrics.go.length===n,round)))
    const [goA,goB]=await Promise.all(pages.map(p=>p.evaluate(()=>metrics.go.at(-1))))
    const skew=Math.round(Math.abs(goA-goB))
    log('Round',round,'observed GO skew',skew,'ms')
    assert.ok(skew<100,'loopback start skew')
    await a.waitForFunction(()=>metrics.cars[0].vel+metrics.cars[1].vel>13)
    const first=(await stats(a)).cars
    assert.ok(first[index].vel>10&&first[1-index].vel===0,'first pedal must only move its own car')
    await pedals[1-index].down()
    await a.waitForFunction(()=>metrics.cars.slice(0,2).every(c=>c.vel>12&&c.ack>0))
    for(const [i,p] of pages.entries()) {
      assert.match(await text(p,'kind'),i?/#17/:/#01/)
      assert.ok(await p.evaluate(()=>document.querySelector('#race>canvas').getContext('webgl2')?.isContextLost()===false))
      assert.ok(await p.evaluate(()=>document.getElementById('shifts').hidden&&document.getElementById('passToggle').hidden))
      assert.deepEqual((await stats(p)).countdown.slice(-3),[3,2,1])
      await shot(p,'driving-'+round+'-'+i)
    }
    assert.deepEqual((await stats(a)).cars.map(c=>c.auto),[0,0,1,1])
    await Promise.all(pages.map(p=>p.locator('#raceResult').waitFor({state:'visible',timeout:205000})))
    await Promise.all(pedals.map(p=>p.up()))
    const [left,right]=await Promise.all(pages.map(p=>p.locator('#raceResult li').evaluateAll(items=>items.map(el=>[...el.children].map(c=>c.textContent)))))
    assert.equal(left.length,4)
    assert.deepEqual(left,right)
    const result=(await stats(a)).result.at(-1)
    assert.deepEqual((await stats(b)).result.at(-1),result)
    assert.equal(result.round,round)
    assert.equal(result.result.length,4)
    assert.ok(result.result.filter(r=>r.slot<2).every(r=>!r.assisted&&r.time>0&&r.metres===4200))
    for(const [i,p] of pages.entries()) {
      assert.equal(await p.locator('#raceResult li.you').count(),1)
      await verify(p)
      await shot(p,'finish-'+round+'-'+i)
    }
    log('Same finish on both screens',left)
    rounds.push({skew,rows:left,...result})
    await Promise.all(pages.map(p=>click(p,'again37')))
    await paired(a,b)
    for(const p of pages)assert.equal((await stats(p)).connections,1,'rematch should keep the connection')
  }
  const host=await stats(a),guest=await stats(b)
  assert.ok(host.frames>2000&&guest.inputs>2000&&host.impacts>0)
  report.traffic={frames:host.frames,inputs:guest.inputs,guestImpacts:host.impacts}
  await closeRoom(a,b)
}
async function screens() {
  const a=await driver(true),b=await driver(true)
  await Promise.all([garage(a),garage(b)])
  await Promise.all([openFace(a),openFace(b)])
  const sizes=[[320,568],[360,640],[375,667],[390,844],[412,915],[568,320],[667,375],[844,390],
    [915,412],[768,1024],[820,1180],[1024,768],[1180,820],[1366,768]]
  const data=report.screens=[]
  async function check(p,width,height,name) {
    await p.setViewportSize({width,height})
    await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
    const info=await p.locator('#onlineRoom').evaluate(el=>{
      const r=el.getBoundingClientRect()
      const buttons=[...el.querySelectorAll('button')].filter(b=>b.offsetWidth)
      return {overflow:el.scrollWidth-el.clientWidth,scroll:el.scrollHeight-el.clientHeight,
        clipped:buttons.filter(b=>b.scrollWidth>b.clientWidth+1||b.getBoundingClientRect().bottom>r.bottom+1).map(b=>b.id)}
    })
    if(name==='invite'||name==='reply'||name.startsWith('zoom'))Object.assign(info,{qr:(await decode(p,'#faceQR')).width})
    await shot(p,name+'-'+width)
    data.push({width,height,name,...info})
    if(info.overflow||info.scroll||info.clipped.length)log(name,width,height,info)
    assert.ok(info.overflow<=1&&info.scroll<=1,name+' layout at '+width+'×'+height)
  }
  await visible(a,'faceHome')
  await click(b,'faceJoin')
  for(const size of sizes)await Promise.all([check(a,...size,'home'),check(b,...size,'join')])
  await b.evaluate(()=>{window.cameraImage=document.createElement('canvas').toDataURL()})
  await click(b,'faceScan')
  await b.waitForFunction(()=>document.getElementById('facePreview').readyState>=2)
  for(const size of sizes)await check(b,...size,'lens')
  await click(b,'faceStop')
  assert.ok(await b.evaluate(()=>cameraTrack.readyState==='ended'&&!document.getElementById('facePreview').srcObject))
  await click(a,'faceHost')
  await visible(a,'faceVisual')
  await paste(b,await content(a))
  await visible(b,'faceVisual')
  for(const size of sizes)await Promise.all([check(a,...size,'invite'),check(b,...size,'reply')])
  await click(a,'faceScan')
  await checkNote(a,'没有相机权限')
  assert.ok(await a.isVisible('#roomToast'))
  for(const size of sizes)await check(a,...size,'denied')
  for(const p of [a,b])await click(p,'faceVisual')
  assert.ok(!await a.isVisible('#roomToast'))
  await checkNote(a,'没有相机权限')
  assert.ok((await decode(a,'#faceQR')).width>=400)
  for(const size of sizes)await Promise.all([check(a,...size,'zoom-invite'),check(b,...size,'zoom-reply')])
  for(const p of [a,b])await p.keyboard.press('Escape')
  await paste(a,await content(b))
  await paired(a,b)
  for(const size of sizes)await Promise.all([check(a,...size,'host'),check(b,...size,'guest')])
  await closeRoom(a,b)
  assert.deepEqual(data.filter(r=>r.clipped.length),[])
  log(data.length,'views with no clipped buttons, both QRs readable in every size')
}
async function peer() {
  const a=await driver(),b=await driver()
  for(const p of [a,b]) {
    await p.route(base+'test.html',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><canvas></canvas>'}))
    await p.goto(base+'test.html')
    await p.evaluate(async()=>{
      const {createPairing}=await import('./online/pairing.mjs?v=115')
      const {readPair,inviteURL}=await import('./online/pair-code.mjs?v=114')
      const {encode}=await import('./online/vendor/uqr.mjs?v=68')
      const Peer=RTCPeerConnection
      window.RTCPeerConnection=class extends Peer {
        constructor(config) {
          if(config.iceServers?.length!==0)throw Error('Unexpected ICE configuration')
          super(config)
          window.pc=this
        }
      }
      window.begin=async text=>{
        const invitation=text?await readPair(text,'offer',null,new URL('.',location).href):null
        const pair=window.pair=createPairing({invitation,onOpen:({control,drive})=>{
          window.messages=[]
          for(const channel of [control,drive]) {
            channel.onmessage=e=>messages.push(e.data)
            channel.send(channel.label)
          }
        },onFailure:reason=>window.failure=reason})
        const t=performance.now()
        const payload=await pair.start()
        const data=text?payload:inviteURL(payload,new URL('.',location).href)
        const {size,data:matrix}=encode(data,{ecc:'M',border:4})
        const canvas=document.querySelector('canvas')
        canvas.width=canvas.height=size*3
        const ctx=canvas.getContext('2d')
        ctx.fillStyle='white'
        ctx.fillRect(0,0,canvas.width,canvas.height)
        ctx.fillStyle='black'
        matrix.forEach((row,y)=>row.forEach((dark,x)=>{if(dark)ctx.fillRect(x*3,y*3,3,3)}))
        const desc=pc.localDescription
        const decoded=await readPair(data,desc.type,null,new URL('.',location).href)
        return {ice:pc.iceGatheringState,candidates:(desc.sdp.match(/a=candidate:/g)||[]).length,
          same:decoded.description.sdp===desc.sdp,bytes:desc.sdp.length,length:data.length,size,ms:Math.round(performance.now()-t)}
      }
    })
  }
  const offer=await a.evaluate(()=>begin())
  const first=await decode(a,'canvas')
  assert.ok(first.text.startsWith(base+'#face='))
  const answer=await b.evaluate(text=>begin(text),first.text)
  const second=await decode(b,'canvas')
  assert.ok(second.text.startsWith('CR70A.'))
  for(const v of [offer,answer])assert.ok(v.ice==='complete'&&v.candidates>0&&v.same)
  const bad=await a.evaluate(async text=>{try{await pair.answer(text)}catch(e){return e.message}},new URL(first.text).hash.slice(6))
  assert.equal(bad,'role')
  await a.evaluate(text=>pair.answer(text),second.text)
  for(const p of [a,b]) {
    await p.waitForFunction(()=>window.messages?.length===2,null,{timeout:20000})
    assert.deepEqual(await p.evaluate(()=>messages.sort()),['drive','room'])
    assert.equal(await p.evaluate(()=>{pc.close();return pc.signalingState}),'closed')
  }
  report.exchange={offer,answer}
  log('Complete ICE, screen QR, two-way reliable and unordered channels',report.exchange)
}
try {
  await mkdir(dir,{recursive:true})
  if(scenario==='peer')await peer()
  else if(scenario==='screens')await screens()
  else if(scenario==='series')await series(false,true)
  else if(scenario==='reverse')await series(true,false)
  else if(scenario==='touch')await series(true,true)
  else if(scenario==='desktops')await series(false,false)
  else if(scenario==='pairing')await pairing()
  else if(scenario==='timing')await timing()
  else if(scenario==='controls')await controls()
  else if(scenario==='return')await returnToSolo()
  else if(scenario==='lifecycle')await lifecycle()
  else if(scenario==='delayed')await delayed()
  else if(scenario==='packed'){
    await series(false,true)
    assert.ok(report.packedModels>=4)
  }
  else throw Error('Unknown scenario')
  assert.equal(report.sockets,0)
  assert.equal(report.unexpected,0)
  assert.deepEqual(report.errors,[])
  report.passed=true
  log('PASS',scenario,report.browsers)
} finally {
  await Promise.all(browsers.map(b=>b.close()))
  await app.close()
  report.seconds=Math.round((Date.now()-start)/1000)
  await writeFile(resolve(dir,'results.json'),JSON.stringify(report,null,2))
}
