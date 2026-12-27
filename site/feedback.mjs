import {rocketGeometry, streakGeometry, flameCore, flameLight, embers, speedLines} from './rocket.mjs'

const sat = x => Math.min(1, Math.max(0, x))

// Contact is evaluated at physics rate. A glancing scrape can span many frames
// without repeatedly taking the impact penalty or retriggering the sound.
export class BodyFeedback {
  constructor() { this.reset() }
  reset() {
    this.scrape = this.contact = this.kick = this.time = this.side = 0
    this.pitch = this.roll = this.boost = this.burnTime = 0
  }

  get ignition() {
    const age = this.burnTime * 13
    return age * Math.exp(1-age)
  }

  step(dt, speed, steer, brake, boosting, acceleration=0) {
    this.burnTime = boosting ? this.burnTime + dt : 0
    this.time += dt
    this.contact = Math.max(0, this.contact - dt)
    this.scrape *= Math.exp(-dt * 14)
    this.kick *= Math.exp(-dt * 6)
    const rolling = sat(speed/12)
    const weight = brake ? .026*rolling : -.012*sat(acceleration/10) - (boosting?.009:0)
    this.pitch += (weight - this.pitch)*(1-Math.exp(-dt*13))
    this.roll += (steer * rolling * .022 - this.roll)*(1-Math.exp(-dt*8))
    this.boost += (Number(boosting) - this.boost)*(1-Math.exp(-dt*(boosting?19:brake?24:10)))
  }

  obstruction(strength, side) {
    this.contact=.3
    this.kick=strength
    this.side=side
    this.pitch=.042*strength
    this.time=0
  }

  collide(dt, speed, lateral, side) {
    const normal = Math.max(0, lateral*side)
    const pressure = sat(normal/10)
    const fresh = this.contact <= 0 || this.side !== side
    const strength = fresh ? sat((.1+.9*pressure)*sat(speed/24)) : 0
    this.scrape = Math.max(this.scrape, sat(speed/32)*(.56+.44*pressure))
    this.contact = .26
    this.side = side
    if (fresh) {
      this.kick = strength
      this.time = 0
    }
    // Dissipate normal motion on impact, then lose speed to friction while rubbing.
    const retained = 1 - .055*strength - .32*strength*strength
    return {
      strength,
      speed: speed*retained*Math.exp(-dt*(.28+.23*pressure)),
      lateral: -side * normal * (fresh ? .14+.32*strength : .04)
    }
  }
}

