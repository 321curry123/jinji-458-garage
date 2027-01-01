// Keyboard codes and pointer IDs share the same action map. Each finger
// owns its own entry, even when two fingers touch the same button.
export function bindControls(hud, active, onPress, onChange) {
  const buttons = [...hud.querySelectorAll('[data-btn]')]
  const held = new Map()
  const rail = hud.querySelector?.('.arrows')
  let drag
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
      const amount = drag?.id === id ? drag.amount : 1
      if (action === 'left') left = Math.max(left, amount)
      if (action === 'right') right = Math.max(right, amount)
    }
    const changed = steering !== right - left
    steering = right - left
    if (rail) {
      rail.classList.toggle('tracking',!!drag)
      if (changed) {
        rail.style.setProperty('--turn',String(steering))
        rail.setAttribute('aria-valuenow',String(Math.round(steering * 100)))
      }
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
    drag = undefined
    refresh()
  }
  if (rail) {
    // Anchor at touch-down, not the centre of the drawing. Deliberately
    // ignore Y even when the captured thumb moves off the visible rail.
    rail.onpointerdown = e => {
      if (drag || !active() || e.button !== 0) return
      const {width} = rail.getBoundingClientRect()
      if (!width) return
      e.preventDefault()
      rail.setPointerCapture(e.pointerId)
      drag = {id:e.pointerId,start:e.clientX,range:Math.min(86,width*.32),amount:0}
      rail.classList.add('tracking')
    }
    rail.onpointermove = e => {
      if (drag?.id !== e.pointerId) return
      const dx = e.clientX - drag.start
      const v = Math.min(1,Math.max(0,(Math.abs(dx)-3)/(drag.range-3)))
      // Slightly softer at centre; still reaches full lock in one swipe.
      drag.amount = v*(.52+.48*v)
      input(e.pointerId, v ? (dx < 0 ? 'left' : 'right') : undefined)
    }
    rail.onlostpointercapture = rail.onpointercancel = rail.onpointerup = e => {
      if (drag?.id !== e.pointerId) return
      drag = undefined
      held.delete(e.pointerId)
      refresh()
    }
  }
  const doc = hud.ownerDocument
  const win = doc.defaultView
  for (const b of buttons) {
    b.onpointerdown = e => {
      if (!active() || e.button !== 0) return
      e.preventDefault()
      b.setPointerCapture(e.pointerId)
      input(e.pointerId, b.dataset.btn)
    }
    b.onpointermove = e => {
      // Capture keeps the hold over the gap. A deliberate slide onto the
      // other pedal/arrow transfers it without also firing boost or drift.
      const other = partner[held.get(e.pointerId)]
      if (!other || e.pointerType !== 'touch') return
      const target = doc.elementFromPoint(e.clientX,e.clientY)?.closest('[data-btn]')
      if (target?.dataset.btn === other && buttons.includes(target)) input(e.pointerId, other)
    }
    b.onlostpointercapture = b.onpointercancel = b.onpointerup = e => input(e.pointerId)
  }
  win.matchMedia('(orientation: landscape)').addEventListener('change', clear)
  win.addEventListener('orientationchange', clear)
  win.addEventListener('blur', clear)
  doc.addEventListener?.('fullscreenchange', clear)
  doc.addEventListener?.('webkitfullscreenchange', clear)
  return {input, down, clear, axis}
}
