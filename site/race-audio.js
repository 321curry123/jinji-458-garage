import {lineSeconds} from './race-radio.mjs?v=62'

// The offline takes fit the existing fast dialogue window. Keep the full
// slot stride for seeking, but release the engine mix before the padding.
const speechSeconds = lineSeconds / 1.2

// The same credited recordings as the garage. Each window gives the start,
// period, overlap (seconds) and firing frequency (Hz) measured in the clip.
const engines = {
  0: {
    file: '458-italia.mp3', redline: 600, order: 4,
    harmonics: [0, .18, .55, .12, 1, .07, .24, .04, .30, 0, .10, 0, .20],
    low: [.578, 1.12898, .274, 199], mid: [2.195, .30450, .115, 257], high: [3.94, .64925, .160, 590],
    intake: 1460, bark: 820
  },
  1: {
    file: 'sf90.mp3', redline: 533, order: 4,
    harmonics: [0,.13,.46,.13,1,.09,.29,.04,.33,.03,.15,.02,.18],
    low: [.82,.47,.115,172], mid: [4.04,.42,.105,226], high: [3.08,.32,.085,250],
    intake: 1370, bark: 910
  },
  2: {
    file: 'huracan-evo.mp3', redline: 708, order: 5,
    harmonics: [0, .15, .30, .65, .20, 1, .35, .08, .12, .08, .30],
    low: [2.885, .53392, .131, 188], mid: [4.682, .52283, .115, 240], high: [.71, .32862, .095, 455],
    intake: 1040, bark: 630
  },
  3: {
    file: 'urus.mp3', redline: 453, order: 4,
    harmonics: [0,.33,.74,.19,1,.09,.22,.08,.15,.04,.12],
    low: [.13,.39,.115,110], mid: [2.77,.305,.084,262], high: [3.85,.34,.091,397],
    intake: 880, bark: 540
  },
  4: {
    file: 'rx7.mp3', redline: 267, order: 2,
    harmonics: [0, .47, 1, .36, .13, .07, .26, .09, .28, .05, .09],
    low: [2.971, .42415, .118, 160], mid: [4.232, .46958, .075, 153], high: [2.108, .39485, .095, 212],
    intake: 1880, bark: 1100, turbo: true
  }
}
const clamp = v => Math.max(0, Math.min(1, v))

function loopBuffer(ctx, decoded, [offset, duration, overlap]) {
  const rate = decoded.sampleRate, start = Math.round(offset * rate)
  const length = Math.round(duration * rate), fade = Math.round(overlap * rate)
  if (start + length + fade > decoded.length) throw new Error('Missing engine sample')
  const buffer = ctx.createBuffer(1, length, rate), dst = buffer.getChannelData(0)
  const left = decoded.getChannelData(0)
  const right = decoded.numberOfChannels > 1 ? decoded.getChannelData(1) : left
  let power = 0
  for (let i = 0; i < length; i++) {
    const j = start + i
    let sample = (left[j] + right[j]) / 2
    // Wrap the tail over the head so the end joins its own next sample.
    if (i < fade) {
      const w = .5 + .5 * Math.cos(Math.PI * i / fade)
      sample += ((left[j + length] + right[j + length]) / 2 - sample) * w
    }
    dst[i] = sample
    power += sample * sample
  }
  const scale = .16 / Math.max(.01, Math.sqrt(power / length))
  for (let i = 0; i < length; i++) dst[i] *= scale
  return buffer
}

async function samples(ctx, engine) {
  const response = await fetch(new URL(engine.file, import.meta.url))
  if (!response.ok) throw new Error('Engine recording unavailable')
  const clip = await ctx.decodeAudioData(await response.arrayBuffer())
  return [engine.low, engine.mid, engine.high].map(window => loopBuffer(ctx, clip, window))
}

function band(ctx, frequency, q) {
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = frequency
  filter.Q.value = q
  return filter
}

// One independent mix per drive or victory jingle. Fading its bus also
// silences any scheduled sounds when restarting, muting or leaving the race.
class Mix {
  constructor(ctx, output, noise) {
    this.ctx = ctx
    this.noise = noise
    this.bus = ctx.createGain()
    this.bus.connect(output)
    this.loops = []
  }

