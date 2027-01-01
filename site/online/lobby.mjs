import {course,courseMap} from '../course.mjs?v=107'
import {liveries} from '../opponents.mjs?v=79'
import {LEVELS,IDS,NAMES,CALLSIGNS,REJOIN_MS,isCode,isToken,clamp,DEFAULT_RULES,digits,groupCode,cleanRules} from './protocol.mjs?v=69'
import {roomURL,connectRoom} from './transport.mjs?v=115'

import {clearSeat,parkSeat,takeSeat} from './recovery.mjs?v=69'

const errors={
  pairing:'没连上朋友。请连到同一个 Wi-Fi，允许访问本地网络，再试一次。',
  signal:'配对服务没连上。请检查网络，或点「同网互扫」试试。',
  discovery:'暂时发不出邀请。已入座的朋友可以继续玩，等一会儿再试换码。',
  busyRoom:'你正在联机。请先退出当前房间或取消配对，再打开新邀请。',
  returned:'离开页面时连接已断开。请重新开房，或用新邀请加入。',
  digits:'房号是 6 位数字。请照着朋友的房号再输一次。',
  unavailable:'这个公开房已满、规则有变或暂时无法加入。请刷新列表再试。',
  removedLocked:'已移除车手并锁房。解锁后允许重新匹配。',
  locked:'房主已锁房。请房主解锁后再加入。',renewed:'已换房号和链接，旧邀请已失效。',
  recovery:'未找回上局进度，原队伍已回到房间。本局不计成绩。',
  replaced:'这个车位已在另一页恢复。请回到那一页继续玩。',
  service:'连不上房间。请检查网络后再试一次。',
  version:'游戏版本不同，请双方刷新后重新邀请。',
  rate:'尝试次数过多，请等一分钟再试。',
  invite:'房号不对或邀请已失效。请让房主发新邀请。',
  full:'车位已满。等朋友腾出车位，或自己开好友房。',
  started:'朋友已经发车，等这局结束再加入。',offline:'房主暂时离线，请稍后重试。',
  changed:'入房设置已改变，请重新加入。',pending:'车位还在确认。请稍等几秒再试。',
  rules:'请选择有效的赛道、圈数和 AI 难度。',
  expired:'申请或重连已过期，请使用新码加入。',
  removed:'房主已移除你的车位。请先和房主确认，再用新邀请加入。',declined:'房主未接受申请，请重新核对邀请。',
  timeout:'重连超时或房间已到期，请重新建房。',host:'房主已结束房间。请等房主重开，再用新邀请加入。',
  loading:'赛道加载超时或车手取消了发车，请重新准备。',
  short:'至少需要两名真人，请邀请车手。',busy:'房间服务繁忙，请稍后重试。',
  ready:'请等所有车手准备好再发车。',worker:'赛道加载失败，请刷新后重试。'
}
const errorText=reason=>typeof reason==='string'&&Object.hasOwn(errors,reason)?errors[reason]:'没能连上，请重新开房或用新邀请加入。'
const local=()=>['127.0.0.1','localhost','[::1]'].includes(location.hostname)
const description=r=>course(false,r.route).title+' · '+r.laps+' 圈 · AI '+LEVELS[r.level]
function invitation(canvas,address,encode) {
  const qr=encode(address,{ecc:'M',border:4})
  const size=qr.size*8
  canvas.width=canvas.height=size
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='white'
  ctx.fillRect(0,0,size,size)
  ctx.fillStyle='#031220'
  qr.data.forEach((line,y)=>line.forEach((v,x)=>{if(v)ctx.fillRect(x*8,y*8,8,8)}))
}

