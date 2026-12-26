import test from 'node:test'
import assert from 'node:assert/strict'
import {course} from '../site/course.mjs'
import {layout} from '../site/challenges.mjs'
import {Drivetrain} from '../site/drivetrain.mjs'
import {RaceClock} from '../site/session.mjs'
import {createRivals} from '../site/rivals.mjs'

const DT = 1 / 90
const RAIL = 6.68
const BARRIER_HALF = 0.86
const BODY_HALF_WIDTH = 1.05
const BODY_LENGTH = 4.5

// The player's pole snapshot: on the start line, stationary.
const pole = () => ({id: 'player', dist: 0, x: 0, vel: 0, lap: 1, completed: 0, finished: false, elapsed: 0, finishTime: null})
const blocksOf = key => layout(key, 0).filter(e => e.kind === 'block')

// Run a race with a stationary player snapshot. Counts rail and barricade
// contact with the same geometry as race.js (rail at 6.68 m, a barricade
// blocks |x - e.x| < e.half + 0.86 m).
function race(key, laps, maxSeconds = 220 * laps, difficulty = 'standard') {
  const route = course(false, key)
  const blocks = blocksOf(key)
  const rivals = createRivals({route, laps, difficulty, eventsForLap: () => blocks})
  const player = pole()
  const frames = []
  let rail = 0, barrier = 0
  let prev = new Map()
  let t = 0
  const steps = Math.ceil(maxSeconds / DT)
  for (let i = 0; i < steps; i++) {
    const snap = rivals.step(DT, player)
    t += DT
    frames.push({t, snap})
    for (const c of snap) {
      if (Math.abs(c.x) > RAIL - 1e-6) rail++
      const p = prev.get(c.id)
      if (p && p.d < c.d && c.d - p.d < 8 && c.d <= laps * route.L) {
        for (const e of blocks) {
          for (let lap = 0; lap < laps; lap++) {
            const ed = e.d + lap * route.L
            if (p.d < ed && c.d >= ed) {
              const f = (ed - p.d) / (c.d - p.d)
              const xc = p.x + (c.x - p.x) * f
              if (Math.abs(xc - e.x) < e.half + BARRIER_HALF) barrier++
            }
          }
        }
      }
      prev.set(c.id, {d: c.d, x: c.x})
    }
    if (snap.every(c => c.finished)) break
  }
  return {route, rivals, frames, rail, barrier, snap: rivals.snapshot()}
}

// Pairs of cars whose bodies overlap: closer than a car length in d and
// closer than two body half-widths in x.
function bodyOverlaps(snap, L) {
  const out = []
  for (let a = 0; a < snap.length; a++) for (let b = a + 1; b < snap.length; b++) {
    const delta = Math.abs(snap[a].d - snap[b].d) % L
    const dd = Math.min(delta, L - delta)
    const dx = Math.abs(snap[a].x - snap[b].x)
    if (dd < BODY_LENGTH && dx < 2 * BODY_HALF_WIDTH) out.push({a: snap[a].id, b: snap[b].id, dd, dx})
  }
  return out
}

