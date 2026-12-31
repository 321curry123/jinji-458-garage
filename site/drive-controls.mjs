// Keyboard codes and pointer IDs share the same action map. Each finger
// owns its own entry, even when two fingers touch the same button.
export function bindControls(hud, active, onPress, onChange) {
  const buttons = [...hud.querySelectorAll('[data-btn]')]
  const held = new Map()
  const rail = hud.querySelector?.('.arrows')
  const drags = new Map()
  let steering = 0
  function axis() { return steering }
  const partner = {left:'right', right:'left', gas:'brake', brake:'gas'}
  function down(action) {
    for (const value of held.values()) if (value === action) return true
    return false
  }
  function refresh() {
    // The local chassis accepts a signed axis. Keep digital edges available
    // to keyboards and the existing network protocol.
    let left = 0, right = 0
    for (const [id, action] of held) {
      const amount = drags.get(id)?.amount ?? 1
      if (action === 'left') left = Math.max(left, amount)
      if (action === 'right') right = Math.max(right, amount)
    }
    steering = right - left
    if (rail) {
      rail.style.setProperty('--turn',String(steering))
      rail.classList.toggle('tracking',drags.size > 0)
    }
    for (const b of buttons) b.classList.toggle('on', down(b.dataset.btn))
    onChange?.(down)
  }
  function input(id, action) {
    // A tap can begin and end between frames. Report the first down edge
    // across both Shift keys and all fingers, never the auto-repeat.
    const press = action && !down(action)
    if (action) held.set(id, action)
    else if (!held.delete(id)) return
    refresh()
    if (press) onPress?.(action)
  }
  function clear() {
    held.clear()
    drags.clear()
    refresh()
  }
  function steer(e) {
    const drag = drags.get(e.pointerId)
    if (!drag) return
    const raw = (e.clientX - drag.center) / drag.range
    // Rest a thumb near the middle without accidental steering. Tapping
    // either arrow still gives the full steering lock of the old buttons.
    drag.amount = Math.min(1,Math.max(0,(Math.abs(raw)-.09)/.91))
    if (drag.amount) input(e.pointerId, raw < 0 ? 'left' : 'right')
    else { held.delete(e.pointerId); refresh() }
  }
  const doc = hud.ownerDocument
  const win = doc.defaultView
  for (const b of buttons) {
    b.onpointerdown = e => {
      if (!active() || e.button !== 0) return
      e.preventDefault()
      b.setPointerCapture(e.pointerId)
      if (rail && (b.dataset.btn === 'left' || b.dataset.btn === 'right')) {
        const {left,width} = rail.getBoundingClientRect()
        if (!width) return
        drags.set(e.pointerId,{center:left+width/2,range:width*.32,amount:0})
        steer(e)
        return
      }
      input(e.pointerId, b.dataset.btn)
    }
    b.onpointermove = e => {
      if (drags.has(e.pointerId)) return steer(e)
      // Capture keeps the hold over the gap. A deliberate slide onto the
      // other pedal/arrow transfers it without also firing boost or drift.
      const other = partner[held.get(e.pointerId)]
      if (!other || e.pointerType !== 'touch') return
      const target = doc.elementFromPoint(e.clientX,e.clientY)?.closest('[data-btn]')
      if (target?.dataset.btn === other && buttons.includes(target)) input(e.pointerId, other)
    }
    b.onlostpointercapture = b.onpointercancel = b.onpointerup = e => {
      if (drags.delete(e.pointerId)) {
        held.delete(e.pointerId)
        refresh()
      } else input(e.pointerId)
    }
  }
  win.matchMedia('(orientation: landscape)').addEventListener('change', clear)
  win.addEventListener('orientationchange', clear)
  win.addEventListener('blur', clear)
  doc.addEventListener?.('fullscreenchange', clear)
  doc.addEventListener?.('webkitfullscreenchange', clear)
  return {input, down, clear, axis}
}
