import {createLinePicker,lineSeconds} from './race-radio.mjs?v=62'

// An attack starts behind the player, draws alongside in a different
// lane and then falls back. Mere following or an aborted lane change
// never qualifies. Any lead change belongs to the usual pass detector.
function defended(state, time, gap, car, player) {
  if (gap >= 0 || gap < -42 || player.vel < 8 || car.vel < 5) {
    state.attack = null
    return false
  }
  if (state.attack && time > state.attack.until) state.attack = null
  if (!state.attack && gap <= -5.5) state.attack = {until:time+4}
  const attack = state.attack
  if (!attack) return false
  if (!attack.alongside) {
    if (gap <= -5.5) attack.until = time+4
    const apart = Math.abs(car.x-player.x)
    if (gap < -3.6 || !(apart >= 1.6 && apart <= 6.5)) {
      attack.close = null
      return false
    }
    attack.close ??= time
    if (time-attack.close >= .12) {
      attack.alongside = true
      attack.until = time+5
    }
    return false
  }
  if (gap > -8) {
    attack.clear = null
    return false
  }
  attack.clear ??= time
  if (time-attack.clear < .35) return false
  state.attack = null
  return true
}

// Compare official cumulative progress, never the lap-local station or the map.
export function createPassDetector() {
  const cars = new Map()
  let lastRank, next = 0, blocked = 0, nextDefense = 0, chain

  function interrupt() {
    lastRank = chain = undefined
    for (const state of cars.values()) state.pass = state.attack = null
  }

  function contact(time) {
    interrupt()
    blocked = time + 1
  }

  function update(time, order) {
    const player = order.find(row => row.id === 'player')
    if (!player || player.finished) {
      interrupt()
      return
    }
    const rank = player.position
    if (chain && (rank > lastRank || time > chain.until)) chain = undefined
    let loss, defense, gained = 0, from = rank
    for (const car of order) {
      if (car === player) continue
      if (car.finished) {
        cars.delete(car.id)
        continue
      }
      const gap = car.progress - player.progress
      let state = cars.get(car.id)
      if (!state) {
        state = {side:0, pass:null, next:0, attack:null, nextDefense:0}
        cars.set(car.id, state)
      }
      if (time < 4 || time < blocked || time < next || time < nextDefense ||
          time < state.nextDefense || (lastRank !== undefined && rank !== lastRank)) {
        state.attack = null
      } else if (defended(state,time,gap,car,player)) defense = car
      // +1 means the rival is ahead. Arm at a full car length even during
      // launch protection. Consume each crossing once, including suppressed ones.
      const side = gap === 0 ? (car.position < rank ? 1 : -1) : Math.sign(gap)
      if (state.side && state.side !== side) {
        state.side = 0
        const changed = lastRank !== undefined && (rank - lastRank) * side > 0
        if (changed && time >= 4 && time >= blocked && player.vel > 0 &&
            (side < 0 || (time >= next && time >= state.next))) {
          state.pass = {side, from:lastRank, clearSince:null}
        }
      }
      if (Math.abs(gap) >= 5) state.side = side
      const pass = state.pass
      if (!pass) continue
      if (side !== pass.side || (rank - pass.from) * side <= 0 || (side > 0 && time < next)) {
        state.pass = null
        continue
      }
      if (Math.abs(gap) < 5) {
        pass.clearSince = null
        continue
      }
      pass.clearSince ??= time
      if (time < pass.clearSince + .35) continue
      state.pass = null
      if (side < 0) {
        from = Math.max(from, pass.from)
        gained++
      } else {
        loss = car
        state.next = time + 30
        next = time + 10
      }
    }
    lastRank = rank
    if (gained) {
      // Only credit confirmed cars. A second car may still be alongside even
      // though the instantaneous HUD already shows first place.
      const start = Math.max(chain?.from ?? rank, from)
      const count = Math.min(start - rank, (chain?.count ?? 0) + gained)
      chain = {from:start, count, until:time + 3}
      return {kind:'gain', from:start, rank:start-count, count}
    }
    if (loss) return {kind:'loss', id:loss.id, name:loss.name, right:loss.x > player.x}
    if (defense) {
      next = time+lineSeconds
      nextDefense = time+10
      cars.get(defense.id).nextDefense = time+30
      return {kind:'defend', id:defense.id, name:defense.name, right:defense.x > player.x}
    }
  }
  return {update, contact, interrupt}
}

// Keep the reward instant. Hold speech for the short whoosh, or a little
// longer if the next car is right there. A chain gets one line, not a queue.
export function createOvertakeCall(pick){
  let pending, spoken, line
  function reset(){
    pending=spoken=line=null
  }
  function update(time,event,order){
    if(event && event.kind!=='gain'){reset();return}
    if(event){
      if(!spoken || event.count===1 || event.from!==spoken.from || time>spoken.until){
        spoken=line=null
        const me=order.find(row=>row.id==='player')
        if(!me || me.finished){reset();return}
        const pack=event.rank>1 && order.some(row=>row!==me && !row.finished &&
          row.progress>me.progress && row.progress-me.progress<18)
        pending={event,at:time+(pack ? .74 : .17)}
      }else{
        spoken.until=time+3
      }
    }
    if(!pending || time<pending.at)return
    const {event:gain,at}=pending
    pending=null
    const me=order.find(row=>row.id==='player')
    if(!me || me.finished || me.position>gain.rank || time-at>.45)return
    const kind=gain.rank===1?'lead':gain.count>1?'combo':'pass'
    line=pick(kind)
    spoken={from:gain.from,until:time+3,end:time+lineSeconds}
    return {event:gain,line}
  }
  return {reset,update,current:time=>line && time<spoken.end ? line : null}
}