for (const key of ['lake', 'port']) {
  const L = key === 'lake' ? 8000 : 4200

  for (const level of ['casual','expert','master','legend']) test(key + ': ' + level + ' clears three laps in traffic', () => {
    const {frames, rail, barrier, snap} = race(key, 3, 660, level)
    assert.equal(rail, 0)
    assert.equal(barrier, 0)
    assert.ok(snap.every(c => c.finished && c.completed === 3))
    for (const {snap} of frames) {
      assert.deepEqual(bodyOverlaps([...snap.filter(c => !c.finished), {...pole(), d: 0}], L), [])
    }
  })

  test(key + ': three 458 rivals finish a three-lap race with no wall or barricade contact', () => {
    const {rail, barrier, snap} = race(key, 3)
    assert.equal(rail, 0, 'no rail contact')
    assert.equal(barrier, 0, 'no barricade contact')
    for (const c of snap) {
      assert.equal(c.carId, 0)
      assert.equal(c.completed, 3)
      assert.equal(c.lap, 3)
      assert.equal(c.finished, true)
      assert.ok(c.finishTime > 60 && c.finishTime < 700, c.id + ' finish time ' + c.finishTime)
      assert.equal(c.progress, 3 * L)
    }
    // A finished car keeps its official distance for the rest of the race.
    const first = snap.filter(c => c.finished).length
    assert.equal(first, 3)
    // Pace is a real tier: the fastest pace finishes at least as early as
    // the slowest, and positions are a permutation of 1..3.
    const byId = Object.fromEntries(snap.map(c => [c.id, c]))
    assert.ok(byId.ai3.finishTime <= byId.ai1.finishTime)
    assert.deepEqual(snap.map(c => c.position).sort(), [1, 2, 3])
  })

  test(key + ': all four bodies stay clear on the grid, in traffic and when lapping the pole sitter', () => {
    const {frames} = race(key, 2)
    const lapped = new Set()
    for (const {t, snap} of frames) {
      const bad = bodyOverlaps([...snap, {...pole(), d: 0}], L)
      assert.deepEqual(bad, [], 'body overlap at ' + t + ' s: ' + JSON.stringify(bad))
      for (const c of snap) if (Math.abs(c.d - L) < BODY_LENGTH) lapped.add(c.id)
    }
    assert.equal(lapped.size, 3, 'every rival actually passed the player at the seam')
  })
}

test('grid: player on pole, three rivals staggered behind it on both sides', () => {
  const route = course(false, 'port')
  const rivals = createRivals({route, laps: 3, eventsForLap: () => blocksOf('port')})
  const snap = rivals.snapshot()
  assert.equal(snap.length, 3)
  assert.deepEqual(snap.map(c => c.id), ['ai1', 'ai2', 'ai3'])
  assert.deepEqual(snap.map(c => c.carId), [0, 0, 0])
  assert.deepEqual(snap.map(c => c.pace), [0.94, 0.97, 1])
  const KEYS = ['id', 'carId', 'name', 'd', 'x', 'vel', 'dx', 'steer', 'slip', 'angle', 'lap',
    'completed', 'finished', 'finishTime', 'progress', 'position', 'pace', 'braking', 'boosting']
  for (const c of snap) {
    assert.deepEqual(Object.keys(c), KEYS)
    assert.equal(c.boosting, false)
    assert.ok(c.d < 0, 'behind the start line')
    assert.ok(c.progress < 0, 'negative progress before the line')
    assert.ok(Math.abs(c.progress - c.d) < 1e-9)
    assert.equal(c.lap, 1)
    assert.equal(c.completed, 0)
    assert.equal(c.finished, false)
    assert.equal(c.finishTime, null)
    assert.equal(c.vel, 0)
  }
  // Staggered grid: front to back, each at least a car length behind the one
  // before, on alternating sides of the centreline.
  assert.ok(snap[0].d > snap[1].d, 'ai1 starts ahead of ai2')
  assert.ok(snap[1].d > snap[2].d, 'ai2 starts ahead of ai3')
  assert.ok(snap[0].d - snap[1].d > 4.5 && snap[1].d - snap[2].d > 4.5)
  assert.ok(snap[0].x < 0 && snap[1].x > 0 && snap[2].x < 0, 'alternating sides')
  assert.ok(Math.abs(snap[0].x) > 1, 'no rival is on the centreline')
  // The player on pole is first, the rivals fill 2..4 by their grid order.
  const order = rivals.standings(pole())
  assert.equal(order.length, 4)
  assert.equal(order[0].id, 'player')
  assert.equal(order[0].position, 1)
  assert.equal(order[0].progress, 0)
  assert.deepEqual(order.slice(1).map(r => r.position), [2, 3, 4])
  assert.deepEqual(order.slice(1).map(r => r.id), ['ai1', 'ai2', 'ai3'])
  // snapshot positions follow the standings
  for (const c of snap) assert.equal(order.find(r => r.id === c.id).position, c.position)
})

