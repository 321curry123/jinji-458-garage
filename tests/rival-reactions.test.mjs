import test from 'node:test'
import assert from 'node:assert/strict'
import {bindReactions, createPassDetector, createOvertakeCall} from '../site/rival-reactions.mjs'
import {RaceAudio} from '../site/race-audio.js'
import {createLinePicker,radioLines,overtakes,lineSeconds} from '../site/race-radio.mjs'

function field(gaps, distance = 100, finished, speed = 30) {
  const rows = [{id:'player', progress:distance, vel:speed}]
  for (const [i,gap] of gaps.entries()) {
    rows.push({id:'ai'+(i+1), progress:distance+gap, name:'NEON '+[17,23,31][i]})
  }
  return rows.sort((a,b) => b.progress-a.progress).map((row,i) =>
    ({...row, position:i+1, finished:row.id === finished, d:row.progress % 4200}))
}

test('every overtake counts from GO, including a stationary player and a short grid gap', () => {
  const d = createPassDetector()
  const grid = gaps => field(gaps,0,null,0)
  assert.equal(d.update(-3,grid([-4,-9,-14])),undefined)
  assert.equal(d.update(0,grid([-4,-9,-14])),undefined)
  assert.equal(d.update(.9,grid([0,-2,-5])),undefined)
  assert.equal(d.update(1,grid([.01,-1,-3])).id,'ai1')
  assert.equal(d.update(1.1,grid([3,.2,-2])).id,'ai2')
  assert.equal(d.update(1.2,grid([5,1,.5])).id,'ai3')
  assert.equal(d.update(4.1,grid([40,30,20])),undefined)
})

test('a real crossing counts even when another rival loses a place in the same frame', () => {
  const d = createPassDetector()
  d.update(5,field([-8,8]))
  assert.equal(d.update(6,field([1,-1])).id,'ai1')
  assert.equal(d.update(6.1,field([0,-1])),undefined)
  assert.equal(d.update(6.2,field([.1,-1])),undefined)
  assert.equal(d.update(6.3,field([.9,-1])),undefined)
  // Re-pass by the very same driver. No full-car-length or time lockout.
  assert.equal(d.update(6.4,field([-.2,-1])),undefined)
  assert.equal(d.update(6.5,field([.1,-1])).id,'ai1')
})

test('a pass between HUD frames is still heard once on the correct side',()=>{
  const d=createPassDetector()
  d.update(10,chase(-.1))
  d.observe(10.011,120,0,chase(.1,2.5))
  d.observe(10.022,120,0,chase(.2,2.5))
  assert.deepEqual(d.update(10.033,chase(-.05)),{
    kind:'loss',id:'ai1',name:'NEON 17',right:true
  })
  assert.equal(d.update(10.05,chase(-2.5)),undefined)
})

test('a pack is heard in crossing order, not sorted by its final lead', () => {
  const d=createPassDetector()
  d.update(1,field([-1,-3,-8]))
  assert.equal(d.update(1.2,field([2,4,6])).id,'ai1')
  assert.equal(d.update(1.3,field([3,5,8]),false),undefined)
  assert.equal(d.update(1.4,field([4,6,9])).id,'ai2')
  assert.equal(d.update(1.5,field([5,8,10])).id,'ai3')
  assert.equal(d.update(1.6,field([5,8,10])),undefined)
})

test('keeps cumulative distance over the lap seam and ignores lapping and finishers', () => {
  const d = createPassDetector()
  d.update(9,field([-6,-4206,4194],4195))
  assert.equal(d.update(10,field([5,-4195,4205],4198)).id,'ai1')
  assert.equal(d.update(10.4,field([6,-4194,4206],4201)),undefined)
  assert.equal(d.update(11,field([10,-4190,4210],4205,'ai1')),undefined)
  assert.equal(d.update(11.5,field([12,-4186,4220],4209,'ai1')),undefined)
  const final=createPassDetector()
  final.update(5,field([-2,-3]))
  final.update(6,field([1,2]))
  assert.equal(final.update(7,field([9,10],4200,'player')),undefined)
})

test('contact cannot suppress a pass or discard the next driver, suspension clears queued lines', () => {
  const d = createPassDetector()
  d.update(5,field([-6,-12,-13]))
  d.contact(5.1)
  assert.equal(d.update(5.2,field([5,2,1])).id,'ai1')
  d.contact(5.3)
  assert.equal(d.update(5.4,field([9,6,4])).id,'ai2')
  d.interrupt()
  assert.equal(d.update(5.7,field([10,8,5])),undefined)
  assert.equal(d.update(7,field([12,11,6])),undefined)
})