const preference = 'jinji.race.reactions'
const volumeKey = 'jinji.race.passVolume'

// Place one speech bubble in the HUD safe area, on the passing car's side.
// Search outward from the preferred slot when a bend or gate sign is visible.
function place(cue, right) {
  const hud = cue.parentElement
  const box = hud.getBoundingClientRect()
  const w = cue.offsetWidth, h = cue.offsetHeight
  const obstacles = [...hud.querySelectorAll('.clock,#rear,.tools,#pb,#track,#paceNote,#routeCall,#notice,#earn,.guideActions,#shifts,#nitro,.arrows,.feet,.meter')]
    .map(el => el.getBoundingClientRect()).filter(r => r.width && r.height)
  const fits = (x,y) => obstacles.every(r =>
    x+w+5 <= r.left || x-5 >= r.right || y+h+9 <= r.top || y-5 >= r.bottom)
  const portrait = box.height > box.width
  const center = box.left + box.width / 2
  for (const row of (portrait ? [.30,.36,.23,.12,.4,.45] : [.245,.19,.30,.13,.05,.36,.405])) {
    const y = Math.max(box.top, box.top + box.height*row - h/2)
    for (const sign of (right ? [1,-1] : [-1,1])) {
      for (const offset of [.24,.31,.19,.38,.45]) {
        const x = Math.max(box.left,Math.min(box.right-w,center + sign*box.width*offset - w/2))
        if (!fits(x,y)) continue
        cue.style.left = Math.round(x-box.left)+'px'
        cue.style.top = Math.round(y-box.top)+'px'
        cue.dataset.side = sign > 0 ? 'right' : 'left'
        return
      }
    }
  }
  cue.hidden = true
}

export function bindReactions(cue, toggle, liveries, volume, play) {
  // The garage may already be open with the previous HTML when race.js loads.
  if (!volume) return {reset(){}, interrupt(){}, contact(){}, update(){}, radioOn:()=>false}
  const pick = createLinePicker(), overtake=createOvertakeCall(pick)
  let detector, until, enabled = true, level = 2, right, layout
  try {
    enabled = localStorage.getItem(preference) !== '0'
    const stored = localStorage.getItem(volumeKey)
    if (['0','1','2'].includes(stored)) level = Number(stored)
  } catch {}
  function label() {
    toggle.setAttribute('aria-pressed', String(enabled))
    toggle.textContent = '竞速调侃　' + (enabled ? '开' : '关')
    volume.textContent = '超车音效　' + ['关','轻柔','标准'][level]
  }
  label()
  toggle.onclick = () => {
    enabled = !enabled
    label()
    try { localStorage.setItem(preference, enabled ? '1' : '0') } catch {}
  }
  volume.onclick = () => {
    level = (level + 2) % 3
    label()
    try { localStorage.setItem(volumeKey, String(level)) } catch {}
  }
  const hud = cue.parentElement
  const signs = ['routeCall','paceNote','notice','earn'].map(id => cue.ownerDocument.getElementById(id))
  return {
    radioOn: () => enabled && level > 0,
    reset(active) {
      overtake.reset()
      detector = active ? createPassDetector() : null
      toggle.hidden = volume.hidden = !active
      cue.hidden = true
    },
    interrupt() {
      detector?.interrupt()
      overtake.reset()
      cue.hidden = true
    },
    contact(time) {
      if (!detector) return
      detector.contact(time)
      overtake.reset()
      if (!cue.hidden) cue.hidden = true
    },
    update(time, order) {
      if (!detector) return
      const crossing = detector.update(time, order)
      const call = enabled && overtake.update(time,crossing,order)
      const event = call ? call.event : crossing
      if (event && (enabled || event.kind === 'gain')) {
        const gain = event.kind === 'gain'
        const defend = event.kind === 'defend'
        const speaker = defend || gain ? 'player' : event.id
        const line = gain ? overtake.current(time) : pick(speaker)
        const lead = event.rank === 1
        right = gain ? false : event.right
        cue.dataset.kind = event.kind
        cue.dataset.rival = speaker || ''
        cue.dataset.lead = String(lead)
        cue.style.setProperty('--paint',gain ? (lead ? '#ffdc68' : liveries.player) : liveries[speaker])
        const duration = gain && !line ? 1.45 : lineSeconds+.18
        cue.style.setProperty('--cue-duration', duration+'s')
        const combo = event.count > 1 ? '连超 '+event.count : ''
        cue.querySelector('b').textContent = gain
          ? 'P'+event.from+' → P'+event.rank+(line && combo ? ' · '+combo : '')
          : (defend ? '我　守住了 #' : '#') + event.name.split(' ').at(-1)
        cue.querySelector('span').textContent = line ? line.text
          : (lead ? (combo ? combo+' · 领跑！' : '夺回领先！') : combo || '漂亮超车！')
        cue.hidden = false
        // Alternate animation names so a combo can replace a live cue without reflow.
        if(!call)cue.classList.toggle('odd')
        else cue.style.setProperty('--cue-duration', (duration+time-(until-1.45))+'s')
        until = time + duration
        layout = null
        if (level) {
          const mix = level === 1 ? .35 : 1
          if (call) play('overtake',lead,mix,line)
          else if (gain) play(event.kind,lead,mix)
          else play(event.kind,lead,mix,line)
        }
      }
      if (cue.hidden) return
      if (time >= until) { cue.hidden = true; return }
      const key = [hud.ownerDocument.defaultView.innerWidth,hud.ownerDocument.defaultView.innerHeight,
        ...signs.map(el => el.hidden ? 0 : el.textContent.length)].join('/')
      if (layout !== key) {
        layout = key
        place(cue, right)
      }
    }
  }
}