test('grid: the first crossing of the start line enters lap 1, it is not a completed lap', () => {
  const route = course(false, 'port')
  const rivals = createRivals({route, laps: 3, eventsForLap: () => blocksOf('port')})
  const player = pole()
  let crossed = null
  for (let i = 0; i < 90 * 8 && !crossed; i++) {
    const snap = rivals.step(DT, player)
    if (snap.some(c => c.d >= 0)) crossed = snap
  }
  assert.ok(crossed, 'a rival crosses the line from the grid')
  for (const c of crossed) {
    assert.equal(c.completed, 0, 'crossing the line is not a lap')
    assert.equal(c.lap, 1)
  }
  assert.ok(crossed.some(c => c.progress >= 0), 'progress counts from the line once across')
  // Progress is monotone from its negative start to zero at the line.
  const r = createRivals({route, laps: 3, eventsForLap: () => blocksOf('port')})
  let last = r.snapshot().map(c => c.progress)
  for (let i = 0; i < 90 * 4; i++) {
    const s = r.step(DT, player)
    s.forEach((c, j) => {
      assert.ok(c.progress >= last[j] - 1e-9)
      last[j] = c.progress
    })
  }
})

test('a finished rival keeps its result and rank; the rest keep racing', () => {
  const route = course(false, 'port')
  const rivals = createRivals({route, laps: 1, eventsForLap: () => blocksOf('port')})
  const player = pole()
  let first = null
  for (let i = 0; i < 90 * 300 && !first; i++) {
    const snap = rivals.step(DT, player)
    if (snap.some(c => c.finished)) first = {snap, i}
  }
  assert.ok(first)
  const winner = first.snap.find(c => c.finished)
  const loser = first.snap.find(c => !c.finished)
  assert.ok(loser, 'at least one rival is still racing when the first finishes')
  const t = winner.finishTime
  let d = winner.d
  const results = new Map()
  // Continue beyond a whole extra physical lap, including the next crossing.
  for (let i = 0; i < 90 * 220 && d < 2 * route.L + 5; i++) {
    const snap = rivals.step(DT, player)
    const w = snap.find(c => c.id === winner.id)
    assert.equal(w.finished, true, 'finished stays set')
    assert.equal(w.finishTime, t, 'finish time does not change')
    assert.equal(w.completed, 1)
    assert.ok(w.d >= d, 'cool-down travel must not reverse the car')
    d = w.d
    for (const c of snap) {
      if (!c.finished) continue
      const result = [c.position, c.finishTime, c.completed, c.lap, c.progress]
      if (!results.has(c.id)) results.set(c.id, result)
      assert.deepEqual(result, results.get(c.id))
    }
    assert.equal(w.lap, 1, 'cool-down travel cannot add another lap')
    assert.equal(w.progress, route.L)
    assert.equal(w.position, 1, 'a finisher outranks cars still on track')
    assert.ok(snap.find(c => c.id === loser.id).position > w.position)
  }
  assert.ok(d > 2 * route.L, 'the winner must drive a full cool-down lap')
  assert.equal(results.size, 3, 'the other cars finish during cool-down')
})

test('standings: finishers rank by time, unfinished cars by progress', () => {
  const route = course(false, 'port')
  const rivals = createRivals({route, laps: 3, eventsForLap: () => blocksOf('port')})
  const player = pole()
  let snap
  for (let i = 0; i < 90 * 600; i++) {
    snap = rivals.step(DT, player)
    if (snap.some(c => c.finished)) break
  }
  const fin = snap.filter(c => c.finished)
  assert.ok(fin.length >= 1)
  const order = rivals.standings(player)
  assert.equal(order.length, 4)
  assert.equal(order[0].finished, true)
  assert.equal(order[0].position, 1)
  assert.equal(order.at(-1).id, 'player', 'a stationary player is last')
  assert.equal(order.at(-1).position, 4)
  for (const c of snap) assert.equal(order.find(r => r.id === c.id).position, c.position)
  assert.deepEqual(order.map(r => r.position), [1, 2, 3, 4])
  // Every adjacent pair is in the ranking order.
  for (let i = 1; i < order.length; i++) {
    const a = order[i - 1], b = order[i]
    if (a.finished && b.finished) assert.ok(a.finishTime <= b.finishTime)
    else if (a.finished) assert.ok(!b.finished)
    else assert.ok(!b.finished && a.progress >= b.progress)
  }
})

