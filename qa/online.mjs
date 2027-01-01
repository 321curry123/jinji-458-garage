// Real Chrome processes, fresh profiles and an ephemeral loopback service.
// No engine hooks, distance overrides, synthetic finishes or clock changes.
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {createHash,X509Certificate} from 'node:crypto'
import {chromium} from 'playwright-core'
import {PNG} from 'pngjs'
import jsQR from 'jsqr'
import {startServer} from '../room/server.mjs'
import {COLUMNS,HZ,NAMES} from '../site/online/protocol.mjs'
import {LAP} from '../site/course.mjs'
import {nativeChrome} from './native.mjs'
import {temporaryTLS} from './tls.mjs'
import {startPages} from './pages.mjs'
import {drivingTouch} from './touch.mjs'

const what=process.argv[2]||'all'
assert.ok(['all','duel','three','four','solo','isolation','screens','lifecycle','soak','pages','secure','reload','sharing','series','finish'].includes(what))
const dir=resolve('.neon/online-qa',what)
await mkdir(dir,{recursive:true})
const windows='C:/Program Files/Google/Chrome/Application/chrome.exe'
const executablePath=process.env.NEON_CHROME||(process.platform==='win32'?windows:undefined)
const tls=['secure','series'].includes(what)?temporaryTLS():null
const app=what==='pages'||tls?await startPages(tls):await startServer({port:0})
const browsers=[],drivers=[],issues=[],results={scenarios:[],warnings:[]}
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const savedKey='jinji.458.tt.port.1.v46'
const start=Date.now()
const log=(...args)=>console.log(Math.round((Date.now()-start)/1000)+'s',...args)
const equalRows=async p=>p.locator('#raceResult li').evaluateAll(items=>items.map(el=>[...el.children].map(c=>c.textContent)))
const telemetry=p=>p.evaluate(()=>window.testDriver.metrics)
const text=(p,id)=>p.locator('#'+id).textContent()
const visible=async(p,id)=>p.locator('#'+id).waitFor({state:'visible'})
async function shot(p,name) {
  await p.screenshot({path:resolve(dir,name+'.jpg'),type:'jpeg',quality:91,timeout:15000})
}
function observe({wsOnly,columns,key}) {
  // Inspect actual browser packets. Packet loss is injected only into the
  // test's two unreliable channels, without changing machine networking.
  const metrics={opens:0,rtc:{input:0,frame:0,cue:0},ws:{input:0,frame:0,cue:0},
    dropped:0,frames:0,maxMask:0,mask:0,go:[],labels:[],finish:[],holds:0,closures:0,peers:0,workers:0,
    focus:[]}
  document.addEventListener('visibilitychange',()=>metrics.focus.push(document.visibilityState))
  const test=window.testDriver={metrics,lag:0,loss:0}
  // Count Web Audio scheduling calls rather than capturing computer sound.
  // Crossing and the later official result must play one local finish cue.
  metrics.finishSounds=0
  const createVoice=AudioContext.prototype.createOscillator
  let sounding=false
  AudioContext.prototype.createOscillator=function(...args) {
    if(!sounding && /RaceAudio\.finish .*race-audio\.js/.test(new Error().stack)) {
      sounding=true
      metrics.finishSounds++
      metrics.audioState=this.state
      queueMicrotask(()=>{sounding=false})
    }
    return createVoice.apply(this,args)
  }
  metrics.gl={}
  for(const key of ['Texture','Buffer','Program','Framebuffer','Renderbuffer']){
    const proto=WebGL2RenderingContext.prototype,alive=new WeakSet()
    const create=proto['create'+key],dispose=proto['delete'+key]
    metrics.gl[key]=0
    proto['create'+key]=function(...args){
      const result=create.apply(this,args)
      if(result){metrics.gl[key]++;alive.add(result)}
      return result
    }
    proto['delete'+key]=function(obj){
      if(alive.delete(obj))metrics.gl[key]--
      return dispose.call(this,obj)
    }
  }
  const inspect=(kind,msg)=>{
    if(msg.type==='input'){
      metrics[kind].input++
      metrics.mask=msg.mask
      metrics.maxMask|=msg.mask
    }
    if(msg.type==='frame'){
      metrics[kind].frame++
      metrics.frames++
      metrics.tick=msg.tick
      metrics.latest=msg.cars.map(row=>Object.fromEntries(['d','x','vel','mask','ack','auto','charge','cp','completed','finishTime']
        .map(k=>[k,row[columns.indexOf(k)]])))
    }
    if(msg.type==='cue')metrics[kind].cue++
  }
  const original=window.WebSocket
  window.WebSocket=class extends original {
    constructor(...args) {
      super(...args)
      test.socket=this
      this.addEventListener('open',()=>metrics.opens++)
      this.addEventListener('close',()=>metrics.closures++)
      this.addEventListener('message',e=>{
        if(this===test.silent) {
          e.stopImmediatePropagation()
          return
        }
        const m=JSON.parse(e.data)
        if(m.type==='room') {
          metrics.phase=m.phase
          metrics.hold=m.hold
          metrics.seats=m.players.map(s=>!s?'AI':!s.connected?'disconnected':s.away?'away':'here')
          if(m.hold)metrics.holds++
          if(m.phase==='finished'&&metrics.finish.at(-1)?.round!==m.round)
            metrics.finish.push({round:m.round,result:m.result})
        }
      })
    }
    close(...args) {
      // Reproduce a TCP close that never reports completion to the client.
      // The server must retire this socket when the new one resumes its seat.
      if(this===test.silent){metrics.stalledClose=true;return}
      super.close(...args)
    }
    send(payload) {
      const m=JSON.parse(payload)
      if(m.type==='relay')inspect('ws',m.data)
      if(m.type==='cue')inspect('ws',m)
      super.send(payload)
    }
  }
  if(wsOnly)Object.defineProperty(window,'RTCPeerConnection',{value:undefined})
  else {
    const Peer=window.RTCPeerConnection
    window.RTCPeerConnection=class extends Peer {
      constructor(...args) {super(...args);metrics.peers++}
      close(){if(this.signalingState!=='closed')metrics.peers--;super.close()}
    }
    const old=RTCDataChannel.prototype.send
    let n=0
    RTCDataChannel.prototype.send=function(payload) {
      const m=JSON.parse(payload)
      if(test.blockRTC && this.label==='drive')return
      inspect('rtc',m)
      if(this.label==='drive'&&['input','frame'].includes(m.type)) {
        if(test.loss && ++n%test.loss===0){metrics.dropped++;return}
        if(test.lag)return void setTimeout(()=>{if(this.readyState==='open')old.call(this,payload)},test.lag)
      }
      old.call(this,payload)
    }
  }
  const Worker=window.Worker
  window.Worker=class extends Worker {
    constructor(...args){super(...args);metrics.workers++}
    terminate(){if(!this.ended)metrics.workers--;this.ended=true;super.terminate()}
  }
  // All sentinel records live in this newly launched profile.
  localStorage.setItem(key,'81.123')
  localStorage.setItem('jinji.display.mode','smooth')
  document.addEventListener('DOMContentLoaded',()=>{
    const notice=document.getElementById('notice'),kind=document.getElementById('kind')
    const note=document.getElementById('roomRaceNote')
    new MutationObserver(()=>{
      if(note.textContent.includes('真人已完赛'))metrics.aiGrace??=note.textContent
      if(note.textContent.includes('你已冲线') && !note.textContent.includes('4/4') && !metrics.waiting) {
        metrics.waiting=note.textContent
        metrics.waitingLabel=document.getElementById('split').textContent
      }
    }).observe(note,{childList:true})
    let last=''
    new MutationObserver(()=>{
      if(notice.textContent==='GO!'&&last!=='GO!')metrics.go.push(performance.timeOrigin+performance.now())
      last=notice.textContent
      if(kind.textContent && metrics.labels.at(-1)!==kind.textContent)metrics.labels.push(kind.textContent)
    }).observe(notice,{childList:true})
  })
}
async function driver(i,{touch=false,wsOnly=false,native=false}={}) {
  const args=['--enable-gpu','--no-first-run',...(process.platform==='win32'?['--use-angle=d3d11']:[])]
  if(tls) {
    const key=new X509Certificate(tls.cert).publicKey.export({type:'spki',format:'der'})
    args.push('--ignore-certificate-errors-spki-list='+createHash('sha256').update(key).digest('base64'))
  }
  const browser=native?await nativeChrome(dir,executablePath,args):
    await chromium.launch({executablePath,headless:true,args})
  browsers.push(browser)
  const viewport=touch?{width:375,height:790}:{width:1000,height:600}
  const page=native?browser.page:await browser.newPage({viewport,hasTouch:touch,isMobile:touch,deviceScaleFactor:1})
  if(native)await page.setViewportSize(viewport)
  page.setDefaultTimeout(45000)
  results.chrome=browser.version()
  page.on('console',m=>{
    if(m.type()==='error')issues.push([i,m.text().slice(-450)])
    if(m.type()==='warning' && !/preload/.test(m.text()))results.warnings.push([i,m.text().slice(-180)])
  })
  page.on('pageerror',e=>issues.push([i,e.stack?.slice(0,450)]))
  page.on('response',r=>{if(r.status()>=400)issues.push([i,r.status(),new URL(r.url()).pathname])})
  page.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(app.url+'/'))issues.push([i,'Unexpected external resource'])})
  await page.addInitScript(observe,{wsOnly,columns:COLUMNS,key:savedKey})
  drivers[i]=page
  return page
}
async function garage(p,url=app.url+'/') {
  await p.goto(url,{waitUntil:'domcontentloaded'})
  await p.waitForSelector('#challenge:enabled')
  const webgl=await p.evaluate(()=>{
    const gl=document.querySelector('#stage canvas').getContext('webgl2')
    const ext=gl.getExtension('WEBGL_debug_renderer_info')
    return {version:gl.getParameter(gl.VERSION),renderer:ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)}
  })
  assert.match(webgl.version,/WebGL 2/)
  results.webgl=webgl
}
async function create(p,route='port',laps=1) {
  await p.click('#onlinePlay')
  await p.click('#roomCreate')
  await visible(p,'roomGrid')
  if(route!=='port'||laps!==1){
    await p.click('#roomEdit')
    await p.click('[data-track='+route+']')
    while(parseInt(await text(p,'roomLaps'))!==laps)await p.click(parseInt(await text(p,'roomLaps'))<laps?'#roomPlus':'#roomMinus')
    await p.click('#applyRules')
    await p.waitForFunction(n=>document.querySelector('#roomTrack').textContent.includes(n+' 圈'),laps)
  }
  await visible(p,'roomQR')
  assert.equal(await p.isDisabled('#roomStart'),true)
}
async function decode(p) {
  await p.waitForSelector('#zoomQR:enabled')
  const img=PNG.sync.read(await p.locator('#roomQR').screenshot())
  const qr=jsQR(Uint8ClampedArray.from(img.data),img.width,img.height)
  assert.ok(qr?.data.startsWith(app.url+'/#join='))
  log('Decoded QR from screen',img.width,img.height)
  return qr.data
}
async function invite(host,guest,method='qr',touch=false) {
  // A friend's admission must leave the shared invitation valid.
  await visible(host,'inviteCode')
  const old=await text(host,'inviteCode')
  assert.match(old,/^\d{3} \d{3}$/)
  if(method==='qr') {
    await guest.goto(await decode(host),{waitUntil:'domcontentloaded'})
    await guest.waitForFunction(()=>document.querySelector('#promptAction').textContent==='入座')
    assert.ok(await guest.evaluate(()=>!performance.getEntriesByType('resource').some(x=>/garage31|[.]glb/.test(x.name))))
    assert.equal(await host.locator('#roomSeats li:not(.vacant)').count(),1)
    assert.equal(new URL(guest.url()).hash,'')
    if(touch)await guest.tap('#promptAction')
    else await guest.click('#promptAction')
  } else {
    await guest.click('#onlinePlay')
    await guest.fill('#roomCode',old)
  }
  await visible(guest,'roomGrid')
  assert.equal(await text(host,'inviteCode'),old)
}
async function startRound(pages) {
  await Promise.all(pages.map(p=>p.waitForFunction(()=>document.querySelector('#roomReady').textContent==='已自动就绪')))
  await pages[0].waitForSelector('#roomStart:enabled')
  await pages[0].click('#roomStart')
  await Promise.all(pages.map(p=>p.waitForFunction(()=>document.querySelector('#notice').textContent==='3')))
  log('Grid ready',pages.length)
}
async function green(pages) {
  await Promise.all(pages.map(p=>p.waitForFunction(()=>testDriver.metrics.go.length>0)))
  const starts=await Promise.all(pages.map(p=>p.evaluate(()=>testDriver.metrics.go.at(-1))))
  const skew=Math.round(Math.max(...starts)-Math.min(...starts))
  log('Observed GO skew',skew,'ms')
  assert.ok(skew<100,'observed start skew should be below 100 ms on loopback')
  return skew
}
async function flags(pages,seconds,label,finishers=4) {
  const t0=Date.now()
  let next=0,captured=false
  while(!await pages[0].isVisible('#raceResult')) {
    const t=(Date.now()-t0)/1000
    if(t>seconds)throw Error('Race timed out')
    if(t>=next){
      const m=await telemetry(pages[0])
      const laps=await Promise.all(pages.map(p=>text(p,'lap')))
      log('Timing',laps,'metres',m.latest?.map(c=>Math.round(c.d)), 'frame transport',m.rtc.frame,m.ws.frame)
      next+=25
    }
    if(!captured) {
      const waiting=await Promise.all(pages.map(p=>p.evaluate(()=>!!testDriver.metrics.waiting)))
      const i=waiting.indexOf(true)
      if(i>=0){await shot(pages[i],label+'-waiting-'+i);captured=true}
    }
    if(issues.length)throw Error(JSON.stringify(issues.slice(0,2)))
    await wait(600)
  }
  await Promise.all(pages.map(p=>visible(p,'raceResult')))
  const rows=await Promise.all(pages.map(equalRows))
  const states=await Promise.all(pages.map(telemetry))
  assert.equal(rows[0].length,4)
  // Capture the settled panel, not its transparent opening animation.
  await Promise.all(pages.map(p=>p.locator('#victory .finishPanel').evaluate(
    el=>Promise.all(el.getAnimations().filter(a=>a.effect.getTiming().iterations===1).map(a=>a.finished)))))
  for(let i=0;i<pages.length;i++) {
    assert.deepEqual(rows[i],rows[0])
    assert.equal(states[i].finish.length,1)
    assert.equal(states[i].finishSounds,1,'one Web Audio finish cue per driver')
    assert.equal(states[i].audioState,'running')
    assert.deepEqual(states[i].finish[0],states[0].finish[0])
    if(states[i].waiting) {
      assert.equal(states[i].waitingLabel,'FINISH')
      assert.ok(states[i].waiting.includes(rows[0].find(row=>row[1].startsWith('车手 '+NAMES[i]))[2]))
    }
    assert.equal(await pages[i].evaluate(k=>localStorage.getItem(k),savedKey),'81.123')
    assert.equal(await pages[i].locator('#raceResult li.you').count(),1)
    await shot(pages[i],label+'-finish-'+i)
  }
  assert.ok(states[0].finish[0].result.every((r,i)=>i<finishers?r.time>0:r.time===null))
  if(label!=='three')assert.ok(states.some(s=>s.waiting),'first human did not see the waiting screen')
  log('Identical results',rows[0])
  return {rows:rows[0],states}
}
async function endRoom(host,guests) {
  if(await host.isVisible('#raceResult'))await host.click('#lobby37')
  else if(await host.isVisible('#race')) {
    await host.click('#hold')
    await host.click('#back')
  } else await host.click('#roomClose')
  await host.click('#leaveNow')
  for(const p of guests) {
    await visible(p,'roomPrompt')
    assert.match(await text(p,'promptText'),/房主/)
    await p.click('#roomClose')
  }
  for(const p of [host,...guests]) {
    await p.waitForFunction(()=>!testDriver.metrics.peers&&!testDriver.metrics.workers)
    assert.equal(await p.isVisible('#race'),false)
  }
}
async function duel() {
  const a=await driver(0), b=await driver(1,{touch:true}),pages=[a,b]
  await garage(a)
  await create(a)
  await shot(a,'duel-create')
  await invite(a,b,'qr',true)
  await b.setViewportSize({width:844,height:390})
  await Promise.all(pages.map(p=>p.waitForFunction(()=>document.querySelector('#roomPing').textContent.includes('WebRTC'))))
  log('Room paths',await text(a,'roomPing'),await text(b,'roomPing'))
  await startRound(pages)
  await Promise.all([a.keyboard.down('ArrowUp'),b.keyboard.down('w'),b.keyboard.down('Shift')])
  await Promise.all(pages.map((p,i)=>shot(p,'duel-countdown-'+i)))
  const skew=await green(pages)
  await wait(2150)
  await b.keyboard.up('Shift')
  assert.ok(+await text(b,'speed')>+await text(a,'speed'))
  assert.ok(parseInt(await text(b,'charge'))<75)
  await a.keyboard.down('ArrowRight')
  await wait(330)
  await a.keyboard.up('ArrowRight')
  await wait(1100)
  await Promise.all(pages.map((p,i)=>shot(p,'duel-driving-'+i)))
  await b.keyboard.press('c')
  await b.keyboard.press('c')
  assert.ok(await b.isVisible('#cockpit'))
  assert.ok(!await a.isVisible('#cockpit'))
  await shot(b,'duel-pov')
  await b.keyboard.press('c')
  const result=await flags(pages,165,'duel')
  assert.ok(result.states[0].rtc.frame>500)
  assert.ok(result.states[1].rtc.input>500)
  assert.equal(result.states[0].finish[0].result.filter(c=>c.assisted).length,0)
  await a.keyboard.up('ArrowUp')
  await b.keyboard.up('w')
  await Promise.all(pages.map(p=>p.click('#again37')))
  await Promise.all(pages.map(p=>visible(p,'roomReady')))
  await startRound(pages)
  await wait(4700)
  for(const p of pages)assert.equal(+await text(p,'speed'),0)
  await endRoom(a,[b])
  results.scenarios.push({case:'duel',skew,...result})
}
// A straight run on the lake puts both players ahead of casual AI. The
// relay lets us compare the last authoritative tick with the crossing time.
async function finishGrace() {
  const a=await driver(0),b=await driver(1,{wsOnly:true}),pages=[a,b]
  await garage(a)
  await create(a)
  await a.click('#roomEdit')
  await a.click('[data-track=lake]')
  await a.click('[data-level=casual]')
  await a.click('#applyRules')
  await a.waitForFunction(()=>document.querySelector('#raceRules').textContent.includes('休闲'))
  await invite(a,b)
  await startRound(pages)
  await retryDrive(pages)
  const skew=await green(pages)
  const report=await flags(pages,200,'finish',2)
  await Promise.all(pages.map(p=>p.keyboard.up('w')))
  const {states,rows}=report
  const order=states[0].finish[0].result
  assert.deepEqual(order.slice(0,2).map(r=>r.slot).sort(),[0,1])
  assert.ok(order[2].metres>=order[3].metres && order[2].metres<LAP && order[3].metres>0)
  for(const i of [2,3])assert.equal(rows[i][2],'还剩 '+Math.ceil(LAP-order[i].metres)+' m')
  for(const state of states)assert.match(state.aiGrace,/真人已完赛.*[1-3] s 后结算/)
  const ticks=states[0].tick-Math.ceil(order[1].time*HZ)
  assert.equal(ticks,2.5*HZ,'AI grace must end 2.5 s after the last human crossing tick')
  await endRoom(a,[b])
  results.scenarios.push({case:'finish',skew,ticks,...report})
  log('Both humans finished, AI ranked by distance after',ticks,'ticks')
}
async function touchDrive(p) {
  const cdp=await p.context().newCDPSession(p)
  const {gas,brake,center,left,right,touch,axis}=await drivingTouch(p,cdp)
  await touch('touchStart',gas)
  await touch('touchStart',gas,center)
  await touch('touchMove',gas,right)
  await axis(100)
  await p.waitForFunction(()=>testDriver.metrics.mask===9)
  await wait(360)
  await shot(p,'touch-gas-right')
  await touch('touchMove',brake,left)
  await axis(-100)
  await p.waitForFunction(()=>testDriver.metrics.mask===6)
  await shot(p,'touch-brake-left')
  await touch('touchEnd')
  await axis(0)
  await p.waitForFunction(()=>testDriver.metrics.mask===0)
  assert.equal(await p.locator('[data-btn].on').count(),0)
  await cdp.detach()
}
async function interrupt(p) {
  const m=await telemetry(p)
  await p.evaluate(()=>testDriver.socket.close(4001,'local QA'))
  await p.waitForFunction(n=>testDriver.metrics.opens>n && testDriver.socket.readyState===1,m.opens)
  await p.waitForFunction(()=>testDriver.metrics.phase==='race')
  await wait(1300)
}
async function retryDrive(pages) {
  await Promise.all(pages.map(async p=>{
    await p.keyboard.up('w')
    await p.keyboard.down('w')
  }))
}
async function pack(n) {
  const pages=await Promise.all(Array.from({length:n},(_,i)=>driver(i,{touch:i===1,wsOnly:i===n-1})))
  const [a,b,c,d]=pages
  const label=n===4?'four':'three'
  await Promise.all(pages.map(p=>garage(p)))
  await create(a,n===4?'lake':'port',n===4?2:1)
  for(const guest of pages.slice(1))await invite(a,guest,'code')
  if(n===4)assert.equal(await a.locator('#roomSeats li.vacant').count(),0)
  await b.setViewportSize({width:844,height:390})
  await b.waitForFunction(()=>document.querySelector('#roomPing').textContent.includes('WebRTC'))
  assert.match(await text(pages.at(-1),'roomPing'),/WS/)
  await a.waitForFunction(()=>['WebRTC','WS'].every(path=>document.querySelector('#roomPing').textContent.includes(path)))
  log('Lobby',await text(a,'raceRules'),await text(a,'roomPing'))
  await shot(a,label+'-room')
  await startRound(pages)
  await Promise.all(pages.filter(p=>p!==b).map(p=>p.keyboard.down('w')))
  await Promise.all(pages.map((p,i)=>shot(p,label+'-start-'+i)))
  const skew=await green(pages)
  await touchDrive(b)
  await b.keyboard.down('w')
  await b.keyboard.down('Shift')
  await wait(1750)
  await b.keyboard.up('Shift')
  for(const p of pages)assert.ok(+await text(p,'speed')>10)
  assert.equal((await telemetry(a)).latest.filter(c=>c.auto).length,4-n)
  if(n===3) {
    // Both directions, 5% deterministic loss and 65 ms extra one-way delay.
    for(const p of [a,b])await p.evaluate(()=>{testDriver.lag=65;testDriver.loss=20})
    await wait(3300)
    await b.keyboard.up('w')
    await a.waitForFunction(()=>testDriver.metrics.latest[1].mask===0)
    assert.ok((await telemetry(b)).dropped>1)
    await b.keyboard.down('w')
    await b.tap('#hold')
    await a.waitForFunction(()=>testDriver.metrics.latest[1].auto===1)
    await shot(b,'three-menu')
    await b.tap('#resume')
    await a.waitForFunction(()=>testDriver.metrics.latest[1].auto===0)
    await retryDrive([b])
    await interrupt(b)
    assert.equal((await telemetry(b)).mask,0)
    await retryDrive([b])
    await a.waitForFunction(()=>testDriver.metrics.latest[1].mask===1)
    log('Guest reconnected')
    await interrupt(a)
    assert.ok((await telemetry(b)).holds>0)
    await retryDrive(pages)
    await a.waitForFunction(()=>testDriver.metrics.latest.slice(0,3).every(c=>c.mask===1))
    log('Host reconnected')
  } else {
    await d.keyboard.down('Shift')
    await c.keyboard.down('a')
    await wait(240)
    await c.keyboard.up('a')
    await wait(860)
    await d.keyboard.up('Shift')
    assert.ok((await telemetry(a)).latest[3].charge<.9)
    await c.keyboard.press('m')
    await d.keyboard.press('c')
  }
  await Promise.all(pages.map((p,i)=>shot(p,label+'-race-'+i)))
  const result=await flags(pages,n===4?410:170,label)
  assert.ok(result.states[0].ws.frame>500)
  assert.ok(result.states.at(-1).ws.input>500)
  assert.ok(result.states[1].rtc.input>500)
  if(n===4)assert.ok(result.states.every(m=>m.labels.some(s=>s.includes('2 / 2'))))
  if(n===3)assert.ok(result.states[0].finish[0].result.find(c=>c.slot===1).assisted)
  if(n===3)assert.ok(result.states[0].dropped>1 && result.states[1].dropped>1)
  await endRoom(a,pages.slice(1))
  results.scenarios.push({case:label,skew,...result})
}
async function sharing(){
  const a=await driver(0,{native:true,touch:true}),b=await driver(1,{touch:true})
  await Promise.all([garage(a),garage(b)])
  await create(a)
  await a.waitForFunction(()=>document.querySelector('#roomReady').textContent==='已自动就绪')
  const code=await text(a,'inviteCode')
  // Exercise Chrome's visibility events, without opening a share sheet or
  // sending an actual message. A second player can join in the meantime.
  const other=await a.context().newPage()
  let hidden
  try {
    await other.bringToFront()
    await a.waitForFunction(()=>document.hidden,null,{polling:100})
    hidden=Date.now()
    await b.tap('#onlinePlay')
    await b.fill('#roomCode',code)
    await visible(b,'roomGrid')
    await b.waitForFunction(()=>testDriver.metrics.hold)
    await shot(b,'joined-while-away')
    log('Host tab hidden, guest seated. Testing a 115 second share window.')
    await wait(Math.max(0,115000-(Date.now()-hidden)))
    assert.ok((await telemetry(b)).hold)
  } finally {
    await a.bringToFront()
    await other.close()
  }
  const awayMs=Date.now()-hidden
  await a.waitForSelector('#roomStart:enabled')
  assert.equal(code,await text(a,'inviteCode'))
  assert.deepEqual((await telemetry(b)).seats,['here','here','AI','AI'])
  await shot(a,'returned-from-sharing')
  await endRoom(a,[b])
  results.scenarios.push({case:'sharing',awayMs})
}
async function reloadRace() {
  const a=await driver(0,{touch:true}),b=await driver(1),pair=[a,b]
  await Promise.all(pair.map(p=>garage(p)))
  await create(a)
  const code=await text(a,'inviteCode')
  await invite(a,b,'code')
  await a.waitForSelector('#roomStart:enabled')
  const times=[]
  async function refresh(p,label) {
    const t=Date.now()
    await p.reload({waitUntil:'domcontentloaded'})
    if(label==='lobby') {
      await a.waitForSelector('#roomStart:enabled')
      assert.equal(await text(a,'inviteCode'),code)
      assert.equal(await a.locator('#roomSeats li:not(.vacant)').count(),2)
    } else {
      await visible(p,'race')
      await a.waitForFunction(()=>testDriver.metrics.latest?.[0].d>1 && !testDriver.metrics.hold &&
        testDriver.metrics.latest[1].auto===0)
      await b.waitForFunction(()=>!testDriver.metrics.hold)
      await retryDrive(pair)
      await a.waitForFunction(()=>testDriver.metrics.latest.slice(0,2).every(c=>c.mask===1))
    }
    times.push({label,ms:Date.now()-t})
    log('Reloaded',times.at(-1))
  }
  await refresh(a,'lobby')
  await a.setViewportSize({width:844,height:390})
  await startRound(pair)
  await retryDrive(pair)
  const skew=await green(pair)
  await a.waitForFunction(()=>testDriver.metrics.latest[1].d>200)
  await refresh(b,'guest')
  await a.waitForFunction(()=>testDriver.metrics.latest[0].d>800)
  await a.keyboard.down('Shift')
  await wait(1100)
  await a.keyboard.up('Shift')
  const before=(await telemetry(a)).latest
  await refresh(a,'host')
  const after=(await telemetry(a)).latest
  for(let i=0;i<4;i++)assert.ok(after[i].d>=before[i].d && after[i].d<before[i].d+95,'Resume must keep progress')
  assert.ok(after[0].charge<1)
  assert.ok((await telemetry(b)).holds>0)
  await shot(a,'host-restored')
  await shot(b,'guest-restored')
  const result=await flags(pair,165,'reload')
  await Promise.all(pair.map(p=>p.keyboard.up('w')))
  await b.reload({waitUntil:'domcontentloaded'})
  await b.waitForFunction(()=>document.querySelector('#promptTitle').textContent==='本局成绩')
  await shot(b,'restored-results')
  await b.click('#roomScores')
  assert.equal(await text(b,'teamRounds'),'已赛 1 局')
  await shot(b,'restored-scores')
  await b.click('#backFromScores')
  await b.click('#promptAction')
  await a.click('#again37')
  await a.waitForSelector('#roomStart:enabled')
  assert.equal(await text(a,'inviteCode'),code)
  await a.click('#roomEdit')
  await a.click('[data-track=lake]')
  await a.click('#applyRules')
  await b.waitForFunction(()=>document.querySelector('#roomTrack').textContent.includes('金鸡湖'))
  await startRound(pair)
  await endRoom(a,[b])
  results.scenarios.push({case:'reload',times,skew,before,after,...result})
}
async function lifecycle() {
  const a=await driver(0,{native:true}), b=await driver(1,{native:true}),pages=[a,b]
  await Promise.all(pages.map(p=>garage(p)))
  await create(a)
  await a.click('#roomApproval')
  const code=await text(a,'inviteCode')
  await b.click('#onlinePlay')
  await b.fill('#roomCode',code)
  await visible(a,'denySeat')
  await a.click('#denySeat')
  await b.waitForFunction(()=>document.querySelector('#promptText').textContent.includes('未接受'))
  await b.click('#roomClose')
  assert.equal(code,await text(a,'inviteCode'))
  await a.click('#roomApproval')
  await invite(a,b,'code')
  await b.setViewportSize({width:844,height:390})
  await b.waitForFunction(()=>document.querySelector('#roomPing').textContent.includes('WebRTC'))
  await startRound(pages)
  await retryDrive(pages)
  await green(pages)
  await a.waitForFunction(()=>testDriver.metrics.latest[1].vel>6)
  const switchTab=async(p,verify)=>{
    const prior=await telemetry(p)
    const other=await p.context().newPage()
    try {
      await other.bringToFront()
      await verify()
    } finally {
      await p.bringToFront()
      await other.close()
    }
    await p.waitForFunction(()=>testDriver.metrics.focus.at(-1)==='visible',undefined,{timeout:5000})
    const after=await telemetry(p)
    assert.deepEqual(after.focus.slice(prior.focus.length),['hidden','visible'])
    assert.equal(after.opens,prior.opens)
  }
  await switchTab(b,async()=>{
    await a.waitForFunction(()=>testDriver.metrics.latest[1].auto===1,undefined,{timeout:4000})
    log('Chrome guest background, AI took over')
    await shot(a,'guest-background')
  })
  await a.waitForFunction(()=>testDriver.metrics.latest[1].auto===0 && testDriver.metrics.latest[1].mask===0)
  await retryDrive([b])
  await a.waitForFunction(()=>testDriver.metrics.latest[1].mask===1)
  await switchTab(a,async()=>{
    await b.waitForFunction(()=>testDriver.metrics.hold,undefined,{timeout:4000})
    await wait(200)
    const before=await text(b,'lap')
    await wait(1000)
    assert.equal(await text(b,'lap'),before)
    await shot(b,'host-background')
    log('Chrome host background, shared clock held at',before)
  })
  await b.waitForFunction(()=>!testDriver.metrics.hold)
  await a.waitForFunction(()=>testDriver.metrics.latest.slice(0,2).every(c=>!c.auto&&!c.mask))
  await retryDrive(pages)
  await a.waitForFunction(()=>testDriver.metrics.latest.slice(0,2).every(c=>c.mask===1))
  await a.evaluate(()=>{testDriver.blockRTC=true})
  const before=await telemetry(a)
  await a.waitForFunction(n=>testDriver.metrics.ws.frame>=n+10,before.ws.frame,{timeout:8000})
  await b.keyboard.up('w')
  await a.waitForFunction(()=>testDriver.metrics.latest[1].mask===0)
  await a.evaluate(()=>{testDriver.blockRTC=false})
  await a.waitForFunction(n=>testDriver.metrics.rtc.frame>=n+10,before.rtc.frame,{timeout:6000})
  await b.keyboard.down('w')
  await a.waitForFunction(()=>testDriver.metrics.latest[1].mask===1)
  log('Live RTC to WS and back')
  const old=await telemetry(b)
  await b.evaluate(()=>{testDriver.silent=testDriver.socket})
  await b.waitForFunction(n=>testDriver.metrics.stalledClose && testDriver.metrics.opens>n &&
    testDriver.metrics.closures>=n,old.opens,{timeout:12000})
  await a.waitForFunction(()=>testDriver.metrics.latest[1].mask===0 && !testDriver.metrics.latest[1].auto)
  await retryDrive([b])
  await a.waitForFunction(()=>testDriver.metrics.latest[1].mask===1)
  log('Lost heartbeat resumed on a new socket despite a stalled close')
  await b.click('#hold')
  await b.click('#back')
  await a.waitForFunction(()=>testDriver.metrics.seats[1]==='AI')
  await a.keyboard.up('w')
  await a.click('#hold')
  await a.click('#back')
  for(const p of pages)await p.waitForFunction(()=>!testDriver.metrics.workers&&!testDriver.metrics.peers&&!document.body.classList.contains('driving'))
  results.scenarios.push({case:'lifecycle',states:await Promise.all(pages.map(telemetry))})
}
async function screens() {
  const p=await driver(0,{touch:true})
  await garage(p)
  const sizes=[[320,568],[375,667],[375,790],[430,932],[568,320],[667,375],[812,375],[844,390],[1024,768],[1280,720]]
  const inspect=()=>p.evaluate(()=>{
    const d=document.getElementById('onlineRoom')
    const overflow=[...d.querySelectorAll('button,input,canvas')].filter(b=>{
      const r=b.getBoundingClientRect(),box=d.getBoundingClientRect()
      return r.width && (r.left<box.left-1 || r.right>box.right+1)
    }).map(b=>b.id||b.textContent)
    const clips=[...d.querySelectorAll('#roomCreate,#roomCode,#roomReady,#roomStart')].filter(b=>{
      const r=b.getBoundingClientRect(),box=d.getBoundingClientRect()
      return r.width && (r.top<box.top || r.bottom>box.bottom)
    }).map(b=>b.id||b.textContent)
    return {x:d.scrollWidth-d.clientWidth,y:d.scrollHeight-d.clientHeight,overflow,clips}
  })
  const data=[]
  for(const [width,height] of sizes) {
    const size=width+'x'+height
    await p.setViewportSize({width,height})
    await wait(250)
    await shot(p,size+'-showroom')
    await p.tap('#onlinePlay')
    await visible(p,'roomCreate')
    await shot(p,size+'-setup')
    const setup=await inspect()
    await p.tap('#roomCreate')
    await visible(p,'roomQR')
    await shot(p,size+'-qr')
    const lobby=await inspect()
    const target=await decode(p)
    await p.tap('#renewInvite')
    await wait(230)
    assert.notEqual(await decode(p),target)
    await p.tap('#roomClose')
    await p.tap('#challenge')
    await p.locator('#modes[open]').waitFor()
    await shot(p,size+'-modes')
    const buttons=await p.locator('#modeOnline,#driverPick button').evaluateAll(items=>items.map(el=>{
      const r=el.getBoundingClientRect()
      const over=el.scrollWidth>el.clientWidth+1||r.left<0||r.right>innerWidth
      const hit=el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))
      const key=el.id||('driver' in el.dataset?'driver:'+el.dataset.driver:'step:'+el.dataset.step)
      return {key,label:el.getAttribute('aria-label')||el.innerText,over,hit}
    }))
    // The current picker includes two visible arrows in addition to five
    // cars. Verify every button, including the online launcher, at this size.
    assert.deepEqual(buttons.map(b=>b.key).sort(),
      ['driver:0','driver:1','driver:2','driver:3','driver:4','modeOnline','step:-1','step:1'],size)
    assert.ok(buttons.every(b=>!b.over&&b.hit),size+' '+JSON.stringify(buttons))
    await p.tap('#modeOnline')
    await p.tap('#roomClose')
    await p.tap('#cancelModes')
    log(size,{setup,lobby})
    data.push({size,setup,lobby,buttons})
  }
  results.scenarios.push({case:'screens',data})
  for(const {size,setup,lobby} of data) {
    assert.ok(setup.x<=1 && lobby.x<=1,size+' clips horizontally')
    assert.ok(setup.y<=1 && lobby.y<=1,size+' needs vertical scrolling')
    assert.deepEqual([...setup.overflow,...lobby.overflow,...setup.clips,...lobby.clips],[],size)
  }
  // A real desktop scrollbar changes the available width at the showroom's
  // compact breakpoint. Check all four corners as well as the centre.
  const desktop=await driver(1,{native:true})
  await garage(desktop)
  const desktopSizes=[[961,541],[1000,600],[1024,640],[1280,720],[1440,900]]
  for(const [width,height] of desktopSizes) {
    await desktop.setViewportSize({width,height})
    await wait(300)
    const hits=await desktop.evaluate(()=>{
      const b=document.getElementById('onlinePlay')
      const r=b.getBoundingClientRect()
      return [[.5,.5],[.1,.4],[.9,.4],[.1,.6],[.9,.6]].every(([x,y])=>
        b.contains(document.elementFromPoint(r.left+r.width*x,r.top+r.height*y)))
    })
    await shot(desktop,'desktop-'+width+'x'+height)
    assert.ok(hits,width+'x'+height+' covered QR launcher')
    await desktop.click('#onlinePlay')
    await desktop.click('#roomClose')
  }
  results.scenarios.at(-1).desktopSizes=desktopSizes
}
async function solo() {
  const p=await driver(0)
  await garage(p)
  await p.click('#qualityGarage')
  await p.click('[name=renderMode][value=high]+span')
  await p.click('#qualityClose')
  await p.click('#challenge')
  await p.locator('#modes[open]').waitFor()
  assert.equal(await p.getAttribute('#modes','data-choice'),'race')
  // The dialog itself also has data-route. Click only the track button.
  await p.click('button[data-route=lake]')
  assert.equal(await p.getAttribute('#modes','data-choice'),'race')
  await p.click('#goRace')
  await p.waitForFunction(()=>document.querySelector('#notice').textContent==='3')
  await p.keyboard.down('w')
  await shot(p,'solo-v67-grid')
  await p.waitForFunction(()=>+document.querySelector('#speed').textContent>=35)
  await p.keyboard.down('Shift')
  await wait(550)
  await p.keyboard.up('Shift')
  await shot(p,'solo-v67-drive')
  await p.keyboard.up('w')
  assert.ok(parseInt(await text(p,'charge'))<100)
  assert.match(await text(p,'kind'),/四车竞速/)
  await p.click('#hold')
  const clock=await text(p,'lap')
  await p.click('#qualityMenu')
  await p.click('[name=renderMode][value=smooth]+span')
  await p.click('#qualityClose')
  assert.equal(await text(p,'lap'),clock)
  await p.click('#retry')
  await p.waitForFunction(()=>document.querySelector('#notice').textContent==='3')
  await p.click('#hold')
  await p.click('#back')
  assert.ok(!await p.isVisible('#race'))
  const assets=await p.evaluate(()=>performance.getEntriesByType('resource').map(r=>r.name.split('/').at(-1)))
  for(const key of ['gantry.mjs?v=107','street-reflection.mjs?v=67','race.js?v=114','drive-controls.mjs?v=105'])assert.ok(assets.includes(key),key)
  assert.equal((await telemetry(p)).opens,0)
  assert.equal((await telemetry(p)).workers,0)
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),savedKey),'81.123')
  results.scenarios.push({case:'solo',paused:clock,opens:0})
  log('Solo V67 four-car race, launch, nitro, pause, quality, retry, return OK')
}
async function isolation() {
  const a=await driver(0), b=await driver(1,{touch:true}),pages=[a,b]
  await b.addInitScript(key=>{
    localStorage.setItem('jinji.tuning.v2.0',JSON.stringify({manual:true,nitro:false}))
    localStorage.setItem('jinji.race.route','port')
    localStorage.setItem('jinji.race.laps','1')
    localStorage.setItem('jinji.race.difficulty','master')
    localStorage.setItem(key+'.custom','85.55')
    localStorage.setItem(key+'.custom.cp','[21,44,62,85.55]')
  },savedKey)
  const records=p=>p.evaluate(()=>Object.fromEntries(Object.entries(localStorage)
    .filter(([k])=>/^jinji\.(458\.|tuning\.|race\.(route|laps|difficulty))/.test(k))))
  await Promise.all(pages.map(p=>garage(p)))
  await a.click('button[data-car="2"]')
  await a.waitForSelector('button[data-car="2"][aria-pressed=true]')
  await a.waitForSelector('#challenge:enabled')
  const before=await Promise.all(pages.map(records))
  await a.click('#challenge')
  await a.click('#modeOnline')
  await a.click('#roomCreate')
  await a.click('#roomEdit')
  await a.click('[data-track=lake]')
  await a.click('[data-level=expert]')
  await a.click('#roomPlus')
  await a.click('#applyRules')
  await visible(a,'roomQR')
  await invite(a,b,'code')
  assert.match(await text(b,'roomTrack'),/金鸡湖.*2 圈/)
  assert.match(await text(a,'raceRules'),/高手/)
  await startRound(pages)
  await retryDrive(pages)
  await green(pages)
  await a.waitForFunction(()=>testDriver.metrics.latest[1].vel>7)
  for(const p of pages) {
    assert.ok(!await p.isVisible('#shifts') && await p.isVisible('#nitro'))
    assert.ok((await text(p,'kind')).includes('1 / 2'))
  }
  await shot(a,'isolation-458')
  await shot(b,'isolation-portrait')
  await a.keyboard.up('w')
  await b.keyboard.up('w')
  await endRoom(a,[b])
  assert.deepEqual(await Promise.all(pages.map(records)),before)
  assert.equal(await a.getAttribute('button[data-car="2"]','aria-pressed'),'true')
  await shot(a,'isolation-return-car')
  await b.tap('#challenge')
  await b.tap('[data-mode=time]')
  // The current showroom initially selects the RX-7. The seeded record
  // and saved manual tune belong to the 458.
  await b.tap('#driverPick button[data-driver="0"]')
  assert.equal(await b.getAttribute('#modes','data-route'),'port')
  assert.equal(await b.getAttribute('#modes','data-laps'),'1')
  assert.equal(await b.getAttribute('#modes','data-difficulty'),'master')
  await b.tap('#goRace')
  await b.waitForFunction(()=>document.querySelector('#notice').textContent==='3')
  assert.ok(await b.isVisible('#shifts') && !await b.isVisible('#nitro'))
  assert.match(await text(b,'rankText'),/01:25\.55/)
  await wait(500)
  await shot(b,'isolation-return-pb')
  await b.tap('#hold')
  await b.tap('#back')
  assert.deepEqual(await Promise.all(pages.map(records)),before)
  results.scenarios.push({case:'isolation',preserved:true})
  log('Garage model, stock online setup, prior manual tune, route, level, splits and PB restored')
}
async function pages() {
  const p=await driver(0)
  const requests=new Set(),sockets=[],drives=[]
  p.on('request',r=>{if(r.url().startsWith(app.url+'/'))requests.add(r.url().slice(app.url.length+1))})
  p.on('websocket',ws=>sockets.push(ws.url()))
  await garage(p)
  assert.equal(await p.getAttribute('meta[name=neon-room]','content'),'')
  await p.waitForSelector('button[data-car="4"][aria-pressed=true]')
  assert.ok(![...requests].some(path=>/^online\/.*\.mjs/.test(path)))
  await shot(p,'pages-garage')
  await p.click('#onlinePlay')
  await visible(p,'roomSetup')
  assert.ok(await p.isVisible('#roomCreate'))
  assert.match(await text(p,'roomNote'),/同一 Wi-Fi/)
  assert.ok(!await p.isVisible('#moreRaces'))
  assert.ok(![...requests].some(path=>/online\/(?:face|direct|vendor\/peerjs)/.test(path)))
  await shot(p,'pages-setup')
  await p.click('#faceOpen')
  await visible(p,'faceHome')
  assert.ok(await p.isVisible('#faceHost')&&await p.isVisible('#faceJoin'))
  assert.ok(![...requests].some(path=>/online\/(?:direct|vendor\/peerjs)/.test(path)))
  await p.click('#faceOpen')
  await visible(p,'roomSetup')
  for(const [width,height] of [[320,568],[390,844],[568,320]]) {
    await p.setViewportSize({width,height})
    const overflow=await p.locator('#onlineRoom').evaluate(el=>el.scrollWidth-el.clientWidth)
    assert.ok(overflow<=1,'Static guidance clips at '+width+'×'+height)
    assert.ok(await p.locator('#roomClose').evaluate(el=>
      el.getBoundingClientRect().bottom<=el.closest('dialog').getBoundingClientRect().bottom),
      'Return button is below the fold at '+width+'×'+height)
    await shot(p,'pages-guide-'+width)
  }
  await p.setViewportSize({width:1000,height:600})
  await p.click('#roomClose')
  // A malformed link must never open a socket or leave a token in history.
  await p.goto(app.url+'/#join='+'A'.repeat(22))
  await visible(p,'roomSetup')
  assert.equal(new URL(p.url()).hash,'')
  await p.click('#roomClose')
  await p.click('#qualityGarage')
  await p.click('[name=renderMode][value=high]+span')
  await p.click('#qualityClose')
  async function drive(id,route,mode,label,model) {
    await p.click('#challenge')
    await p.waitForSelector('#modes[open]')
    if(!drives.length) {
      await p.click('#modeOnline')
      await visible(p,'roomSetup')
      await p.click('#roomClose')
      assert.ok(await p.isVisible('#modes'))
    }
    await p.click('#driverPick button[data-driver="'+id+'"]')
    if(mode!=='race')await p.click('[data-mode='+mode+']')
    if(mode!=='drift')await p.click('button[data-route='+route+']')
    await p.click('#goRace')
    await visible(p,'race')
    assert.equal(await p.getAttribute('#race','aria-label'),label)
    assert.ok((await text(p,'kind')).length>0)
    const subtitle=await p.locator('#race .sheet small').textContent()
    assert.ok(subtitle.includes(model),subtitle)
    await p.keyboard.down('w')
    await p.waitForFunction(()=>+document.querySelector('#speed').textContent>38)
    const speed=Number(await text(p,'speed'))
    await shot(p,'pages-'+route+'-'+mode)
    await p.keyboard.up('w')
    await p.click('#hold')
    await p.click('#back')
    await p.waitForSelector('#race',{state:'hidden'})
    assert.equal(await p.getAttribute('button[data-car="'+id+'"]','aria-pressed'),'true')
    drives.push({id,route,model,label,speed})
    log('Pages',label,model,speed)
  }
  await drive(4,'lake','race','金鸡湖 · 四车竞速','RX-7 FD')
  await p.click('#scene-next')
  await p.waitForSelector('#scene-menu[data-scene="1"]')
  await drive(1,'central','race','中环夜赛 · 四车竞速','SF90 SPIDER')
  await drive(3,'crossing','time','维港穿越 · 计时挑战','URUS SE')
  await drive(2,'pier','drift','中环码头 · 漂移挑战','HURACÁN')
  await drive(0,'crossing','free','维港穿越 · 自由驾驶','458 ITALIA')
  await p.click('#scene-next')
  await p.waitForSelector('#scene-menu[data-scene="2"]')
  await drive(0,'xuhui','free','徐汇滨江·滨江蓝调 · 自由驾驶','458 ITALIA')
  await p.click('#scene-next')
  await p.waitForSelector('#scene-menu[data-scene="0"]')
  await drive(0,'port','time','星港码头 · 计时挑战','458 ITALIA')
  for(const path of ['garage31.js?v=114','friends.js?v=115','online/lobby.mjs?v=115','online/face.mjs?v=115',
    'compact.mjs?v=105','hk-city.mjs?v=77','west-bund.mjs?v=107','race.js?v=114','gantry.mjs?v=107','street-reflection.mjs?v=67','vehicle-finish.mjs?v=77','traffic.mjs?v=78',
    'rx7.glb?v=77','spider.glb?v=77','urus.glb?v=77','huracan.glb','italia30.glb'])assert.ok(requests.has(path),path)
  assert.deepEqual(sockets,[])
  assert.equal((await telemetry(p)).workers,0)
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),savedKey),'81.123')
  results.scenarios.push({case:'pages',drives,requests:[...requests],sockets})
  log('Pages subpath, five cars, three regions, both connection options and no sockets OK')
}
// Use two distinct ephemeral HTTPS origins. Give each isolated browser
// the site's real index with only the deployment meta tag populated.
async function secure() {
  const signal=await startServer({tls,port:0,gameOrigin:app.origin,hosted:true})
  try {
    const a=await driver(0),b=await driver(1,{wsOnly:true}),pages=[a,b]
    const expected=signal.url.replace('https:','wss:')+'/room'
    const sockets=[]
    for(const p of pages)p.on('websocket',ws=>sockets.push(ws.url()))
    app.configure(signal.url)
    await garage(a)
    await create(a)
    app.configure(expected)
    await invite(a,b)
    assert.deepEqual(sockets,[expected,expected,expected])
    await startRound(pages)
    await retryDrive(pages)
    const skew=await green(pages)
    await a.waitForFunction(()=>testDriver.metrics.latest[1].vel>12)
    assert.ok((await telemetry(a)).ws.frame>60)
    assert.ok((await telemetry(b)).ws.input>40)
    await shot(b,'secure-wss-driving')
    for(const p of pages)await p.keyboard.up('w')
    await endRoom(a,[b])
    results.scenarios.push({case:'secure',skew,states:await Promise.all(pages.map(telemetry))})
    log('Separate HTTPS game and WSS room origins, QR, admission, countdown and driving OK')
  } finally {await signal.close()}
}
// Four complete rounds in one unchanged team. Both simulated phones hold
// their own touch pedal in a real Chrome document, via separate HTTPS/WSS.
async function series() {
  const signal=await startServer({tls,port:0,gameOrigin:app.origin,hosted:true})
  try {
    app.configure(signal.url.replace('https:','wss:')+'/room')
    const a=await driver(0,{touch:true}),b=await driver(1,{touch:true,wsOnly:true})
    const pages=[a,b]
    await garage(a)
    await create(a)
    const code=await text(a,'inviteCode')
    await invite(a,b,'qr',true)
    await Promise.all(pages.map(p=>p.setViewportSize({width:844,height:390})))
    const touch=await Promise.all(pages.map(p=>p.context().newCDPSession(p)))
    const scores=[0,0],rounds=[]
    async function gas(i) {
      const pedal=pages[i].locator('[data-btn=gas]')
      const r=await pedal.boundingBox()
      assert.ok(r)
      await touch[i].send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{id:1,x:r.x+r.width/2,y:r.y+r.height/2}]})
      await pages[i].waitForSelector('[data-btn=gas].on')
    }
    for(let round=1;round<=4;round++) {
      const label='series-'+round
      if(round>1){
        // Reset QA observers only. Navigation, races and results use the UI.
        for(const p of pages)await p.evaluate(()=>Object.assign(testDriver.metrics,{go:[],finish:[],finishSounds:0,waiting:null}))
        await a.tap('#roomEdit')
        await a.tap('[data-level='+(round%2?'standard':'casual')+']')
        await a.tap('#applyRules')
        await b.waitForFunction(word=>document.querySelector('#raceRules').textContent.includes(word),round%2?'标准':'休闲')
      }
      await startRound(pages)
      await gas((round+1)%2)
      const skew=await green(pages)
      await wait(3400)
      await gas(round%2)
      await wait(1350)
      for(const p of pages)assert.ok(+await text(p,'speed')>10)
      await shot(a,label+'-drive')
      const {rows,states}=await flags(pages,178,label)
      assert.equal(states[0].finish[0].round,round)
      assert.ok(states[0].ws.frame>1000)
      assert.ok(states[1].ws.input>500)
      const racers=states[0].finish[0].result.filter(r=>r.slot<=1)
      assert.ok(racers.every(r=>!r.assisted))
      racers.forEach((r,index)=>scores[r.slot]+=4-index)
      await Promise.all(touch.map(c=>c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})))
      for(const p of pages) {
        await p.tap('#raceScores')
        await visible(p,'teamBoard')
        assert.equal(await text(p,'teamRounds'),'已赛 '+round+' 局')
        const read=await p.locator('#teamRows li').evaluateAll(items=>items.map(el=>[
          el.querySelector('span').textContent.slice(1,3),parseInt(el.querySelector('strong').textContent)
        ]))
        assert.deepEqual(read.sort(),[['01',scores[0]],['17',scores[1]]])
      }
      await shot(a,label+'-scores')
      await a.tap('#backFromScores')
      await a.tap('#again37')
      assert.ok(await b.isVisible('#teamBoard'))
      await b.tap('#backFromScores')
      await b.tap('#again37')
      await Promise.all(pages.map(p=>visible(p,'roomGrid')))
      assert.equal(await text(a,'inviteCode'),code)
      assert.equal(await a.locator('#roomSeats .vacant').count(),2)
      await b.tap('#roomScores')
      assert.equal(await text(b,'teamRounds'),'已赛 '+round+' 局')
      await b.tap('#backFromScores')
      rounds.push({round,skew,rows,scores:[...scores]})
      log('Team after',round,'rounds',scores)
    }
    await endRoom(a,[b])
    results.scenarios.push({case:'series',rounds})
  } finally {await signal.close()}
}
async function soak() {
  const a=await driver(0), b=await driver(1), pages=[a,b]
  await Promise.all(pages.map(p=>garage(p)))
  const cycles=[]
  for(let i=0;i<10;i++) {
    await create(a)
    await invite(a,b,'code')
    await b.waitForFunction(()=>document.querySelector('#roomPing').textContent.includes('WebRTC'))
    await startRound(pages)
    await a.keyboard.down('w')
    await b.keyboard.down('w')
    await a.waitForFunction(()=>+document.querySelector('#speed').textContent>12)
    await a.keyboard.up('w')
    await b.keyboard.up('w')
    await endRoom(a,[b])
    await wait(450)
    const states=await Promise.all(pages.map(telemetry))
    for(const m of states) {
      assert.equal(m.peers,0)
      assert.equal(m.workers,0)
      assert.equal(m.opens,m.closures)
    }
    cycles.push(states.map(({gl,opens,closures})=>({gl,opens,closures})))
    log('Round',i+1,'closed',cycles.at(-1))
  }
  results.scenarios.push({case:'soak',cycles})
  for(let i=0;i<2;i++)for(const k of Object.keys(cycles[0][i].gl))
    assert.ok(cycles[9][i].gl[k]<=cycles[2][i].gl[k]+1,'Unexpected live '+k+' growth')
}
async function run(fn) {
  try {await fn()}
  catch(e) {
    console.error('QA failure',e.stack)
    for(const [i,p] of drivers.entries()) {
      try {
        log(i,await telemetry(p),await p.locator('body').innerText().then(s=>s.slice(-350)))
        await shot(p,'failure-'+i)
      } catch {}
    }
    throw e
  } finally {
    for(const b of browsers)await b.close()
    browsers.length=drivers.length=0
  }
}
try {
  if(['duel','all'].includes(what))await run(duel)
  if(what==='finish')await run(finishGrace)
  if(['three','all'].includes(what))await run(()=>pack(3))
  if(['four','all'].includes(what))await run(()=>pack(4))
  if(['solo','all'].includes(what))await run(solo)
  if(['isolation','all'].includes(what))await run(isolation)
  if(['screens','all'].includes(what))await run(screens)
  if(['lifecycle','all'].includes(what))await run(lifecycle)
  if(what==='reload')await run(reloadRace)
  if(what==='sharing')await run(sharing)
  if(['soak','all'].includes(what))await run(soak)
  if(what==='pages')await run(pages)
  if(what==='secure')await run(secure)
  if(what==='series')await run(series)
  assert.ok(results.scenarios.length,'Choose a valid QA scenario')
  assert.deepEqual(issues,[])
  results.passed=true
} finally {
  results.issues=issues
  results.seconds=Math.round((Date.now()-start)/1000)
  await writeFile(resolve(dir,'results.json'),JSON.stringify(results,null,2))
  await app.close()
  log('Artifacts',dir)
}