  fade() {
    const now = this.ctx.currentTime
    this.bus.gain.cancelScheduledValues(now)
    this.bus.gain.setTargetAtTime(0, now, .007)
    for (const source of this.loops) source.stop(now + .05)
  }

  // Return a control for a continuously running engine layer or noise band.
  voice(source, pitch, filter, output = this.bus) {
    const volume = this.ctx.createGain()
    volume.gain.value = 0
    if (filter) source.connect(filter)
    const signal = filter || source
    signal.connect(volume)
    volume.connect(output)
    this.loops.push(source)
    if (source.buffer) {
      source.loop = true
      source.start(0, Math.random() * source.buffer.duration)
    } else source.start()
    return (level, frequency, smoothing = .04) => {
      const t = this.ctx.currentTime
      volume.gain.setTargetAtTime(level, t, smoothing)
      pitch.setTargetAtTime(frequency, t, smoothing)
    }
  }

  texture(q, output) {
    const source = this.ctx.createBufferSource(), filter = band(this.ctx, 500, q)
    source.buffer = this.noise
    // Stagger the periods so tyre and wind patterns never loop in lockstep.
    source.playbackRate.value = .93 + .14 * Math.random()
    return this.voice(source, filter.frequency, filter, output)
  }

  tone(partials, output) {
    const source = this.ctx.createOscillator()
    source.setPeriodicWave(this.ctx.createPeriodicWave(new Float32Array(partials.length), Float32Array.from(partials)))
    return this.voice(source, source.frequency, null, output)
  }

  // Short tones and filtered noise bursts share an attack and decay envelope.
  burst(startHz, endHz, level, duration, q = 0, delay = 0, attack = .004) {
    if (level <= 0) return
    const ctx = this.ctx, start = ctx.currentTime + delay
    const source = q ? ctx.createBufferSource() : ctx.createOscillator()
    const volume = ctx.createGain()
    let node = source
    if (q) {
      source.buffer = this.noise
      node = band(ctx, startHz, q)
      source.connect(node)
    }
    node.frequency.setValueAtTime(startHz, start)
    node.frequency.exponentialRampToValueAtTime(endHz, start + duration)
    volume.gain.setValueAtTime(0, start)
    volume.gain.linearRampToValueAtTime(level, start + attack)
    volume.gain.exponentialRampToValueAtTime(.0001, start + duration)
    node.connect(volume)
    volume.connect(this.bus)
    if (q) source.start(start, Math.random())
    else source.start(start)
    source.stop(start + duration + .01)
  }
}

class DriveMix extends Mix {
  constructor(ctx, output, noise, engine) {
    // Use a single filter for the insulating effect of the cockpit glass.
    const cabin = ctx.createBiquadFilter()
    cabin.type = 'lowpass'
    cabin.frequency.value = Math.min(18000, ctx.sampleRate * .48)
    cabin.Q.value = -3
    // Independent short side-chain for nitro. Do not overwrite the longer
    // speech duck, or muffle the HUD sounds inside the cockpit.
    const dip = ctx.createGain()
    cabin.connect(dip)
    dip.connect(output)
    super(ctx, cabin, noise)
    this.cabin = cabin
    this.nitroDip = dip.gain
    this.engine = engine
    this.loadTime = 0
    this.load = 0
    this.pull = 0
    this.limitTime = 0
    this.spool = 0
    this.lastHit = -1
    this.lastShift = -1
    this.lastIgnition = -1
    this.lastLift = -1
    this.exhaust = ctx.createBiquadFilter()
    this.exhaust.type = 'lowpass'
    this.exhaust.Q.value = -3
    this.exhaust.connect(this.bus)

    // Engine orders keep the low end connected across the three recordings.
    // This layer can also run alone while a recording loads or if it fails.
    this.motor = this.tone(engine.harmonics, this.exhaust)
    this.intake = this.texture(1.45)
    this.induction = this.texture(engine.turbo ? 17 : 2.8)
    this.road = this.texture(.85)
    this.brakes = this.texture(13)
    this.tyres = this.texture(7)
    this.edge = this.pan(0)
    this.rail = this.texture(2.5, this.edge)
    this.curb = this.tone([0, 1, .54, .41, .23, .09, .16, .1], this.edge)
    this.sides = [-1, 1].map(side => {
      // Two early reflections reach the chase camera at different times
      // as the car moves across the lane. Keep direct engine sound central.
      const ear = this.pan(side * .82)
      const delay = ctx.createDelay(.12), reflection = ctx.createGain()
      delay.delayTime.value = .045
      reflection.gain.value = 0
      this.exhaust.connect(delay)
      delay.connect(reflection)
      reflection.connect(ear)
      return {side, delay: delay.delayTime, level: reflection.gain, wind: this.texture(.7, ear)}
    })
  }