test('standings: a finished player is ranked by finish time among finishers', () => {
  const route = course(false, 'port')
  const rivals = createRivals({route, laps: 2, eventsForLap: () => blocksOf('port')})
  const player = pole()
  let snap = rivals.snapshot()
  for (let i = 0; i < 90 * 600; i++) {
    snap = rivals.step(DT, player)
    if (snap.every(c => c.finished)) break
  }
  const times = snap.map(c => c.finishTime)
  assert.ok(times.every(Number.isFinite))
  const base = {...player, dist: route.L, completed: 2, finished: true}
  const late = {...base, finishTime: Math.max(...times) + 5}
  let order = rivals.standings(late)
  assert.equal(order.at(-1).id, 'player')
  assert.equal(order.at(-1).position, 4)
  assert.equal(order.at(-1).lap, 2)
  assert.equal(order.at(-1).completed, 2)
  assert.equal(order.at(-1).progress, 2 * route.L)
  const early = {...base, finishTime: Math.min(...times) - 5}
  order = rivals.standings(early)
  assert.equal(order[0].id, 'player')
  assert.equal(order[0].position, 1)
  // Between two rivals: the player sits in the middle of the finishers.
  const sorted = [...times].sort((a, b) => a - b)
  const mid = {...base, finishTime: (sorted[0] + sorted[1]) / 2}
  order = rivals.standings(mid)
  const whose = snap.find(c => c.finishTime === sorted[0]).id
  assert.equal(order[1].id, 'player')
  assert.equal(order[0].id, whose)
})

test('standings: the player in mid-race ranks among unfinished cars by progress', () => {
  const route = course(false, 'port')
  const rivals = createRivals({route, laps: 3, eventsForLap: () => blocksOf('port')})
  const player = pole()
  // Let the rivals get going, then place the player's progress between the
  // slowest and the fastest (or ahead of both) while everyone is unfinished.
  let snap
  for (let i = 0; i < 90 * 30; i++) snap = rivals.step(DT, player)
  const progresses = snap.map(c => c.progress)
  const lo = Math.min(...progresses), hi = Math.max(...progresses)
  assert.ok(hi > lo, 'the rivals have spread out')
  const middle = {...player, dist: (lo + hi) / 2, completed: 0}
  let order = rivals.standings(middle)
  assert.equal(order.find(r => r.id === 'player').position, 1 + progresses.filter(p => p > (lo + hi) / 2).length)
  const ahead = {...player, dist: hi + 1, completed: 0}
  order = rivals.standings(ahead)
  assert.equal(order[0].id, 'player')
  assert.equal(order[0].position, 1)
  const behind = {...player, dist: 0, completed: 0}
  assert.equal(rivals.standings(behind).at(-1).id, 'player')
})

test('lap counting: crossing is detected on d, and the crossing time is interpolated inside the step', () => {
  const route = course(false, 'port')
  const rivals = createRivals({route, laps: 2, eventsForLap: () => blocksOf('port')})
  const player = pole()
  const L = route.L
  let prev = rivals.snapshot()
  let checkpoints = 0
  for (let i = 0; i < 90 * 400; i++) {
    const snap = rivals.step(DT, player)
    const t0 = i * DT
    for (const c of snap) {
      const p = prev.find(x => x.id === c.id)
      if (c.completed > p.completed) {
        const crossed = Math.ceil(p.d / L) * L
        const f = (crossed - p.d) / (c.d - p.d)
        assert.ok(f >= 0 && f <= 1, 'crossing lies inside the step')
        if (c.finished) {
          // The finish time is the interpolated time, not the end of the step.
          const expected = t0 + DT * f
          assert.ok(Math.abs(c.finishTime - expected) < 1e-9, 'finishTime interpolated at the crossing')
          assert.ok(c.finishTime <= t0 + DT)
          checkpoints++
        }
      }
    }
    prev = snap
    if (snap.every(c => c.finished)) break
  }
  assert.equal(checkpoints, 3, 'three finishes')
})

