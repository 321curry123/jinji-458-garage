// Game calibration, not factory specifications. The gearbox lists redline
// speeds in km/h. Torque samples span 0–100% of redline in 12.5% steps.
// thrust is peak crank torque × redline angular velocity × efficiency / mass.
// Dividing it by each gear's redline speed in m/s gives wheel force / mass.
export const cars = {
  0: {name:'458 Italia', gears:[74,112,154,198,245,285,325], angle:39,
    torque:[.35,.48,.63,.74,.83,.94,1,.988,.87], thrust:315, drag:2.10,
    grip:9.8, clutch:.43, response:14, shift:.103},
  1: {name:'SF90 Spider', gears:[76,112,151,193,236,278,315,340], angle:35,
    torque:[.68,.79,.88,.95,.99,1,.98,.955,.91], thrust:425, drag:2.45,
    grip:11.86, clutch:.39, response:19, shift:.069},
  2: {name:'Huracán', gears:[78,116,158,202,248,289,325], angle:37,
    torque:[.4,.55,.7,.8,.89,.97,1,.98,.895], thrust:321, drag:2.21,
    grip:10.46, clutch:.39, response:16, shift:.082},
  3: {name:'Urus', gears:[60,94,138,180,218,254,283,305], angle:33,
    torque:[.4,.61,.86,.98,1,.99,.96,.92,.83], thrust:267, drag:2.36,
    grip:8.96, clutch:.38, response:11, shift:.115},
  4: {name:'RX-7 FD', gears:[63,107,155,204,250], angle:44,
    torque:[.3,.47,.58,.76,.94,1,.968,.935,.84], thrust:187, drag:1.46,
    grip:7.27, clutch:.36, response:10, shift:.185, turbo:true}
}

const sat = x => Math.max(0,Math.min(1,x))
const approach = (value,target,dt,hz) => value+(target-value)*(1-Math.exp(-dt*hz))

// Cubic Hermite interpolation with slope limiting at local extrema.
// A single smooth curve is sampled in every gear, including downshifts.
function slope(a,b,c) {
  const p=b-a,q=c-b
  return p*q>0 ? 2*p*q/(p+q) : 0
}
export function engineTorque(car, rev){
  const s=car.torque, x=sat(rev)*(s.length-1)
  const i=Math.min(s.length-2,Math.floor(x)),t=x-i
  const left=s[i],right=s[i+1]
  const a=slope(s[i-1]??left,left,right)
  const b=slope(left,right,s[i+2]??right)
  return left+(right-left)*t*t*(3-2*t)+t*(1-t)*((1-t)*a-t*b)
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
    this.shiftTime = this.car.shift
    this.reset()
  }

  reset() {
    this.gear = 1
    this.rpm = .115
    this.throttle = this.spool = this.accel = this.burn = 0
    this.perfect = 0
    this.cutDuration = this.shiftTime
    this.cut = 0
    this.charge = 1
    this.boosting = false
    this.cooldown = 0
    this.resetSlide()
  }

  resetSlide() {
    this.slideTime = this.pending = this.stable = 0
  }

  // Countdown: the clutch stays open, but the engine and turbo can spin up.
  // Gas held through the start therefore has a small advantage off the line.
  stage(dt,gas,brake){
    const pedal=gas&&!brake
    this.throttle=approach(this.throttle,+pedal,dt,pedal?this.car.response:23)
    this.rpm=approach(this.rpm,pedal?this.car.clutch:.115,dt,9)
    if(this.car.turbo)this.spool=approach(this.spool,pedal?.4:0,dt,3)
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
    const rev=velocity*3.6/this.gears[this.gear-1]
    const clean=this.tune.manual && direction===1 && rev>=.92 && rev<.998
    this.gear = next
    this.cutDuration = this.shiftTime*(clean ? .56 : 1)
    this.cut = this.cutDuration
    this.perfect = clean ? .72 : 0
  }

  needsShift(velocity) {
    return this.tune.manual && this.gear < this.gears.length && this.cut <= 0 &&
      velocity * 3.6 >= this.gears[this.gear-1] * .92
  }

  step(dt, velocity, gas, brake, boost, loss=0, lateral=0) {
    const {tune, gears, car, drift} = this
    const speed = velocity * 3.6
    this.cut = Math.max(0, this.cut - dt)
    this.perfect = Math.max(0, this.perfect-dt)
    if (!tune.manual) {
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

    const pedal = !brake && (gas || pressed)
    this.throttle = approach(this.throttle, +pedal, dt, pedal?car.response:23)
    this.burn = this.boosting ? this.burn+dt : 0
    const index = this.gear-1
    const roadRev = speed/gears[index]
    const launch = index===0 ? car.clutch*this.throttle : 0
    const rev = Math.max(.115,launch,roadRev)
    this.rpm = approach(this.rpm, sat(rev), dt, this.cut>0?20:43)
    if(car.turbo){
      const target=this.throttle*sat((rev-.18)*2.15)
      this.spool=approach(this.spool,target,dt,target>this.spool?3.7:10)
    }

    // The top speed slider represents a matched gearing + power tune.
    // Keep gear leverage relative to stock and scale drag at the tuned top.
    const leverage = 3.6/car.gears[index]
    const torque = engineTorque(car, rev)*(car.turbo ? .76+.24*this.spool : 1)
    const transfer = 1-.91*sat(this.cut/this.cutDuration*1.5)
    const engine = car.thrust*leverage*torque*this.throttle*transfer*tune.power/100
    const corner = sat(Math.abs(lateral)*.81)
    const bite = sat(velocity/8)
    const transferToTyres = .66+.34*bite*bite*(3-2*bite)
    const traction = car.grip*transferToTyres*Math.sqrt(tune.grip/100)*Math.sqrt(1-corner*corner)
    const relative = speed/tune.limit
    const roadLoad = .16+car.drag*relative*relative+(drift ? .003*velocity*velocity : 0)
    const engineBrake = (.4+rev*1.55)*(1-this.throttle)*sat(velocity/2)
    const jet = this.boosting ? (8.3+2.45*Math.exp(-this.burn*3.4))*(1-.26*corner) : 0
    const thrust = brake ? -(drift?22:18)*tune.brake/100
      : Math.min(engine,traction)+jet-engineBrake
    const topGear = this.gear === gears.length
    const limit = this.boosting && topGear ? nitroLimit(tune.limit)
      : tune.manual ? gears[index] : tune.limit
    const next = velocity + dt*(thrust-loss-roadLoad)
    // Keep momentum on boost release. Braking or drag can slow the car faster.
    const cap = velocity > limit/3.6 && !this.boosting
      ? Math.max(limit/3.6, velocity - dt*(3.8 + .00032*velocity*velocity)) : limit/3.6
    const result = Math.max(0,Math.min(cap,next))
    this.accel = dt>0 ? (result-velocity)/dt : 0
    return result
  }
}
