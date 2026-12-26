import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {bindGuidePause, bindGuideTabs, showGuide} from '../site/driving-guide.mjs'

test('track help and device tabs share one suspension and never appear together', () => {
  const dialog = new EventTarget()
  const nodes = new Map()
  function get(id) {
    if (!nodes.has(id)) nodes.set(id, {
      classList:{contains:name => name === id},
      setAttribute(name, value) { this[name] = value },
      focus() { doc.activeElement = this }
    })
    return nodes.get(id)
  }
  const doc = {getElementById:get, defaultView:{matchMedia:()=>({matches:true})}}
  dialog.ownerDocument = doc
  dialog.querySelector = get
  dialog.setAttribute = get('dialog').setAttribute
  dialog.showModal = () => { dialog.open = true }
  const events = []
  bindGuidePause(dialog, () => true, () => events.push('pause'), () => events.push('resume'))
  const open = id => showGuide(dialog, get(id), touch => events.push(touch ? 'mobile' : 'desktop'))
  const close = () => {
    dialog.open = false
    dialog.dispatchEvent(new Event('close'))
  }
  get('.trackScroll').scrollTop = 300
  open('openTrackGuide')
  open('openGuide')
  assert.equal(dialog['aria-labelledby'], 'trackGuideTitle')
  assert.equal(doc.activeElement, get('.trackScroll'))
  assert.equal(get('.trackScroll').scrollTop, 0)
  assert.equal(get('.trackScroll').hidden, false)
  assert.equal(get('[role=tablist]').hidden, true)
  assert.equal(get('.guideScroll').hidden, true)
  close()
  open('openGuide')
  assert.equal(dialog['aria-labelledby'], 'drivingGuideTitle')
  assert.equal(get('.trackScroll').hidden, true)
  assert.equal(get('[role=tablist]').hidden, false)
  assert.equal(get('.guideScroll').hidden, false)
  close()
  assert.deepEqual(events, ['pause', 'resume', 'pause', 'mobile', 'resume'])
})

test('the three track pictures have local WebP files and descriptive alternatives', () => {
  const site = new URL('../site/', import.meta.url)
  const html = readFileSync(new URL('index.html', site), 'utf8')
  const images = [...html.matchAll(/<img\b[^>]*src="(guide-[^"]+\.webp)"[^>]*>/g)]
  assert.deepEqual(images.map(match => match[1]), ['guide-nitro.webp','guide-drift.webp','guide-barrier.webp'])
  for (const [tag, src] of images) {
    assert.match(tag, /alt="[^"]+"/)
    const image = readFileSync(new URL(src, site))
    assert.equal(image.toString('ascii', 8, 12), 'WEBP')
    assert.equal(image.readUInt32LE(4) + 8, image.length)
  }
})

function guideTabs() {
  const scroll = {scrollTop:0}
  const panels = [{}, {}]
  const doc = {getElementById:id => panels[id]}
  const tabs = panels.map((_, index) => {
    const tab = new EventTarget()
    const attrs = {'aria-controls':String(index)}
    tab.getAttribute = key => attrs[key]
    tab.setAttribute = (key, value) => { attrs[key] = value }
    tab.focus = ({preventScroll}) => {
      assert.equal(preventScroll, true)
      doc.activeElement = tab
    }
    return tab
  })
  const open = bindGuideTabs({ownerDocument:doc, querySelectorAll:()=>tabs, querySelector:()=>scroll})
  function check(index) {
    assert.equal(doc.activeElement, tabs[index])
    for (const [i, tab] of tabs.entries()) {
      assert.equal(tab.tabIndex, i === index ? 0 : -1)
      assert.equal(tab.getAttribute('aria-selected'), String(i === index))
      assert.equal(panels[i].inert, i !== index)
    }
    assert.equal(scroll.scrollTop, 0)
  }
  return {tabs, open, scroll, check}
}

test('guide switches both ways synchronously, resets scroll and reopens on the device tab', () => {
  const {tabs, open, scroll, check} = guideTabs()
  for (const touch of [false, true]) {
    open(touch)
    check(touch ? 0 : 1)
    for (let i = 0; i < 21; i++) {
      const target = touch ? 1 - i % 2 : i % 2
      scroll.scrollTop = 180
      tabs[target].dispatchEvent(new Event('click'))
      check(target)
    }
    scroll.scrollTop = 60
    tabs[touch ? 1 : 0].dispatchEvent(new Event('click'))
    assert.equal(scroll.scrollTop, 60, 'reselecting a tab preserves reading position')
    open(touch)
    check(touch ? 0 : 1)
  }
})

test('guide arrows wrap, Home and End focus the selected device without scrolling', () => {
  const {tabs, open, scroll, check} = guideTabs()
  open(false)
  for (const [key, from, to] of [['ArrowRight',1,0], ['ArrowLeft',0,1], ['Home',1,0], ['End',0,1]]) {
    scroll.scrollTop = 100
    const event = Object.assign(new Event('keydown', {cancelable:true}), {key})
    tabs[from].dispatchEvent(event)
    assert.equal(event.defaultPrevented, true)
    check(to)
  }
})

function fixture() {
  const dialog = new EventTarget()
  const calls = []
  let running = true
  const driving = bindGuidePause(dialog, () => running,
    () => calls.push('release'), () => calls.push('resume'))
  return {
    calls, driving,
    pause() { running = false },
    open() {
      dialog.open = true
      dialog.dispatchEvent(new Event('guideopen'))
    },
    close() { dialog.open = false },
    flushClose() { dialog.dispatchEvent(new Event('close')) }
  }
}

test('guide blocks input and frames until native close resets the frame clock', () => {
  const f = fixture()
  assert.equal(f.driving(), true)
  f.open()
  assert.deepEqual(f.calls, ['release'])
  assert.equal(f.driving(), false)
  f.close()
  assert.equal(f.driving(), false)
  f.flushClose()
  assert.equal(f.driving(), true)
  assert.deepEqual(f.calls, ['release','resume'])
})

test('guide cannot resume a paused race or override a blur during help', () => {
  for (const alreadyPaused of [true, false]) {
    const f = fixture()
    if (alreadyPaused) f.pause()
    f.open()
    if (!alreadyPaused) f.pause()
    f.close()
    f.flushClose()
    assert.equal(f.driving(), false)
    assert.deepEqual(f.calls, alreadyPaused ? [] : ['release'])
  }
})

test('a delayed close event from a previous opening cannot unfreeze the next one', () => {
  const f = fixture()
  f.open()
  f.close()
  f.open()
  f.flushClose()
  assert.equal(f.driving(), false)
  assert.deepEqual(f.calls, ['release'])
  f.close()
  f.flushClose()
  assert.deepEqual(f.calls, ['release','resume'])
})