test('lapping: each crossing adds exactly one lap and a pass on track adds none', () => {
  const route = course(false, 'port')
  const L = route.L
  const rivals = createRivals({route, laps: 3, eventsForLap: () => blocksOf('port')})
  const player = pole()
  let prev = rivals.snapshot()
  let passes = 0
  for (let i = 0; i < 90 * 500; i++) {
    const snap = rivals.step(DT, player)
    for (let k = 0; k < snap.length; k++) {
      const c = snap[k], p = prev[k]
      assert.ok(c.completed >= p.completed, 'lap count never goes backwards')
      assert.ok(c.completed - p.completed <= 1, 'at most one lap per step')
      // A lap increment only happens when d crosses a multiple of L.
      if (c.completed > p.completed) {
        const boundary = c.completed * L
        assert.ok(p.d < boundary && boundary <= c.d)
        assert.ok(boundary <= p.d + c.vel * DT + 1e-6)
      }
      // Without a lap increment, progress (on the same lap) never wraps: the
      // only way to gain a lap is a crossing.
      if (!c.finished) {
        assert.equal(c.progress, c.d)
        assert.equal(c.completed, Math.max(0, Math.floor(c.d / L)))
        assert.ok(c.progress >= p.progress && c.progress - p.progress < 2)
      }
    }
    // Count on-track passes: two cars exchanging order while on the same lap.
    for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) {
      const A = snap[a], B = snap[b], A0 = prev[a], B0 = prev[b]
      if (A.completed === B.completed && A0.completed === B0.completed &&
        Math.sign(A.d - B.d) !== Math.sign(A0.d - B0.d)) passes++
    }
    prev = snap
    if (snap.every(c => c.finished)) break
  }
  assert.ok(passes > 0, 'order changes during the race')
  assert.ok(prev.every(c => c.completed === 3))
})

for (const key of ['lake', 'port']) {
  test(key + ': either driver can win by a fraction of the same physics step', () => {
    const route = course(false, key)
    const rivals = createRivals({route, laps: 1, eventsForLap: () => layout(key, 0)})
    const player = pole()
    let prev = rivals.snapshot()
    for (let i = 0; i < 90 * 300; i++) {
      const start = i * DT
      // Set up a photo finish. Both alternatives have identical pre-step
      // positions; only the player's final distance increment differs.
      if (prev.some(c => c.d > route.L - 2)) player.dist = route.L - 0.1
      const snap = rivals.step(DT, player)
      const winner = snap.find(c => c.finished)
      if (!winner) { prev = snap; continue }
      const before = prev.find(c => c.id === winner.id)
      const fraction = (route.L - before.d) / (winner.d - before.d)
      assert.ok(fraction > 0 && fraction < 1)
      assert.ok(start < winner.finishTime && winner.finishTime < start + DT)
      assert.ok(Math.abs(winner.finishTime - (start + fraction * DT)) < 1e-9)
      for (const [f, ids] of [
        [fraction / 2, ['player', winner.id]],
        [(1 + fraction) / 2, [winner.id, 'player']]
      ]) {
        const clock = new RaceClock(route, 1)
        clock.advance(player.dist, start)
        clock.advance((route.L - player.dist) / f, DT)
        assert.ok(clock.finished && clock.elapsed > start && clock.elapsed < start + DT)
        assert.ok(Math.abs(clock.elapsed - (start + f * DT)) < 1e-9)
        const order = rivals.standings({...player, dist: clock.dist, completed: clock.completed,
          finished: clock.finished, elapsed: clock.elapsed, finishTime: clock.elapsed})
        assert.deepEqual(order.slice(0, 2).map(c => c.id), ids)
        assert.deepEqual(order.map(c => c.position), [1, 2, 3, 4])
        assert.deepEqual(order.slice(0, 2).map(c => c.finishTime),
          [clock.elapsed, winner.finishTime].sort((a, b) => a - b))
        assert.ok(order[0].finishTime < order[1].finishTime)
        assert.equal(rivals.snapshot().find(c => c.id === winner.id).position, ids.indexOf(winner.id) + 1)
      }
      return
    }
    assert.fail('no rival reached the finish')
  })
}