  pan(value) {
    const node = this.ctx.createStereoPanner?.() || this.ctx.createGain()
    if (node.pan) node.pan.value = value
    node.connect(this.bus)
    return node
  }

  recordings(buffers) {
    const voices = buffers.map(buffer => {
      const source = this.ctx.createBufferSource()
      source.buffer = buffer
      return this.voice(source, source.playbackRate, null, this.exhaust)
    })
    this.low = voices[0]
    this.mid = voices[1]
    this.high = voices[2]
  }

  impact(strength) {
    const t = this.ctx.currentTime, s = clamp(strength)
    if (s <= 0 || t - this.lastHit < .105) return
    this.lastHit = t
    // A short metal snap, a lower body impact and a delayed rail rattle.
    this.burst(3400, 780, .39 + .82 * s, .18 + .17 * s, 1.6)
    this.burst(133, 35, .08 + .38 * s, .22 + .23 * s)
    this.burst(520, 125, 1.8 * s, .42, .9)
    this.burst(1680, 740, .52 * s, .35, 6, .057)
  }

  boost(active, pace, now) {
    if (!active && !this.jet) return
    if (!this.jet) {
      // A valve snap, a deep ignition pulse and the expanding exhaust.
      // Debounce ignition when tapping Shift or alternating gas and brake.
      if (now - this.lastIgnition > .18) {
        this.burst(3600, 920, .44, .135, 1.7)
        this.burst(132, 37, .30, .37, 0, .009, .008)
        this.burst(450, 3000, 1.02, .58, .8, .018, .052)
        this.lastIgnition = now
      }
      // Drive both turbulence bands from one noise source only while in use.
      const source = this.ctx.createBufferSource()
      source.buffer = this.noise
      source.loop = true
      const layer = (hz, q) => {
        const filter = band(this.ctx, hz, q), gain = this.ctx.createGain()
        gain.gain.value = 0
        source.connect(filter)
        filter.connect(gain)
        gain.connect(this.bus)
        return {frequency: filter.frequency, level: gain.gain}
      }
      this.jet = {source, low: layer(92, .84), air: layer(690, 1.05), start: now}
      this.loops.push(source)
      source.start(now, Math.random())
    }
    const {source, low, air, start} = this.jet
    const age = now - start
    if (active) {
      const flutter = Math.sin(age * 44) + .65 * Math.sin(age * 77)
      low.level.setTargetAtTime(1.13 + .14 * flutter, now, .022)
      low.frequency.setTargetAtTime(117 + 42 * pace + 9 * flutter, now, .04)
      air.level.setTargetAtTime(.31 - .025 * flutter, now, .043)
      air.frequency.setTargetAtTime(1120 + 780 * pace, now, .094)
    } else {
      // Let the low roar trail the faster hiss without cutting a waveform.
      air.level.setTargetAtTime(0, now, .022)
      low.level.setTargetAtTime(0, now, .057)
      low.frequency.setTargetAtTime(58, now, .055)
      if (age > .11) this.burst(2950, 330, .46, .62, 1.5, 0, .015)
      source.stop(now + .36)
      this.loops.splice(this.loops.indexOf(source), 1)
      this.jet = null
    }
  }

