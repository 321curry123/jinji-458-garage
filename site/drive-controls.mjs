// Keyboard codes and pointer IDs share the same action map. Each finger
// owns its own entry, even when two fingers touch the same button.
export function bindControls(hud, active, onPress, onChange) {
  const buttons = [...hud.querySelectorAll('[data-btn]')]
  const held = new Map()
  const partner = {left:'right', right:'left', gas:'brake', brake:'gas'}
  function down(action) {
    for (const value of held.values()) if (value === action) return true
    return false
  }
  function refresh() {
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
    refresh()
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
  return {input, down, clear}
}
