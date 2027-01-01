// Keep the invitation and code paths independent of WebGL compilation.
// Normal single-player starts the original script immediately. An invitation
// fetches no garage, model, or race assets until a player accepts or leaves.
;(()=>{
  const $=id=>document.getElementById(id)
  const fast=!!document.documentElement.dataset.invited
  const configured=!!document.querySelector('meta[name=neon-room]')?.content.trim()
  const direct=!configured && isSecureContext && typeof RTCPeerConnection==="function" && location.protocol!=="file:"
  let loading,ready,failed,room,release,opening=false,request=0
  // A body-level z-index cannot cover a native modal. Keep one non-interactive
  // live region in the foreground layer, and count only visible reading time.
  const toast=$('roomToast'),title=$('roomToastTitle'),text=$('roomToastText')
  let dismiss
  function clearNotice(){
    clearTimeout(dismiss)
    toast.hidden=true
    title.textContent=text.textContent=''
  }
  function timeNotice(){
    clearTimeout(dismiss)
    if(!toast.hidden&&!document.hidden)dismiss=setTimeout(clearNotice,7200)
  }
  // On phones the keyboard can pan a smaller visual viewport over the
  // layout viewport. Follow it without moving focus or scrolling the form.
  function placeNotice(){
    if(toast.hidden)return
    const view=window.visualViewport
    const top=view?.offsetTop||0,left=view?.offsetLeft||0
    const right=left+(view?.width||innerWidth),bottom=top+(view?.height||innerHeight)
    const edge=(key,n)=>toast.style.setProperty('--toast-'+key,Math.max(0,n)+'px')
    edge('top',top)
    edge('left',left)
    edge('right',innerWidth-right)
    const box=toast.getBoundingClientRect()
    if(toast.parentNode===$('onlineRoom')){
      const close=$('roomClose').getBoundingClientRect()
      if(close.left>left+235&&close.left<box.right&&close.top<box.bottom&&close.bottom>box.top)
        edge('right',innerWidth-close.left)
    }
    const input=document.activeElement
    if(input?.matches('input,textarea')){
      const field=input.getBoundingClientRect(),r=toast.getBoundingClientRect()
      if(field.top<r.bottom&&field.bottom>r.top&&bottom-field.bottom>r.height+24)
        edge('top',field.bottom)
    }
  }
  function warn(message,heading='没能配对'){
    const parent=$('leaveRoom').open?$('leaveRoom'):$('onlineRoom').open?$('onlineRoom'):
      document.activeElement?.closest('dialog[open]')||document.querySelector('dialog[open]')||
      (!$('race').hidden?$('race'):document.body)
    if(!toast.hidden&&toast.parentNode===parent&&title.textContent===heading&&text.textContent===message)return
    if(toast.parentNode!==parent)parent.append(toast)
    toast.hidden=false
    title.textContent=heading
    text.textContent=message
    placeNotice()
    timeNotice()
  }
  for(const dialog of document.querySelectorAll('dialog'))dialog.addEventListener('close',()=>{
    if(!dialog.open&&toast.parentNode===dialog)clearNotice()
  })
  document.addEventListener('visibilitychange',timeNotice)
  window.addEventListener('resize',placeNotice)
  window.visualViewport?.addEventListener('resize',placeNotice)
  window.visualViewport?.addEventListener('scroll',placeNotice)
  const notice={show:warn,clear:clearNotice}
  const boot=()=>{
    if(loading)return loading
    loading=new Promise((resolve,reject)=>{ready=resolve;failed=reject})
    if(fast)window.preloadGarage()
    const script=document.createElement('script')
    script.src=$('garageScript').content.querySelector('script').src
    script.onerror=()=>failed(Error('Game assets unavailable'))
    document.body.append(script)
    return loading
  }
  const returnToGarage=()=>{
    request++
    clearNotice()
    opening=false
    delete document.documentElement.dataset.invited
    boot().catch(()=>{})
  }
  window.neonGarage={
    skipShowroom:()=>(configured||direct) && (opening || $('onlineRoom').open),
    ready:(enterRace,prepare)=>ready({enterRace,prepare}),
    failed:e=>failed(e)
  }
  async function show(){
    const hash=/^#(join|face)=(.*)$/.exec(location.hash)
    const invitation=hash?{kind:hash[1],value:hash[2]}:null
    // Always consume a fragment, even during a race. An ignored invitation
    // must never become the default the next time the player opens Friends.
    if(hash)history.replaceState(history.state,'',location.pathname+location.search)
    if(!$('race').hidden){
      if(hash)warn('你正在比赛。退出比赛后，再打开朋友的邀请。','先完成这场比赛')
      return
    }
    if(!hash&&(opening||$('onlineRoom').open))return
    const current=++request
    opening=true
    release?.()
    if(configured||direct)window.neonGarage.cancelDefault?.()
    try{
      room??=import('./online/lobby.mjs?v=115').then(mod=>mod.installRoom({direct,notice,
        launch:async link=>{
          const game=await boot()
          if(!link.stopped)await game.enterRace(link)
        },
        prepare:async rules=>{
          const game=await boot()
          await game.prepare(rules.route)
        },
        returnToGarage
      }))
      const open=await room
      if(current===request&&$('race').hidden)await open(invitation)
    }catch{
      if(current!==request)return
      room=null
      returnToGarage()
      $('screenHint').textContent='面对面联机载入失败，请刷新后重试'
      $('screenHint').hidden=false
      warn('请检查网络，刷新后再试一次。','联机页面没打开')
    }
  }
  for(const id of ['onlinePlay','modeOnline']){
    $(id).disabled=false
    $(id).onclick=show
  }
  window.addEventListener('hashchange',()=>{if(/^#(?:join|face)=/.test(location.hash))show()})
  if(fast)show()
  else if(configured) {
    // Preload in parallel, postponing only showroom assembly and its first
    // synchronous draw. An explicit choice always wins over the idle timer.
    window.neonGarage.firstView=new Promise(resolve=>{
      const select=event=>{
        if(event?.target?.closest?.('#onlinePlay,#modeOnline,#onlineRoom'))return
        document.removeEventListener('pointerdown',select,true)
        document.removeEventListener('keydown',select,true)
        clearTimeout(timer)
        release=null
        resolve()
        if(!opening)returnToGarage()
      }
      release=select
      const timer=setTimeout(select,3000)
      document.addEventListener('pointerdown',select,true)
      document.addEventListener('keydown',select,true)
    })
    requestAnimationFrame(()=>setTimeout(()=>{if(!opening)returnToGarage()},400))
  }
  else returnToGarage()
})()
