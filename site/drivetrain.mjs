// Shift points in km/h. Full-throttle acceleration in m/s², sampled every 50 km/h.
export const cars = {
  0: {name:'458 Italia', gears:[74,112,154,198,245,285,325], pull:[9.8,9.25,7.4,4.6,2.85,1.88,1.13,.45], drift:13.4, angle:39},
  2: {name:'Huracán', gears:[78,116,158,202,248,289,325], pull:[10.7,9.8,7.55,4.58,2.75,1.81,1.14,.46], drift:13.8, angle:37},
  4: {name:'RX-7 FD', gears:[63,107,155,204,250], pull:[5.15,7.12,4.8,2.62,1.39,.42], drift:12.1, angle:44}
}

export const nitroLimit = limit => limit * 1.2
export const sliders = {
  limit: ['最高时速', 100, 400, 5, ' km/h'],
  power: ['加速倍率', 50, 200, 5, '×'],
  brake: ['刹车力度', 50, 180, 5, '%'],
  steering: ['转向灵敏度', 60, 150, 5, '%'],
  angle: ['漂移角度', 25, 60, 1, '°'],
  grip: ['轮胎抓地力', 70, 150, 5, '%']
}

export function settings(id, saved) {
  const car = cars[id]
  const values = {limit:car.gears.at(-1), power:100, brake:100, steering:100, angle:car.angle,
    grip:100, manual:saved?.manual === true, nitro:saved?.nitro !== false}
  for (const [key, [,min,max,step]] of Object.entries(sliders)) {
    const v = saved?.[key]
    if (Number.isFinite(v) && v >= min && v <= max && (v-min)%step === 0) values[key] = v
  }
  return values
}

export function isTuned(id, values) {
  return Object.entries(settings(id)).some(([key,v]) => values[key] !== v)
}

export class Drivetrain {
  constructor(id, saved, drift) {
    this.car = cars[id]
    this.tune = settings(id, saved)
    this.drift = drift
    this.gears = this.car.gears.map(speed => speed * this.tune.limit / this.car.gears.at(-1))
    this.shiftTime = id === 4 ? .14 : .08
    this.reset()
  }

  reset() {
    this.gear = 1
    this.cut = 0
    this.charge = 1
    this.boosting = false
    this.cooldown = 0
    this.resetSlide()
  }

  resetSlide() {
    this.slideTime = this.pending = this.stable = 0
  }

  // Save the reward until grip is back. A tap, a wall ride, coasting and
  // burning the previous charge while sideways never generate free fuel.
  collect(dt, speed, angle, sliding, hit) {
    if (!this.tune.nitro || this.charge >= 1 || this.boosting || hit || speed < 10) {
      this.resetSlide()
      return 0
    }
    if (angle >= 12 && (sliding || this.slideTime > 0)) {
      this.slideTime += dt
      this.stable = 0
      const rate = .13 + Math.min(1, (angle-12)/22)*.16 + Math.min(1,speed/55)*.08
      this.pending = Math.min(this.pending + dt*rate, .55, 1-this.charge)
    } else if (this.slideTime > 0 && angle < 6 && !sliding) {
      this.stable += dt
      if (this.stable >= .18) {
        const gain = this.slideTime >= .32 ? this.pending : 0
        this.resetSlide()
        this.charge = Math.min(1, this.charge + gain)
        return gain
      }
    } else this.stable = 0
    return 0
  }

  shift(direction, velocity) {
    const next = this.gear + direction
    if (this.cut > 0 || next < 1 || next > this.gears.length) return
    if (direction < 0 && velocity * 3.6 > this.gears[next-1]) return
    this.gear = next
    this.cut = this.shiftTime
  }

  needsShift(velocity) {
    return this.tune.manual && this.gear < this.gears.length && this.cut <= 0 &&
      velocity * 3.6 >= this.gears[this.gear-1] * .92
  }

  step(dt, velocity, gas, brake, boost, loss) {
    const {tune, gears, car, drift} = this
    const speed = velocity * 3.6
    this.cut = Math.max(0, this.cut - dt)
    if (!tune.manual && !drift) {
      if (speed >= gears[this.gear-1]) this.shift(1, velocity)
      else if (this.gear > 1 && speed < gears[this.gear-2]-11) {
        this.gear--
        this.cut = 0
      }
    }

    // A separate pedal lets a touch player steer and boost with two thumbs.
    const pressed = tune.nitro && boost && !brake
    this.boosting = pressed && this.charge > 0 && this.cooldown <= 0
    if (this.boosting) {
      this.charge = Math.max(0, this.charge - dt/3)
      if (this.charge < 1e-8) {
        this.charge = 0
        this.cooldown = 2
      }
    } else {
      this.cooldown = Math.max(0, this.cooldown - dt)
    }

    // Stretch the stock power curve with the chosen final drive. Never extrapolate
    // past its last sample (important on the RX-7 above 250 km/h).
    const pos = Math.min(car.pull.length-1, speed * car.gears.at(-1) / tune.limit / 50)
    const i = Math.min(car.pull.length-2, Math.floor(pos))
    const force = drift ? car.drift : car.pull[i] + (car.pull[i+1]-car.pull[i])*(pos-i)
    const lug = tune.manual && this.gear > 1 ? Math.max(.25, Math.min(1, speed/gears[this.gear-2])) : 1
    const thrust = brake ? -(drift ? 22 : 18)*tune.brake/100
      : gas || pressed ? (force*tune.power/100 + (this.boosting ? 9 : 0))*lug*(this.cut > 0 ? .22 : 1)
      : drift ? -2.6 : -1.65-.00095*velocity*velocity
    const drag = drift ? .006*velocity*velocity : 0
    const topGear = this.gear === gears.length || (drift && !tune.manual)
    const limit = this.boosting && topGear ? nitroLimit(tune.limit)
      : tune.manual ? gears[this.gear-1] : tune.limit
    const next = velocity + dt*(thrust-loss-drag)
    // Keep momentum on boost release. Braking or drag can slow the car faster.
    if (velocity > limit/3.6 && !this.boosting) {
      const coast = Math.max(limit/3.6, velocity - dt*(3.8 + .00032*velocity*velocity))
      return Math.max(0, Math.min(coast, next))
    }
    return Math.max(0, Math.min(limit/3.6, next))
  }
}