// Measured centres of the exhaust rims in model space [rear, height, lateral].
// The paired Huracán pipes follow the bumper contour at two distinct depths.
const cars = {
  0: {tips:[-.111,0,.111].map(z=>[2.265,.364,z]), rear:1.36, track:1.64},
  1: {tips:[-1,1].map(s=>[2.246,.704,s*.373]), rear:1.419, track:1.63},
  2: {tips:[-1,1].flatMap(s=>[[2.210,.337,s*.649],[2.149,.324,s*.779]]), rear:1.50, track:1.74},
  3: {tips:[-1,1].flatMap(s=>[[2.232,.370,s*.666],[2.145,.369,s*.779]]), rear:1.46, track:1.64},
  4: {rear:1.13, track:1.42}
}
export function createJets({quad, shader, group, chassis, geo, mesh, world}) {
  const phase = {value:0}, power = {value:0}, flare = {value:0}, pace = {value:0}
  const coreShape=rocketGeometry(geo), sparks=streakGeometry(geo,13)
  const uniforms={phase,power,flare,pace}
  const radiance={value:0}
  const common = {
    transparent:true, blending:2, depthWrite:false, side:2,
    vertexShader:`varying vec2 v;
    void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
  }
  const ring = new shader({...common,uniforms:{power},
    fragmentShader:`varying vec2 v;uniform float power;
    void main(){
      float r=length(v*2.-1.);
      float core=1.-smoothstep(.16,.41,r);
      gl_FragColor=vec4(.12+core,.48+core*.48,1.,power*(core+.42*exp(-5.*r*r)));
    }`})
  const jets = Array.from({length:4},(_,index)=>{
    const mount=new group()
    mount.rotation.y=Math.PI/2
    const nozzle=quad(.24,.24,ring)
    nozzle.position.z=.005
    mount.add(nozzle)
    const outlet={...uniforms,power:radiance,seed:{value:index*5.31}}
    const core=new mesh(coreShape,new shader({...common,side:0,uniforms:outlet,...flameCore}))
    const particles=new mesh(sparks,new shader({...common,uniforms:outlet,...embers}))
    const jet=quad(.94,1,new shader({...common,uniforms:outlet,...flameLight}))
    // Translate the geometry once. Its origin is the rim even as length changes.
    jet.geometry.translate(0,-.5,0)
    jet.rotation.x=-Math.PI/2
    jet.position.z=-.008
    // Draw above translucent road decals, still depth-tested against the car.
    jet.renderOrder=core.renderOrder=nozzle.renderOrder=8
    particles.renderOrder=9
    mount.add(jet)
    mount.add(core)
    mount.add(particles)
    return {mount,jet,core,particles}
  })
  const rays=new mesh(streakGeometry(geo,64), new shader({
    ...common, uniforms, depthTest:false, ...speedLines
  }))
  rays.frustumCulled=false
  // Screen-space speed streaks belong to the driver's lens only.
  rays.layers?.set(1)
  rays.renderOrder=100
  world.add(rays)
  // Tune the road reflection to the two banks of the Huracán or a single outlet group.
  const spacing={value:0}
  const pool=quad(4.6,4.4,new shader({...common,uniforms:{power,phase,flare,spacing},
    fragmentShader:`varying vec2 v;uniform float power,phase,flare,spacing;
    void main(){
      vec2 p=v*2.-1.;
      float ripples=.77+.14*sin(p.y*124.+sin(p.x*19.)-phase*24.)+.09*cos(p.y*285.+phase*18.);
      float x=abs(p.x)-spacing;
      float cool=exp(-27.*x*x-14.*(p.y-.42)*(p.y-.42));
      float heat=exp(-18.*x*x-5.*(p.y+.02)*(p.y+.02));
      vec3 rgb=vec3(.048,.54,1.)*cool+vec3(1.,.29,.035)*heat*.68;
      gl_FragColor=vec4(rgb,power*(.67+.25*flare)*ripples);
    }`}))
  pool.rotation.x=-Math.PI/2
  chassis.add(pool)
  let config=cars[0], intensity=1
  return {
    setCar(id,model) {
      config=cars[id]
      const tips=config.tips || [model.userData.outlet]
      // Closely grouped pipes overlap in chase view, so share the brightness.
      intensity=id===0 ? .56 : (id===2||id===3) ? .71 : 1
      jets.forEach(({mount},i)=>{
        mount.removeFromParent()
        if(!tips[i])return
        mount.position.set(...tips[i])
        mount.scale.setScalar(id===4?1.23:id===0?.91:1.06)
        model.add(mount)
      })
      spacing.value=id===2||id===3?.31:id===1?.16:0
      pool.position.set(id===4?-tips[0][2]:0,.022,tips[0][0]+.85)
    },
    get rear(){return config.rear},
    get track(){return config.track},
    update(clock,level,speed=0,ignition=0,reduced=false) {
      phase.value=reduced?0:clock
      power.value=level
      radiance.value=level*intensity
      pace.value=sat(speed/100)
      flare.value=reduced?0:ignition
      pool.visible=level>.01
      rays.visible=pool.visible&&!reduced
      jets.forEach(({mount,jet,core,particles},i)=>{
        mount.visible=pool.visible
        if(!mount.visible)return
        const flicker=.048*Math.sin(phase.value*39+i*2.4)+.033*Math.sin(phase.value*67+i)
        const length=(1.56+.76*pace.value+.32*flare.value+flicker)*level/mount.scale.x
        jet.scale.y=length
        core.scale.z=length*.92
        particles.visible=!reduced
        particles.scale.z=length
      })
    }
  }
}
