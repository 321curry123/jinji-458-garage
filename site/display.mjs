import {deviceClass, modes, picture, renderScale, ResolutionGovernor} from './quality.mjs?v=62'
import {clarityPass} from './clarity.mjs?v=62'

const labels = ['自动', '流畅', '高清', '极致']
const modeKey = 'jinji.display.mode', meterKey = 'jinji.display.stats'
function read(key) { try { return localStorage.getItem(key) } catch { return null } }
function save(key,value) { try { localStorage.setItem(key,value) } catch {} }

export function createDisplay(renderer, types) {
  const device = deviceClass({
    coarse:matchMedia('(pointer: coarse)').matches,
    mobile:navigator.userAgentData?.mobile || /Android|iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1),
    shortSide:Math.min(screen.width,screen.height),
    cores:navigator.hardwareConcurrency, memory:navigator.deviceMemory
  })
  const filter = clarityPass(renderer, types)
  const canvas = renderer.domElement
  const $ = id => document.getElementById(id)
  const dialog = $('qualityDialog'), menu = $('qualityMenu'), garage = $('qualityGarage')
  const stats = $('qualityStats'), meters=[$('garageMeter'),$('raceMeter')]
  const radios = [...dialog.querySelectorAll('input[name="renderMode"]')]
  const stored=read(modeKey)
  let mode=modes.includes(stored) ? stored : 'auto'
  let race=false, pending=false, previous, count=0, duration=0, fps=0, ceiling=2
  let governor=new ResolutionGovernor(), config=picture(device,mode,0)
  let resizeGarage, lastWidth, lastHeight
  const resolution=()=>canvas.width+' × '+canvas.height
  function resetTiming() {
    previous=undefined
    duration=count=fps=0
    governor.resetWindow()
  }
  function updateMeters() {
    const index=Number(race)
    for (let i=0;i<2;i++) meters[i].hidden=!stats.checked || index!==i
    if (stats.checked) {
      const text=(fps || '—')+' FPS  ·  '+canvas.width+'×'+canvas.height
      if (meters[index].textContent!==text) meters[index].textContent=text
    }
  }
  function refresh() {
    const name=labels[modes.indexOf(mode)]
    menu.textContent='画质设置　'+name
    garage.title='画质设置 · '+name
    for (const input of radios) input.checked=input.value===mode
    $('qualitySize').textContent=resolution()
    $('qualityHint').textContent=race && pending ? '恢复驾驶后更新分辨率' : race ? '比赛实际分辨率' : '展厅实际分辨率'
    updateMeters()
  }
  function openDialog() {
    refresh()
    dialog.showModal()
    radios.find(input=>input.checked).focus({preventScroll:true})
  }
  stats.checked=read(meterKey)==='1'
  stats.onchange=()=>{
    save(meterKey,stats.checked?'1':'0')
    updateMeters()
  }
  for (const input of radios) input.onchange=()=>{
    if (!input.checked) return
    mode=input.value
    save(modeKey,mode)
    governor=new ResolutionGovernor()
    config=picture(device,mode,0)
    resetTiming()
    if (race) pending=true
    else resizeGarage()
    refresh()
  }
  dialog.addEventListener('keydown',event=>event.stopPropagation())
  $('qualityClose').onclick=()=>dialog.close()
  dialog.onclick=event=>{
    if (event.target!==dialog) return
    const r=dialog.getBoundingClientRect()
    if (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dialog.close()
  }
  function enter(inRace) {
    if(!inRace && race)filter.release()
    race=inRace
    pending=false
    governor=new ResolutionGovernor()
    config=picture(device,mode,0)
    resetTiming()
    refresh()
  }
  function ratio(w,h) {
    pending=false
    const scale=level=>renderScale(device,mode,w,h,devicePixelRatio,level,renderer.capabilities.maxTextureSize)
    if (race && mode==='auto') {
      // Native-resolution displays may have no headroom. Don't accumulate
      // invisible upgrades that would delay a later response to overload.
      ceiling=scale(1)<=scale(0) ? 0 : scale(2)<=scale(1) ? 1 : 2
      governor.level=Math.min(governor.level,ceiling)
    }
    return scale(governor.level)
  }
  function finish(camera,now,playing=true,shade=0) {
    filter.draw(camera,config.sharpen,race?config.glowWidth:0,shade)
    const resized=lastWidth!==canvas.width || lastHeight!==canvas.height
    if (resized) {
      lastWidth=canvas.width
      lastHeight=canvas.height
      updateMeters()
    }
    const ms=now-previous
    previous=now
    if (race && playing && mode==='auto' && governor.sample(ms,ceiling)) {
      config=picture(device,mode,governor.level)
      pending=true
    }
    if (ms>=1000) {
      duration=count=fps=0
      updateMeters()
    } else if (ms>0) {
      duration+=ms
      count++
      if (duration>=500) {
        fps=Math.round(1000*count/duration)
        count=duration=0
        updateMeters()
      }
    }
    if (dialog.open && !race && $('qualitySize').textContent!==resolution()) refresh()
  }
  return {
    device, enter, ratio, finish, resetTiming,
    get config(){return config},
    get auto(){return mode==='auto'},
    get pending(){return pending},
    bind(onResize){
      resizeGarage=onResize
      garage.onclick=menu.onclick=openDialog
      garage.disabled=false
      refresh()
    }
  }
}
