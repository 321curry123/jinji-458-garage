// Three AI rivals for a timed race. Pure logic: no DOM, no renderer, no
// storage. Rivals share the player's physics (handling.cornering and
// drivetrain.Drivetrain), follow the same racing line (guide.linePlan) with a
// look-ahead + damping steering controller, and live in the same track
// coordinates as the player: d is metres along the centreline (unwrapped for
// laps), x is metres right of the centreline. The renderer maps a rival to the
// world with route.sample(d, 0, x); this module never touches Three.js.
import {linePlan} from './guide.mjs?v=107'
import {cornering} from './handling.mjs?v=67'
import {Drivetrain, settings} from './drivetrain.mjs?v=67'
import {ChallengeRun} from './challenges.mjs?v=107'
import {createContacts} from './traffic.mjs?v=78'
import {BodyFeedback} from './feedback.mjs?v=67'
import {attacks, attackLines, approachBlock, attackTurn, shiftForExit} from './legend.mjs?v=107'

// All three shells (including their collision dimensions) are 458s.
// Legend copies the player's mechanical setup, not the 458 presets.
export const RIVAL_CAR = 0
const expertTune = {power: 185, limit: 400, grip: 150, brake: 145}
const levels = {
  casual:   {power: 130, limit: 350, grip: 120, brake: 115, look: 1.05},
  standard: {power: 155, limit: 375, grip: 135, brake: 125, look: 0.65},
  expert:   {...expertTune, look: 0.45},
  master:   {...expertTune, look: 0.29, minLook: 16,
    paces: [.955, .98, 1.009]},
  legend:   {paces: attacks.map(a => a.load)}
}
// The starting grid behind the player's pole: a staggered line of three cars
// on alternate sides, each a car length or more behind the one before, so a
// standing start never puts two bodies side by side (no one has the speed to
// steer yet). Lateral positions leave a clear lane at all times.
export const RIVALS = [
  {id: 'ai1', name: 'NEON 17', pace: 0.94, back: 4, x: -5.0},
  {id: 'ai2', name: 'NEON 23', pace: 0.97, back: 9, x: 2.8},
  {id: 'ai3', name: 'NEON 31', pace: 1, back: 14, x: -2.4}
]

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
const wrap = (v, L) => ((v % L) + L) % L
// Signed shortest offset from b to a on a loop of length L, in +-L/2.
const rel = (a, b, L) => {
  const d = wrap(a - b, L)
  return d > L / 2 ? d - L : d
}

// Contact geometry from race.js: rails at 6.68 m either side of the
// centreline; a barricade blocks |x - e.x| < e.half + .86 m.
const RAIL = 6.68
const BARRIER_HALF = 0.86
// Keep the racing line's planning margins separate from physical hulls.
const CAR_LENGTH = 4.5, CAR_WIDTH = 2.1
const PASS_SIDE = CAR_WIDTH + 0.05
const FOLLOW_GAP = CAR_LENGTH + 3
const CLEAR_EDGE = 0.3
// A finished car cruises its cool-down lap at this pace, well below racing
// pace, so cars still on the clock can pass it.
const CRUISE_PACE = 0.7

// Linear sampler over one guide.linePlan() (4 m stations).
function sampler(line, L) {
  const n = line.length - 1
  const step = L / n
  return (d, out = {}) => {
    const u = wrap(d, L) / step
    let i = Math.floor(u)
    if (i >= n) i = n - 1
    const f = u - i
    const a = line[i], b = line[i + 1]
    out.x = a.x + (b.x - a.x) * f
    out.speed = a.speed + (b.speed - a.speed) * f
    return out
  }
}

// Convert the player's performance envelope to a 458 setup once, at entry.
// Shift timing, torque and traction differ even for identical slider values.
export function matchGrid(id, playerTune) {
  const base = settings(id, playerTune)
  const step = (v, lo, hi) => clamp(5*Math.round(v/5), lo, hi)
  return {
    power: step(base.power * (id === 4 ? .84 : id === 2 ? 1.08 : 1.03), 50, 200),
    limit: base.limit, nitro: base.nitro,
    brake: base.brake,
    grip: step(base.grip * (id === 4 ? .98 : 1.04), 70, 150),
    look: .17
  }
}

