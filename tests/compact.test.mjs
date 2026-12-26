import test from 'node:test'
import assert from 'node:assert/strict'
import {guardGameControls,screenAction} from '../site/compact.mjs'

test('standard and prefixed fullscreen stay on the page root so controls survive canvas moves', async () => {
  const doc = {documentElement:{requestFullscreen(options){
    assert.equal(options.navigationUI,'hide')
    doc.fullscreenElement=this
  }},exitFullscreen(){this.fullscreenElement=null}}
  await screenAction(doc)()
  assert.equal(doc.fullscreenElement,doc.documentElement)
  await screenAction(doc)()
  assert.equal(doc.fullscreenElement,null)
  doc.fullscreenEnabled=false
  assert.equal(screenAction(doc),undefined)
  doc.documentElement.webkitRequestFullscreen=function(){doc.webkitFullscreenElement=this}
  doc.webkitExitFullscreen=function(){this.webkitFullscreenElement=null}
  screenAction(doc)()
  assert.equal(doc.webkitFullscreenElement,doc.documentElement)
  screenAction(doc)()
  assert.equal(doc.webkitFullscreenElement,null)
  doc.webkitFullscreenEnabled=false
  assert.equal(screenAction(doc),undefined)
})

test('long press guard blocks native callouts on controls only and preserves ordinary taps and editable text', () => {
  const events = new Map()
  const doc={getElementById:()=>doc,addEventListener(type,fn,options){
    if(type==='touchstart')assert.equal(options.passive,false)
    events.set(type,fn)
  }}
  guardGameControls(doc)
  function blocked(type,matched,text=false) {
    let cancelled=false
    const element={closest:sel=>sel.split(', ').some(s=>matched.includes(s))}
    const target=text ? {nodeType:3,parentElement:element} : element
    events.get(type)({target,cancelable:true,preventDefault(){cancelled=true}})
    return cancelled
  }
  for(const type of ['selectstart','dragstart','contextmenu']){
    assert.equal(blocked(type,['button']),true)
    assert.equal(blocked(type,['button'],true),true)
    assert.equal(blocked(type,['p'],true),false)
    assert.equal(blocked(type,['#hud']),true)
    assert.equal(blocked(type,['#stage > canvas']),true)
    assert.equal(blocked(type,['p']),false)
    assert.equal(blocked(type,['#hud','input']),false)
  }
  assert.equal(blocked('touchstart',['button','[data-btn]']),true)
  assert.equal(blocked('touchstart',['button']),false)
  assert.equal(events.has('click'),false)
})