test('deterministic: identical inputs give identical results', () => {
  const run = () => {
    const route = course(false, 'lake')
    const rivals = createRivals({route, laps: 1, eventsForLap: () => blocksOf('lake')})
    const player = pole()
    const out = []
    for (let i = 0; i < 90 * 60; i++) out.push(rivals.step(DT, player))
    return out
  }
  assert.deepEqual(run(), run())
})

test('player snapshot is read only and never modified', () => {
  const route = course(false, 'port')
  const rivals = createRivals({route, laps: 1, eventsForLap: () => blocksOf('port')})
  const player = Object.freeze({...pole()})
  const before = JSON.stringify(player)
  for (let i = 0; i < 90 * 30; i++) rivals.step(DT, player)
  assert.equal(JSON.stringify(player), before)
  const order = rivals.standings(player)
  assert.equal(JSON.stringify(player), before)
  assert.ok(order.every(r => r.position >= 1 && r.position <= 4))
})

test('no storage or DOM access', () => {
  const route = course(false, 'port')
  const rivals = createRivals({route, laps: 1, eventsForLap: () => blocksOf('port')})
  assert.equal(typeof globalThis.window, 'undefined')
  assert.equal(typeof globalThis.localStorage, 'undefined')
  const snap = rivals.step(DT, pole())
  assert.equal(snap.length, 3)
})

test('standings recomputes positions every step; snapshot positions follow', () => {
  const route = course(false, 'port')
  const rivals = createRivals({route, laps: 1, eventsForLap: () => blocksOf('port')})
  const player = pole()
  const seen = new Set()
  let previous = rivals.snapshot(), rank = 1
  for (let i = 0; i < 90 * 200; i++) {
    const snap = rivals.step(DT, player)
    const order = rivals.standings(player)
    // snapshot positions match the standings for the rivals.
    for (const c of snap) assert.equal(order.find(r => r.id === c.id).position, c.position)
    // The pole sitter loses one position per rival crossing the start.
    const expected = 1 + snap.filter(c => c.d >= 0).length
    // Two rivals may cross in a single tick; account for both changes.
    const crossings = snap.filter((c, j) => previous[j].d < 0 && c.d >= 0)
    rank += crossings.length
    assert.equal(order.find(c => c.id === 'player').position, rank)
    previous = snap
    seen.add(snap.map(c => c.id + c.position).join())
    for (const c of snap) {
      if (c.d < route.L) {
        assert.equal(c.completed, 0)
        assert.equal(c.lap, 1)
        assert.equal(c.progress, c.d)
      }
    }
    assert.equal(order[expected - 1].id, 'player')
    assert.deepEqual(snap.map(c => c.position).sort(), [1, 2, 3, 4].filter(n => n !== expected))
    const lead = snap.slice().sort((a, b) => {
      if (a.finished !== b.finished) return a.finished ? -1 : 1
      if (a.finished) return a.finishTime - b.finishTime
      return b.progress - a.progress
    })[0]
    assert.equal(lead.position, expected === 1 ? 2 : 1)
    if (snap.every(c => c.finished)) break
  }
  assert.equal(rank, 4, 'the pole sitter loses one place per crossing')
  assert.ok(seen.size >= 4, 'grid order and positions change during launch')
})

