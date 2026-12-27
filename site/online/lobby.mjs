import {encode} from './vendor/uqr.mjs?v=68'
import {course,courseMap} from '../course.mjs?v=73'
import {liveries} from '../opponents.mjs?v=77'
import {LEVELS,IDS,NAMES,isCode,isToken,clamp} from './protocol.mjs?v=68'
import {roomURL,connectRoom} from './transport.mjs?v=68'
import {createLink} from './link.mjs?v=68'

const errors={
  service:'未连上房间服务。请检查服务是否在运行、连接地址是否正确。局域网玩家需要打开电脑显示的同一地址。',
  version:'游戏版本不同，请双方刷新后重新邀请。',
  rate:'尝试次数过多，请等一分钟再试。',
  invite:'邀请已使用、已过期或房间已满，请向房主获取新码。',
  rules:'请选择有效的赛道、圈数和 AI 难度。',
  expired:'申请或重连已过期，请使用新码加入。',
  removed:'房主已移除你的车位。',declined:'房主未接受申请，请重新核对邀请。',
  timeout:'重连超时或房间已到期，请重新建房。',host:'房主已结束房间。',
  loading:'赛道加载超时或车手取消了发车，请重新准备。',
  short:'至少需要两名真人，请邀请车手。',busy:'房间服务繁忙，请稍后重试。',
  ready:'请等所有车手准备好再发车。',worker:'赛道或模拟线程加载失败，请刷新重试。'
}
const local=()=>['127.0.0.1','localhost','[::1]'].includes(location.hostname)
const description=r=>course(false,r.route).title+' · '+r.laps+' 圈 · AI '+LEVELS[r.level]
function invitation(canvas,token) {
  const address=new URL(location.pathname,location.origin)
  address.hash='join='+token
  const qr=encode(address.href,{ecc:'M',border:4})
  const size=qr.size*8
  canvas.width=canvas.height=size
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='white'
  ctx.fillRect(0,0,size,size)
  ctx.fillStyle='#031220'
  qr.data.forEach((line,y)=>line.forEach((v,x)=>{if(v)ctx.fillRect(x*8,y*8,8,8)}))
}