export function createRivals({route, laps, eventsForLap, difficulty = 'standard', playerId = 0, playerTune} = {}) {
  if (!route || typeof route.sample !== 'function' || !(route.L > 0)) {
    throw new Error('createRivals({route, laps, eventsForLap}) needs a course route')
  }
  const L = route.L
  const contacts = createContacts(L, route.sample)
  const curveAt = d => route.sample(d).k
  const totalLaps = Math.max(1, Math.floor(Number(laps) || 1))
  const events = typeof eventsForLap === 'function' ? eventsForLap : () => []
  const smart = difficulty === 'smart'
  const legend = difficulty === 'legend'
  const master = difficulty === 'master'
  const driver = legend ? playerId : RIVAL_CAR
  const setup = smart ? matchGrid(playerId, playerTune)
    : Object.hasOwn(levels, difficulty) ? levels[difficulty] : levels.standard
  const tune = settings(driver, legend ? playerTune : setup)
  // Keep the field tighter on high-grip builds. The rotary loses more
  // time between shifts, especially on an unboosted lap.
  const gripScale = smart ? clamp((settings(playerId, playerTune).grip-100)/50, 0, 1) : 0
  const paceBands = smart ? [.98 + gripScale*.016 - (playerId===4 ? .009 : 0),
    .982 + gripScale*.007, 1.003 + gripScale*.008] : setup.paces
  const minLook = smart ? 8 : setup.minLook ?? 24
  const useNitro = (smart || legend) && tune.nitro

  // The layout is fixed for the race (the first-lap layout drives the line):
  // the plan is built from eventsForLap(0) when first needed and reused for
  // every lap, so the per-lap cost is zero after the start.
  let plan = null
  function planFor() {
    if (!plan) {
      const list = events(0) || []
      const line = linePlan(route, tune, list)
      const races = list.filter(e => e.kind === 'block')
      const fast = legend ? attackLines(route, driver, tune, list).map(path => sampler(path, L)) : null
      plan = {races, events: list, at: sampler(line, L), fast}
    }
    return plan
  }

  let cars = []
  let clock = 0

  function reset() {
    contacts.reset()
    clock = 0
    cars = RIVALS.map((slot, index) => ({
      index,
      id: slot.id,
      carId: RIVAL_CAR,
      name: slot.name,
      pace: paceBands?.[index] ?? slot.pace,
      gates: legend || (useNitro && index) ? new ChallengeRun(route.key, tune.nitro, 0, planFor().events) : null,
      body: legend ? new BodyFeedback() : null,
      drive: new Drivetrain(driver, tune),
      d: -slot.back,
      x: slot.x,
      vel: 0, dx: 0, steer: 0, slip: 0, angle: 0,
      lap: 1,
      completed: 0,
      finished: false,
      finishTime: null,
      progress: -slot.back,
      position: index + 2,
      gas: false, brake: false,
      braking: false,
      target: slot.pace
    }))
    // Full pedal during the three-second countdown, clutch disengaged.
    if (legend) for (const c of cars) c.drive.stage(3, true, false)
    return snapshot()
  }

  // Is a barricade within reach ahead of d (so the line steers here)?
  function raceNear(d, reach) {
    const p = planFor()
    for (const e of p.races) {
      const ahead = rel(e.d, d, L)
      if (ahead > -CAR_LENGTH && ahead < reach) return true
    }
    return false
  }

  // Find a clear target on this side, including the outside of a centre
  // barricade. Never cut back through the other car to reach the guide.
  function passingLane(d, aim, other, side, reach) {
    const limit = RAIL - CLEAR_EDGE
    const lateral = Math.max(0, side * other.dx) * (legend || master ? .38 : .25)
    const gap = PASS_SIDE + (legend ? 1.1 : master ? 1 : .7) + lateral
    const offset = Math.max(side * (aim - other.x), gap)
    let next = clamp(other.x + side * offset, -limit, limit)
    for (const e of planFor().races) {
      const ahead = rel(e.d, d, L)
      if (ahead < -CAR_LENGTH || ahead > reach) continue
      const need = e.half + BARRIER_HALF + CLEAR_EDGE + 0.25
      if (Math.abs(next - e.x) >= need) continue
      // Prefer the nearer edge if it still leaves room for the pass.
      const inner = e.x - side * need
      next = side * (inner - other.x) >= PASS_SIDE ? inner : e.x + side * need
    }
    return Math.abs(next) <= limit && side * (next - other.x) >= PASS_SIDE ? next : null
  }

  // The lateral lane the car wants when the road is clear: the line, nudged a
  // little toward the inside of a coming bend where the line is straight,
  // then pulled clear of barricades on the side the line takes.
  // A finished car on its cool-down lap follows the centre of the road, pulled
  // clear of barricades the same way.
  function laneForCruise(d, speed) {
    const p = planFor()
    const reach = Math.max(14, speed * 0.55)
    let lane = clamp(0, -RAIL + CLEAR_EDGE, RAIL - CLEAR_EDGE)
    for (let i = 0; i < 3; i++) {
      let moved = false
      for (const e of p.races) {
        const ahead = rel(e.d, d, L)
        if (ahead < -CAR_LENGTH || ahead > reach) continue
        const need = e.half + BARRIER_HALF + CLEAR_EDGE + 0.25
        if (Math.abs(lane - e.x) >= need) continue
        const lineX = p.at(e.d).x
        lane = lineX < e.x ? Math.min(lane, e.x - need) : Math.max(lane, e.x + need)
        moved = true
      }
      if (!moved) break
    }
    return clamp(lane, -RAIL + CLEAR_EDGE, RAIL - CLEAR_EDGE)
  }

  function laneFor(d, speed) {
    const p = planFor()
    const inside = clamp(curveAt(d + 36) * 70, -0.9, 0.9)
    const reach = Math.max(14, speed * 0.55)
    let lane = clamp(p.at(d).x - inside, -RAIL + CLEAR_EDGE, RAIL - CLEAR_EDGE)
    for (let i = 0; i < 3; i++) {
      let moved = false
      for (const e of p.races) {
        const ahead = rel(e.d, d, L)
        if (ahead < -CAR_LENGTH || ahead > reach) continue
        const need = e.half + BARRIER_HALF + CLEAR_EDGE + 0.25
        if (Math.abs(lane - e.x) >= need) continue
        const lineX = p.at(e.d).x
        lane = lineX < e.x ? Math.min(lane, e.x - need) : Math.max(lane, e.x + need)
        moved = true
      }
      if (!moved) break
    }
    return clamp(lane, -RAIL + CLEAR_EDGE, RAIL - CLEAR_EDGE)
  }

  // One physics step for one rival. `peers` holds every car's start-of-step
  // state; the rival itself is identified by id and skipped.
  function drive(c, dt, peers) {
    const p = planFor()
    const attack = legend && !c.finished
    const at = attack ? p.fast[c.index] : p.at
    const d = c.d
    const x = c.x
    const speed = c.vel
    const k = curveAt(d)
    const bend = (curveAt(d - 7) + 2 * k + curveAt(d + 7)) * 0.25

    // The attack plan already accounts for when to lift and brake.
    // Other tiers use the earlier brake points marked by the visual guide.
    let target = at(d).speed
    if (!attack) {
      const look = Math.max(minLook, speed * (setup.look ?? .45))
      for (let m = 3; m <= look; m += 3) target = Math.min(target, at(d + m).speed)
      const pace = c.finished ? Math.min(c.pace, CRUISE_PACE) : c.pace
      target *= pace * (1 + Math.max(0, c.pace - 0.94) * 0.45)
    }
    c.target = target

    // Blend the guide before avoidance. Blending afterwards pulls a car
    // back towards the centreline while the two bodies are still alongside.
    const aimD = Math.max(10, speed * 0.34)
    const lane = attack ? 0 : c.finished ? laneForCruise(d, speed) : laneFor(d, speed)
    let aim = RIVALS[c.index].x
    if (attack && d >= 90) {
      aim = clamp(at(d + speed * .36).x * .7 + at(d + speed * .45).x * .3, -5, 5)
    } else if (!attack && d >= 155) {
      const aimAhead = c.finished || raceNear(d, aimD + 8) ? at(d + aimD).x : laneFor(d + aimD, speed)
      aim = lane * 0.55 + clamp(aimAhead, -RAIL + CLEAR_EDGE, RAIL - CLEAR_EDGE) * 0.45
    }
    let cap = Infinity

    // Use physical distance across the lap seam, including lapped traffic.
    // Allow time to steer before the bumpers meet, then hold the same side
    // until the whole body clears. Only steer and brake; never move a car
    // directly or change the player's controls.
    for (const o of peers) {
      if (o.id === c.id || o.finished) continue
      const dd = rel(o.d, d, L)
      const closing = speed - o.vel
      const approach = dd >= 0 ? closing : -closing
      if (attack && dd > 0 && dd < 12 && Math.abs(x - o.x) < 4 &&
        (o.id !== 'player' || raceNear(d, speed * 1.5))) {
        cap = Math.min(cap, Math.max(0, o.vel + (dd - 9) * 2.2))
      }
      if (Math.abs(dd) > FOLLOW_GAP + Math.max(0, approach) * (attack ? 1.52 : 1.25)) continue
      const side = Math.sign(x - o.x) || Math.sign(aim - o.x) || 1
      // Look far enough to clear both bumpers and rejoin before a block.
      const clearTime = (Math.abs(dd) + CAR_LENGTH) / Math.max(1, approach)
      const reach = Math.max(14, speed * Math.min(2.6, clearTime + 0.7))
      let next = passingLane(d, aim, o, side, reach)
      const committed = Math.abs(dd) <= CAR_LENGTH + Math.max(0, approach) * 0.8
      if (next == null && !committed) next = passingLane(d, aim, o, -side, reach)
      if (next != null) aim = next
      else if (committed) aim = passingLane(d, aim, o, side, aimD + 8) ?? aim
      // Stay behind until a lane opens and the steering has taken effect.
      if (next == null && Math.abs(dd) < CAR_LENGTH && closing < 4) {
        // A narrowing road would squeeze two evenly matched cars. Yield
        // while there is still time to tuck in behind the other driver.
        cap = Math.min(cap, Math.max(0, o.vel - 7))
      } else if (dd > 0 && (next == null || Math.abs(x - o.x) < PASS_SIDE)) {
        cap = Math.min(cap, Math.max(0, o.vel + (dd - FOLLOW_GAP) * 0.9))
      }
    }

    // A pass can end halfway through a diagonal move. Do not switch
    // bypasses when there is no longer enough road to cross a centre block.
    for (const e of p.races) {
      const ahead = rel(e.d, d, L)
      if (attack) {
        if (ahead >= 0 && ahead <= speed * 1.55) {
          aim = approachBlock(aim, x, speed, ahead, e, at(e.d).x, BARRIER_HALF)
        }
        continue
      }
      if (e.x !== 0) continue
      if (ahead < -CAR_LENGTH || ahead > speed * 1.15) continue
      const side = Math.sign(Math.abs(x) > 1.5 ? x : at(e.d).x)
      if (aim * side < 0) aim = lane * side > 0 ? lane : x
      if (ahead < speed * 0.68) aim = side * Math.max(aim * side, e.half + BARRIER_HALF + 0.7)
    }

    const want = Math.min(target, cap)
    let gas = speed < want
    let brake = speed > want + 0.5
    if (speed < 0.4) { gas = true; brake = false }
    c.gas = gas
    c.brake = brake
    c.braking = brake

    // Leave steering room for lateral momentum during a side-by-side pass.
    let turn
    if (attack) {
      turn = attackTurn(c, driver, tune, aim, curveAt(d + speed * .125))
    } else {
      if (master) aim = clamp(aim, -6.25, 6.25)
      else if (paceBands) aim = clamp(aim, -5.3, 5.3)
      const demand = (aim - x) * 3.4 - c.dx * 0.42
      turn = Math.abs(demand) > 0.02 ? clamp(demand * 4, -0.8, 0.8) : 0
    }
    const ty = cornering(dt, driver, tune, false, speed, bend, turn, false, brake, gas, c.steer, c.slip, c.dx)
    c.steer = ty.steer
    c.slip = ty.slip
    c.dx = ty.dx
    c.angle = ty.angle
    // Save the tank for a clear exit that does not lead straight into braking.
    const boost = useNitro && !!c.gates && !c.finished && gas && want > speed + 8 && cap === Infinity &&
      (attack ? at(d + speed * .42).speed > speed + 3 && speed > attacks[c.index].jetSpeed
        : Math.abs(k) < .00045 && Math.abs(curveAt(d + (c.index === 1 ? 190 : 45))) < .00045)
    if (tune.manual) shiftForExit(c.drive, speed)
    c.vel = c.drive.step(dt, speed, gas, brake, boost, ty.loss, ty.load)
    const nextX = x + ty.dx * dt
    c.x = clamp(nextX, -RAIL, RAIL)
    if (c.body) {
      c.body.step(dt, c.vel, c.steer, brake, c.drive.boosting, c.drive.accel)
      if (c.x !== nextX) {
        const hit = c.body.collide(dt, c.vel, c.dx, Math.sign(c.x))
        c.vel = hit.speed
        c.dx = hit.lateral
      }
    }
    c.d = d + c.vel * dt * (1 - 0.08 * Math.abs(ty.steer)) / (1 - k * x)
  }

  // Laps are counted from track distance: a crossing happens when the
  // unwrapped d passes a multiple of L. The crossing time is interpolated
  // inside the step, so two cars that cross in the same step are ordered by
  // their exact crossing time.
  function advanceLaps(c, dt, t0, from) {
    const to = c.d
    // A finished car keeps driving (cooling down on the straight) but has
    // already crossed the flag: its lap count, finish time and progress are
    // frozen where it crossed. Its physics position keeps moving so it never
    // blocks a car that is still racing to the line.
    if (c.finished) return
    if (to > from) {
      const first = Math.floor(from / L) + 1
      const last = Math.floor(to / L)
      for (let j = first; j <= last; j++) {
        const crossed = j * L
        if (crossed <= 0) continue // d = 0: the grid crosses onto lap 1
        const at = t0 + dt * clamp((crossed - from) / (to - from), 0, 1)
        c.completed += 1
        if (c.completed >= totalLaps) {
          // The flag: the finish time is the interpolated crossing time. The
          // car keeps driving its cool-down lap, but lap/flag state is frozen.
          c.completed = totalLaps
          c.finished = true
          c.finishTime = at
          c.finishD = crossed
          break
        }
      }
    }
    c.lap = Math.min(totalLaps, c.finished ? totalLaps : c.completed + 1)
    c.progress = c.finished ? totalLaps * L : c.d
  }

  // Four-car ordering. Finishers rank by finish time first, then everyone by
  // progress. The player is merged from the read-only snapshot.
  function playerRow(player) {
    const p = player || {}
    const completed = Number.isFinite(p.completed) ? p.completed : 0
    const done = p.finished === true
    const dist = Number.isFinite(p.dist) ? p.dist : 0
    const progress = done ? totalLaps * L : completed * L + dist
    return {
      id: 'player', carId: null, name: 'YOU',
      d: dist, x: Number.isFinite(p.x) ? p.x : 0, vel: Number.isFinite(p.vel) ? p.vel : 0,
      dx: 0, steer: 0, slip: 0, angle: 0,
      lap: Math.min(totalLaps, done ? totalLaps : completed + 1),
      completed: done ? totalLaps : completed,
      finished: done,
      finishTime: done && Number.isFinite(p.finishTime) ? p.finishTime : null,
      progress, position: 1, pace: null, braking: false
    }
  }

  function order(rows) {
    return rows.slice().sort((a, b) => {
      if (a.finished || b.finished) {
        if (a.finished !== b.finished) return a.finished ? -1 : 1
        const t = a.finishTime - b.finishTime
        if (t !== 0) return t
      }
      return b.progress - a.progress
    })
  }

  // Rank all four cars and write position back onto the rivals.
  function rank(player) {
    const rows = cars.map(c => ({
      id: c.id, car: c, finished: c.finished, finishTime: c.finishTime, progress: c.progress
    }))
    if (player) rows.push({id: 'player', player: true, ...playerRow(player)})
    const sorted = order(rows)
    sorted.forEach((r, i) => {
      r.position = i + 1
      if (r.car) r.car.position = r.position
    })
    return sorted
  }

  function snapshot() {
    return cars.map(c => ({
      id: c.id, carId: c.carId, name: c.name, d: c.d, x: c.x, vel: c.vel, dx: c.dx,
      steer: c.steer, slip: c.slip, angle: c.angle, lap: c.lap, completed: c.completed,
      finished: c.finished, finishTime: c.finishTime, progress: c.progress,
      position: c.position, pace: c.pace, braking: c.braking, boosting: !!c.drive.boosting
    }))
  }

  // Advance all rivals by one physics substep. `player` is the pre-step
  // snapshot from the integration layer; it is only read, never modified.
  // Ranking is recomputed afterwards from the same snapshot.
  function step(dt, player, onContact) {
    if (!(dt > 0)) return snapshot()
    const t0 = clock
    const peers = cars.map(c => ({id: c.id, d: c.d, x: c.x, vel: c.vel, dx: c.dx, finished: c.finished}))
    if (player && !player.finished) peers.push({id: 'player', d: player.dist, x: player.x, vel: player.vel, dx: player.dx ?? 0})
    // Finishers keep driving. Only the official result is frozen.
    for (let i = 0; i < cars.length; i++) {
      const c = cars[i]
      const reaction = legend ? attacks[i].reaction : Math.max(0, (1 - c.pace) * 16)
      if (clock >= reaction) drive(c, dt, peers)
    }
    const contact = contacts.step(dt,player,cars,peers)
    if (contact) {
      const target = player.motion
      const moved = target && (target.d !== contact.d || target.x !== contact.x)
      if (moved || contact.loss || contact.push || contact.event) onContact?.(contact)
    }
    for (let i = 0; i < cars.length; i++) {
      const c = cars[i]
      if (c.finished) continue
      const from = peers[i].d
      if (c.gates) {
        const offset = c.completed * L
        const hit = c.gates.cross(from-offset,c.d-offset,peers[i].x,c.x,c.vel,c.angle,c.body?.contact > 0)
        if (legend && hit?.force) {
          c.body.obstruction(hit.force, hit.side)
          c.vel *= 1 - .37 * hit.force
          c.dx = c.dx * .35 - hit.side * hit.force * 3.8
        }
        if (hit?.amount && tune.nitro) c.drive.charge = Math.min(1, c.drive.charge + hit.amount)
        if (c.d >= offset + L) c.gates.begin(0)
      }
      advanceLaps(c, dt, t0, from)
    }
    clock += dt
    rank(player)
    return snapshot()
  }

  function standings(player) {
    const sorted = rank(player)
    const rows = snapshot()
    return sorted.map(r => r.player
      ? Object.assign(playerRow(player), {position: r.position})
      : rows.find(s => s.id === r.id))
  }

  reset()
  return {reset, step, snapshot, standings}
}
