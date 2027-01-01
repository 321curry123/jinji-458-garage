// Driving policy only. No adjustment to the engine, distance, tyre grip or fuel.
// Number 17 attacks at the lights. The other two leave a small reaction gap
// and start their boost once they have room in the next lane.
import {linePlan} from './guide.mjs?v=107'
import {cornerAssist} from './handling.mjs?v=67'

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
export const attacks = [
  {load: 1, reaction: 0, jetSpeed: 0},
  {load: .967, reaction: .14, jetSpeed: 6},
  {load: .934, reaction: .28, jetSpeed: 12}
]

// The guide includes a margin for a human reacting to the brake arrows.
// Instead work back from each apex at 4 m intervals using the selected car's
// braking force. Two passes also solve the braking zone across the lap seam.
export function attackLines(route, id, tune, events) {
  const gates = events.filter(e => e.kind !== 'slide')
  const line = linePlan(route, tune, gates)
  const n = line.length - 1, step = route.L / n
  const k = new Float64Array(n)
  for (let i = 0; i < n; i++) {
    const s = line[i]
    k[i] = route.sample(s.d).k
    const near = gates.find(e => Math.abs(e.d - s.d) < 80)
    // Clip the inside of a charge gate rather than weaving through its centre.
    if (!near) s.x = clamp(k[i] * 480, -3, 3)
    else if (near.kind !== 'block') s.x = clamp(s.x, -2.7, 2.7)
  }
  line[n].x = line[0].x
  const brake = 17.6 * tune.brake / 100 + 1.75
  // Aim for the onset of understeer. Leave steering reserve for widening
  // corners on the softer steering settings and for the RX-7's lighter rear.
  const budget = 42 * Math.min(1, Math.sqrt(105 / tune.grip))
    * Math.min(1, (tune.steering / 100) ** .96) * (id === 4 ? .96 : 1)
  return attacks.map(({load}) => {
    const speed = new Float32Array(n)
    for (let i = 0; i < n; i++) {
      speed[i] = Math.min(150, Math.sqrt(load * budget * tune.grip / 100 / Math.max(.00001, Math.abs(k[i]))))
    }
    for (let j = 2 * n - 1; j >= 0; j--) {
      const i = j % n
      speed[i] = Math.min(speed[i], Math.sqrt(speed[(i + 1) % n] ** 2 + 2 * brake * step))
    }
    return line.map((s, i) => ({x: s.x, speed: speed[i % n]}))
  })
}

export function approachBlock(aim, x, speed, ahead, e, bypass, clearance) {
  const time = ahead / Math.max(1, speed)
  if (time > 1.55 || ahead < 0) return aim
  // Once alongside the centre barrier, finish the pass on the current side.
  const side = e.x === 0 ? Math.sign(Math.abs(x) > 1.8 && time < .89 ? x : bypass) : -Math.sign(e.x)
  const safe = e.half + clearance + (e.x === 0 ? 1.75 : 1.22) - Math.abs(e.x)
  return side * aim < safe ? aim + (side * safe - aim) * clamp((1.55 - time) / .56, 0, 1) : aim
}

export function attackTurn(c, id, tune, aim, bend) {
  const drive = cornerAssist(id, tune, c.vel, bend, (clamp(aim, -6, 6) - c.x) * 3.3 - c.dx * .47)
  return Math.abs(drive) > .02 ? clamp(drive, -1, 1) : 0
}

// The AI presses the same shift buttons as a manual player. Let the normal
// clutch cut and redline checks decide whether each request is accepted.
export function shiftForExit(drive, speed) {
  const kph = speed * 3.6, gear = drive.gear
  if (kph >= .96 * drive.gears[gear - 1]) drive.shift(1, speed)
  else if (gear > 1 && kph < drive.gears[gear - 2] - 11) drive.shift(-1, speed)
}