  // Intake gulp, ignition cut, rev match, and a few irregular exhaust
  // pops on a real lift. Holding the accelerator must not retrigger them.
  transients(now, throttle, gear, rpm, speed) {
    const {bark, turbo} = this.engine
    const shift = gear - (this.gear ?? gear)
    if (shift && speed > 3 && now - this.lastShift > .085) {
      this.lastShift = now
      this.downshift = shift < 0
      this.burst(380, 120, .68, .14, 1.2)
      if (this.downshift) {
        this.burst(bark * .4, bark, .76 * rpm, .29, 1.9, 0, .042)
      } else {
        this.burst(134, 48, .14, .18, 0, .02)
        if (throttle) this.burst(bark * 2, bark * .56, .65, .18, 1.2, .018)
        if (turbo) this.burst(3900, 890, .44 * this.spool, .32, 2.4)
      }
    }
    this.gear = gear
    if (throttle && !this.loadTime && now - this.lastLift > .13) {
      this.burst(260, bark, .47, .22, 1.3, 0, .024)
    }
    if (!throttle && this.loadTime > .23 && rpm > .43 && now - this.lastLift > .36) {
      this.lastLift = now
      const energy = rpm * Math.min(1, this.loadTime * 1.5)
      const count = energy > .76 ? 3 : 1
      let delay = .025
      for (let i = 0; i < count; i++) {
        const crack = energy * (.84 + .35 * Math.random()) / (1 + .56 * i)
        this.burst(158, 50, .16 * crack, .18, 0, delay)
        this.burst(bark * 2.4, bark * .24, .91 * crack, .17, 1.1, delay, .002)
        delay += .045 + .097 * Math.random()
      }
      if (turbo) this.burst(4100, 870, .64 * this.spool, .57, 2.5, 0, .021)
    }
  }

  powertrain(now, rpm, throttle, {dt, speed, cut, slip, boosting, view}) {
    const engine = this.engine
    // Estimate load from actual acceleration. A long straight at the speed
    // cap should sound less strained than pulling hard through the gears.
    const acceleration = (speed - (this.speed ?? speed)) / Math.max(dt, .001)
    this.speed = speed
    this.pull += (clamp(acceleration / 8) - this.pull) * (1 - Math.exp(-dt * 8))
    this.loadTime = throttle ? this.loadTime + dt : 0
    this.limitTime = throttle && !boosting && rpm > .997 ? this.limitTime + dt : 0
    const shiftAge = now - this.lastShift
    const blip = this.downshift ? clamp(1 - shiftAge / .18) : 0
    const shifting = !blip && (cut > 0 || shiftAge < .055)
    const attack = throttle ? clamp(1 - this.loadTime / .26) : 0
    const limiter = clamp((this.limitTime - .10) * 3)
    const flutter = limiter * (.5 + .5 * Math.sin(now * 42 + Math.sin(now * 3.7)))
    const demand = throttle ? clamp(.69 + this.pull * .34 + slip * .18 + attack * .28 + (boosting ? .2 : 0)) : blip
    const target = shifting ? .1 : demand * (1 - .25 * limiter - .41 * flutter)
    this.load += (target - this.load) * (1 - Math.exp(-dt * (shifting ? 82 : 24)))
    const load = this.load

    // Slip frees the wheels to rev. Blip on downshift and briefly dip in
    // and out of the limiter instead of holding one pitch indefinitely.
    const idle = .116 + .005 * Math.sin(now * 11) + .003 * Math.sin(now * 17)
    const spin = .23 * slip * load + .064 * blip
    // The HUD bar stops at the stock redline. Follow the extra wheel speed
    // during nitrous and the coast back down without assuming a fixed tune.
    const overrun = this.limitSpeed ? .11 * clamp(5 * (speed / this.limitSpeed - 1)) : 0
    const rev = Math.min(1.029, Math.max(rpm, idle + .16 * load) + spin) + overrun - .019 * flutter
    const hz = rev * engine.redline * (1 + .003 * Math.sin(now * 14))
    const loudness = (.24 + .29 * rev + .49 * load) * (shifting ? .63 : 1) * (view === 1 ? .79 : 1)
    this.exhaust.frequency.setTargetAtTime(740 + 1710 * rev + 3630 * load, now, .038)
    this.motor((this.low ? .122 : .29) * loudness, hz / engine.order, .028)
    if (this.low) {
      // Equal-power crossfades. At the same rpm the overrun uses a softer
      // recording than full throttle. No time-stretching of road/wind beds.
      const mid = clamp((rev - .21) * 2.95)
      const high = clamp((rev - .44) * 1.96) * (.14 + .83 * load)
      const body = loudness * Math.sqrt(1 - high)
      this.low(.78 * body * Math.sqrt(1 - mid), hz / engine.low[3], .028)
      this.mid(.74 * body * Math.sqrt(mid), hz / engine.mid[3], .028)
      this.high(.83 * loudness * Math.sqrt(high), hz / engine.high[3], .028)
    }
    this.intake((.05 + .23 * load + .2 * attack) * loudness, 280 + rev * engine.intake, .035)
    if (engine.turbo) {
      // Compressor builds pressure more slowly than it vents.
      const pressure = load * clamp((rev - .22) * 1.78)
      this.spool += (pressure - this.spool) * (1 - Math.exp(-dt * (pressure > this.spool ? 4.4 : 11)))
      this.induction(.25 * this.spool, 1020 + 2310 * this.spool)
    } else {
      this.induction(.32 * load * rev, 145 + .31 * engine.intake * rev)
    }
  }