test('player rewards still require clearance, the next loss has no cooldown', () => {
  const d = createPassDetector()
  d.update(3,field([-8]))
  assert.equal(d.update(5,field([5])).kind,'loss')
  d.update(5.36,field([9]))
  d.update(6,field([-2]))
  d.update(6.1,field([-5]))
  assert.equal(d.update(6.4,field([-7])),undefined)
  assert.deepEqual(d.update(6.5,field([-8])),{kind:'gain',from:2,rank:1,count:1})
  assert.equal(d.update(7,field([6])).kind,'loss')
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

function chase(gap, x = -2.5, d = 120) {
  return field([gap],d).map(c=>c.id==='player'?{...c,x:0}:{...c,x,vel:28})
}

test('a real attack must draw alongside and drop back long enough across the line',()=>{
  const d=createPassDetector()
  d.update(8,chase(-11,-2,4188))
  d.update(8.5,chase(-2.6,-2,4199))
  d.update(8.7,chase(-1.2,-2,4204))
  d.update(9.3,chase(-8.3,-2,4228))
  assert.equal(d.update(9.61,chase(-9,-2,4241)),undefined)
  d.update(9.7,chase(-7.7,-2,4244))
  d.update(10,chase(-10,-2,4254))
  assert.deepEqual(d.update(10.36,chase(-13,-2,4272)),{
    kind:'defend',id:'ai1',name:'NEON 17',right:false
  })
  assert.equal(d.update(11,chase(-16)),undefined)
  // A completed pass after the line still belongs to the actual rival.
  d.update(14,chase(-7))
  assert.equal(d.update(14.5,chase(6)).kind,'loss')
  assert.equal(d.update(15,chase(10)),undefined)
})

test('following, fly-bys, lapping, contact, launch and pause cannot trigger a comeback',()=>{
  for(const reason of ['following','brief','distant','lapped','contact','interrupt','launch','slow','finished','late','nose']){
    const d=createPassDetector()
    const update=(t,gap)=>{
      const cars=chase(gap-(reason==='lapped'?4200:0),reason==='following'?0:reason==='distant'?9:2.3)
      if(reason==='slow')cars[0].vel=2
      if(reason==='finished'&&t>1)cars[1].finished=true
      return d.update(t+(reason==='launch'?0:10),cars)
    }
    update(0,-12)
    update(.6,-3)
    update(reason==='brief' ? .65 : .9,-2)
    if(reason==='nose')update(1,1)
    if(reason==='interrupt'||reason==='contact')d[reason](11)
    const at=reason==='late'?8:1.4
    assert.equal(update(at,-10),undefined,reason)
    assert.equal(update(at+.4,-14),undefined,reason)
  }
})

test('failed attacks rearm only after a fresh approach and cooldown',()=>{
  const d=createPassDetector()
  function defend(time) {
    for (const [t,gap] of [[0,-11],[.5,-3],[.7,-2],[1.5,-9]]) d.update(time+t,chase(gap,2))
    return d.update(time+2,chase(-12,2))
  }
  assert.equal(defend(5).right,true)
  assert.equal(defend(10),undefined)
  assert.equal(defend(27),undefined)
  assert.equal(defend(38).kind,'defend')
})

test('four voices use distinct clips and shuffled captions, with no repeat at a deck boundary',()=>{
  const pick=createLinePicker(()=>.999)
  const clips=Object.values(radioLines).flat()
  assert.deepEqual(clips.map(c=>c.slot),Array.from({length:clips.length},(_,i)=>i))
  assert.equal(new Set(clips.map(c=>c.text)).size,clips.length)
  const {player,...rivals}=radioLines
  assert.ok(Object.values(rivals).flat().length>=16&&player.length>=6)
  for(const [speaker,deck] of Object.entries(radioLines)){
    const lines=Array.from({length:deck.length*2},()=>pick(speaker))
    assert.equal(new Set(lines.slice(0,deck.length)).size,deck.length)
    assert.ok(lines.every((line,i)=>deck.includes(line)&&line!==lines[i-1]))
  }
})

function reactionHud() {
  const toggle = {setAttribute(key,value) { this[key] = value }}
  const number = {}, text = {}
  const doc = {defaultView:{innerWidth:1024,innerHeight:768},getElementById:()=>({hidden:true})}
  const hud = {ownerDocument:doc,querySelectorAll:()=>[],getBoundingClientRect:()=>({left:0,top:0,width:1024,height:768,right:1024})}
  const cue = {parentElement:hud,ownerDocument:doc,offsetWidth:170,offsetHeight:60,classList:{toggle(){}},
    dataset:{}, style:{setProperty() {}}, querySelector:key => key === 'b' ? number : text}
  const volume = {}, sounds = []
  const ui = bindReactions(cue,toggle,{ai1:'#ffad24',ai2:'#3ac',ai3:'#c4f'},volume,(...args)=>sounds.push(args))
  return {ui,cue,toggle,volume,sounds,number,text}
}

test('each pass in a pack gets its own complete speech window and matching caption',()=>{
  const {ui,cue,sounds,text}=reactionHud()
  ui.reset(true)
  ui.update(-1,field([-4,-9,-14]))
  ui.observe(1,100,0,field([1,-5,-9]))
  ui.update(1,field([2,-4,-8]))
  ui.contact(1.1)
  assert.equal(cue.hidden,false)
  ui.update(1.2,field([6,1,-4]))
  ui.update(1.4,field([7,3,1]))
  for(const [n,driver] of ['ai1','ai2','ai3'].entries()){
    const time=1+n*lineSeconds+.01*n
    if(n)ui.update(time,field([8,6,4]))
    assert.equal(cue.dataset.rival,driver)
    assert.deepEqual(sounds[n][3],radioLines[driver].find(line=>line.slot===sounds[n][3].slot))
    assert.equal(text.textContent,sounds[n][3].text)
    ui.update(time+lineSeconds-.05,field([8,6,4]))
    assert.equal(sounds.length,n+1)
  }
  ui.update(10,field([28,26,24]))
  assert.equal(sounds.length,3)
})

test('a pause, restart or finish discards waiting taunts',()=>{
  for(const reason of ['pause','restart','finish']){
    const {ui,cue,sounds}=reactionHud()
    ui.reset(true)
    ui.update(-1,field([-4,-9,-14]))
    ui.update(1.5,field([4,3,2]))
    if(reason==='pause')ui.interrupt()
    else ui.reset(reason==='restart')
    ui.update(5,field([6,5,4]))
    assert.ok(cue.hidden)
    assert.equal(sounds.length,1)
  }
})

test('the HUD is race-only, hides on pause, expires on race time and works without storage', () => {
  const {ui,cue,toggle,volume,sounds,number,text}=reactionHud()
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
  assert.ok(radioLines.ai1.some(line=>line.text===text.textContent))
  assert.equal(sounds[0][3].text,text.textContent)
  ui.update(6.9, field([13]))
  assert.equal(cue.hidden,false)
  ui.update(7.9,field([17]))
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

test('pending voice loads cannot speak after muting or over a new race',async()=>{
  const audio=new RaceAudio()
  const gain={setTargetAtTime(){},cancelScheduledValues(){}}
  let sources=0
  const node=()=>({connect(){},gain})
  audio.ctx={currentTime:0,state:'running',createGain:node,
    createBufferSource(){sources++;return {connect(){},start(){}}}}
  let ready
  audio.loadRadio=()=>new Promise(resolve=>{ready=resolve})
  for(const reason of ['pause','delay']){
    audio.mix={bus:node(),fade(){}}
    audio.radio=null
    audio.pass('loss',false,1,radioLines.ai3[0])
    if(reason==='pause')audio.quiet()
    else audio.ctx.currentTime+=1
    audio.radio={}
    ready()
    await Promise.resolve()
    assert.equal(sources,0)
  }
})

test('nitro fill rises, a dry valve drops twice and rapid re-presses stay quiet',()=>{
  const sweeps=[],dips=[]
  const param=()=>({
    setValueAtTime(v){this.from=v},linearRampToValueAtTime(){},
    exponentialRampToValueAtTime(v){if(this.from>0)sweeps.push(Math.sign(v-this.from))},
    cancelScheduledValues(){},setTargetAtTime(v){dips.push(v)}
  })
  const node=()=>({connect(){},start(){},stop(){},gain:param(),frequency:param(),Q:{}})
  const audio=new RaceAudio()
  audio.ctx={currentTime:0,state:'running',createGain:node,createBiquadFilter:node,
    createBufferSource:node,createOscillator:node}
  audio.mix={nitroDip:param(),fade(){}}
  audio.nitro('empty')
  audio.ctx.currentTime=.1
  audio.nitro('empty')
  assert.deepEqual(sweeps,[-1,-1,-1,-1,-1,-1])
  assert.deepEqual(dips,[.35,1])
  sweeps.length=0
  audio.nitro('fill')
  assert.deepEqual(sweeps,[1,1,1])
  audio.ctx.currentTime=.35
  audio.nitro('empty')
  assert.equal(sweeps.length,9)
  audio.quiet()
  audio.nitro('fill')
  assert.equal(sweeps.length,9)
  assert.equal(audio.valve,null)
})

test('player passes shuffle within their own bank with one clip per chain', () => {
  const lines = Object.values(overtakes).flat()
  assert.equal(new Set(lines.map(l => l.text)).size, 14)
  assert.deepEqual(lines.map(l => l.slot), Array.from({length:14}, (_,i) => i))
  const pick = createLinePicker(() => .27)
  for (const [what, bank] of Object.entries(overtakes)) {
    const drawn = bank.map(() => pick(what))
    assert.equal(new Set(drawn).size, bank.length)
    assert.notEqual(pick(what),drawn.at(-1))
  }
  const calls=createOvertakeCall(pick)
  const gain={kind:'gain',from:4,rank:3,count:1}
  const combo={...gain,rank:2,count:2}
  const lead={...gain,rank:1,count:3}
  const road = field([19,48,-13])
  assert.equal(calls.update(5,gain,road),undefined)
  assert.ok(overtakes.pass.includes(calls.update(5.2,null,road).line))
  assert.equal(calls.update(6,combo,field([10,-7,-28])),undefined)
  assert.equal(calls.update(7,null,field([10,-7,-28])),undefined)
  assert.equal(calls.current(8),null)

  calls.reset()
  calls.update(9,gain,field([7,34,-11]))
  assert.equal(calls.update(9.3,null,road),undefined)
  calls.update(9.5,combo,field([24,-8,-25]))
  assert.ok(overtakes.combo.includes(calls.update(9.7,null,field([24,-8,-25])).line))

  calls.reset()
  calls.update(11,combo,field([7,-5,-15]))
  calls.update(11.4,lead,field([-6,-20,-37]))
  assert.ok(overtakes.lead.includes(calls.update(11.6,null,field([-6,-20,-37])).line))
  calls.reset()
  assert.equal(calls.current(11.8),null)
})

test('cancel stale player speech on a lost place, finish, reset or delayed tick', () => {
  const calls=createOvertakeCall(()=>assert.fail('cancelled speech'))
  const gain={kind:'gain',from:2,rank:1,count:1}, road=field([-9])
  for (const [time,event,fieldNow] of [[5.2,null,field([7])],[5.2,null,field([-8],500,'player')],
    [5.2,{kind:'loss'},road],[6,null,road],[5.2,null,[]]]) {
    calls.update(5,gain,road)
    calls.update(time,event,fieldNow)
    calls.update(6.2,null,road)
  }
  calls.update(7,gain,road)
  calls.reset()
  calls.update(7.2,null,road)
})

test('spoken lines use the matching audio segment, the counter-pass cuts them off and quiet fades', () => {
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
  const voices = [], stops=[]
  const speechSeconds=lineSeconds/1.2
  const node = () => ({connect(){},start(...args){if(this.buffer)voices.push([this.buffer,...args])},
    stop(t){stops.push(t)},gain:param(),frequency:param(),Q:{}})
  audio.ctx = {state:'running',currentTime:4,createGain:node,createBufferSource:node,
    createOscillator:node,createBiquadFilter:node}
  audio.mix = {bus:node(),fade(){}}
  const line=radioLines.ai2[0]
  audio.radio={duration:74}
  audio.pass('loss',false,1,line)
  assert.deepEqual(voices,[[audio.radio,4,line.slot*lineSeconds,speechSeconds]])
  assert.equal(audio.speakingUntil,4+speechSeconds)
  assert.deepEqual(sweeps,[])
  audio.pass('gain',true,.35)
  assert.ok(stops.some(t=>t>=4&&t<=4.06))
  assert.deepEqual(sweeps,[1,1,1,1])
  assert.equal(targets.filter(v=>v===0).length,1)
  audio.pass('defend',false,.35,radioLines.player[0])
  assert.deepEqual(voices[1],[audio.radio,4,radioLines.player[0].slot*lineSeconds,speechSeconds])
  audio.playerRadio={duration:32.2}
  const winner=overtakes.lead[1]
  audio.pass('overtake',true,1,winner)
  assert.deepEqual(voices.at(-1),[audio.playerRadio,4,winner.slot*lineSeconds,speechSeconds])
  const before = audio.playerCue
  audio.pass('gain',true,1)
  assert.equal(audio.playerCue,before)
  audio.pass('overtake',true,0,winner)
  assert.equal(voices.length,3)
  audio.quiet()
  assert.equal(targets.at(-1),0)
  assert.equal(audio.playerCue,null)
  assert.equal(audio.cue,null)
  audio.pass('gain',true,1)
  assert.equal(audio.cue,null)
})
