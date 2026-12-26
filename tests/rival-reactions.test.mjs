import test from 'node:test'
import assert from 'node:assert/strict'
import {bindReactions, createPassDetector} from '../site/rival-reactions.mjs'
import {RaceAudio} from '../site/race-audio.js'

function field(gaps, distance = 100, finished, speed = 30) {
  const rows = [{id:'player', progress:distance, vel:speed}]
  for (const [i,gap] of gaps.entries()) {
    rows.push({id:'ai'+(i+1), progress:distance+gap, name:'NEON '+[17,23,31][i]})
  }
  return rows.sort((a,b) => b.progress-a.progress).map((row,i) =>
    ({...row, position:i+1, finished:row.id === finished, d:row.progress % 4200}))
}

test('launch suppression remembers a trailing AI but consumes a pass before GO + 4', () => {
  const detect = createPassDetector()
  detect.update(0, field([-8,-10]))
  detect.update(3.7, field([2,-2]))
  assert.equal(detect.update(4.1, field([6,1])), undefined)
  detect.update(4.5, field([8,5]))
  assert.equal(detect.update(4.84, field([12,8])), undefined)
  assert.equal(detect.update(4.86, field([12,9])).id, 'ai2')
  assert.equal(detect.update(40, field([90,60])), undefined)
})

test('wheel-to-wheel swaps and a simultaneous pass in each direction do not count', () => {
  const detect = createPassDetector()
  detect.update(5, field([-8,8]))
  detect.update(6, field([1,-1]))
  detect.update(7, field([7,-2]))
  assert.equal(detect.update(8, field([10,-3])), undefined)
  for (const [i,gap] of [-1,1,-2,2,-3,4,6,10].entries()) {
    assert.equal(detect.update(10+i, field([gap,-3])), undefined)
  }
})

test('requires 350 continuous milliseconds of clearance and sustained net rank loss', () => {
  const detect = createPassDetector()
  detect.update(5, field([-7,8]))
  detect.update(6, field([6,9]))
  detect.update(6.2, field([4,9]))
  assert.equal(detect.update(6.4, field([6,9])), undefined)
  assert.equal(detect.update(6.6, field([7,8])), undefined)
  assert.equal(detect.update(6.8, field([8,-1])), undefined)
  assert.equal(detect.update(7.3, field([10,1])), undefined)
})

test('keeps cumulative distance over the lap seam and ignores lapping and finishers', () => {
  const detect = createPassDetector()
  detect.update(9, field([-6,-4206,4194],4195))
  detect.update(10, field([5,-4195,4205],4198))
  assert.equal(detect.update(10.4, field([6,-4194,4206],4201)).id, 'ai1')
  for (const who of ['ai1','player']) {
    const d = createPassDetector()
    d.update(20, field([-8],4185))
    d.update(21, field([6],4192))
    assert.equal(d.update(21.5, field([7],4193,who)), undefined)
  }
})

test('contact, suspension and a standing start never leave a queued reaction', () => {
  for (const cancel of ['contact','interrupt']) {
    const detect = createPassDetector()
    detect.update(5, field([-6,-12]))
    detect.update(5.2, field([5,-8]))
    detect[cancel](5.3)
    assert.equal(detect.update(5.7, field([6,5])), undefined)
    assert.equal(detect.update(7, field([10,9])), undefined)
  }
  const detect = createPassDetector()
  detect.contact(3.9)
  detect.update(4, field([-8]))
  detect.update(4.7, field([6]))
  assert.equal(detect.update(4.99, field([9])), undefined)
  assert.equal(detect.update(5.1, field([9])), undefined)
  detect.update(5.2, field([-6]))
  detect.update(6, field([5],100,null,0))
  assert.equal(detect.update(6.5, field([10])), undefined)
})

test('one reaction per pack, ten seconds globally, thirty per rival, no late replay', () => {
  const d = createPassDetector()
  function pass(t,gaps) {
    d.update(t-1, field([-7,-8,-9]))
    d.update(t-.4, field(gaps))
    return d.update(t, field(gaps))?.id
  }
  assert.equal(pass(8,[9,8,-8]), 'ai1')
  assert.equal(pass(12,[-6,-7,6]), undefined)
  assert.equal(d.update(20,field([-6,-7,20])), undefined)
  assert.equal(pass(21,[6,-8,-7]), undefined)
  assert.equal(pass(23,[-6,7,-7]), 'ai2')
  assert.equal(pass(39,[8,-7,-8]), 'ai1')
})

test('immediate counter-pass beats both taunt cooldowns but still requires full clearance', () => {
  const d = createPassDetector()
  d.update(3,field([-8]))
  d.update(5,field([5]))
  assert.equal(d.update(5.36,field([9])).kind,'loss')
  d.update(6,field([-2]))
  d.update(6.1,field([-5]))
  assert.equal(d.update(6.4,field([-7])),undefined)
  assert.deepEqual(d.update(6.5,field([-8])),{kind:'gain',from:2,rank:1,count:1})
  d.update(7,field([6]))
  assert.equal(d.update(8,field([14])),undefined)
})

