// Keep copy, links and text inputs working in the guides and settings.
// Only driving pads use raw pointer input. Other buttons need native clicks.
export function guardGameControls(doc) {
  function guard(e) {
    // WebKit and Chromium can dispatch selectstart at a button's text node.
    const node = e.target.nodeType === 3 ? e.target.parentElement : e.target
    if (node?.closest?.('button, #hud, #stage > canvas') &&
        !node.closest('input, textarea, [contenteditable="true"]')) e.preventDefault()
  }
  for (const type of ['contextmenu','selectstart','dragstart']) doc.addEventListener(type, guard, true)
  doc.getElementById('hud').addEventListener('touchstart', e => {
    if (e.cancelable && e.target.closest?.('[data-btn]')) e.preventDefault()
  }, {passive:false})
}

export function screenAction(doc) {
  const root = doc.documentElement
  if (doc.fullscreenElement && doc.exitFullscreen) return () => doc.exitFullscreen()
  if (doc.webkitFullscreenElement && doc.webkitExitFullscreen) return () => doc.webkitExitFullscreen()
  if (root.requestFullscreen && doc.fullscreenEnabled !== false) {
    return () => root.requestFullscreen({navigationUI:'hide'})
  }
  if (root.webkitRequestFullscreen && doc.webkitFullscreenEnabled !== false) {
    return () => root.webkitRequestFullscreen()
  }
}

function bindFullscreen(doc) {
  const controls = doc.querySelectorAll('[data-screen]')
  const hint = doc.getElementById('screenHint')
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone
  const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  let timer
  function message(text) {
    hint.textContent = text
    hint.hidden = false
    clearTimeout(timer)
    timer = setTimeout(() => { hint.hidden = true }, 4000)
  }
  function sync() {
    hint.hidden = true
    const active = !!(doc.fullscreenElement || doc.webkitFullscreenElement)
    for (const b of controls) {
      b.setAttribute('aria-pressed', String(active))
      b.title = active ? '退出全屏' : '进入全屏'
      b.setAttribute('aria-label', b.title)
    }
  }
  for (const b of controls) b.onclick = async () => {
    const toggle = screenAction(doc)
    if (!toggle) {
      if (standalone) message('已从主屏幕打开')
      else message(apple ? '当前浏览器不支持网页全屏。可在 Safari 中点分享，添加到主屏幕后打开。'
        : '当前页面无法全屏，请用系统浏览器直接打开游戏。')
      return
    }
    try { await toggle() }
    catch { message('浏览器未允许切换全屏，请在浏览器中直接打开游戏。') }
  }
  doc.addEventListener('pointerdown', () => { if (!hint.hidden) hint.hidden = true }, true)
  doc.addEventListener('fullscreenchange', sync)
  doc.addEventListener('webkitfullscreenchange', sync)
  sync()
}

function bindShowroom(doc) {
  const $ = id => doc.getElementById(id)
  const media = matchMedia('(max-width: 960px), (max-height: 540px), (pointer: coarse) and (max-width: 1366px)')
  const cars = [...$('carList').querySelectorAll('[data-car]')]
  const choose = $('chooseCar'), more = $('moreTools')
  const panels = new Map([[choose, $('carList')],[more, $('quick')]])
  const dots = cars.map(() => choose.querySelector('span').appendChild(doc.createElement('i')))
  let opened
  function close(focus = false) {
    if (!opened) return
    opened.setAttribute('aria-expanded','false')
    if (focus) opened.focus({preventScroll:true})
    opened = undefined
  }
  for (const [button, panel] of panels) button.onclick = () => {
    const visible = opened === button
    close()
    if (visible) return
    opened = button
    button.setAttribute('aria-expanded','true')
    panel.scrollTop = 0
    const item = button === choose ? selected() : $('moreTitle').querySelector('button')
    item?.focus({preventScroll:true})
  }
  $('moreTitle').querySelector('button').onclick = () => close(true)
  doc.addEventListener('keydown', e => {
    if (opened && e.key === 'Escape') { close(true); e.preventDefault() }
  })
  doc.addEventListener('click', e => {
    if (!opened || opened.contains(e.target)) return
    if (!panels.get(opened).contains(e.target)) close()
    else if (e.target.closest('[data-car],#parts,#drift,#view-next')) close(true)
  }, true)
  doc.addEventListener('focusin', e => {
    if (opened && !opened.contains(e.target) && !panels.get(opened).contains(e.target)) close()
  })
  function selected() { return cars.find(b => b.getAttribute('aria-pressed') === 'true') || cars[0] }
  function repaint() {
    const current = selected()
    const name = current.textContent.trim()
    choose.querySelector('strong').textContent = name
    choose.setAttribute('aria-label', name + '，选择车型')
    dots.forEach((dot, i) => dot.classList.toggle('current', cars[i] === current))
    for (const b of [$('previousCar'), $('nextCar')]) b.disabled = $('challenge').disabled
  }
  const observer = new MutationObserver(repaint)
  observer.observe($('carList'), {subtree:true,attributes:true,attributeFilter:['aria-pressed']})
  observer.observe($('challenge'), {attributes:true,attributeFilter:['disabled']})
  for (const [button, step] of [[$('previousCar'), -1],[$('nextCar'), 1]]) {
    button.onclick = () => cars[(cars.indexOf(selected()) + step + cars.length) % cars.length].click()
  }

  // Relocate the live elements, keeping a single set of car state, bindings,
  // toggle labels and disabled states, including across a tablet resize.
  const homes = new Map()
  const move = (id, place) => {
    const node = $(id), marker = doc.createComment(id)
    node.before(marker)
    homes.set(node, marker)
    place(node)
  }
  function placeHarbourView() {
    if (!media.matches) return
    const button=$('view-next')
    if (doc.body.classList.contains('pier')) $('carSwitch').before(button)
    else $('zoom-out').before(button)
  }
  new MutationObserver(placeHarbourView).observe($('scene-menu'),{attributes:true,attributeFilter:['data-scene']})
  function layout() {
    close()
    const small = media.matches
    doc.body.classList.toggle('compact', small)
    for (const id of ['carSwitch','carTools','moreTitle']) $(id).hidden = !small
    if (small) {
      for (const id of ['lamps','cabin','engine']) move(id, el => more.before(el))
      for (const id of ['style458','view-next','zoom-out','zoom-in']) move(id, el => $('quick').append(el))
      placeHarbourView()
    } else {
      for (const [node,marker] of homes) marker.replaceWith(node)
      homes.clear()
    }
    repaint()
  }
  media.addEventListener('change', layout)
  layout()
}

if (typeof document !== 'undefined') {
  guardGameControls(document)
  bindFullscreen(document)
  bindShowroom(document)
}