  surface(now, pace, {speed, slip, brake, scrape, lane = 0, steer = 0, view = 0, corner = 0, distance, spacing = 20, tunnel = 0}) {
    const rolling = clamp(speed / 10)
    const inside = view === 2
    if (view !== this.view) {
      this.view = view
      const cutoff = inside ? 2650 : view === 1 ? 8200 : 18000
      this.cabin.frequency.setTargetAtTime(Math.min(cutoff, this.ctx.sampleRate * .48), now, .066)
    }
    const gust = Math.sin(now * 2.45) + .55 * Math.sin(now * 5.69)
    const wind = (inside ? .13 : .25) * pace ** 1.6 * (1 - .45 * tunnel)
    // A brief, Doppler-shifted rush as each streetlamp passes the left
    // window. Fade it with lane distance, keeping the lake side more open.
    const along = distance == null ? spacing / 2 : (distance + spacing / 2) % spacing - spacing / 2
    const pass = clamp(1 - Math.abs(along) / 7) ** 2 * pace * (1 - lane * .12)
    const bend = Math.abs(corner)
    for (const {side, delay, level, wind: air} of this.sides) {
      const near = clamp(side * lane / 6.68)
      const sweep = side < 0 ? pass : 0
      const pressure = 1 + side * (.17 * steer + .1 * gust) + .26 * near + .7 * sweep
      const tone = 320 + 730 * pace + 140 * side + 86 * gust
      air(wind * pressure, tone * (1 - .19 * sweep * Math.sign(along)), .041)
      const span = side < 0 ? 8.7 : 7.92
      delay.setTargetAtTime(2 * (span - lane * side) / 343, now, .08)
      level.setTargetAtTime((inside ? .045 : .087) + .16 * near ** 2 + .06 * sweep + .26 * tunnel, now, .06)
    }
    // Near the shoulder the outside tyre crosses a ribbed strip. Pan the
    // rumble and any rail scraping to the corresponding side of the car.
    const edge = clamp((Math.abs(lane) - 5.99) * 2.35)
    this.edge.pan?.setTargetAtTime(lane * .12, now, .044)
    this.curb(.16 * edge * rolling, speed / .48, .035)
    this.road(rolling * (.11 + .26 * pace + .24 * edge + .11 * slip + .11 * bend), 127 + 260 * pace + 31 * gust, .081)
    if (brake && !this.braking && speed > 1) this.burst(1100, 2350, .55 * rolling, .25, 2.1)
    this.braking = brake
    this.brakes(brake ? rolling * (.38 + .39 * pace) : 0, 1640 + 540 * pace + 84 * Math.sin(28 * now))
    const scrub = Math.max(clamp((slip - .06) / .76), .36 * clamp((bend - .58) / .42))
    this.tyres(rolling * scrub * (1.13 + .2 * Math.sin(37 * now)), 1200 + 236 * pace - slip * 425 + 108 * Math.sin(21 * now))
    this.rail(rolling * scrape * (.88 + .18 * Math.sin(149 * now)), 1550 + 560 * Math.sin(61 * now), .019)
  }

