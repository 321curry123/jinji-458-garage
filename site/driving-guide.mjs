// Keep this suspension separate from the pause menu. A window blur can still
// pause the race while the guide is open, and must take priority on close.
export function bindGuidePause(dialog, running, suspend, resume) {
  let suspended = false
  dialog.addEventListener('guideopen', () => {
    if (!suspended && running()) {
      suspended = true
      suspend()
    }
  })
  dialog.addEventListener('close', () => {
    // Native close events are queued. The guide may already have reopened.
    if (!suspended || dialog.open) return
    suspended = false
    if (running()) resume()
  })
  return () => running() && !suspended && !dialog.open
}

export function bindGuideTabs(dialog) {
  const tabs = [...dialog.querySelectorAll('[role=tab]')]
  const panels = tabs.map(tab => dialog.ownerDocument.getElementById(tab.getAttribute('aria-controls')))
  const scroll = dialog.querySelector('.guideScroll')
  function select(tab, opening = false) {
    if (!opening && tab.getAttribute('aria-selected') === 'true') return
    // Reset before changing styles. Both panels stay laid out in one grid cell.
    scroll.scrollTop = 0
    tabs.forEach((item, index) => {
      const active = item === tab
      item.setAttribute('aria-selected', String(active))
      item.tabIndex = active ? 0 : -1
      panels[index].inert = !active
    })
    if (dialog.ownerDocument.activeElement !== tab) tab.focus({preventScroll:true})
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => select(tab))
    tab.addEventListener('keydown', event => {
      const other = 1 - tabs.indexOf(tab)
      const index = {ArrowLeft:other, ArrowRight:other, Home:0, End:1}
      if (!Object.hasOwn(index, event.key)) return
      event.preventDefault()
      select(tabs[index[event.key]])
    })
  }
  return touch => select(tabs[touch ? 0 : 1], true)
}

// One native modal owns focus and suspends the race for either help page.
export function showGuide(dialog, button, selectDevice) {
  const doc = dialog.ownerDocument
  if (dialog.open || doc.getElementById('modes').classList.contains('entering')) return
  const track = button.classList.contains('openTrackGuide')
  const course = dialog.querySelector('.trackScroll')
  dialog.setAttribute('aria-labelledby', track ? 'trackGuideTitle' : 'drivingGuideTitle')
  doc.getElementById('closeGuide').setAttribute('aria-label', track ? '关闭赛道说明' : '关闭操作指南')
  doc.getElementById('trackGuideTitle').hidden = course.hidden = !track
  doc.getElementById('drivingGuideTitle').hidden = track
  dialog.querySelector('[role=tablist]').hidden = track
  dialog.querySelector('.guideScroll').hidden = track
  button.focus({preventScroll:true})
  dialog.showModal()
  dialog.dispatchEvent(new Event('guideopen'))
  if (track) {
    course.scrollTop = 0
    course.focus({preventScroll:true})
  } else selectDevice(doc.defaultView.matchMedia('(pointer: coarse)').matches)
}

export function installGuide(doc) {
  const dialog = doc.getElementById('drivingGuide')
  const launcher = doc.querySelector('body > .guideActions[hidden]')
  if (!launcher) return // A previously loaded garage can still import a newer race module.
  const selectDevice = bindGuideTabs(dialog)
  function ignoreRepeat(event) {
    if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault()
  }
  // Let native dialog handle Esc and Tab, without invoking garage/race shortcuts.
  dialog.addEventListener('keydown', event => {
    event.stopPropagation()
    ignoreRepeat(event)
  })
  doc.getElementById('closeGuide').addEventListener('click', () => dialog.close())

  // Each modal needs its own launcher inside the active (non-inert) subtree.
  for (const parent of doc.querySelectorAll('main.layout, .modeFoot, .setupActions, #hud, #race .sheet')) {
    const group = launcher.cloneNode(true)
    group.hidden = false
    parent.append(group)
    group.addEventListener('keydown', ignoreRepeat)
    group.addEventListener('click', event => {
      const button = event.target.closest('button')
      if (button) showGuide(dialog, button, selectDevice)
    })
    // A second finger does not generate click while a pedal is held. Require
    // the touch to start and end here, never a slide from a driving control.
    if (parent.id === 'hud') {
      group.addEventListener('pointerdown', event => {
        if (event.pointerType === 'touch' && !event.isPrimary) event.target.closest('button')?.setPointerCapture(event.pointerId)
      })
      group.addEventListener('pointerup', event => {
        const button = event.target.closest('button')
        if (event.pointerType !== 'touch' || event.isPrimary || !button?.hasPointerCapture(event.pointerId)) return
        if (button.contains(doc.elementFromPoint(event.clientX, event.clientY))) button.click()
      })
    }
  }
  launcher.remove()
}

if (typeof document !== 'undefined') installGuide(document)
