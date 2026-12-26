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

// Sample each rival's cumulative progress, not the net change of HUD rank.
// Each completed pass gets one turn on the radio, even if several cars passed
// during the same frame. Only player rewards require a full car of clearance.
export function createPassDetector() {
  const cars = new Map(), taunts = []
  let lastRank, blocked = 0, nextDefense = 0, chain

  function clearPlayerCalls() {
    lastRank = chain = undefined
    for (const state of cars.values()) state.pass = state.attack = null
  }

  function interrupt() {
    clearPlayerCalls()
    taunts.length = 0
  }

  function contact(time) {
    clearPlayerCalls()
    blocked = time + 1
  }

  // Intermediate physics steps can contain passes that cancel out before
  // the next render. Observe those steps too, without updating the DOM.
  function observe(time, progress, x, field) {
    const pending = taunts.length
    for (const car of field) {
      if (car.id === 'player') continue
      const gap = car.progress - progress
      let state = cars.get(car.id)
      if (!state) {
        if (car.finished) continue
        state = {gap, ahead:false, pass:null, attack:null, nextDefense:0}
        cars.set(car.id, state)
      }
      // An exact tie keeps the last side. Passing a stationary player, passing
      // during contact and losing a place in the first metres all count.
      if (state.gap < 0 && gap > 0 && time >= 0) {
        taunts.push({
          fraction: -state.gap / (gap-state.gap),
          cue: {kind:'loss', id:car.id, name:car.name, right:car.x > x}
        })
      }
      if (car.finished) {
        cars.delete(car.id)
        continue
      }
      if (gap !== 0) state.gap = gap
    }
    // The standings are sorted by current position, not crossing time.
    if (taunts.length > pending + 1) {
      const pack = taunts.splice(pending)
      taunts.push(...pack.sort((a,b) => a.fraction-b.fraction))
    }
  }

  function update(time, order, radioFree = true) {
    const player = order.find(row => row.id === 'player')
    if (!player || player.finished) {
      interrupt()
      return
    }
    const rank = player.position
    if (chain && (rank > lastRank || time > chain.until)) chain = undefined
    let defense, gained = 0, from = rank
    observe(time, player.progress, player.x, order)
    for (const car of order) {
      if (car === player || car.finished) continue
      const gap = car.progress - player.progress
      const state = cars.get(car.id)
      if (time < 4 || time < blocked || time < nextDefense || time < state.nextDefense ||
          (lastRank !== undefined && rank !== lastRank)) {
        state.attack = null
      } else if (defended(state,time,gap,car,player)) defense = car

      if (gap >= 5) state.ahead = true
      if (state.ahead && gap < 0) {
        state.ahead = false
        if (rank < lastRank && time >= 4 && time >= blocked && player.vel > 0) {
          state.pass = {from:lastRank, clearSince:null}
        }
      }
      const pass = state.pass
      if (!pass) continue
      if (gap >= 0 || rank >= pass.from) {
        state.pass = null
        continue
      }
      if (gap > -5) {
        pass.clearSince = null
        continue
      }
      pass.clearSince ??= time
      if (time < pass.clearSince + .35) continue
      state.pass = null
      from = Math.max(from, pass.from)
      gained++
    }
    lastRank = rank
    if (taunts.length && radioFree) return taunts.shift().cue
    if (gained) {
      // Only credit confirmed cars. A second car may still be alongside even
      // though the instantaneous HUD already shows first place.
      const start = Math.max(chain?.from ?? rank, from)
      const count = Math.min(start - rank, (chain?.count ?? 0) + gained)
      chain = {from:start, count, until:time + 3}
      return {kind:'gain', from:start, rank:start-count, count}
    }
    if (defense && radioFree) {
      nextDefense = time+10
      cars.get(defense.id).nextDefense = time+30
      return {kind:'defend', id:defense.id, name:defense.name, right:defense.x > player.x}
    }
  }
  return {update, observe, contact, interrupt}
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
  if (!volume) return {reset(){}, interrupt(){}, contact(){}, observe(){}, update(){}, radioOn:()=>false}
  const pick = createLinePicker(), overtake=createOvertakeCall(pick)
  let detector, until, enabled = true, level = 2, right, layout, radioFreeAt = 0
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
      radioFreeAt = 0
      detector = active ? createPassDetector() : null
      toggle.hidden = volume.hidden = !active
      cue.hidden = true
    },
    interrupt() {
      detector?.interrupt()
      radioFreeAt = 0
      overtake.reset()
      cue.hidden = true
    },
    contact(time) {
      if (!detector) return
      detector.contact(time)
      overtake.reset()
      if (cue.dataset.kind !== 'loss') cue.hidden = true
    },
    observe(time, progress, x, field) {
      detector?.observe(time, progress, x, field)
    },
    update(time, order) {
      if (!detector) return
      const crossing = detector.update(time, order, time >= radioFreeAt)
      const call = enabled && overtake.update(time,crossing,order)
      const event = call ? call.event : crossing
      if (event && (enabled || event.kind === 'gain')) {
        const gain = event.kind === 'gain'
        const defend = event.kind === 'defend'
        // A pack shares one speech channel. A counter-pass still cuts in.
        radioFreeAt = event.kind === 'loss' ? time + lineSeconds : 0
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