test('player pole and player finish rank correctly', () => {
  const route = course(false, 'lake')
  const rivals = createRivals({route, laps: 1, eventsForLap: () => blocksOf('lake')})
  const player = pole()
  assert.equal(rivals.standings(player)[0].id, 'player')
  // The player finishes before the rivals: first, lap 1, completed 1.
  const win = {...player, dist: 1, completed: 1, finished: true, finishTime: 1}
  let order = rivals.standings(win)
  assert.equal(order[0].id, 'player')
  assert.equal(order[0].position, 1)
  assert.equal(order[0].lap, 1)
  assert.equal(order[0].completed, 1)
  assert.equal(order[0].progress, route.L)
  // Let the race finish, then put the player last and in the middle.
  let snap = rivals.snapshot()
  for (let i = 0; i < 90 * 400; i++) {
    snap = rivals.step(DT, player)
    if (snap.every(c => c.finished)) break
  }
  const times = snap.map(c => c.finishTime).sort((a, b) => a - b)
  const base = {...player, dist: route.L, completed: 1, finished: true}
  order = rivals.standings({...base, finishTime: 999})
  assert.equal(order.at(-1).id, 'player')
  assert.equal(order.at(-1).position, 4)
  order = rivals.standings({...base, finishTime: (times[0] + times[1]) / 2})
  assert.equal(order[1].id, 'player')
  assert.equal(order[0].id, snap.find(c => c.finishTime === times[0]).id)
})

test('following and overtaking: no body overlaps and cars do change order on track', () => {
  const route = course(false, 'port')
  const rivals = createRivals({route, laps: 1, eventsForLap: () => blocksOf('port')})
  const player = pole()
  let prev = rivals.snapshot()
  let passes = 0
  for (let i = 0; i < 90 * 200; i++) {
    const snap = rivals.step(DT, player)
    const bad = bodyOverlaps(snap, route.L)
    assert.equal(bad.length, 0, 'no body overlap at step ' + i + ': ' + JSON.stringify(bad))
    for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) {
      if (Math.sign(snap[a].d - snap[b].d) !== Math.sign(prev[a].d - prev[b].d)) passes++
    }
    prev = snap
    if (snap.every(c => c.finished)) break
  }
  assert.ok(passes > 0, 'cars pass each other on track')
})

// Match the quicker launches so the pack catches a moving car *after*
// the grid, at the first obstruction. An untuned 458 is passed too early.
for (const [difficulty,speed,power] of [['casual',50,200],['standard',60,160]])
test(`lake: follow a tuned 458 at ${speed} m/s and pass both player and AI`, () => {
  const route = course(false, 'lake')
  const events = layout('lake', 0)
  const rivals = createRivals({route, laps: 1, difficulty, eventsForLap: () => events})
  const drive = new Drivetrain(0, {power,grip:135})
  const player = pole()
  let prev = rivals.snapshot()
  let braking = 0, speedLost = 0
  const passed = new Set(), changes = new Set(), following = new Map()
  let longest = 0
  // The player accelerates normally, then modulates the throttle
  // on the open centre of the lake straight. Use the same step order as race.js.
  for (let i = 0; i < 90 * 20; i++) {
    const snap = rivals.step(DT, player)
    const old = player.dist
    player.vel = drive.step(DT, player.vel, player.vel < speed, false, false, 0, 0)
    player.dist += player.vel * DT
    const bad = bodyOverlaps([...snap, {...player, d: player.dist}], route.L)
    assert.deepEqual(bad, [], 'body overlap at step ' + i + ': ' + JSON.stringify(bad))
    for (const [j, c] of snap.entries()) {
      const p = prev[j]
      assert.ok(Math.abs(c.x) < RAIL)
      for (const e of events) {
        if (e.kind !== 'block' || p.d >= e.d || c.d < e.d) continue
        const x = p.x + (c.x - p.x) * (e.d - p.d) / (c.d - p.d)
        assert.ok(Math.abs(x - e.x) >= e.half + BARRIER_HALF)
      }
      if (c.d < 155) continue // grid swaps do not count
      const gap = player.dist - c.d
      if (gap > 0 && gap < 20 && Math.abs(c.x) < 2 * BODY_HALF_WIDTH && c.braking) {
        assert.ok(gap >= BODY_LENGTH)
        braking++
        speedLost += p.vel - c.vel
      }
      const matched = gap >= BODY_LENGTH && gap < 13 && Math.abs(c.vel - player.vel) < 3
      const ticks = matched ? (following.get(c.id) || 0) + 1 : 0
      following.set(c.id, ticks)
      longest = Math.max(longest, ticks)
      if (p.d < old && c.d >= player.dist) passed.add(c.id)
      for (const [k, other] of snap.entries()) {
        if (p.d < prev[k].d && c.d >= other.d) {
          assert.equal(c.completed, p.completed)
          assert.equal(other.completed, prev[k].completed)
          assert.ok(Math.abs(c.x - other.x) >= 2 * BODY_HALF_WIDTH)
          changes.add(c.id)
        }
      }
    }
    prev = snap
  }
  assert.ok(longest >= 90, 'match the player at a safe gap for a full second')
  assert.ok(braking >= 9 && speedLost > 1, 'brake for at least 100 ms and shed speed behind the player')
  assert.equal(passed.size, 3, 'all three cars pass the moving player after launch')
  assert.ok(changes.size > 0, 'a rival passes another at racing speed beyond the launch lanes')
})