export function installRoom({direct=false,launch,prepare,returnToGarage,notice}) {
  const $=id=>document.getElementById(id)
  const dialog=$('onlineRoom'),confirm=$('leaveRoom')
  if(direct){
    $('privateLabel').textContent='01　/　手机和平板直连'
    $('codeTip').textContent='输入 6 位房号自动加入，或用相机扫房主的二维码'
  }
  const panels=['roomSetup','roomPrompt','roomGrid','roomOffline','faceRoom','roomOptions','roomEnlarged','roomExplore','teamBoard']
  const endpoint=()=>document.querySelector('meta[name=neon-room]')?.content.trim()
  const brand=$('roomBrand').textContent
  let wire,state,link,drawn,timer,lossNotice,inviteURL,qrModule
  let face,connectFace,paired=false,attempt=0,connecting=false,returning=false
  let loading,prepared=0,changing=0,createLink,previewToken,restoring,parked=false,checkpoint
  // Keep only short-lived, page-local retry markers. A marker is not a
  // resume key. The room still validates the code, lock and approval anew.
  const visits=new Map()
  let visit
  function identify(hello,url) {
    if(!['join','preview'].includes(hello.type)||!globalThis.crypto?.getRandomValues)return hello
    const target=url||hello.code||hello.token.slice(0,6)
    for(const [key,item] of visits)if(item.until<=performance.now())visits.delete(key)
    // The service checks capacity during preview too. A read alone must
    // neither create a new marker nor extend a previous one.
    if(hello.type==='preview'){
      const cached=visits.get(target)
      return cached?{...hello,visit:cached.id}:hello
    }
    visit=visits.get(target)
    if(!visit){
      const id=btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))))
        .replaceAll('+','-').replaceAll('/','_').slice(0,22)
      visit={id}
      visits.set(target,visit)
    }
    return {...hello,visit:visit.id}
  }
  function note(message='',error=false) {
    const el=$('roomNote')
    // Only the foreground alert announces failures. The inline copy remains
    // readable after that alert disappears.
    el.setAttribute('aria-live',error?'off':'polite')
    el.toggleAttribute('data-error',error)
    el.textContent=message
  }
  function warn(message,heading) {
    note(message,true)
    notice.show(message,heading)
  }
  function warm() {
    if(!wire?.connected || state?.phase!=='lobby')return
    const me=state.players[wire.slot],{revision,rules}=state
    if(prepared===revision) {
      if(!document.hidden && !me.away && !me.ready)wire.send({type:'ready',ready:true,revision})
      return
    }
    if(loading?.revision===revision)return
    const task=loading={revision}
    Promise.all([prepare(rules),import('./link.mjs?v=114')]).then(([,mod])=>{
      if(loading!==task)return
      createLink=mod.createLink
      prepared=revision
      warm()
    }).catch(()=>{if(loading===task)problem('worker')})
  }
  const pref='neon.friends.rules.1'
  let saved={...DEFAULT_RULES},rules
  try {saved=cleanRules(JSON.parse(localStorage.getItem(pref)))||saved}catch {}
  const codeInput=$('roomCode')
  const entry=direct?$('faceOpen'):$('moreRaces')
  const desktopEntry=()=>matchMedia('(pointer: fine) and (hover: hover)').matches
  let directEntry=false
  // The native dialog focuses the first button. Leave that focus alone
  // until a desktop user actually types a digit. Never pop up a touch
  // keyboard or redirect keys after the user has navigated elsewhere.
  entry.addEventListener('blur',()=>{directEntry=false})
  dialog.addEventListener('pointerdown',()=>{directEntry=false})
  entry.addEventListener('keydown',e=>{
    if(!directEntry || !dialog.open || $('roomSetup').hidden || e.defaultPrevented ||
       e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.isComposing || e.repeat ||
       !/^[0-9]$/.test(e.key) || !desktopEntry())return
    e.preventDefault()
    codeInput.focus()
    codeInput.setRangeText(e.key,0,0,'end')
  })
  function remember(next) {
    if(['route','laps','level'].every(k=>saved[k]===next[k]))return
    saved=cleanRules(next)
    try {localStorage.setItem(pref,JSON.stringify(saved))}catch {}
  }
  function panel(id,message='') {
    for(const key of panels)$(key).hidden=key!==id
    $('roomTitle').textContent=id==='roomExplore'||state?.public?'公开竞速':'面对面联机'
    dialog.toggleAttribute('data-face',paired)
    $('roomBrand').textContent=paired?'CTRL//R　/　同网互扫':brand
    $('moreRaces').hidden=direct||id!=='roomSetup'
    $('faceOpen').hidden=!direct || !(id==='roomSetup'||(id==='faceRoom'&&!$('faceHome').hidden))
    $('faceOpen').textContent=paired?'回好友房':'同网互扫　›'
    $('roomScores').hidden=!state?.standings || !(id==='roomGrid'||(id==='roomPrompt' && state.phase==='finished'))
    note(message)
    if(!dialog.open)dialog.showModal()
    dialog.scrollTop=0
  }
  function prompt(title,text,action,callback,proof='',error=false) {
    panel('roomPrompt')
    $('promptTitle').textContent=title
    $('promptText').setAttribute('aria-live',error?'off':'polite')
    $('promptText').textContent=text
    $('roomProof').hidden=!proof
    $('roomProof').textContent=proof
    $('promptAction').hidden=!action
    $('promptAction').textContent=action
    $('promptAction').onclick=callback
  }
  function setup(message,retype=false) {
    notice.clear()
    panel('roomSetup',typeof message==='string'?'':direct?'推荐同一 Wi-Fi · 通过 PeerJS 配对 · 房主请保持游戏在前台':'2 人即可发车 · 原厂 458 · 空位由 AI 补齐')
    $('roomDefault').textContent=description(saved)
    codeInput.value=''
    // Auto-submit hides the field and can strand a keyboard user on BODY.
    // Restore only their old input, never a touch keyboard or another focus.
    if(retype&&desktopEntry()&&document.activeElement===document.body)codeInput.focus({preventScroll:true})
    directEntry=document.activeElement===entry
    if(typeof message==='string')warn(message)
  }
  // The default Pages route still opens PeerJS rooms. Load the manual
  // exchange and its data-channel adapter only on an explicit choice.
  async function openFace(invitation=null) {
    if(!direct||wire||connecting)return
    const current=++attempt
    notice.clear()
    if(!face) {
      connecting=true
      prompt('正在打开同网互扫…','两人连上同一 Wi-Fi 即可交换邀请和回码。','取消',()=>{reset();setup()})
      try {
        const [ui,transport]=await Promise.all([import('./face.mjs?v=115'),import('./face-wire.mjs?v=115')])
        if(current!==attempt)return
        connectFace=transport.connectFace
        face=ui.installFace({panel,exit,connected,note,notice})
      } catch {
        if(current===attempt)setup('同网互扫载入失败，请刷新重试。')
        return
      } finally {if(current===attempt)connecting=false}
    }
    paired=true
    return face.show(invitation)
  }
  $('faceOpen').onclick=()=>{
    if(!paired)return openFace()
    reset()
    paired=false
    setup()
    $('faceOpen').focus()
  }
  function show(invitation=null) {
    if(dialog.open||wire||connecting){
      if(!invitation)return
      if(wire||connecting||confirm.open||face?.busy)return warn(errors.busyRoom,state?'还在当前房间':'先完成当前配对')
      // A finished room, an unaccepted preview or an idle setup can receive
      // the next invitation without closing this tab or refreshing.
      reset()
      paired=false
    }
    notice.clear()
    const token=invitation?.kind==='join'?invitation.value:null
    if(!endpoint()&&!direct){
      panel('roomOffline')
      return notice.show('这台设备暂时不能直连。请用手机浏览器打开联机网页版。','无法直连')
    }
    if(invitation?.kind==='face')return direct?openFace(invitation.value):setup('这是同网互扫的邀请，请打开朋友使用的同版静态游戏页。')
    if(direct){
      if(token===null)return setup()
      if(!isToken(token)||!isCode(token.slice(0,6)))return setup(errors.invite)
      return prompt('好友邀请你参赛','点入座后通过 PeerJS 连接房主。建议使用同一 Wi-Fi，保持游戏在前台。','入座',()=>connect({type:'join',token}))
    }
    if(token===null) {
      let seat
      try {seat=takeSeat(roomURL(location,endpoint()))}catch {}
      if(!seat)return setup()
      checkpoint=seat.saved
      return connect({type:'resume',key:seat.key,reload:true,round:seat.round,saved:!!checkpoint,hidden:document.hidden})
    }
    clearSeat()
    if(!isToken(token)){
      prompt('邀请无效',errors.invite,'输入房间码',setup,'',true)
      return notice.show(errors.invite)
    }
    previewToken=token
    connect({type:'preview',token})
  }

  function configure(parent,key) {
    const options=[...$(parent).querySelectorAll('button')]
    for(const b of options) {
      if(key==='track') {
        const {points}=courseMap(false,240,120,10,b.dataset.track)
        b.querySelector('path').setAttribute('d','M'+points.map(p=>Math.round(p.x)+' '+Math.round(p.y)).join('L')+'Z')
      }
      b.onclick=()=>{
        rules[key==='track'?'route':key]=b.dataset[key]
        for(const el of options)el.setAttribute('aria-pressed',String(el===b))
      }
    }
  }
  configure('onlineTracks','track')
  configure('roomLevels','level')
  function laps(change) {
    rules.laps=clamp(rules.laps+change,1,9)
    $('roomLaps').textContent=rules.laps+' 圈'
    $('roomMinus').disabled=rules.laps===1
    $('roomPlus').disabled=rules.laps===9
  }
  $('roomMinus').onclick=()=>laps(-1)
  $('roomPlus').onclick=()=>laps(1)
  $('roomCreate').onclick=()=>connect({type:'create',rules:{...saved}})
  function explore(items,note) {
    const list=$('publicRooms')
    list.replaceChildren()
    $('roomBrowse').textContent=items?'刷新':'查看列表'
    for(const item of items||[]) {
      const li=document.createElement('li'),label=document.createElement('span'),button=document.createElement('button')
      label.textContent=description(item.rules)
      button.textContent='加入　'+item.count+'/4'
      button.onclick=()=>connect({type:'select',public:true,id:item.id})
      li.append(label,button)
      list.append(li)
    }
    panel('roomExplore',items?.length===0?'还没有可加入的公开房，试试随机匹配。':note)
  }
  $('moreRaces').onclick=()=>explore()
  $('backToFriends').onclick=setup
  $('matchNow').onclick=()=>connect({type:'match',public:true})
  $('openPublic').onclick=()=>connect({type:'openPublic',public:true})
  $('roomBrowse').onclick=()=>connect({type:'list',public:true})
  $('roomScores').onclick=$('raceScores').onclick=()=>{
    if(!state?.standings)return
    const {rounds,entries}=state.standings
    $('teamRounds').textContent='已赛 '+rounds+' 局'
    $('teamRows').replaceChildren()
    for(const {rank,slot,earned,points,wins} of entries) {
      const row=document.createElement('li'),place=document.createElement('b')
      const name=document.createElement('span'),score=document.createElement('strong')
      const detail=document.createElement('small')
      row.style.setProperty('--paint',liveries[IDS[slot]])
      place.textContent=rank
      name.textContent='#'+NAMES[slot]+' '+CALLSIGNS[slot]+(slot===wire.slot?' · 你':'')
      detail.textContent=wins+' 胜　+'+earned
      score.textContent=points+' 分'
      row.append(place,name,detail,score)
      $('teamRows').append(row)
    }
    $('backFromScores').textContent=state.phase==='lobby'?'返回房间':'返回成绩'
    panel('teamBoard')
  }
  function closeScores() {
    $('teamBoard').hidden=true
    if(state?.phase==='lobby')drawRoom()
    else if(link)dialog.close()
    else onMessage(state)
  }
  $('backFromScores').onclick=closeScores
  $('roomEdit').onclick=()=>{
    if(!state||wire.slot)return
    rules={...state.rules}
    for(const b of dialog.querySelectorAll('[data-track],[data-level]'))
      b.setAttribute('aria-pressed',String(b.dataset.track===rules.route||b.dataset.level===rules.level))
    laps(0)
    panel('roomOptions','应用后，所有车手都会收到新规则。')
  }
  $('discardRules').onclick=()=>drawRoom()
  $('applyRules').onclick=()=>{
    if(!wire?.connected||changing||!wire.send({type:'rules',rules}))return
    // Leave the editor immediately, but do not offer to start under the
    // old revision during the round trip (including queued room messages).
    changing=state.revision
    drawRoom()
  }
  $('roomLock').onclick=()=>wire.send({type:'lock',locked:!state.locked})
  $('roomApproval').onclick=()=>wire.send({type:'approval',enabled:!state.approval})
  function join() {
    if(connecting||wire||$('roomSetup').hidden)return
    const code=digits(codeInput.value)
    if(isCode(code)) {
      codeInput.blur()
      connect({type:'join',code})
    }else warn(errors.digits,'再看一下房号')
  }
  codeInput.oninput=e=>{
    if(e.isComposing)return
    const value=digits(codeInput.value)
    if(value==null) {
      codeInput.value=''
      warn(errors.digits,'再看一下房号')
      return
    }
    if(value&&$('roomNote').hasAttribute('data-error')){
      notice.clear()
      note('输入 6 位数字，输完自动加入。')
    }
    // Keep the logical digit position when grouping, including edits
    // before the separator. Replacing value alone jumps to the end.
    const grouped=groupCode(value)
    if(grouped!==codeInput.value) {
      const before=digits(codeInput.value.slice(0,codeInput.selectionStart)).length
      const afterSpace=before>3 || (before===3 && e.inputType==='deleteContentForward')
      const caret=before+Number(afterSpace)
      codeInput.value=grouped
      codeInput.setSelectionRange(caret,caret)
    }
    if(value.length===6)join()
  }
  codeInput.oncompositionend=()=>codeInput.oninput({})
  $('roomJoin').onsubmit=e=>{e.preventDefault();join()}
  function stopRace() {
    if(link && confirm.open)confirm.close()
    link?.dispose()
    link=null
  }
  function clearInvite() {
    drawn=inviteURL=null
    $('manualCopy').value=''
    $('manualCopy').hidden=true
    $('roomQR').width=$('largeQR').width=1
    $('inviteCode').textContent=$('largeCode').textContent=''
    $('zoomQR').disabled=true
  }
  function reset() {
    attempt++
    connecting=false
    clearTimeout(lossNotice)
    notice.clear()
    if(visit){visit.until=performance.now()+REJOIN_MS;visit=null}
    stopRace()
    if(paired)face.release()
    if(confirm.open)confirm.close()
    wire?.leave()
    wire=state=loading=previewToken=null
    changing=prepared=0
    checkpoint=restoring=null
    if(endpoint())clearSeat()
    clearInvite()
    $('roomProof').textContent=$('hostProof').textContent=''
    $('promptAction').onclick=null
    codeInput.value=''
    for(const row of rows)row.disarm()
    $('raceScores').hidden=true
    clearInterval(timer)
    note()
  }
  function exit() {
    reset()
    paired=false
    dialog.close()
    returnToGarage()
  }
  function leave() {
    if(!$('teamBoard').hidden)return closeScores()
    if(!$('roomOptions').hidden||!$('roomEnlarged').hidden)return drawRoom()
    if(wire?.slot===0 && state?.players.some((p,i)=>p && i>0))confirm.showModal()
    else exit()
  }
  $('stayHere').onclick=()=>confirm.close()
  $('leaveNow').onclick=exit
  $('roomOfflineBack').onclick=exit
  $('roomClose').onclick=leave
  dialog.addEventListener('cancel',e=>{
    e.preventDefault()
    if(!$('faceRoom').hidden && face?.back())return
    leave()
  })
  for(const el of [confirm,dialog])el.addEventListener('keydown',e=>e.stopPropagation())
  function park() {
    if(!wire?.seatKey || !state)return false
    return parkSeat(roomURL(location,endpoint()),wire,state,link?.checkpoint||checkpoint)
  }
  document.addEventListener('visibilitychange',()=>{
    if(endpoint()) {
      if(document.hidden)park()
      else if(!parked)clearSeat()
    }
    link?.visibility()
    if(wire?.connected)wire.send({type:'background',hidden:document.hidden})
  })
  window.addEventListener('pagehide',()=>{
    parked=park()
    if(parked){
      clearInterval(timer)
      wire.detach()
      return
    }
    // A static peer cannot be restored by the browser's back-forward
    // cache. Dispose the UI too, or it still advertises two ready cars.
    if(!dialog.open&&!wire&&!connecting&&!paired)return
    returning=true
    reset()
    paired=false
    dialog.close()
  })
  window.addEventListener('pageshow',e=>{
    if(e.persisted && parked)location.reload()
    else if(e.persisted&&returning){
      returning=false
      if(direct||endpoint())setup(errors.returned)
      else returnToGarage()
    }
  })

  const rows=IDS.map((id,i)=>{
    const el=document.createElement('li')
    const badge=document.createElement('b'),name=document.createElement('span')
    const ready=document.createElement('strong'),remove=document.createElement('button')
    el.style.setProperty('--paint',liveries[id])
    badge.textContent=NAMES[i]
    remove.textContent='×'
    remove.setAttribute('aria-label','移除 '+NAMES[i]+' 号车手')
    let armed
    function disarm(){
      clearTimeout(armed)
      delete remove.dataset.armed
      remove.textContent='×'
    }
    remove.onclick=()=>{
      const generation=state.players[i]?.generation
      if(!generation)return
      if(remove.dataset.armed===String(generation)) {
        disarm()
        wire.send({type:'remove',slot:i,generation})
      } else {
        disarm()
        remove.textContent='移出？'
        remove.dataset.armed=String(generation)
        armed=setTimeout(disarm,3500)
      }
    }
    el.append(badge,name,ready,remove)
    $('roomSeats').append(el)
    return {el,name,ready,remove,disarm}
  })
  function stats() {
    if(!wire||!state || state.phase!=='lobby')return
    const peers=wire.slot?[0]:[1,2,3].filter(i=>state.players[i]?.connected)
    const list=peers.map(i=>wire.info(i))
    const path=[...new Set(list.map(v=>v.mode))].join(' / ')
    const rtt=Math.round(Math.max(0,...list.map(v=>v.rtt)))
    $('roomPing').textContent=!wire.connected?'正在重连…':!peers.length?(state.public?'等待车手匹配':'等待好友加入'):
      (wire.paired?'已直连 · ':'')+path+' · '+(peers.length>1?'最高 ':'')+rtt+' ms'
    $('retryPeer').hidden=state.public||!list.some(v=>v.mode!=='WebRTC')

  }
  function drawRoom() {
    const {rules:r,players,pending,locked}=state
    const invite=locked?null:state.invite
    const slot=wire.slot,host=slot===0,me=players[slot]
    const n=players.filter(Boolean).length
    const allowed=wire.connected && !changing && n>=2 && players.every(p=>!p||p.connected&&p.ready&&!p.away) && !pending
    const note=changing?'正在同步比赛规则…':(state.reason&&errorText(state.reason)) || (state.hold?'等待房主恢复连接':
      allowed?host?'车手已就绪，发车后同步倒数。':'准备完成，等待房主发车。':
      n<2?'再来 1 位车手即可发车，空位由 AI 补齐。':'载入完成后自动就绪，保持游戏在前台。')
    panel('roomGrid',note)
    $('roomTrack').textContent=course(false,r.route).title+' · '+r.laps+' 圈'
    $('raceRules').textContent=n+' 名真人 · '+(4-n)+' 辆 AI（'+LEVELS[r.level]+'） · 原厂 458'
    $('roomEdit').hidden=!host
    $('roomAdmin').hidden=!host||!!wire.paired
    $('roomEdit').disabled=!!changing
    $('roomApproval').hidden=state.public
    $('roomApproval').setAttribute('aria-pressed',String(state.approval))
    $('roomApproval').textContent=state.approval?'审批已开':'开启审批'
    $('roomLock').setAttribute('aria-pressed',String(locked))
    $('roomLock').textContent=locked?'解锁':'锁房'
    // Revoke a leaked invitation before reopening, without a join window.
    $('renewInvite').hidden=state.public
    $('invitePanel').hidden=!invite||!!pending
    $('confirmPanel').hidden=!pending
    $('seatPanel').hidden=!!(invite||pending)
    if(invite) {
      if(drawn!==invite.token) {
        // Private Sites viewers may invite players who cannot open the private site.
        const address=direct && location.hostname.endsWith('.chatgpt.site')
          ?new URL('https://duang28.github.io/ctrl-r/'):new URL(location.pathname,location.origin)
        address.hash='join='+invite.token
        drawn=invite.token
        inviteURL=address.href
        qrModule??=import('./vendor/uqr.mjs?v=68')
        qrModule.then(({encode})=>{
          if(drawn!==invite.token)return
          invitation($('roomQR'),inviteURL,encode)
          $('zoomQR').disabled=false
        }).catch(()=>{
          if(drawn!==invite.token)return
          qrModule=null
          $('inviteHint').textContent='二维码暂不可用，请分享房号。'
          notice.show($('inviteHint').textContent,'二维码没显示出来')
        })
      }
      $('inviteCode').textContent=groupCode(invite.code)
      $('inviteHint').textContent=n===4?'车位已满':!direct&&local()?'本机地址 · 仅供本机试玩':state.approval?'扫码或报房号 · 由你确认':'同一邀请可发给 3 位好友'
    }
    if(pending) {
      $('confirmLabel').textContent='待确认 · '+state.queue+' 人'
      $('hostProof').textContent=pending.check
    }
    $('mySeat').textContent='#'+NAMES[slot]
    $('mySeat').style.color=liveries[IDS[slot]]
    $('seatTip').textContent=wire.paired?(matchMedia('(pointer:coarse)').matches?'左手转向 · 右手踩油门':'W 或 ↑ 加速 · ← → 转向'):
      locked?'已锁房 · 停止加入':state.public?'公开房 · 仅用服务器转发':CALLSIGNS[slot]+' · 458 Italia'
    players.forEach((p,i)=>{
      const {el,name,ready,remove,disarm}=rows[i]
      if(remove.dataset.armed && remove.dataset.armed!==String(p?.generation))disarm()
      el.classList.toggle('vacant',!p)
      name.textContent=!p?'AI 补位':(i?CALLSIGNS[i]:'房主')+(i===slot?' · 你':'')
      const connected=p?.connected&&(i!==slot||wire.connected)
      ready.textContent=!p?'自动':!connected?'重连中':p.away?'暂离':changing?'同步中':p.ready?'已就绪':'加载中'
      ready.classList.toggle('ready',!!(!changing && connected && p.ready && !p.away))
      remove.hidden=!!wire.paired||!host||!p||!i
    })
    $('roomStart').disabled=!allowed
    $('roomStart').hidden=!host
    $('roomReady').textContent=!wire.connected?'等待连接恢复':changing?'同步规则中':me.away?'回到前台后就绪':me.ready?'已自动就绪':'正在加载赛道…'
    stats()
  }
  $('zoomQR').onclick=()=>{
    notice.clear()
    const src=$('roomQR'),large=$('largeQR')
    large.width=large.height=src.width
    large.getContext('2d').drawImage(src,0,0)
    $('largeCode').textContent=$('inviteCode').textContent
    panel('roomEnlarged')
  }
  $('unzoomQR').onclick=()=>drawRoom()
  async function copy() {
    const url=inviteURL
    if(!url)return
    try {
      await navigator.clipboard.writeText(url)
      if(inviteURL===url)$('roomNote').textContent='邀请链接已复制，可发给三位好友。'
    } catch {
      if(inviteURL!==url)return
      const input=$('manualCopy')
      input.value=url
      input.hidden=false
      input.focus()
      input.select()
      $('roomNote').textContent='长按或按 Ctrl+C 复制，也可直接告诉朋友房号。'
    }
  }
  $('copyInvite').onclick=copy
  $('shareInvite').hidden=typeof navigator.share!=='function'
  $('shareInvite').onclick=async()=>{
    const url=inviteURL
    if(!url)return
    try {await navigator.share({title:'CTRL//R · 失控键 · 面对面联机',text:'一起跑一场，点链接入座',url})}
    catch(e){if(e.name!=='AbortError'&&url===inviteURL)await copy()}
  }
  $('roomStart').onclick=()=>{
    if(wire.send({type:'start',revision:state.revision})) {
      $('roomStart').disabled=true
      $('roomReady').textContent='正在请求发车…'
    }
  }
  $('retryPeer').onclick=()=>wire.retry()
  $('renewInvite').onclick=()=>wire.send({type:'renew'})
  for(const key of ['allowSeat','denySeat'])$(key).onclick=()=>{
    if(state.pending)wire.send({type:'decide',accept:key==='allowSeat',id:state.pending.id})
  }
  function problem(reason) {
    const joining=!state && !$('roomPrompt').hidden
    const retype=joining&&isCode(digits(codeInput.value))&&document.activeElement===document.body
    reset()
    if(paired)return face.home(reason)
    if(reason==='unavailable'){
      explore()
      return warn(errors.unavailable,'没能加入')
    }
    if(joining && ['invite','rate','changed','offline','full','started','pending','service','locked','pairing','signal'].includes(reason)) {
      setup(errors[reason],retype)
      return
    }
    const title=reason==='host'?'房间已结束':'暂时无法参赛'
    prompt(title,errorText(reason),'返回联机大厅',setup,'',true)
    notice.show(errorText(reason),title)
  }
  function onMessage(m) {
    if(m.type==='preview'||m.type==='rooms') {
      const token=previewToken
      previewToken=null
      attempt++
      wire.leave()
      wire=null
      clearInterval(timer)
      if(m.type==='rooms')return explore(m.items)
      prompt('好友邀请你参赛',description(m.rules)+'　·　'+m.count+'/4 已入座'+
        (m.approval?'　·　房主确认后加入':''),'入座',()=>connect({type:'join',token}))
      return
    }
    if(m.type==='closed')return problem(m.reason)
    if(m.type==='error') {
      if(m.reason==='discovery'&&state?.invite){
        state={...state,invite:null}
        clearInvite()
      }
      if(changing || (state?.phase==='lobby' && (!$('roomGrid').hidden||!$('roomEnlarged').hidden))){changing=0;drawRoom()}
      warn(errorText(m.reason),'这次没成功')
      return
    }
    if(m.type==='waiting')return prompt('等待房主确认',description(m.rules)+'。请向房主出示上方核验码。','取消申请',()=>{reset();setup()},m.check)
    if(m.type!=='room')return
    const reading=!$('teamBoard').hidden && state?.phase===m.phase && m.standings
    if(state?.phase!==m.phase||(!state?.invite&&m.invite))notice.clear()
    // Revoke every representation, even while a full-screen QR or a rule
    // editor is covering the lobby. A late clipboard callback must lose too.
    if(drawn&&(m.locked||m.invite?.token!==drawn))clearInvite()
    state=m
    if(m.revision!==changing)changing=0
    $('raceScores').hidden=m.phase!=='finished' || !m.standings
    if(reading)return link?.update(m)
    $('teamBoard').hidden=true
    if(m.phase==='lobby') {
      stopRace()
      checkpoint=restoring=null
      if(wire.slot===0&&!m.public&&!wire.paired)remember(m.rules)
      warm()
      if($('roomOptions').hidden && ($('roomEnlarged').hidden || m.pending || !drawn))drawRoom()
      if(['loading','short','recovery'].includes(m.reason))warn(errorText(m.reason),'暂时不能发车')
      return
    }
    if(m.phase==='loading') {
      const players=m.players.filter(Boolean)
      const mine=m.players[wire.slot].loaded
      prompt(mine?'等待其他车手':'正在载入赛道',description(m.rules)+'\n'+
        (mine?'本机已就绪':'首次绘制可能需要几秒，请保持在前台')+'\n画面就绪 '+players.filter(p=>p.loaded).length+'/'+players.length,
        '取消发车',()=>wire.send({type:'cancel',round:m.round}))
    } else dialog.close()
    if(link)return link.update(m)
    if(m.phase==='finished') {
      const rows=m.result.map((row,i)=>(i+1)+'　#'+NAMES[row.slot]+'　'+
        (row.time==null?'未完赛':Math.floor(row.time*100+1e-8)/100+' 秒'))
      const voted=m.players[wire.slot].ready
      prompt('本局成绩',rows.join('\n')+(voted?'\n正在等待其他车手':''),voted?'':'再来一局',
        ()=>wire.send({type:'again',round:m.round}))
      return
    }
    if(!createLink || prepared!==m.revision) {
      if(restoring)return
      const task=restoring={round:m.round}
      prompt('正在回到比赛','正在恢复你的赛车和赛道…')
      Promise.all([prepare(m.rules),import('./link.mjs?v=114')]).then(([,mod])=>{
        if(task!==restoring || state.round!==task.round)return
        createLink=mod.createLink
        prepared=m.revision
        restoring=null
        onMessage(state)
      }).catch(()=>{if(task===restoring)problem('worker')})
      return
    }
    function failed() {
      if(wire.slot===0&&state?.players[0]?.recovering)wire.send({type:'restoreFailed',round:m.round})
      else problem('worker')
    }
    try {
      const race=link=createLink(wire,m,leave,failed,checkpoint)
      checkpoint=null
      const enter=()=>{
        if(link===race)launch(race).catch(()=>{if(link===race)failed()})
      }
      // Paint the loading panel before a cold WebGL draw occupies the
      // main thread. A cancelled start must never enter the old grid.
      if(m.phase==='loading')requestAnimationFrame(()=>requestAnimationFrame(enter))
      else enter()
    } catch {failed()}
  }
  async function connect(hello) {
    if(wire||connecting)return
    const current=++attempt
    connecting=true
    notice.clear()
    prompt(hello.type==='preview'?'正在查看邀请…':'正在连接…','请保持此页面打开。','取消',()=>{reset();setup()})
    try {
      const url=roomURL(location,endpoint())
      if(!url&&!direct)return panel('roomOffline')
      const start=direct?(await import('./direct.mjs?v=115')).connectDirect:connectRoom
      if(current!==attempt)return
      attach(start,{url,hello:identify(hello,url)})
    } catch {if(current===attempt)problem(direct?'pairing':'service')}
    finally {if(current===attempt)connecting=false}
  }
  function attach(connect,options) {
    const current=attempt
    const owner=connect({...options,
      onMessage:m=>{if(current===attempt&&wire===owner)onMessage(m)},
      onData:(i,m)=>{if(current===attempt&&wire===owner)link?.receive(i,m)},
      onStatus:online=>{
        if(current!==attempt||wire!==owner)return
        link?.connection(online)
        clearTimeout(lossNotice)
        if(online){
          notice.clear()
          if(state)note()
        }
        if(online && (document.hidden || state?.players[wire.slot]?.away))
          wire.send({type:'background',hidden:document.hidden})
        if(!online){
          changing=0
          if(state?.phase==='lobby'&&!$('roomGrid').hidden)drawRoom()
          note('连接中断，正在重连…')
          $('roomStart').disabled=true
          lossNotice=setTimeout(()=>{
            if(current===attempt&&wire===owner&&!wire.connected)
              warn('连接断开了。请留在这页等自动重连。','正在重新连接')
          },1200)
        }
      }
    })
    wire=owner
    timer=setInterval(stats,500)
  }
  function connected(channels) {
    // Once the channels open, cancellation must also release the room wire.
    prompt('正在入座…','两台设备都要留在游戏里。','取消',()=>{reset();face.home()})
    try {attach(connectFace,channels)}
    catch {channels.pc.close();problem('network')}
  }
  return show
}
