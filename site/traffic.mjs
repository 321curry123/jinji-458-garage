// The driving meshes exclude shadows, lamp bloom and exhaust. Allow for
// the rounded bumpers and keep the mirrors out of the solid hull.
const hulls = {
  0: {half:2.28, radius:.965, shoulder:1.05, centre:0},
  1: {half:2.33, radius:.99, shoulder:1.07, centre:0},
  2: {half:2.31, radius:1.01, shoulder:1.07, centre:0},
  3: {half:2.44, radius:1.01, shoulder:1.1, centre:0},
  4: {half:2.02, radius:.94, shoulder:.96, centre:-.21}
}
const rail = 6.68
const clamp = (x,a,b) => Math.max(a,Math.min(b,x))

// Relative heading used by both the driving mesh and its collision hull.
export function heading(car) {
  return (car.steer||0)*.105*Math.min(1,car.vel/10)
    + Math.sign(car.slip||0)*(car.angle||0)*Math.PI/180
}

const normals = [0, Math.PI/2, Math.PI/4, -Math.PI/4, Math.PI/2-.05, Math.PI/2+.05]
function extent(shape,angle) {
  const corner = .42
  const d = Math.abs(Math.cos(angle)), x = Math.abs(Math.sin(angle))
  // The doors are wider than the tapered nose and tail.
  return Math.max(.25*d+shape.shoulder*x, (shape.half-corner)*d+(shape.radius-corner)*x+corner)
}

// Sweep the proposals on the face and bevel normals. Use the tangent halfway
// between the cars, with shorter inner lanes and the local change of heading.
// The last entering plane determines the side, even if the cars would swap
// order within this step. For existing contact use the shallowest axis.
function sweep(a,b,gap,k) {
  const scale = 1-k*(a.x+b.x)/2
  const turn = gap*k/2
  const ha = heading(a)-turn, hb = heading(b)+turn
  const sa = hulls[a.carId] || hulls[0], sb = hulls[b.carId] || hulls[0]
  const longitudinal = gap*scale + sb.centre*Math.cos(hb)-sa.centre*Math.cos(ha)
  const lateral = b.x-a.x + sb.centre*Math.sin(hb)-sa.centre*Math.sin(ha)
  const dd = (b.travel-a.travel)*scale, dx = (b.x-b.startX)-(a.x-a.startX)
  let enter = -Infinity, leave = 1, depth = Infinity, hit
  for (const h of [ha,hb]) for (const offset of normals) {
    const axis = h+offset
    const u = Math.cos(axis), v = Math.sin(axis)
    const radius = extent(sa,ha-axis)+extent(sb,hb-axis)
    const end = longitudinal*u+lateral*v
    const move = dd*u+dx*v
    const start = end-move
    if (Math.abs(move)<1e-10) {
      if (Math.abs(end)>=radius) return
    } else {
      const t = (-Math.sign(move)*radius-start)/move
      leave = Math.min(leave,t+2*radius/Math.abs(move))
      if (t>=0 && t>enter) {
        const sign = -Math.sign(move)
        enter = t
        hit = {u:sign*u,v:sign*v,depth:radius-sign*end,scale}
      }
    }
    if (enter<0 && radius-Math.abs(start)<depth) {
      const sign = Math.sign(start)||Math.sign(end)||1
      depth = radius-Math.abs(start)
      hit = {u:sign*u,v:sign*v,depth:radius-sign*end,scale}
    }
  }
  if (leave<=Math.max(0,enter) || hit.depth<1e-7) return
  return hit
}

function separate(a,b,{u,v,depth,scale},dt) {
  if (Math.abs(u)>Math.abs(v)) {
    const rear = u>0?a:b, front = u>0?b:a
    // Only withhold the trailing car's proposed travel. Never push the
    // leader across a checkpoint or move the follower backwards.
    const cut = Math.min(rear.travel,depth/(Math.abs(u)*scale))
    rear.travel -= cut
    // Normal tyre steering fades to zero at rest. Redirect a blocked
    // launch into slow lateral creep only while steering into a free lane.
    if (cut>0 && rear.vel<1.8 && front.vel<.5 && !rear.crept && Math.abs(rear.steer)>.1) {
      const crawl = Math.min(1.35*dt,cut*.25/dt)
      rear.x = clamp(rear.x+clamp(rear.steer,-1,1)*crawl,-rail,rail)
      rear.crept = true
    }
    rear.vel = Math.min(rear.vel,front.vel)
    return cut
  }
  const left = v>0?a:b, right = v>0?b:a
  const amount = depth/Math.abs(v)
  const dl = Math.min(rail+left.x,Math.max(amount/2,amount-(rail-right.x)))
  const dr = Math.min(rail-right.x,amount-dl)
  left.x -= dl
  right.x += dr
  // Remove inward lateral speed even while the impact cue is cooling down.
  // Against a rail transfer the entire constraint to the unpinned car.
  if (left.dx>right.dx) {
    const speed = (left.dx+right.dx)/2
    left.dx = right.dx = clamp(speed,left.x<=-rail+1e-6?0:-14,right.x>=rail-1e-6?0:14)
  }
  return dl+dr
}