  update(state) {
    const {speed, gear, gas, brake, boosting, rpm} = state
    // One spatial voice for the closest traffic, faded by distance. Reuse
    // the existing mix so pause, mute and the cockpit filter also apply.
    const car=state.nearby
    if(car&&!this.traffic){
      this.trafficPan=this.pan(0)
      this.traffic=this.tone([0,.6,.14,.23,.15,.11,.08],this.trafficPan)
    }
    if(this.traffic){
      const level=car ? .087 * clamp(car.speed/15) * (1-clamp(Math.abs(car.gap)/36))**2 : 0
      this.trafficPan.pan?.setTargetAtTime(car?Math.tanh(car.lateral*.44):0,this.ctx.currentTime,.07)
      this.traffic(level,car?78+car.speed*1.45+Math.min(45,car.closing):96,.07)
    }
    const now = this.ctx.currentTime, pace = clamp(speed / 100)
    const throttle = (gas || boosting) && !brake
    if (gear !== this.gear || rpm < .999) this.limitSpeed = null
    if (rpm >= .999) this.limitSpeed ??= speed
    this.transients(now, throttle, gear, rpm, speed)
    this.powertrain(now, rpm, throttle, state)
    this.boost(boosting, pace, now)
    this.surface(now, pace, state)
  }
}

export class RaceAudio {
  constructor() {
    this.cache = new Map()
  }

  start(id, radio = false) {
    this.quiet()
    try {
      if (!this.ctx) {
        const ctx = new (window.AudioContext || window.webkitAudioContext)()
        const limiter = ctx.createDynamicsCompressor()
        limiter.threshold.value = -10
        limiter.knee.value = 7
        limiter.ratio.value = 12
        limiter.attack.value = .002
        limiter.release.value = .14
        limiter.connect(ctx.destination)
        const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
        const data = noise.getChannelData(0)
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
        this.ctx = ctx
        this.output = limiter
        this.noise = noise
      }
      const ctx = this.ctx, engine = engines[id] || engines[0]
      ctx.resume().catch(() => {})
      const mix = this.mix = new DriveMix(ctx, this.output, this.noise, engine)
      if (radio) {
        this.loadRadio()
        this.loadRadio(true)
      }
      if (!this.cache.has(engine)) {
        this.cache.set(engine, samples(ctx, engine).catch(() => {
          this.cache.delete(engine)
          return null
        }))
      }
      this.cache.get(engine).then(buffers => {
        if (buffers && this.mix === mix) mix.recordings(buffers)
      })
    } catch {
      // Keep driving possible in browsers without Web Audio.
      this.quiet()
    }
  }

  update(state) { this.mix?.update?.(state) }
  hit(strength) { this.mix?.impact?.(strength) }
  // Preload once during the grid countdown. A slow or missing asset
  // must not stall the start or play a stale line over the next race.
  loadRadio(playerPass=false) {
    const key=playerPass?'playerRadio':'radio'
    const loading=playerPass?'loadingPlayerRadio':'loadingRadio'
    const file=playerPass?'./player-pass.mp3?v=65':'./race-radio.mp3?v=65'
    if (!this[key] && !this[loading]) {
      this[loading] = fetch(new URL(file,import.meta.url))
        .then(response => {
          if (!response.ok) throw new Error('Radio unavailable')
          return response.arrayBuffer()
        })
        .then(data => this.ctx.decodeAudioData(data))
        .then(buffer => { this[key] = buffer })
        .catch(() => {}) // Keep the corresponding text bubble.
        .finally(() => { this[loading] = null })
    }
    return this[loading]
  }