test('multi-pass shows only confirmed positions, handles a simultaneous pair and resets after a gap', () => {
  const d = createPassDetector()
  d.update(4,field([6,8,12]))
  d.update(5,field([-6,-5,9]))
  d.update(5.2,field([-8,-7,-1]))
  assert.deepEqual(d.update(5.4,field([-10,-8,-2])),{kind:'gain',from:4,rank:2,count:2})
  d.update(5.6,field([-14,-12,-6]))
  assert.deepEqual(d.update(6,field([-19,-14,-9])),{kind:'gain',from:4,rank:1,count:3})
  d.update(8,field([-20,-12,10]))
  d.update(12,field([-24,-26,-6]))
  assert.equal(d.update(12.4,field([-29,-30,-9])).count,1)
})

test('reward ignores lap traffic, a rank swap, finishers, contact, launch and paused crossings', () => {
  for (const reason of ['contact','interrupt','ai1','player']) {
    const d = createPassDetector()
    d.update(4,field([9],4199))
    d.update(5,field([-6],4212))
    d[reason]?.(5.1)
    assert.equal(d.update(5.5,field([-10],4220,reason)),undefined)
  }
  const d = createPassDetector()
  d.update(2,field([6,-9,4195]))
  d.update(3.8,field([-6,-8,4206]))
  assert.equal(d.update(4.6,field([-9,-9,4211])),undefined)
  d.update(5,field([6,-8,4221]))
  d.update(5.2,field([-6,8,4226]))
  assert.equal(d.update(6,field([-9,10,4230])),undefined)
})

test('the HUD is race-only, hides on pause, expires on race time and works without storage', () => {
  const toggle = {setAttribute(key,value) { this[key] = value }}
  const number = {}, text = {}
  const doc = {defaultView:{innerWidth:1024,innerHeight:768},getElementById:()=>({hidden:true})}
  const hud = {ownerDocument:doc,querySelectorAll:()=>[],getBoundingClientRect:()=>({left:0,top:0,width:1024,height:768,right:1024})}
  const cue = {parentElement:hud,ownerDocument:doc,offsetWidth:170,offsetHeight:60,classList:{toggle(){}},
    dataset:{}, style:{setProperty() {}}, querySelector:key => key === 'b' ? number : text}
  const volume = {}, sounds = []
  const ui = bindReactions(cue,toggle,{ai1:'#ffad24'},volume,(...args)=>sounds.push(args))
  function pass() {
    ui.update(4, field([-7]))
    ui.update(5, field([6]))
    ui.update(5.4, field([10]))
  }
  ui.reset(false)
  pass()
  assert.ok(toggle.hidden && cue.hidden)
  ui.reset(true)
  pass()
  assert.equal(cue.hidden, false)
  assert.equal(number.textContent, '#17')
  assert.equal(text.textContent, '先走啦！')
  ui.update(6.9, field([13]))
  assert.ok(cue.hidden)
  ui.reset(true)
  pass()
  assert.equal(cue.hidden, false)
  ui.interrupt()
  assert.ok(cue.hidden)
  toggle.onclick()
  ui.reset(true)
  pass()
  assert.equal(toggle['aria-pressed'], 'false')
  assert.ok(cue.hidden)
  assert.equal(sounds.length,2)
  volume.onclick()
  ui.update(6,field([-6]))
  ui.update(6.4,field([-12]))
  assert.deepEqual(sounds.at(-1),['gain',true,.35])
  assert.equal(number.textContent,'P2 → P1')
  volume.onclick()
  ui.reset(true)
  pass()
  ui.update(6,field([-6]))
  ui.update(6.4,field([-12]))
  assert.equal(cue.hidden,false)
  assert.equal(sounds.length,3)
})

test('pass audio uses opposite sweeps, replaces the previous cue and fades on quiet', () => {
  const audio = new RaceAudio()
  const sweeps = [], targets = []
  function param() {
    return {
      setValueAtTime(v) { this.initial = v },
      exponentialRampToValueAtTime(v) { if (this.initial > 0) sweeps.push(Math.sign(v-this.initial)) },
      linearRampToValueAtTime() {}, cancelScheduledValues() {},
      setTargetAtTime(v) { targets.push(v) }
    }
  }
  const node = () => ({connect(){},start(){},stop(){},gain:param(),frequency:param(),Q:{}})
  audio.ctx = {state:'running',currentTime:4,createGain:node,createBufferSource:node,
    createOscillator:node,createBiquadFilter:node}
  audio.mix = {bus:node(),fade(){}}
  audio.pass('loss',false,1)
  assert.deepEqual(sweeps,[-1,-1,-1,-1,-1,-1])
  sweeps.length = 0
  audio.pass('gain',true,.35)
  assert.deepEqual(sweeps,[1,1,1,1])
  assert.equal(targets.filter(v=>v===0).length,1)
  audio.quiet()
  assert.equal(targets.at(-1),0)
  assert.equal(audio.cue,null)
  audio.pass('gain',true,1)
  assert.equal(audio.cue,null)
})
