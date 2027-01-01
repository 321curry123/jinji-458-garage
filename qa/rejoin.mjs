// Two independent Chrome processes, one document per player. Real PeerJS
// and data channels, local discovery only. Never persist pair codes or URLs.
import assert from 'node:assert/strict'
import {resolve} from 'node:path'

export async function repeatJoins({what,dir,results,driver,garage,click,visible,seats,allReady,quit,log,signal}){
  const face=what==='repeat-face',service=what==='repeat-service'
  const pages=await Promise.all([driver(false),driver(true,true)])
  const [desk,phone]=pages
  const touch=await phone.context().newCDPSession(phone)
  await Promise.all(pages.map(garage))
  for(const p of pages)await p.evaluate(()=>{
    const pcs=[],sockets=[]
    window.qaSession={origin:performance.timeOrigin,pcs,sockets}
    window.RTCPeerConnection=class extends RTCPeerConnection{
      constructor(options){super({...options,iceServers:[]});pcs.push(this)}
    }
    window.WebSocket=class extends WebSocket{
      constructor(...args){super(...args);sockets.push(this)}
    }
  })
  // Redact the underlying credential, not a rectangle in the foreground:
  // the toast may legitimately be in front of a QR on a small screen.
  const capture=(p,name,clip)=>p.screenshot({path:resolve(dir,name+'.png'),clip,style:`
    :is(#roomQR,#largeQR,#faceQR){opacity:0!important}
    :is(#inviteCode,#largeCode,#faceInput:not(:placeholder-shown),#faceManual,#roomProof,#hostProof){
      color:transparent!important;text-shadow:none!important;background:#092138!important
    }`})
  const copy=async(p,id)=>{
    await p.evaluate(()=>{window.copied=null})
    await click(p,id)
    await p.waitForFunction(()=>!!window.copied)
    return p.evaluate(()=>window.copied)
  }
  const paste=async(p,value)=>{
    await click(p,'facePaste')
    await p.locator('#faceInput').fill(value)
    await click(p,'faceSubmit')
  }
  const open=async p=>{
    await click(p,'onlinePlay')
    await visible(p,'roomSetup')
    if(face){await click(p,'faceOpen');await visible(p,'faceHome')}
  }
  async function offer(p){
    await open(p)
    await click(p,face?'faceHost':'roomCreate')
    await visible(p,face?'faceVisual':'roomGrid')
    return copy(p,face?'faceCopy':'copyInvite')
  }
  async function follow(p,link){
    await p.evaluate(hash=>{location.hash=hash},new URL(link).hash)
    await p.waitForFunction(()=>location.hash==='')
  }
  let reply
  async function accept(a,b,link,byLink){
    if(byLink){
      await follow(b,link)
      if(face)await click(b,'faceAccept')
      else {
        await b.waitForFunction(()=>document.getElementById('promptAction').textContent==='入座')
        await click(b,'promptAction')
      }
    }else{
      await open(b)
      if(face){
        await click(b,'faceJoin')
        await paste(b,link)
      }else await b.locator('#roomCode').fill(await a.textContent('#inviteCode'))
    }
    if(face){
      reply=await copy(b,'faceCopy')
      await paste(a,reply)
    }
    await ready(a,b)
  }
  async function ready(a,b){
    await Promise.all([a,b].map(p=>seats(p,2)))
    await allReady(a,2)
    for(const p of [a,b]){
      await p.waitForFunction(()=>document.querySelectorAll('#roomSeats strong.ready').length===2)
      assert.equal(await p.locator('#roomToast').isVisible(),false)
      assert.ok(await p.evaluate(()=>qaSession.origin===performance.timeOrigin&&!location.hash))
      assert.equal(await p.locator('#roomSeats li:not(.vacant)').count(),2)
    }
  }
  async function released(p){
    try {
      await p.waitForFunction(()=>qaSession.pcs.every(c=>c.signalingState==='closed')&&
        qaSession.sockets.every(s=>s.readyState===3)&&
        !document.querySelector('#facePreview').srcObject&&!document.querySelector('#onlineRoom').open,null,{timeout:3000})
    } catch(e) {
      results.releaseFailure=await p.evaluate(()=>({pcs:qaSession.pcs.map(c=>c.signalingState),
        ws:qaSession.sockets.map(s=>s.readyState),video:!!document.querySelector('#facePreview').srcObject,
        modal:document.querySelector('#onlineRoom').open}))
      throw e
    }
    assert.ok(!await p.isVisible('#roomToast'))
  }
  async function toast(p,pattern,parent='onlineRoom'){
    await visible(p,'roomToast')
    const stats=await p.locator('#roomToast').evaluate(el=>{
      const r=el.getBoundingClientRect()
      const saved=el.style.pointerEvents
      const pointer=getComputedStyle(el).pointerEvents
      el.style.pointerEvents='auto'
      const front=el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))
      el.style.pointerEvents=saved
      return {text:el.textContent,role:el.getAttribute('role'),parent:el.parentElement.id,
        pointer,front,focus:el.contains(document.activeElement),visible:r.left>=0&&r.top>=0&&
        r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&el.scrollWidth<=r.width+1}
    })
    assert.match(stats.text,pattern)
    assert.doesNotMatch(stats.text,/https?:|CR70[AI]|[0-9]{6}|Error|SDP|ICE|PeerJS|WebSocket/)
    assert.ok(stats.front&&stats.visible&&!stats.focus)
    assert.equal(stats.role,'alert')
    assert.equal(stats.pointer,'none')
    assert.equal(stats.parent,parent)
  }
  // Desktop Chrome does not open a phone keyboard. Reproduce the smaller,
  // panned visual viewport around a real focused field and capture only it.
  async function keyboard(p,id,value,expected){
    const field=p.locator('#'+id)
    await field.fill(value)
    await field.scrollIntoViewIfNeeded()
    const clip=await field.evaluate(el=>{
      const height=260,y=Math.min(innerHeight-height,Math.max(0,Math.round(el.getBoundingClientRect().bottom-height+25)))
      for(const [k,v] of Object.entries({height,offsetTop:y}))
        Object.defineProperty(visualViewport,k,{value:v,configurable:true})
      visualViewport.dispatchEvent(new Event('resize'))
      return {x:0,y,width:innerWidth,height}
    })
    await field.press('Enter')
    await toast(p,expected)
    const fit=await field.evaluate(el=>{
      const r=document.getElementById('roomToast').getBoundingClientRect()
      const f=el.getBoundingClientRect(),v=visualViewport
      return document.activeElement===el&&r.top>=v.offsetTop&&r.bottom<=v.offsetTop+v.height&&
        (r.bottom<=f.top||r.top>=f.bottom)
    })
    assert.ok(fit)
    if(id==='roomCode'){
      const changes=await field.evaluate(el=>{
        const observer=new MutationObserver(()=>{})
        observer.observe(document.querySelector('#roomToast'),{childList:true,subtree:true,attributes:true})
        el.form.requestSubmit()
        const count=observer.takeRecords().length
        observer.disconnect()
        return count
      })
      assert.equal(changes,0)
      results.duplicateAlertMutations=changes
    }
    await capture(p,'keyboard-visible-area',clip)
    results.keyboardSimulation=clip
    await p.evaluate(()=>{
      delete visualViewport.height
      delete visualViewport.offsetTop
      visualViewport.dispatchEvent(new Event('resize'))
    })
    await field.fill('1')
    assert.ok(!await p.isVisible('#roomToast'))
  }
  async function interrupt(p,hold=false){
    await p.evaluate(({service,hold})=>{
      const {sockets,pcs}=qaSession
      if(hold){
        const pending=[],original=WebSocket.prototype.send
        WebSocket.prototype.send=function(raw){
          if(['OFFER','CANDIDATE','resume'].includes(JSON.parse(raw).type))pending.push([this,raw])
          else original.call(this,raw)
        }
        qaSession.release=()=>{
          WebSocket.prototype.send=original
          for(const [ws,raw] of pending)if(ws.readyState===1)original.call(ws,raw)
          delete qaSession.release
        }
      }
      if(service)sockets.at(-1).close()
      else pcs.find(c=>c.signalingState!=='closed').close()
    },{service,hold})
    await p.waitForFunction(()=>document.querySelector('#roomNote').textContent.includes('重连'))
  }
  async function end(a,b){
    await quit(b)
    if(face)await visible(a,'faceHome')
    else await seats(a,1)
    await quit(a)
    await Promise.all([released(a),released(b)])
  }

  if(!service){
    // Cancel a cold dynamic import. The same module promise will also
    // complete the next attempt, but only one wire may be installed.
    const pattern=face?/\/online\/face\.mjs\?/:/\/online\/direct\.mjs\?/
    const target=face?'faceOpen':'roomCreate'
    let release
    const gate=new Promise(resolve=>{release=resolve})
    await desk.route(pattern,async route=>{await gate;await route.fallback()},{times:1})
    try {
      await click(desk,'onlinePlay')
      await Promise.all([desk.waitForRequest(pattern),click(desk,target)])
      await click(desk,'promptAction')
      await visible(desk,'roomSetup')
      await desk.evaluate(id=>{
        const button=document.getElementById(id)
        button.click()
        button.click()
      },target)
    }finally{release()}
    await visible(desk,face?'faceHome':'roomGrid')
    assert.equal(await desk.evaluate(()=>qaSession.sockets.length),face?0:1)
    await quit(desk)
    await released(desk)
    results.cancelledImport=true
  }

  results.cycles=[]
  for(let i=0;i<10;i++){
    const [a,b]=i%2?[phone,desk]:pages
    const t=Date.now(),byLink=i%4>=2
    const link=await offer(a)
    await accept(a,b,link,byLink)
    const ms=Date.now()-t
    await end(a,b)
    results.cycles.push({host:i%2?'phone':'desktop',byLink,ms,seats:2,released:true})
  }
  log(what,'10 alternating joins and exits on the same pages')
  const first=await offer(desk)
  await accept(desk,phone,first,false)
  // A hash change while another dialog is on top must not displace it or
  // silently retain a token to be redeemed on the next visit.
  await click(desk,'roomClose')
  await visible(desk,'leaveRoom')
  await follow(desk,first)
  await toast(desk,/当前|已经|正在/,'leaveRoom')
  assert.equal(await desk.evaluate(()=>document.activeElement.id),'stayHere')
  await capture(desk,'active-room')
  await click(desk,'stayHere')
  await ready(desk,phone)
  await click(desk,'roomClose')
  await click(desk,'leaveNow')
  await visible(phone,face?'faceHome':'roomPrompt')
  await released(desk)
  // The old "room ended" panel is still on the guest's screen.
  const fresh=await offer(desk)
  assert.ok(fresh!==first)
  await accept(desk,phone,fresh,true)
  results.reopened=true
  if(!face&&!service){
    // Simulated persisted events. No browser setting or cache is changed.
    await phone.evaluate(()=>{
      for(const type of ['pagehide','pageshow'])window.dispatchEvent(new PageTransitionEvent(type,{persisted:true}))
    })
    await toast(phone,/离开页面/)
    await seats(desk,1)
    await phone.locator('#roomCode').fill(await desk.textContent('#inviteCode'))
    await ready(desk,phone)
    results.persistedEvents=true
    // Losing just the discovery socket must hide the full-screen QR,
    // preserve the live data channel and restore discovery without a reload.
    await click(desk,'zoomQR')
    await visible(desk,'roomEnlarged')
    signal.pauseHost()
    await toast(desk,/发不出邀请/)
    assert.ok(await desk.evaluate(()=>document.querySelector('#largeQR').width===1&&
      !document.querySelector('#largeCode').textContent&&!document.querySelector('#inviteCode').textContent))
    await allReady(desk,2)
    await capture(desk,'discovery-offline')
    signal.resumeHost()
    await visible(desk,'inviteCode')
    await ready(desk,phone)
    results.discoveryResumed=true
  }
  let code
  if(!face){
    code=await desk.textContent('#inviteCode')
    await interrupt(phone,true)
    await toast(phone,/重连/)
    assert.equal(await phone.locator('#roomSeats li strong').nth(1).textContent(),'重连中')
    assert.equal(await phone.textContent('#roomReady'),'等待连接恢复')
    await capture(phone,'guest-reconnecting')
    await phone.evaluate(()=>qaSession.release())
    await phone.waitForSelector('#roomToast',{state:'hidden'})
    await ready(desk,phone)
    results.autoResumed=true
    const other=await driver(false)
    await garage(other)
    await open(other)
    await interrupt(phone)
    await quit(phone)
    // All three clients are on 127.0.0.1. Their private visits must not
    // collide, and a third player cannot claim the offline guest's seat.
    await other.locator('#roomCode').fill(code)
    await seats(desk,3)
    assert.equal(await other.textContent('#mySeat'),'#23')
    assert.equal(await desk.locator('#roomSeats li strong').nth(1).textContent(),'重连中')
    await open(phone)
    await phone.locator('#roomCode').fill(code)
    await allReady(desk,3)
    for(const p of [desk,phone,other])await seats(p,3)
    assert.equal(await other.textContent('#mySeat'),'#23')
    assert.equal(await phone.textContent('#mySeat'),'#17')
    await capture(desk,'three-distinct-players')
    results.sameAddressSeats=['01','17','23']
    await quit(other)
    await other.close()
    await phone.waitForTimeout(900)
    await ready(desk,phone)
    results.rejoinedDuringRecovery=true
  }
  await end(desk,phone)
  if(!face){
    await open(phone)
    await phone.locator('#roomCode').fill(code)
    await toast(phone,/失效/)
    await capture(phone,'expired-pin')
    await keyboard(phone,'roomCode','12',/数字/)
    await quit(phone)
  }else{
    const active=await offer(phone)
    await click(phone,'facePaste')
    await keyboard(phone,'faceInput',reply,/不属于/)
    assert.ok(await copy(phone,'faceCopy')===active)
    await paste(phone,reply)
    await toast(phone,/不属于/)
    await capture(phone,'stale-reply')
    await accept(phone,desk,active,false)
    await end(phone,desk)
  }
  await open(phone)
  if(face){
    await click(phone,'faceJoin')
    await paste(phone,first)
    await toast(phone,/已经用过/)
  }else{
    await follow(phone,first)
    if(!service)await click(phone,'promptAction')
    await toast(phone,/失效/)
  }
  const shown=Date.now()
  await capture(phone,'failure-portrait')
  await phone.setViewportSize({width:568,height:320})
  const insets={left:42,right:28,top:6,bottom:18}
  await touch.send('Emulation.setSafeAreaInsetsOverride',{insets})
  await toast(phone,/失效|已经用过/)
  const box=await phone.locator('#roomToast').boundingBox()
  assert.ok(box.x>=insets.left&&box.y>=insets.top&&box.x+box.width<=568-insets.right&&box.y+box.height<=320-insets.bottom)
  results.safeArea={insets,box}
  await capture(phone,'failure-landscape')
  await touch.send('Emulation.setSafeAreaInsetsOverride',{insets:{}})
  await phone.waitForSelector('#roomToast',{state:'hidden',timeout:12000})
  results.visibleMs=Date.now()-shown
  assert.ok(results.visibleMs>6000)
  assert.match(await phone.textContent('#roomNote'),/失效|已经用过/)
  await capture(phone,'reason-after-toast')
  await quit(phone)
  await open(desk)
  if(face){
    await click(desk,'faceJoin')
    await paste(desk,'not a code')
  }else await desk.locator('#roomCode').fill(code)
  await toast(desk,/没认出|失效/)
  await capture(desk,'failure-desktop')
  if(!face){
    await desk.keyboard.press('1')
    assert.equal(await desk.inputValue('#roomCode'),'1')
    assert.ok(!await desk.isVisible('#roomToast'))
    results.retypedWithoutClick=true
  }
  await quit(desk)
  await Promise.all(pages.map(released))
  log(what,'invalid, stale and in-room invitations, recovery and toast lifecycle')
  await phone.setViewportSize({width:844,height:390})
  const final=await offer(desk)
  await accept(desk,phone,final,false)
  await click(desk,'roomStart')
  await Promise.all(pages.map(p=>p.waitForFunction(()=>document.getElementById('notice').textContent==='2')))
  const r=await phone.locator('[data-btn=gas]').boundingBox()
  await desk.keyboard.down('w')
  await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{id:1,x:r.x+r.width/2,y:r.y+r.height/2}]})
  await Promise.all(pages.map(p=>p.waitForFunction(()=>+document.querySelector('#speed').textContent>35)))
  await capture(phone,'driving')
  const rows=await Promise.all(pages.map(async p=>{
    await p.locator('#raceResult').waitFor({state:'visible',timeout:205000})
    return p.locator('#raceResult li').evaluateAll(items=>items.map(el=>[...el.children].map(c=>c.textContent)))
  }))
  await desk.keyboard.up('w')
  await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
  assert.equal(rows[0].length,4)
  assert.deepEqual(rows[0],rows[1])
  results.finish=rows[0]
  await capture(phone,'finish-phone')
  await capture(desk,'finish-desktop')
  await Promise.all(pages.map(p=>click(p,'again37')))
  await ready(desk,phone)
  await end(desk,phone)
  log(what,'same four race results, rematch and clean shutdown')
}
