// Browser-level friends flows. All origins and certificates are ephemeral.
// The static scenario also isolates PeerJS discovery and ICE from the Internet.
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {createHash,X509Certificate} from 'node:crypto'
import {createServer} from 'node:https'
import {once} from 'node:events'
import {WebSocketServer} from 'ws'
import {chromium} from 'playwright-core'
import {PNG} from 'pngjs'
import jsQR from 'jsqr'
import {startPages} from './pages.mjs'
import {temporaryTLS} from './tls.mjs'
import {startServer} from '../room/server.mjs'
import {repeatJoins} from './rejoin.mjs'

const what=process.argv[2]||'party'
const repeat=['repeat-direct','repeat-face','repeat-service'].includes(what)
assert.ok(repeat||['party','timing','manage','public','cold','timeouts','launch','keyboard','static'].includes(what))
const isolated=what==='static'||what==='repeat-direct'||what==='repeat-face'
const dir=resolve('.neon/friends-qa',what)
const tls=temporaryTLS()
const spki=new X509Certificate(tls.cert).publicKey.export({type:'spki',format:'der'})
const pin=createHash('sha256').update(spki).digest('base64')
const app=await startPages(tls,isolated||repeat?dir:null)
const service=isolated?null:await startServer({hosted:true,gameOrigin:app.origin,tls,port:0})
const endpoint=service?service.url.replace('https:','wss:')+'/room':null
if(service)app.configure(endpoint)
const home=app.url+'/'
const windows='C:/Program Files/Google/Chrome/Application/chrome.exe'
const results={case:what,errors:[],timings:[],sockets:0}
const discovery=new Map()
const signal=what==='static'||what==='repeat-direct'?await startDiscovery():null
const browsers=[],pages=[]
const now=()=>Math.round(performance.now())
const start=now()
const log=(...args)=>console.log(now()-start+' ms',...args)
const $=(p,id)=>p.locator('#'+id)
const visible=(p,id)=>$(p,id).waitFor({state:'visible'})
const click=(p,id)=>$(p,id).click()
const text=(p,id)=>$(p,id).textContent()
const shot=(p,id)=>p.screenshot({path:resolve(dir,id+'.jpg'),type:'jpeg',quality:92})
const paint=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
async function driver(touch,compact=false) {
  const browser=await chromium.launch({
    executablePath:process.env.NEON_CHROME||(process.platform==='win32'?windows:undefined),
    headless:true,args:['--enable-gpu','--no-first-run','--ignore-certificate-errors-spki-list='+pin,
      ...(process.platform==='win32'?['--use-angle=d3d11']:[])]
  })
  browsers.push(browser)
  results.chrome=browser.version()
  const viewport=touch?compact?{width:320,height:568}:{width:390,height:844}:{width:1120,height:650}
  const p=await browser.newPage({viewport,deviceScaleFactor:1,isMobile:touch,hasTouch:touch,locale:'zh-CN'})
  pages.push(p)
  p.setDefaultTimeout(35000)
  if(isolated)await p.route('**/*',r=>/^https?:/.test(r.request().url())&&!r.request().url().startsWith(home)
    ?r.abort():r.continue())
  p.on('pageerror',e=>results.errors.push(isolated||repeat?e.name:e.message))
  p.on('console',m=>{if(m.type()==='error')results.errors.push(isolated||repeat?'console error':m.text().slice(-200))})
  p.on('response',r=>{if(r.status()>=400)results.errors.push([r.status(),new URL(r.url()).pathname])})
  p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(home))results.errors.push('Off-site request')})
  p.on('websocket',ws=>{
    results.sockets++
    if(ws.url()!==endpoint&&new URL(ws.url()).host!==signal?.host)results.errors.push('Unexpected WS endpoint')
  })
  await p.addInitScript(({local,signalHost})=>{
    if(local){
      window.RTCPeerConnection=class extends RTCPeerConnection{
        constructor(config){super({...config,iceServers:[]})}
      }
    }
    const Native=window.WebSocket
    window.dialMs=[]
    window.WebSocket=class extends Native {
      constructor(...args) {
        if(local){
          // Even if the fixture is unavailable, fail on loopback.
          const url=new URL(args[0])
          url.host=signalHost||location.host
          args[0]=url.href
        }
        super(...args)
        const t=performance.now()
        this.addEventListener('open',()=>window.dialMs.push(Math.round(performance.now()-t)))
      }
    }
    Object.defineProperty(navigator,'share',{configurable:true,value:async message=>{window.shared=message}})
    Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.copied=text}}})
  },{local:isolated,signalHost:signal?.host})
  return p
}
// Byte and network timings cover requests completed by the sample time,
// not GPU compilation or a hypothetical download over a mobile network.
async function resources(p) {
  return p.evaluate(()=>{
    const nav=performance.getEntriesByType('navigation')[0]
    const files=performance.getEntriesByType('resource')
    const finished=files.filter(f=>f.responseEnd&&f.transferSize)
    return {domMs:Math.round(nav.domContentLoadedEventEnd),dialMs:window.dialMs,
      requests:files.length,transferred:finished.reduce((n,f)=>n+f.transferSize,nav.transferSize),
      lastResponseMs:Math.round(Math.max(nav.responseEnd,...finished.map(f=>f.responseEnd))),
      models:files.filter(f=>new URL(f.name).pathname.endsWith('.glb')).length}
  })
}
async function garage(p) {
  await p.goto(home,{waitUntil:'domcontentloaded'})
  await p.waitForSelector('#challenge:enabled')
  const version=await p.evaluate(()=>{
    const gl=document.querySelector('#stage canvas').getContext('webgl2')
    const ext=gl.getExtension('WEBGL_debug_renderer_info')
    return [gl.getParameter(gl.VERSION),ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)]
  })
  assert.match(version[0],/WebGL 2/)
  results.webgl=version
}
async function create(p) {
  await click(p,'onlinePlay')
  await click(p,'roomCreate')
  await visible(p,'roomGrid')
  const code=await text(p,'inviteCode')
  assert.match(code,/^\d{3} \d{3}$/)
  return code
}
async function decode(p,id='roomQR') {
  await p.waitForSelector('#zoomQR:enabled',{state:'attached'})
  const png=PNG.sync.read(await $(p,id).screenshot())
  const qr=jsQR(new Uint8ClampedArray(png.data),png.width,png.height)
  assert.ok(qr?.data.startsWith(home+'#join='))
  return qr.data
}
async function preview(p,url) {
  await p.goto(url,{waitUntil:'domcontentloaded'})
  await p.waitForFunction(()=>document.querySelector('#promptAction').textContent==='入座')
  const data=await p.evaluate(()=>({hash:location.hash,files:performance.getEntriesByType('resource').map(r=>new URL(r.name).pathname)}))
  assert.equal(data.hash,'')
  assert.equal(data.files.filter(x=>/\.glb$|garage31|\/race\.js|\/worker\.mjs/.test(x)).length,0)
  return data.files.length
}
async function seats(p,count) {
  await visible(p,'roomGrid')
  await p.waitForFunction(n=>document.querySelectorAll('#roomSeats li:not(.vacant)').length===n,count)
  await paint(p)
}
async function allReady(host,n) {
  await host.waitForFunction(n=>document.querySelectorAll('#roomSeats strong.ready').length===n,n)
  if(n>=2)await host.waitForSelector('#roomStart:enabled')
}
async function byCode(host,guest,code,source,total=2) {
  await click(guest,'onlinePlay')
  await visible(guest,'roomCode')
  const input=$(guest,'roomCode')
  assert.equal(await input.getAttribute('inputmode'),'numeric')
  await input.focus()
  const digits=code.replace(' ','')
  if(source==='keys')await guest.keyboard.type(digits.slice(0,5))
  const t=now()
  if(source==='keys')await guest.keyboard.press(digits.at(-1))
  else await guest.keyboard.insertText('  '+code+' ')
  await Promise.all([seats(host,total),seats(guest,total)])
  const elapsed=now()-t
  const roster=p=>p.locator('#roomSeats li:not(.vacant) b').allTextContents()
  const [mine,other,seat]=await Promise.all([roster(host),roster(guest),text(guest,'mySeat')])
  assert.deepEqual(mine,other)
  assert.ok(mine.slice(1).includes(seat.slice(1)))
  return elapsed
}
async function quit(p) {
  await click(p,'roomClose')
  await p.waitForSelector('#onlineRoom',{state:'hidden'})
}
// A cold first render is visible behind the native loading dialog, which
// still consumes keystrokes. Send input during the shared countdown.
async function driveTogether(group) {
  await Promise.all(group.map(p=>visible(p,'race')))
  await Promise.all(group.map(p=>p.waitForFunction(()=>document.querySelector('#notice').textContent==='2')))
  await Promise.all(group.map(p=>p.keyboard.down('w')))
}
// No public rooms or relay credentials in this test. Only discovery is
// simulated. The shipped PeerJS client negotiates real data channels.
async function startDiscovery() {
  // Real loopback sockets complete the close handshake. Intercepted browser
  // sockets can remain CLOSING even after the route's close callback.
  const server=createServer(tls,(_,res)=>{res.writeHead(404);res.end()})
  const wss=new WebSocketServer({server,maxPayload:65536})
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  const host='127.0.0.1:'+server.address().port
  const isHost=id=>id.startsWith('ctrlr-')&&!id.startsWith('ctrlr-guest-')
  let paused=false
  wss.on('connection',(socket,req)=>{
    const id=new URL(req.url,'wss://'+host).searchParams.get('id')
    if(!id||req.headers.host!==host||req.headers.origin!==app.origin||discovery.has(id)){
      results.errors.push('Unexpected signaling connection')
      return socket.close()
    }
    discovery.set(id,socket)
    socket.on('close',()=>discovery.delete(id))
    socket.on('error',()=>socket.terminate())
    socket.on('message',raw=>{
      let message
      try {message=JSON.parse(raw.toString())}catch{return socket.close()}
      if(message.type==='HEARTBEAT')return
      if(!['OFFER','ANSWER','CANDIDATE','LEAVE'].includes(message.type)){
        results.errors.push('Unexpected signaling message')
        return
      }
      const to=discovery.get(message.dst)
      if(to)to.send(JSON.stringify({...message,src:id}))
      else socket.send(JSON.stringify({type:'EXPIRE',src:message.dst}))
    })
    if(!paused||!isHost(id))socket.send(JSON.stringify({type:'OPEN'}))
  })
  return {host,pauseHost(){
    paused=true
    for(const [id,socket] of discovery)if(isHost(id))socket.close(1001)
  },resumeHost(){
    paused=false
    for(const [id,socket] of discovery)if(isHost(id)&&socket.readyState===1)socket.send(JSON.stringify({type:'OPEN'}))
  },close(){
    for(const socket of wss.clients)socket.terminate()
    wss.close()
    return new Promise(resolve=>server.close(resolve))
  }}
}
async function staticRooms(){
  const a=await driver(true),b=await driver(false),c=await driver(true,true)
  await Promise.all([garage(a),garage(c)])
  assert.equal(await a.getAttribute('meta[name=neon-room]','content'),'')
  await click(a,'onlinePlay')
  await visible(a,'roomSetup')
  await click(a,'faceOpen')
  await visible(a,'faceHome')
  await click(a,'faceOpen')
  await visible(a,'roomSetup')
  assert.equal(discovery.size,0)
  await click(a,'roomCreate')
  await visible(a,'roomGrid')
  const code=await text(a,'inviteCode')
  assert.ok(/^\d{3} \d{3}$/.test(code))
  await preview(b,await decode(a))
  assert.equal(discovery.size,1)
  await click(b,'promptAction')
  await Promise.all([seats(a,2),seats(b,2)])
  await byCode(a,c,code,'keys',3)
  await allReady(a,3)
  await seats(b,3)
  assert.equal(discovery.size,3)
  for(const p of pages) {
    assert.match(await text(p,'roomPing'),/WebRTC/)
    assert.match(await text(p,'raceRules'),/3 名真人 · 1 辆 AI/)
    assert.ok(await p.evaluate(()=>performance.getEntriesByType('resource')
      .some(e=>e.name.includes('/online/vendor/peerjs.min.js'))))
  }
  await click(a,'roomStart')
  await driveTogether(pages)
  await Promise.all(pages.map(p=>p.waitForFunction(()=>+document.querySelector('#speed').textContent>35)))
  await Promise.all(pages.map(p=>p.keyboard.up('w')))
  await click(a,'hold')
  await click(a,'back')
  await click(a,'leaveNow')
  await Promise.all([b,c].map(p=>visible(p,'roomPrompt')))
  log('Packed Pages, local PeerServer, QR + code, three WebRTC seats, launch and release OK')
}
async function party() {
  const a=await driver(false),b=await driver(true,true),c=await driver(false),d=await driver(true)
  const cold=now()
  await garage(a)
  results.coldHostGarage=now()-cold
  await click(a,'onlinePlay')
  await shot(a,'friends')
  await click(a,'roomCreate')
  await visible(a,'roomGrid')
  const code=await text(a,'inviteCode')
  assert.match(await text(a,'roomTrack'),/星港码头.*1 圈/)
  const link=await decode(a)
  await click(a,'zoomQR')
  await shot(a,'enlarged')
  assert.equal(await decode(a,'largeQR'),link)
  await click(a,'unzoomQR')
  await click(a,'shareInvite')
  await click(a,'copyInvite')
  assert.ok(await a.evaluate(s=>shared.url===s&&copied===s,link))
  const t0=now()
  results.filesBeforeSeat=await Promise.all([preview(b,link),preview(c,link),preview(d,link)])
  results.previewMs=now()-t0
  results.previewAssets=await resources(b)
  await seats(a,1)
  await shot(b,'preview')
  await shot(a,'host')
  const t=now()
  await Promise.all([b,c,d].map(p=>click(p,'promptAction')))
  await Promise.all(pages.map(p=>seats(p,4)))
  results.threeSeatsMs=now()-t
  assert.equal(await text(a,'inviteCode'),code)
  assert.equal(new Set(await Promise.all([b,c,d].map(p=>text(p,'mySeat')))).size,3)
  await allReady(a,4)
  results.threeReadyMs=now()-t
  await shot(a,'full')
  await shot(d,'phone-seat')
  await click(a,'roomEdit')
  await a.click('[data-track=lake]')
  await click(a,'roomPlus')
  await a.click('[data-level=expert]')
  // Inspect after the application handler, still in the same click task.
  // The previous setup must not offer a launch during the round trip.
  await a.evaluate(()=>document.querySelector('#applyRules').addEventListener('click',()=>{
    window.blockedOldStart=document.querySelector('#roomStart').disabled
  },{once:true}))
  await click(a,'applyRules')
  assert.equal(await a.evaluate(()=>window.blockedOldStart),true)
  await Promise.all(pages.map(p=>p.waitForFunction(()=>/金鸡湖.*2 圈/.test(document.querySelector('#roomTrack').textContent))))
  await allReady(a,4)
  for(const p of pages){
    assert.match(await text(p,'roomTrack'),/金鸡湖.*2 圈/)
    assert.match(await text(p,'raceRules'),/高手/)
  }
  // A fifth visitor gets a specific full-room error, then can join the
  // same team by code after one QR occupant leaves. No invite rotation.
  const e=await driver(true,true)
  await e.goto(link,{waitUntil:'domcontentloaded'})
  await visible(e,'roomSetup')
  assert.match(await text(e,'roomNote'),/已满/)
  await shot(e,'capacity')
  await quit(c)
  await seats(a,3)
  await $(e,'roomCode').fill(code)
  await allReady(a,4)
  for(const p of [a,b,d,e])await seats(p,4)
  assert.equal(await text(a,'inviteCode'),code)
  assert.match(await text(e,'roomTrack'),/金鸡湖.*2 圈/)
  await Promise.all([b,d,e].map(quit))
  await seats(a,1)
  await click(a,'roomLock')
  await a.waitForSelector('#roomLock[aria-pressed=true]')
  await click(a,'renewInvite')
  await a.waitForFunction(()=>document.querySelector('#roomNote').textContent.includes('已换'))
  assert.equal(await $(a,'roomLock').getAttribute('aria-pressed'),'true')
  await click(a,'roomLock')
  await a.waitForSelector('#roomLock[aria-pressed=false]')
  await a.waitForFunction(code=>document.querySelector('#inviteCode').textContent!==code,code)
  await b.goto(link,{waitUntil:'domcontentloaded'})
  await visible(b,'roomSetup')
  assert.match(await text(b,'roomNote'),/失效/)
  await seats(a,1)
  await quit(a)
  await create(a)
  assert.match(await text(a,'roomTrack'),/金鸡湖.*2 圈/)
  await quit(a)
  log('QR, share, copy, preview, three admissions and rule changes',results.threeSeatsMs,results.threeReadyMs)
}
async function manage() {
  const a=await driver(true),b=await driver(false),c=await driver(true)
  const begin=now()
  await Promise.all([a,b].map(p=>p.goto(home,{waitUntil:'domcontentloaded'})))
  const code=await create(a)
  results.coldCodeMs=now()-begin
  const seat=await byCode(a,b,code,'keys')
  await allReady(a,2)
  results.coldReadyMs=now()-begin
  results.coldSeatMs=seat
  results.coldAssets=await Promise.all([a,b].map(resources))
  log('Empty caches, both pages → code, both ready, last digit → seated',results.coldCodeMs,results.coldReadyMs,seat)
  const link=await decode(a)
  await click(a,'roomLock')
  await a.waitForSelector('#roomLock[aria-pressed=true]')
  await c.goto(link,{waitUntil:'domcontentloaded'})
  await visible(c,'roomSetup')
  assert.match(await text(c,'roomNote'),/锁房/)
  await shot(c,'locked')
  await click(a,'roomLock')
  await a.waitForSelector('#roomLock[aria-pressed=false]')
  assert.equal(await text(a,'inviteCode'),code)
  await click(a,'roomApproval')
  await a.waitForSelector('#roomApproval[aria-pressed=true]')
  await c.fill('#roomCode',code)
  await visible(a,'hostProof')
  await visible(c,'roomProof')
  assert.equal(await text(a,'hostProof'),await text(c,'roomProof'))
  await shot(a,'approval')
  await click(a,'allowSeat')
  await allReady(a,3)
  const remove=a.locator('#roomSeats li').nth(2).locator('button')
  await remove.click()
  await remove.click()
  await visible(c,'roomPrompt')
  assert.match(await text(c,'promptText'),/移除/)
  await allReady(a,2)
  const replacement=await text(a,'inviteCode')
  assert.notEqual(code,replacement)
  await click(c,'promptAction')
  await c.fill('#roomCode',code)
  await c.waitForFunction(()=>document.querySelector('#roomNote').textContent.includes('失效'))
  await seats(a,2)
  await click(a,'roomStart')
  await visible(a,'race')
  await c.fill('#roomCode',replacement)
  await c.waitForFunction(()=>document.querySelector('#roomNote').textContent.includes('发车'))
  await shot(c,'late')
  await visible(b,'race')
  await click(b,'hold')
  await click(b,'back')
  await b.waitForSelector('#race',{state:'hidden'})
  await a.waitForTimeout(250)
  await click(a,'hold')
  await click(a,'back')
  if(await a.isVisible('#leaveNow'))await click(a,'leaveNow')
  await a.waitForSelector('#race',{state:'hidden'})
}
async function publicPlay() {
  const a=await driver(false),b=await driver(true),c=await driver(false),d=await driver(true,true)
  const open=p=>click(p,'onlinePlay').then(()=>click(p,'moreRaces'))
  for(const p of [b,c,d])await p.addInitScript(()=>{
    window.peers=0
    window.RTCPeerConnection=new Proxy(RTCPeerConnection,{construct(C,args){
      window.peers++
      return new C(...args)
    }})
  })
  await Promise.all(pages.map(p=>p.goto(home,{waitUntil:'domcontentloaded'})))
  // No room exists yet. Exercise the actual input, preserving leading
  // zeroes, ignoring full-width whitespace and avoiding premature dials.
  const attempts=[]
  a.on('websocket',ws=>ws.on('framesent',({payload})=>{
    const msg=JSON.parse(payload)
    if(msg.type==='join')attempts.push(msg.code)
  }))
  await click(a,'onlinePlay')
  await a.fill('#roomCode','０００　０１')
  assert.equal(await $(a,'roomCode').inputValue(),'000 01')
  assert.deepEqual(attempts,[])
  await a.keyboard.press('6')
  await a.waitForFunction(()=>document.querySelector('#roomNote').textContent.includes('失效'))
  assert.deepEqual(attempts,['000016'])
  await quit(a)
  const code=await create(a)
  await Promise.all([b,c,d].map(open))
  await click(d,'roomBrowse')
  await d.waitForFunction(()=>document.querySelector('#roomNote').textContent.includes('还没有'))
  await click(b,'matchNow')
  await seats(b,1)
  await click(c,'matchNow')
  await allReady(b,2)
  await seats(a,1)
  assert.equal(await text(b,'inviteCode'),'')
  assert.equal(await $(b,'roomApproval').isVisible(),false)
  await click(d,'roomBrowse')
  await d.waitForSelector('#publicRooms li button')
  assert.equal(await d.locator('#publicRooms li').count(),1)
  assert.ok(!(await text(d,'publicRooms')).includes(code))
  await shot(d,'list')
  await click(b,'roomLock')
  await b.waitForSelector('#roomLock[aria-pressed=true]')
  await d.click('#publicRooms button')
  await d.waitForFunction(()=>document.querySelector('#roomNote').textContent.includes('暂时无法加入'))
  await shot(d,'stale')
  await click(b,'roomLock')
  await b.waitForSelector('#roomLock[aria-pressed=false]')
  await click(d,'roomBrowse')
  await d.click('#publicRooms button')
  await allReady(b,3)
  const group=[b,c,d]
  for(const p of group) {
    await seats(p,3)
    assert.match(await text(p,'roomPing'),/WS/)
    assert.equal(await p.evaluate(()=>window.peers),0)
  }
  await shot(b,'public')
  await seats(a,1)
  await click(b,'roomStart')
  await driveTogether(group)
  await Promise.all(group.map(p=>p.waitForFunction(()=>+document.querySelector('#speed').textContent>36)))
  results.publicSpeeds=await Promise.all(group.map(p=>text(p,'speed')))
  await shot(c,'relay')
  await Promise.all(group.map(p=>p.keyboard.up('w')))
  for(const p of group)assert.equal(await p.evaluate(()=>window.peers),0)
  await click(b,'hold')
  await click(b,'back')
  await click(b,'leaveNow')
  await Promise.all([c,d].map(p=>visible(p,'roomPrompt')))
  await seats(a,1)
  await quit(a)
  log('Match, list, stale listing, public relay driving',results.publicSpeeds)
}
async function keyboard() {
  const a=await driver(true),b=await driver(false)
  await Promise.all(pages.map(p=>p.goto(home,{waitUntil:'domcontentloaded'})))
  const focus=p=>p.evaluate(()=>document.activeElement?.id)
  await a.tap('#onlinePlay')
  await visible(a,'roomCode')
  assert.notEqual(await focus(a),'roomCode')
  await a.keyboard.press('1')
  assert.equal(await $(a,'roomCode').inputValue(),'')
  await a.tap('#roomCreate')
  await visible(a,'roomGrid')
  const room=(await text(a,'inviteCode')).replace(' ','')
  await b.focus('#onlinePlay')
  await b.keyboard.press('Enter')
  await visible(b,'roomCode')
  const input=$(b,'roomCode')
  assert.notEqual(await focus(b),'roomCode')
  await b.keyboard.press('Alt+1')
  assert.equal(await input.inputValue(),'')
  await b.keyboard.type('02930')
  assert.equal(await input.inputValue(),'029 30')
  await b.keyboard.press('Home')
  await b.keyboard.press('ArrowRight')
  await b.keyboard.press('Delete')
  await b.keyboard.press('1')
  assert.equal(await input.inputValue(),'019 30')
  assert.equal(await input.evaluate(el=>el.selectionStart),2)
  await shot(b,'edited')
  await b.keyboard.press('Escape')
  await click(b,'onlinePlay')
  await visible(b,'roomCode')
  await b.keyboard.press('Tab')
  await b.keyboard.press('Shift+Tab')
  await b.keyboard.press('3')
  assert.equal(await input.inputValue(),'')
  assert.notEqual(await focus(b),'roomCode')
  await quit(b)
  await click(b,'onlinePlay')
  await visible(b,'roomCode')
  await b.keyboard.type(room)
  await allReady(a,2)
  await seats(b,2)
  await shot(b,'typed-seat')
  await quit(b)
  await seats(a,1)
  await quit(a)
  log('Desktop number entry, mid-code correction, keyboard navigation and touch focus OK')
}
async function launch() {
  const a=await driver(false),b=await driver(true)
  const t=now()
  await Promise.all(pages.map(p=>p.goto(home,{waitUntil:'domcontentloaded'})))
  const code=await create(a)
  results.codeMs=now()-t
  results.seatMs=await byCode(a,b,code,'keys')
  await allReady(a,2)
  results.readyMs=now()-t
  await Promise.all(pages.map(p=>p.evaluate(()=>{
    document.querySelector('#roomStart').addEventListener('click',e=>{
      window.startPending=e.currentTarget.disabled && document.querySelector('#roomReady').textContent
    },{once:true})
    const sample=()=>{
      if(!document.querySelector('#race').hidden)return
      if(!document.querySelector('#roomPrompt').hidden) {
        window.loadingNote=document.querySelector('#promptText').textContent
        return
      }
      requestAnimationFrame(sample)
    }
    requestAnimationFrame(sample)
  })))
  const start=now()
  await click(a,'roomStart')
  await Promise.all(pages.map(p=>p.waitForFunction(()=>document.querySelector('#notice').textContent==='3')))
  results.gridMs=now()-start
  await Promise.all(pages.map(p=>p.keyboard.down('w')))
  await Promise.all(pages.map(p=>p.waitForFunction(()=>document.querySelector('#notice').textContent==='GO!')))
  results.greenMs=now()-t
  await Promise.all(pages.map(p=>p.waitForFunction(()=>+document.querySelector('#speed').textContent>35)))
  results.drivingMs=now()-t
  assert.match(await a.evaluate(()=>window.startPending),/正在请求发车/)
  for(const p of pages){
    // A faster peer may already be loaded by the first visible frame.
    assert.match(await p.evaluate(()=>window.loadingNote),/画面就绪 [01]\/2/)
    assert.ok(await p.evaluate(async()=>{
      for(let i=0;i<24;i++) {
        await new Promise(requestAnimationFrame)
        if(!document.querySelector('#lapLive').textContent.startsWith('本圈 '+document.querySelector('#lap').textContent))return false
      }
      return true
    }),'first lap and race clock must be in sync')
  }
  await shot(a,'first-drive')
  log('Navigation → ready, start → grid, navigation → GO and 35 km/h',results.readyMs,results.gridMs,results.greenMs,results.drivingMs)
  await Promise.all(pages.map(p=>p.keyboard.up('w')))
  await click(a,'hold')
  await click(a,'back')
  await click(a,'leaveNow')
  await visible(b,'roomPrompt')
}
async function timeouts() {
  const a=await driver(true),b=await driver(false),c=await driver(false)
  // Close entire clients, so a successful automatic redial cannot hide
  // expiry bugs. Record only transitions seen by the remaining driver.
  let lost,expired,held,ended
  c.on('websocket',ws=>ws.on('framereceived',({payload})=>{
    const m=JSON.parse(payload)
    if(m.type==='closed' && m.reason==='timeout')ended??=now()
    if(m.type!=='room'||m.phase!=='race')return
    if(m.players[1]&&!m.players[1].connected)lost??=now()
    if(lost && !m.players[1])expired??=now()
    if(m.hold)held??=now()
  }))
  await Promise.all(pages.map(p=>p.goto(home,{waitUntil:'domcontentloaded'})))
  const [code]=await Promise.all([create(a),click(b,'onlinePlay'),click(c,'onlinePlay')])
  await b.fill('#roomCode',code)
  await seats(a,2)
  await c.fill('#roomCode',code)
  await allReady(a,3)
  await click(a,'roomStart')
  await driveTogether(pages)
  await Promise.all(pages.map(p=>p.waitForFunction(()=>+document.querySelector('#speed').textContent>40)))
  await b.close()
  const deadline=now()+22000
  while(!expired && now()<deadline)await c.waitForTimeout(150)
  results.guestExpiryMs=expired-lost
  assert.ok(results.guestExpiryMs>14500 && results.guestExpiryMs<21000)
  assert.ok(await c.isVisible('#race') && +await text(c,'speed')>10)
  log('Guest seat expired, race continued',results.guestExpiryMs)
  await a.close()
  await visible(c,'roomPrompt')
  results.hostExpiryMs=ended-held
  assert.ok(results.hostExpiryMs>14500 && results.hostExpiryMs<21000)
  assert.match(await text(c,'promptText'),/超时/)
  assert.ok(!(await c.isVisible('#race')))
  await shot(c,'host-timeout')
  await quit(c)
  log('Host timeout returned last guest to the lobby',results.hostExpiryMs)
}
async function coldPlay() {
  for(const [kind,host,guest] of [['desktop-phone',false,true],['phone-desktop',true,false],['phones',true,true],['desktops',false,false]]) {
    const a=await driver(host),b=await driver(guest)
    const t=now()
    await Promise.all([a,b].map(p=>p.goto(home,{waitUntil:'domcontentloaded'})))
    const code=await create(a)
    const createMs=now()-t
    const seatMs=await byCode(a,b,code,'keys')
    await allReady(a,2)
    const readyMs=now()-t
    const assets=await Promise.all([a,b].map(resources))
    results.timings.push({kind,source:'keys',createMs,seatMs,readyMs,assets})
    log('Fresh browsers',kind,'navigation → code, last digit → seat, navigation → ready',createMs,seatMs,readyMs)
    await shot(a,kind+'-cold')
    await quit(b)
    await seats(a,1)
    await quit(a)
    await Promise.all(browsers.map(x=>x.close()))
    browsers.length=pages.length=0
  }
}
async function timing() {
  const a=await driver(false),b=await driver(true),c=await driver(true),d=await driver(false)
  const cold=now()
  await Promise.all(pages.map(garage))
  results.coldFourGarageMs=now()-cold
  for(const [kind,host,guest] of [['desktop-phone',a,b],['phone-desktop',b,a],['phones',b,c],['desktops',a,d]]){
    const t=now()
    const code=await create(host)
    const createMs=now()-t
    for(let i=0;i<10;i++) {
      const source=i%2?'keys':'paste'
      const begin=i?now():t
      const seatMs=await byCode(host,guest,code,source)
      await allReady(host,2)
      const readyMs=now()-begin
      results.timings.push({kind,source,seatMs,readyMs,createMs:i?0:createMs})
      if(!i)await shot(host,kind+'-ready')
      assert.equal(await text(host,'inviteCode'),code)
      await quit(guest)
      await seats(host,1)
    }
    await quit(host)
    log(kind,'last input → both occupied',results.timings.slice(-10).map(v=>v.seatMs))
  }
}
try {
  await mkdir(dir,{recursive:true})
  if(repeat)await repeatJoins({what,dir,results,driver,garage,click,visible,seats,allReady,quit,log,signal})
  else await ({party,timing,manage,public:publicPlay,cold:coldPlay,timeouts,launch,keyboard,static:staticRooms})[what]()
  assert.deepEqual(results.errors,[])
  results.passed=true
} catch(e) {
  if(repeat)throw Error('Repeat pairing regression at '+e.stack.split('\n').find(line=>line.includes('rejoin.mjs')))
  if(isolated)throw Error('Static room regression at '+e.stack.split('\n').find(line=>line.includes('friends.mjs')))
  for(const [i,p] of pages.entries())await shot(p,'failure-'+i).catch(()=>{})
  throw e
} finally {
  results.duration=now()-start
  await writeFile(resolve(dir,'results.json'),JSON.stringify(results,null,2))
  await Promise.all(browsers.map(b=>b.close()))
  await Promise.all([service?.close(),signal?.close(),app.close()])
}
