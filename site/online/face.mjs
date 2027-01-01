import {inviteURL,readPair,MAX_PAIR} from './pair-code.mjs?v=114'
import {createPairing} from './pairing.mjs?v=115'
import {scanCode} from './scanner.mjs?v=115'

const errors={
  unsupported:'这台设备暂时不能直连。请用手机浏览器打开联机网页版，或先玩单机。',
  invalid:'没认出这个码，请再扫一次，或复制完整内容。',
  role:'用错码了。加入的朋友扫邀请，发起的朋友扫回码。',
  mismatch:'这个回码不属于本次邀请。请朋友扫现在的邀请，再给你新回码。',
  used:'这个码已经用过。请发起的朋友重新配对，再扫新码。',
  expired:'配对码已过期。请检查两台设备的时间，再扫新邀请。',
  size:'文件或文字太长，请选择游戏保存的小文件。',
  file:'请导入朋友发来的配对文本文件，也可以粘贴内容。',
  camera:'相机不可用。可以粘贴内容，或导入朋友的文件。',
  denied:'没有相机权限。可以粘贴内容，或导入朋友的文件。',
  scanTime:'扫码超时。请点码放大、调亮屏幕再试，或用粘贴和导入文件。',
  scan:'暂时无法识别，请改用文字或文件。',
  gather:'没有收集到连接信息。请检查 Wi-Fi 和本地网络权限，再试一次。',
  network:'未能连上。请连到同一个 Wi-Fi，再重新配对。也可以回好友房试试。',
  description:'无法使用这份连接信息，请双方用新版浏览器重新配对。',
  worker:'赛道加载失败，请双方刷新后重试。',
  disconnected:'已断开连接。请回到同一 Wi-Fi，再重新配对。',
  left:'朋友已离开，可以重新配对或返回单机。'
}
export function installFace({panel,exit,connected,note,notice}) {
  const $=id=>document.getElementById(id)
  const visual=$('faceVisual'),canvas=$('faceQR'),pair=$('facePair')
  const input=$('faceInput'),form=$('faceForm'),manual=$('faceManual')
  const used=new Map()
  let active,payload,qr,stopCamera,tick,role,version=0,busy=false
  function say(message='',error=false,heading) {
    note(message,error)
    if(error)notice.show(message,heading)
    else {
      notice.clear()
      if(message)$('roomNote').scrollIntoView({block:'nearest'})
    }
  }
  function warn(reason) {
    const heading=['camera','denied'].includes(reason)?'相机没打开':
      ['scan','scanTime','role','invalid','size','file','used','mismatch','expired'].includes(reason)?'再看一下配对码':
      reason==='left'?'朋友已离开':reason==='disconnected'?'连接断开了':'没能配对'
    say(typeof reason==='string'&&Object.hasOwn(errors,reason)?errors[reason]:errors.invalid,true,heading)
  }
  function focus(id) {$(id).focus({preventScroll:true})}
  function view(id) {
    for(const key of ['faceHome','facePair','faceLens'])$(key).hidden=key!==id
    panel('faceRoom')
    say()
  }
  function zoom(value) {
    pair.toggleAttribute('data-zoom',value)
    visual.setAttribute('aria-label',value?'收起二维码':'放大二维码')
  }
  function release() {
    version++
    active?.close()
    stopCamera?.()
    clearInterval(tick)
    active=stopCamera=payload=qr=role=null
    busy=false
    $('faceAccept').onclick=null
    $('faceFile').value=input.value=manual.value=''
    form.hidden=manual.hidden=visual.hidden=true
    canvas.width=canvas.height=1
    zoom(false)
    $('faceTimer').textContent=''
    say()
    for(const [id,until] of used)if(until<=Date.now())used.delete(id)
  }
  function home(reason) {
    release()
    view('faceHome')
    const supported=!!(globalThis.RTCPeerConnection&&globalThis.crypto?.subtle)
    $('faceHost').disabled=$('faceJoin').disabled=!supported
    if(!supported)warn('unsupported')
    else if(reason)warn(reason)
    focus(supported?'faceHost':'faceSolo')
  }
  function screen(step,title,hint,receive=false,accept=false) {
    $('faceStep').textContent=step
    $('faceTitle').textContent=title
    $('faceHint').textContent=hint
    $('faceAccept').hidden=!accept
    $('faceReceive').hidden=!receive
    $('faceExport').hidden=!payload
    $('faceBack').textContent=active?'重新配对':'换角色'
    const word=role==='host'?'回码':'邀请'
    $('faceCamTitle').textContent=$('faceScan').textContent='扫朋友的'+word
    $('facePaste').textContent='粘贴'+word
    input.placeholder='把'+word+'粘贴到这里'
    input.setAttribute('aria-label',input.placeholder)
    view('facePair')
    focus(accept?'faceAccept':receive?'faceScan':'faceTitle')
  }
  function draw() {
    if(!qr||!visual.clientWidth||!visual.clientHeight)return
    // Use whole device pixels per module. Fractional resampling makes a
    // smaller screen QR much harder to recognise, even from a screenshot.
    const ratio=window.devicePixelRatio||1
    const scale=Math.max(1,Math.floor(Math.min(visual.clientWidth,visual.clientHeight)*ratio/qr.size))
    const size=canvas.width=canvas.height=qr.size*scale
    canvas.style.width=canvas.style.height=size/ratio+'px'
    const ctx=canvas.getContext('2d')
    ctx.fillStyle='white'
    ctx.fillRect(0,0,size,size)
    ctx.fillStyle='#031220'
    qr.data.forEach((row,y)=>row.forEach((v,x)=>{if(v)ctx.fillRect(x*scale,y*scale,scale,scale)}))
  }
  new ResizeObserver(draw).observe(visual)
  visual.onclick=()=>{
    // Keep the reason below the code, but leave every QR module visible
    // when the player explicitly enlarges it for the other camera.
    notice.clear()
    zoom(!pair.hasAttribute('data-zoom'))
  }
  async function display(code,host) {
    const value=payload=host?inviteURL(code):code
    const word=host?'邀请':'回码'
    $('faceCopy').textContent='复制'+word
    $('faceSave').textContent='保存文件'
    $('faceShare').hidden=typeof navigator.share!=='function'
    if(host)screen('01　/　发起方','先给朋友扫邀请','点码可放大。请留在这页，等朋友亮出回码。',true)
    else screen('17　/　加入方','请朋友扫这个回码','点码可放大。让发起方在原页点「扫朋友的回码」。')
    try {
      const {encode}=await import('./vendor/uqr.mjs?v=68')
      if(payload!==value)return
      qr=encode(value,{ecc:value.length>2200?'L':'M',border:4})
      visual.hidden=false
      canvas.setAttribute('aria-label',word+'二维码')
      draw()
    } catch {
      if(payload===value)say('二维码放不下，请复制'+word+'或保存文件发给朋友。',true)
    }
  }
  async function begin(invitation) {
    if(active)return
    const host=!invitation
    if(!host&&invitation.until<=Date.now())return home('expired')
    if(!host&&used.has(invitation.id))return warn('used')
    release()
    role=host?'host':'guest'
    const current=version
    screen(host?'01　/　发起方':'17　/　加入方','正在生成'+(host?'邀请':'回码')+'…','请保持此页面打开。')
    try {
      active=createPairing({invitation,onOpen:channels=>{
        if(current!==version){channels.pc.close();return}
        release()
        connected(channels)
      },onFailure:reason=>{if(current===version)home(reason)}})
      const code=await active.start()
      if(current!==version||!code)return
      used.set(active.id,active.until)
      const update=()=>{
        if(current!==version)return
        const seconds=Math.ceil((active.until-Date.now())/1000)
        if(seconds<=0)return home('expired')
        $('faceTimer').textContent='还剩 '+Math.max(0,seconds)+' 秒'
      }
      tick=setInterval(update,1000)
      update()
      if(current!==version)return
      display(code,host)
    } catch {if(current===version)home('unsupported')}
  }
  function join() {
    release()
    role='guest'
    screen('17　/　加入方','找到朋友的邀请','扫发起方的二维码，或接收朋友发来的链接和文件。',true)
  }
  async function receive(text) {
    if(busy||$('faceReceive').hidden||!role)return
    if(typeof text!=='string'||!text.trim())return warn('invalid')
    const current=version
    busy=true
    say()
    input.value=''
    try {
      if(role==='host') {
        await active.answer(text)
        if(current!==version)return
        payload=qr=null
        clearInterval(tick)
        $('faceTimer').textContent=''
        manual.value=''
        form.hidden=manual.hidden=visual.hidden=true
        canvas.width=canvas.height=1
        screen('01 + 17　/　正在连接','回码已收到','请两人留在这里，等赛车就位。')
      } else {
        const offer=await readPair(text,'offer')
        if(current===version)begin(offer)
      }
    } catch(e) {if(current===version)warn(e.message)}
    finally {if(current===version)busy=false}
  }
  function cancelScan() {
    stopCamera?.()
    stopCamera=null
    view('facePair')
    focus('faceScan')
  }
  $('faceScan').onclick=()=>{
    if(busy||stopCamera)return
    view('faceLens')
    focus('faceStop')
    stopCamera=scanCode($('facePreview'),text=>{cancelScan();receive(text)},reason=>{cancelScan();warn(reason)})
  }
  $('faceStop').onclick=cancelScan
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden&&stopCamera)cancelScan()
    if(!document.hidden&&active&&active.until<=Date.now())home('expired')
  })
  $('facePaste').onclick=()=>{
    form.hidden=false
    say()
    input.focus()
  }
  input.maxLength=MAX_PAIR+1
  input.oninput=()=>{if(!busy&&input.value)say()}
  form.onsubmit=e=>{e.preventDefault();receive(input.value)}
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();receive(input.value)}}
  async function file(data) {
    if(!data||busy||stopCamera||!role||pair.hidden||$('faceReceive').hidden)return
    if(data.size>MAX_PAIR)return warn('size')
    const current=version
    busy=true
    let text
    try {
      text=await data.text()
    } catch {if(current===version)warn('file')}
    finally {if(current===version)busy=false}
    if(current===version&&text!==undefined)receive(text)
  }
  $('faceImport').onclick=()=>$('faceFile').click()
  $('faceFile').onchange=e=>{
    file(e.target.files[0])
    e.target.value=''
  }
  // Dropping on the title or note should not navigate away from the host.
  const dialog=$('onlineRoom')
  dialog.ondragover=e=>{if(!$('faceRoom').hidden)e.preventDefault()}
  dialog.ondrop=e=>{
    if($('faceRoom').hidden)return
    e.preventDefault()
    if(!$('faceReceive').hidden&&!pair.hidden)file(e.dataTransfer.files[0])
  }
  async function copy() {
    const value=payload
    try {
      await navigator.clipboard.writeText(value)
      if(value===payload)say('已复制，请只发给身边的朋友。')
    } catch {
      if(value!==payload)return
      manual.value=value
      manual.hidden=false
      manual.focus()
      manual.select()
      say('长按或按 Ctrl+C 复制，只发给身边的朋友。')
    }
  }
  $('faceCopy').onclick=copy
  $('faceSave').onclick=()=>{
    const link=document.createElement('a')
    link.download=role==='host'?'CTRL-R-invite.txt':'CTRL-R-answer.txt'
    link.href=URL.createObjectURL(new Blob([payload],{type:'text/plain'}))
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),1000)
    say('请把文件发给朋友，连上后就可以删除。')
  }
  $('faceShare').onclick=async()=>{
    const value=payload
    try {await navigator.share(role==='host'?{url:value}:{text:value})}
    catch(e){if(e.name!=='AbortError'&&payload===value)copy()}
  }
  $('faceHost').onclick=()=>begin()
  $('faceJoin').onclick=join
  $('faceSolo').onclick=exit
  $('faceBack').onclick=()=>home()
  function back() {
    if(stopCamera){cancelScan();return true}
    if(pair.hasAttribute('data-zoom')){zoom(false);return true}
    return false
  }
  async function show(invitation) {
    if(invitation===null)return home()
    if(!globalThis.RTCPeerConnection||!globalThis.crypto?.subtle)return home('unsupported')
    release()
    const current=version
    screen('17　/　加入方','正在检查邀请…','只接受身边朋友的邀请。')
    try {
      const offer=await readPair(invitation,'offer')
      if(current!==version)return
      if(used.has(offer.id))return home('used')
      screen('17　/　加入方','朋友邀请你参赛','确认在同一个 Wi-Fi 后加入，再把回码给朋友看。',false,true)
      $('faceAccept').onclick=()=>begin(offer)
    } catch(e) {if(current===version)home(e.message)}
  }
  return {show,release,home,back,get busy(){return !!(active||stopCamera||busy||(!form.hidden&&input.value))}}
}
