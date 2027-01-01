// Keep the invitation and code paths independent of WebGL compilation.
// Normal single-player starts the original script immediately. An invitation
// fetches no garage, model, or race assets until a player accepts or leaves.
;(()=>{
  const $=id=>document.getElementById(id)
  const fast=!!document.documentElement.dataset.invited
  const configured=!!document.querySelector('meta[name=neon-room]')?.content.trim()
  const direct=!configured && isSecureContext && typeof RTCPeerConnection==="function" && location.protocol!=="file:"
  let loading,ready,failed,room,release,opening=false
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
    const invitation=location.hash.startsWith('#face=')?location.hash.slice(6):null
    if(invitation!==null)history.replaceState(history.state,'',location.pathname+location.search)
    if(opening || !$('race').hidden || $('onlineRoom').open)return
    opening=true
    release?.()
    if(configured||direct)window.neonGarage.cancelDefault?.()
    try{
      room??=import('./online/lobby.mjs?v=114').then(mod=>mod.installRoom({direct,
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
      if($('race').hidden && !$('onlineRoom').open)await open(invitation)
    }catch{
      room=null
      returnToGarage()
      $('screenHint').textContent='面对面联机载入失败，请刷新后重试'
      $('screenHint').hidden=false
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
