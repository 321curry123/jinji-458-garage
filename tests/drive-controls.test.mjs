import test from 'node:test'
import assert from 'node:assert/strict'
import {bindControls} from '../site/drive-controls.mjs'

function fixture(onPress){
  const win = new EventTarget(), orientation = new EventTarget()
  win.matchMedia = () => orientation
  let active = true
  const buttons = {}
  for (const btn of ['left','right','gas','brake','slide','boost']) {
    const b = buttons[btn] = {
      dataset:{btn}, closest:()=>b,
      setPointerCapture(id){b.captured=id},
      classList:{toggle(name,on){if(name==='on')b.on=on}}
    }
  }
  const hud = {
    querySelectorAll:()=>Object.values(buttons),
    ownerDocument:{defaultView:win, elementFromPoint:key=>buttons[key]}
  }
  const controls = bindControls(hud,()=>active,onPress)
  const touch = (pointerId,clientX) => ({button:0,pointerId,pointerType:'touch',clientX,preventDefault(){}})
  function check(...expected){
    for(const [key,b] of Object.entries(buttons)){
      assert.equal(controls.down(key),expected.includes(key),key)
      assert.equal(!!b.on,controls.down(key),key+' feedback')
    }
  }
  return {buttons,touch,controls,check,win,orientation,pause(){active=false;controls.clear()}}
}

test('boost presses include sub-frame taps, but not repeats or extra fingers',()=>{
  const actions=[]
  const {buttons:b,touch,controls,pause}=fixture(action=>actions.push(action))
  b.boost.onpointerdown(touch(1))
  b.boost.onpointerup(touch(1))
  controls.input('ShiftLeft','boost')
  controls.input('ShiftLeft','boost')
  controls.input('ShiftRight','boost')
  b.boost.onpointerdown(touch(2))
  controls.input('ShiftLeft')
  controls.input('ShiftRight')
  b.boost.onpointerup(touch(2))
  b.boost.onpointerdown(touch(3))
  pause()
  b.boost.onpointerdown(touch(4))
  assert.deepEqual(actions,['boost','boost','boost'])
})

test('independent thumbs transfer across steering and pedals without firing adjacent controls',()=>{
  const {buttons:b,touch,check}=fixture()
  b.left.onpointerdown(touch(1))
  b.gas.onpointerdown(touch(2))
  assert.equal(b.gas.captured,2)
  b.gas.onpointermove(touch(2,'gap'))
  b.gas.onpointermove(touch(2,'boost'))
  b.left.onpointermove(touch(1,'slide'))
  check('left','gas')
  b.gas.onpointermove(touch(2,'brake'))
  b.left.onpointermove(touch(1,'right'))
  check('right','brake')
  b.gas.onpointermove(touch(2,'gas'))
  b.left.onpointercancel(touch(1))
  check('gas')
  b.gas.onpointerup(touch(2))
  check()
})

test('capture loss releases only its finger and preserves independent keyboard holds',()=>{
  const {buttons:b,touch,controls,check}=fixture()
  controls.input('KeyW','gas')
  b.gas.onpointerdown(touch(3))
  b.slide.onpointerdown(touch(4))
  b.gas.onlostpointercapture(touch(3))
  check('gas','slide')
  controls.input('KeyW')
  b.slide.onpointercancel(touch(4))
  b.slide.onlostpointercapture(touch(4))
  check()
})

test('rotation, blur and pause release controls and ignore stale drag events',()=>{
  const {buttons:b,touch,controls,check,win,orientation,pause}=fixture()
  for(const release of [()=>orientation.dispatchEvent(new Event('change')),
    ()=>win.dispatchEvent(new Event('orientationchange')),()=>win.dispatchEvent(new Event('blur')),pause]){
    b.boost.onpointerdown(touch(1))
    b.right.onpointerdown(touch(2))
    controls.input('KeyS','brake')
    check('right','boost','brake')
    release()
    b.right.onpointermove(touch(2,'left'))
    check()
  }
  b.gas.onpointerdown(touch(3))
  check()
})

test('slider steering uses horizontal displacement only and preserves pedals and key events',()=>{
  const win=new EventTarget(),orientation=new EventTarget()
  win.matchMedia=()=>orientation
  const rail={getBoundingClientRect:()=>({left:50,width:200}),position:0,
    setPointerCapture(id){rail.captured=id},setAttribute(k,v){rail[k]=v},
    classList:{add(){rail.dragging=true},toggle(_,v){rail.dragging=v}},
    style:{setProperty(_,v){rail.position=Number(v)}}}
  const gas={dataset:{btn:'gas'},setPointerCapture(){},classList:{toggle(){}}}
  const hud={querySelector:()=>rail,querySelectorAll:()=>[gas],ownerDocument:{defaultView:win}}
  const {axis,input,down,clear}=bindControls(hud,()=>true)
  const event=(clientX,pointerId=1,clientY=12)=>({pointerId,clientX,clientY,button:0,pointerType:'touch',preventDefault(){}})
  gas.onpointerdown(event(300,2))
  rail.onpointerdown(event(89))
  assert.equal(axis(),0)
  assert.equal(rail.captured,1)
  assert.equal(rail.dragging,true)
  rail.onpointermove(event(91,1,500))
  assert.equal(axis(),0)
  for(const v of [-1,-.5,0,.5,1]){
    const pos=89+61*v+Math.sign(v)*3
    rail.onpointermove(event(pos))
    const expected=v*(.52+.48*Math.abs(v))
    assert(Math.abs(axis()-expected)<.001)
    assert.equal(axis(),rail.position)
    assert.equal(down('right'),v>0)
    assert.equal(down('left'),v<0)
    assert(down('gas'))
    rail.onpointermove(event(pos,1,900))
    assert.equal(axis(),expected)
    rail.onpointerdown(event(230,3))
    rail.onpointerup(event(230,3))
    assert.equal(axis(),expected)
  }
  rail.onpointercancel(event(256))
  assert.equal(axis(),0);assert(!rail.dragging&&down('gas'))
  input('ArrowLeft','left')
  assert.equal(axis(),-1)
  input('ArrowLeft')
  for (const end of ['onpointerup','onlostpointercapture']){
    rail.onpointerdown(event(245))
    assert.equal(axis(),0)
    rail.onpointermove(event(85))
    assert.equal(axis(),-1)
    rail[end](event(85))
    assert.equal(axis(),0)
    assert.equal(rail['aria-valuenow'],'0')
  }
  rail.onpointerdown(event(240))
  clear()
  rail.onpointermove(event(51))
  assert.equal(axis(),0);assert(!rail.dragging&&!down('gas'))
})
