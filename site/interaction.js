(() => {
  const $ = selector => document.querySelector(selector)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const precise = matchMedia('(hover: hover) and (pointer: fine)')
  const menu = $('#modes')
  const active = new WeakMap()
  function play(node, frames, duration = 220) {
    if (reduced.matches || !node?.animate) return
    active.get(node)?.cancel()
    active.set(node, node.animate(frames, {duration, easing:'cubic-bezier(.18,.75,.26,1)'}))
  }
  function arrive(node, x, y = 0) {
    play(node, [{translate:x+'px '+y+'px', opacity:.2}, {translate:'0 0', opacity:1}])
  }

  // Wait for a successful asset swap, including cached cars and the stills
  // fallback. A cancelled load mustn't animate the previous vehicle.
  const title = $('header h1')
  new MutationObserver(() => {
    if (!menu.open) arrive(title, -24)
  }).observe(title, {childList:true})
  const scene = $('#scene-menu')
  new MutationObserver(([change]) => {
    if (change.oldValue === scene.dataset.scene) return
    const forward = (+scene.dataset.scene - Number(change.oldValue) + 3) % 3 === 1
    arrive($('.loc-view'), forward ? 12 : -12)
  }).observe(scene, {attributeFilter:['data-scene'], attributeOldValue:true})

  const path = $('#outline')
  path.setAttribute('pathLength', '1')
  new MutationObserver(([change]) => {
    if (!menu.open) return
    if (change.attributeName === 'data-choice') {
      if (change.oldValue === menu.dataset.choice) return
      arrive($('.modeFoot > span'), 0, 7)
    }
    play(path, [{strokeDasharray:'1', strokeDashoffset:'1'}, {strokeDasharray:'1', strokeDashoffset:'0'}], 440)
  }).observe(menu, {attributeFilter:['open','data-choice'], attributeOldValue:true})

  // Only the image moves, so the hit target stays put. CSS interpolates
  // the small crop offsets. No document-wide pointer tracking or game loop.
  for (const card of menu.querySelectorAll('[data-mode]')) {
    const image = card.querySelector('i')
    card.addEventListener('pointermove', event => {
      if (reduced.matches || !precise.matches || event.pointerType !== 'mouse') return
      const box = card.getBoundingClientRect()
      image.style.setProperty('--pan-x', (1 - 2 * (event.clientX - box.left) / box.width) + '%')
      image.style.setProperty('--pan-y', (1 - 2 * (event.clientY - box.top) / box.height) + '%')
    })
    card.addEventListener('pointerleave', () => {
      image.style.removeProperty('--pan-x')
      image.style.removeProperty('--pan-y')
    })
  }

  // The press is immediate in CSS. Release also acknowledges very short
  // taps and keyboard activations, without touching held driving controls.
  function release(button) {
    play(button, [{scale:'.965'}, {scale:'1.012',offset:.65}, {}], 170)
  }
  let opener
  document.addEventListener('click', event => {
    const button = event.target.closest('button')
    if (!button || button.matches(':disabled,[data-btn],[aria-disabled=true],[role=tab]')) return
    release(button)
    if (button.id === 'parts' || button.id === 'info') {
      opener = button
      if (!event.detail) $('#shut').focus({preventScroll:true})
    } else if (button.id === 'shut' && !event.detail) {
      opener?.focus({preventScroll:true})
    }
  })
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return
    if (document.body.classList.contains('driving')) {
      if (!event.repeat && (event.code === 'KeyQ' || event.code === 'KeyE') &&
          !$('#hud').hidden && !$('#shifts').hidden) {
        release($(event.code === 'KeyE' ? '#shiftUp' : '#shiftDown'))
      }
      return
    }
    const group = event.target.closest('nav,#driverPick,.cards,#colors,#style458,#trim458')
    if (!group || !event.target.matches('button')) return
    const items = [...group.querySelectorAll('button:enabled')]
    const i = items.indexOf(event.target)
    const index = {ArrowLeft:i-1, ArrowRight:i+1, Home:0, End:items.length-1}
    if (group.matches('.cards')) Object.assign(index, {ArrowUp:i-1, ArrowDown:i+1})
    if (!Object.hasOwn(index, event.key) || i < 0) return
    event.preventDefault()
    items[(index[event.key] + items.length) % items.length].focus()
  })
})()