function proposal(car,from) {
  return {
    id:car.id,carId:car.carId,vel:car.vel,x:car.x,dx:car.dx||0,
    steer:car.steer,slip:car.slip,angle:car.angle,
    start:from.d,startX:from.x,travel:Math.max(0,car.d-from.d)
  }
}

export function createContacts(L, sample, onPair) {
  const touching = new Set()
  let cooldown = 0
  function reset() { touching.clear(); cooldown = 0 }

  // Player and rivals submit the same tick's proposed poses. Only the AI
  // states are writable. The player receives a constrained pose separately.
  function step(dt, player, cars, starts=cars) {
    cooldown = Math.max(0,cooldown-dt)
    const bodies = []
    let driver, event = null
    if (player && !player.finished && [player.dist,player.x,player.vel].every(Number.isFinite)) {
      const pose = player.motion || {d:player.dist+player.vel*dt,x:clamp(player.x+(player.dx||0)*dt,-rail,rail)}
      driver = proposal({...player,...pose,id:'player'},{d:player.dist,x:player.x})
      bodies.push(driver)
    }
    const before = driver?.vel, lateral = driver?.dx
    for (let i=0;i<cars.length;i++) {
      if (cars[i].finished) {touching.delete(cars[i].id); continue}
      const body = proposal(cars[i],starts[i])
      body.target = cars[i]
      bodies.push(body)
    }
    if (!driver && !onPair) touching.clear()
    const pairs = []
    for (let i=0;i<bodies.length;i++) for (let j=i+1;j<bodies.length;j++) {
      const a = bodies[i], b = bodies[j]
      const raw = b.start-a.start
      const gap = raw-Math.round(raw/L)*L
      const key = onPair ? a.id+':'+b.id : b.id
      if ((a===driver || onPair) && (Math.abs(gap)>5.2 || Math.abs(b.startX-a.startX)>2.9)) touching.delete(key)
      if (Math.abs(gap)>8+Math.max(a.travel,b.travel)) continue
      const k = sample ? sample(a.start+gap/2).k || 0 : 0
      pairs.push({a,b,gap,k,key})
    }
    // Revisit neighbouring contacts after each correction (four-car pack).
    for (let pass=0;pass<24;pass++) {
      let changed = false
      for (const {a,b,gap,k,key} of pairs) {
        const hit = sweep(a,b,gap+b.travel-a.travel,k)
        if (!hit) continue
        const rear = Math.abs(hit.u)>Math.abs(hit.v)
        const dv = a.vel-b.vel
        const impact = Math.max(0,hit.u*dv+hit.v*(a.dx-b.dx))+(rear?0:.12*Math.abs(dv))
        if ((a===driver || onPair) && !touching.has(key) && impact>.35) {
          touching.add(key)
          const side = Math.sign(b.x-a.x)||(a.x>0?1:-1)
          const strength = clamp(impact/19,.12,1)
          const drag = rear ? Math.min(14,impact*.44) : Math.min(5,impact*.32)
          a.vel = Math.max(0,a.vel-drag*(rear && hit.u<0 ? .16 : 1))
          b.vel = Math.max(0,b.vel-drag*(rear && hit.u>0 ? .16 : 1))
          // A network field has four writable proposals, with no privileged
          // "player". Notify both drivers once for this contact episode.
          onPair?.(a.target,b.target,side,strength,rear?Math.sign(hit.u):0)
          if (!cooldown && (!event || event.strength<strength)) {
            event = {side,strength,end:rear?Math.sign(hit.u):0,kind:strength>=.8?'重撞':rear?(hit.u>0?'追尾':'后方撞击'):'侧擦'}
          }
        }
        if (separate(a,b,hit,dt)>1e-6) changed = true
      }
      if (!changed) break
    }
    for (const b of bodies) {
      if (b===driver) continue
      Object.assign(b.target,{d:b.start+b.travel,x:b.x,dx:b.dx,vel:b.vel})
    }
    if (!driver) return null
    if (event) cooldown=.48
    return {d:driver.start+driver.travel,x:driver.x,vel:driver.vel,dx:driver.dx,
      loss:before-driver.vel,push:driver.dx-lateral,event}
  }
  return {step,reset}
}