test('pace tiers: the faster pace finishes ahead over equal conditions', () => {
  const route = course(false, 'lake')
  const rivals = createRivals({route, laps: 1, eventsForLap: () => blocksOf('lake')})
  const player = pole()
  let snap = rivals.snapshot()
  for (let i = 0; i < 90 * 400; i++) {
    snap = rivals.step(DT, player)
    if (snap.every(c => c.finished)) break
  }
  const byId = Object.fromEntries(snap.map(c => [c.id, c]))
  assert.ok(byId.ai3.finishTime < byId.ai2.finishTime, 'pace 1 beats pace .97')
  assert.ok(byId.ai2.finishTime < byId.ai1.finishTime, 'pace .97 beats pace .94')
})

test('reset() puts the rivals back on the grid and clears the race state', () => {
  const route = course(false, 'port')
  const rivals = createRivals({route, laps: 1, eventsForLap: () => blocksOf('port')})
  const player = pole()
  const start = rivals.snapshot()
  for (let i = 0; i < 90 * 200; i++) {
    if (rivals.step(DT, player).every(c => c.finished)) break
  }
  assert.ok(rivals.snapshot().every(c => c.finished))
  const again = rivals.reset()
  assert.deepEqual(again, start)
  assert.deepEqual(rivals.snapshot(), start)
})

test('no nitro, no drift: rivals corner on grip alone', () => {
  const route = course(false, 'port')
  const rivals = createRivals({route, laps: 1, eventsForLap: () => blocksOf('port')})
  const player = pole()
  let maxSlip = 0
  for (let i = 0; i < 90 * 150; i++) {
    const snap = rivals.step(DT, player)
    for (const c of snap) maxSlip = Math.max(maxSlip, Math.abs(c.slip))
    if (snap.every(c => c.finished)) break
  }
  assert.ok(maxSlip < 0.5, 'slip ' + maxSlip)
})

test('performance: three rivals over 200 steps are fast', () => {
  const route = course(false, 'lake')
  const rivals = createRivals({route, laps: 1, eventsForLap: () => blocksOf('lake')})
  const player = pole()
  const start = performance.now()
  for (let i = 0; i < 200; i++) rivals.step(DT, player)
  assert.ok(performance.now() - start < 5000)
})

test('eventsForLap is compatible with one call or a call per lap', () => {
  const route = course(false, 'port')
  const blocks = blocksOf('port')
  let calls = 0
  const once = createRivals({route, laps: 1, eventsForLap: () => { calls++; return blocks }})
  const player = pole()
  let snap = once.snapshot()
  for (let i = 0; i < 90 * 200; i++) { snap = once.step(DT, player); if (snap.every(c => c.finished)) break }
  assert.equal(snap.every(c => c.finished), true)
  assert.ok(calls <= 2, 'eventsForLap is cached, not recomputed every step')
})