export function installRoom(launch) {
  const $=id=>document.getElementById(id)
  const dialog=$('onlineRoom'),confirm=$('leaveRoom')
  const panels=['roomSetup','roomPrompt','roomGrid','roomOffline']
  const endpoint=()=>document.querySelector('meta[name=neon-room]')?.content.trim()
  let wire,state,link,drawn,timer
  const rules={route:'port',level:'standard',laps:1}
  function panel(id,note='') {
    for(const key of panels)$(key).hidden=key!==id
    $('roomNote').textContent=note
    if(!dialog.open)dialog.showModal()
  }
  function prompt(title,text,action,callback,proof='') {
    panel('roomPrompt')
    $('promptTitle').textContent=title
    $('promptText').textContent=text
    $('roomProof').hidden=!proof
    $('roomProof').textContent=proof
    $('promptAction').hidden=!action
    $('promptAction').textContent=action
    $('promptAction').onclick=callback
  }
  function setup() {
    panel('roomSetup','四车竞速 · 统一原厂 458 自动挡 · 空位由 AI 补齐')
    $('roomCode').value=''
    dialog.scrollTop=0
  }
  function show() {
    if(dialog.open)return
    const token=location.hash.startsWith('#join=')?location.hash.slice(6):null
    // Drop the fragment before any subsequent navigation. The URL and
    // one-time key are neither persisted nor passed to a QR API.
    if(token!==null)history.replaceState(history.state,'',location.pathname+location.search)
    if(!endpoint())return panel('roomOffline')
    if(token===null)return setup()
    if(!isToken(token))return prompt('邀请无效',errors.invite,'输入房间码',setup)
    prompt('收到面对面邀请','确认加入后，请与房主核对屏幕上的四位数字。','申请加入',
      ()=>connect({type:'join',token}))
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
  laps(0)
  $('roomMinus').onclick=()=>laps(-1)
  $('roomPlus').onclick=()=>laps(1)
  $('roomCreate').onclick=()=>connect({type:'create',rules:{...rules}})
  $('roomJoin').onsubmit=e=>{
    e.preventDefault()
    const code=$('roomCode').value.trim()
    if(isCode(code))connect({type:'join',code})
  }
  function stopRace() {
    if(link && confirm.open)confirm.close()
    link?.dispose()
    link=null
  }
  function reset() {
    stopRace()
    if(confirm.open)confirm.close()
    wire?.leave()
    wire=state=drawn=null
    clearInterval(timer)
    $('roomQR').width=1
    $('inviteCode').textContent=''
  }
  function exit() {
    reset()
    dialog.close()
  }
  function leave() {
    if(wire?.slot===0 && state?.players.some((p,i)=>p && i>0))confirm.showModal()
    else exit()
  }
  $('stayHere').onclick=()=>confirm.close()
  $('leaveNow').onclick=exit
  $('roomClose').onclick=leave
  $('roomOfflineBack').onclick=exit
  dialog.addEventListener('cancel',e=>{e.preventDefault();leave()})
  for(const el of [confirm,dialog])el.addEventListener('keydown',e=>e.stopPropagation())
  document.addEventListener('visibilitychange',()=>{
    link?.visibility()
    if(wire?.connected)wire.send({type:'background',hidden:document.hidden})
  })
  window.addEventListener('pagehide',()=>{if(wire)exit()})
  window.addEventListener('hashchange',()=>{if(!wire && location.hash.startsWith('#join='))show()})

  const rows=IDS.map((id,i)=>{
    const el=document.createElement('li')
    const badge=document.createElement('b'),name=document.createElement('span')
    const ready=document.createElement('strong'),remove=document.createElement('button')
    el.style.setProperty('--paint',liveries[id])
    badge.textContent=NAMES[i]
    remove.textContent='×'
    remove.setAttribute('aria-label','移除 '+NAMES[i]+' 号车手')
    remove.onclick=()=>wire.send({type:'remove',slot:i})
    el.append(badge,name,ready,remove)
    $('roomSeats').append(el)
    return {el,name,ready,remove}
  })
  function stats() {
    if(!wire||!state || state.phase!=='lobby')return
    const peers=wire.slot?[0]:[1,2,3].filter(i=>state.players[i]?.connected)
    const list=peers.map(i=>wire.info(i))
    const path=[...new Set(list.map(v=>v.mode))].join(' / ')
    const rtt=Math.round(Math.max(0,...list.map(v=>v.rtt)))
    $('roomPing').textContent=!wire.connected?'正在重连…':!peers.length?'等待好友加入':
      path+' · '+(peers.length>1?'最高 ':'')+rtt+' ms'
    $('retryPeer').hidden=!list.some(v=>v.mode!=='WebRTC')
    if(state.invite)$('inviteTime').textContent=Math.max(0,Math.ceil((state.invite.until-wire.serverNow())/1000))+' s 后换码'
  }
  function drawRoom() {
    const {rules:r,players,invite,pending}=state
    const slot=wire.slot,host=slot===0,me=players[slot]
    const n=players.filter(Boolean).length
    const allowed=n>=2 && players.every(p=>!p||p.connected&&p.ready&&!p.away) && !pending
    const note=errors[state.reason] || (state.hold?'等待房主恢复连接':
      allowed?host?'车手已就绪，发车后同步倒数。':'准备完成，等待房主发车。':
      '每位车手都要准备，空位由 AI 补齐。')
    panel('roomGrid',note)
    $('roomTrack').textContent=course(false,r.route).title+' · '+r.laps+' 圈'
    $('raceRules').textContent=n+' 名真人 · '+(4-n)+' 辆 AI（'+LEVELS[r.level]+'） · 原厂 458'
    $('invitePanel').hidden=!invite
    $('confirmPanel').hidden=!pending
    $('seatPanel').hidden=!!(invite||pending)
    if(invite) {
      if(drawn!==invite.token) {
        invitation($('roomQR'),invite.token)
        drawn=invite.token
      }
      $('inviteCode').textContent=invite.code
      $('inviteHint').textContent=local()?'仅本机调试。手机请用局域网地址建房。':'相机扫码 · 每位好友使用新码'
    } else {
      drawn=null
      $('roomQR').width=1
      $('inviteCode').textContent=''
    }
    if(pending)$('hostProof').textContent=pending.check
    $('mySeat').textContent='#'+NAMES[slot]
    $('mySeat').style.color=liveries[IDS[slot]]
    $('seatTip').textContent=n===4?'四个车位已满。':'车身和车位同色。可用 C 或相机按钮切换视角。'
    players.forEach((p,i)=>{
      const {el,name,ready,remove}=rows[i]
      el.classList.toggle('vacant',!p)
      name.textContent=!p?'AI 补位':(i?'车手':'房主')+(i===slot?' · 你':'')
      ready.textContent=!p?'自动':!p.connected?'重连中':p.away?'暂离':p.ready?'已准备':'未准备'
      ready.classList.toggle('ready',!!(p?.connected && p.ready && !p.away))
      remove.hidden=!host||!p||!i
    })
    $('roomStart').disabled=!allowed
    $('roomStart').hidden=!host
    $('roomReady').textContent=me.ready?'取消准备':'准备'
    $('roomReady').classList.toggle('roomPrimary',!me.ready)
    stats()
  }
  $('roomReady').onclick=()=>wire.send({type:'ready',ready:!state.players[wire.slot].ready})
  $('roomStart').onclick=()=>wire.send({type:'start'})
  $('retryPeer').onclick=()=>wire.retry()
  $('renewInvite').onclick=()=>wire.send({type:'renew'})
  for(const key of ['allowSeat','denySeat'])$(key).onclick=()=>{
    if(state.pending)wire.send({type:'decide',accept:key==='allowSeat',id:state.pending.id})
  }
  function problem(reason) {
    reset()
    prompt(reason==='host'?'房间已结束':'暂时无法参赛',errors[reason]||'房间已关闭，请重新加入。','返回联机大厅',setup)
  }
  function onMessage(m) {
    if(m.type==='closed')return problem(m.reason)
    if(m.type==='error') {
      $('roomNote').textContent=errors[m.reason]||'操作未生效，请重试。'
      return
    }
    if(m.type==='waiting')return prompt('等待房主确认',description(m.rules)+'。请向房主出示上方核验码。','取消申请',()=>{reset();setup()},m.check)
    if(m.type!=='room')return
    state=m
    if(m.phase==='lobby') {
      stopRace()
      drawRoom()
      return
    }
    if(m.phase==='loading') {
      const players=m.players.filter(Boolean)
      prompt('正在载入赛道',description(m.rules)+'　·　就绪 '+players.filter(p=>p.loaded).length+'/'+players.length,
        '取消发车',()=>wire.send({type:'cancel',round:m.round}))
    } else dialog.close()
    if(link)return link.update(m)
    function failed() {problem('worker')}
    try {
      const race=link=createLink(wire,m,leave,failed)
      launch(race).catch(()=>{if(link===race)failed()})
    } catch {failed()}
  }
  function connect(hello) {
    if(wire)return
    prompt('连接房间服务…','请保持此页面打开。','取消',()=>{reset();setup()})
    try {
      const url=roomURL(location,endpoint())
      if(!url)return panel('roomOffline')
      wire=connectRoom({url,hello,onMessage,
        onData:(i,m)=>link?.receive(i,m),
        onStatus:connected=>{
          link?.connection(connected)
          if(connected && (document.hidden || state?.players[wire.slot]?.away))
            wire.send({type:'background',hidden:document.hidden})
          if(!connected)$('roomNote').textContent='连接中断，正在重连…'
        }
      })
      timer=setInterval(stats,500)
    } catch {problem('service')}
  }
  return show
}