  // A subsequent rank-up can play its short reward without clipping a
  // player's line. All four drivers still share one speech slot.
  pass(kind, lead, level, line) {
    if (!this.mix || !level || this.ctx.state !== 'running') return
    const voice = kind !== 'gain'
    if (voice && !line) return
    const playerPass = kind === 'overtake'
    if (!playerPass) this.cue?.fade()
    if (voice) {
      this.playerCue?.fade()
      this.playerCue = null
      this.speakingUntil = 0
    }
    const cue = new Mix(this.ctx, this.output, this.noise)
    if (playerPass) this.playerCue = cue
    else this.cue = cue
    cue.bus.gain.value = level * (voice ? 1.45 : 1.25)
    const drive = this.mix.bus.gain, requested = this.ctx.currentTime
    const duck = (now,duration,depth) => {
      drive.cancelScheduledValues(now)
      drive.setTargetAtTime(1 - depth*level, now, .011)
      drive.setTargetAtTime(1, now+duration, .08)
    }
    if (voice) {
      const speak = () => {
        const now = this.ctx.currentTime
        const buffer = playerPass ? this.playerRadio : this.radio
        const active = playerPass ? this.playerCue : this.cue
        if (!buffer || active !== cue || now-requested > .35 || this.ctx.state !== 'running') return
        const source = this.ctx.createBufferSource()
        source.buffer = buffer
        source.connect(cue.bus)
        cue.loops.push(source)
        this.speakingUntil = now+speechSeconds
        duck(now,speechSeconds,.64)
        source.start(now,line.slot*lineSeconds,speechSeconds)
      }
      if (playerPass ? this.playerRadio : this.radio) speak()
      else this.loadRadio(playerPass).then(speak)
      return
    }
    if (this.playerCue && requested<this.speakingUntil) cue.bus.gain.value *= .62
    else duck(requested,lead ? .32 : .22,.4)
    cue.burst(380, 6800, .38, .3, 1.25, 0, .097)
    cue.burst(720, 3200, .115, .235, 0, .025, .066)
    if (lead) {
      cue.burst(1600, 7800, .32, .32, 1.6, .15, .065)
      cue.burst(1300, 4100, .088, .25, 0, .15, .045)
    }
  }
  slipstream(side,amount) {
    if(!this.mix || this.ctx.state!=='running')return
    const pan=this.mix.pan(.76*side)
    const wind=new Mix(this.ctx,pan,this.noise)
    wind.burst(2800,210,.34*amount,.41,.92,0,.067)
    wind.burst(610,82,.19*amount,.33,.64,.015,.046)
  }
  nitro(kind) {
    const mix = this.mix
    if (!mix || this.ctx.state !== 'running') return
    const cue = this.valve ??= new Mix(this.ctx,this.output,this.noise)
    const now = this.ctx.currentTime
    if (kind === 'empty' && now < cue.nextEmpty) return
    mix.nitroDip.cancelScheduledValues(now)
    mix.nitroDip.setTargetAtTime(.35,now,.009)
    mix.nitroDip.setTargetAtTime(1,now+(kind === 'empty' ? .22 : .3),.067)
    if (kind === 'empty') {
      // A dry valve click followed by a low double knock.
      cue.nextEmpty = now+.22
      for (const delay of [0,.118]) {
        cue.burst(3150,750,.55,.086,1.8,delay)
        cue.burst(delay ? 690 : 980,320,.31,.16,0,delay,.018)
        cue.burst(delay ? 270 : 390,104,.29,.17,0,delay,.012)
      }
    } else {
      // Pressurised hiss with a quick rising whine, distinct from boost.
      cue.burst(1350,8100,.64,.39,1.05,0,.068)
      cue.burst(620,2190,.245,.31,0,.018,.131)
      cue.burst(1360,3020,.15,.28,0,.135,.069)
    }
  }
  quiet() {
    this.valve?.fade()
    this.valve = null
    this.playerCue?.fade()
    this.playerCue = null
    this.speakingUntil = 0
    this.cue?.fade()
    this.cue = null
    this.mix?.fade()
    this.mix = null
  }

  finish() {
    this.quiet()
    if (!this.ctx) return
    this.mix = new Mix(this.ctx, this.output, this.noise)
    for (const [i, hz] of [523, 659, 784, 1047].entries()) {
      this.mix.burst(hz, hz, .055, .32, 0, i * .095, .012)
    }
  }
}
