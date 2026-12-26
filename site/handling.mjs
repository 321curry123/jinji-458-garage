const clamp = (x,min,max) => Math.min(max,Math.max(min,x))
const blend = (a,b,hz,dt) => a+(b-a)*(1-Math.exp(-hz*dt))

// Parameters of the lateral response at 100% tune, in m/s and inverse seconds.
// The rotary has a lighter rear, the AWD car recovers lateral grip more quickly.
const axles = {
  0: {steer:10.2, recover:4.4, breakaway:.99, grip:1, lateral:12.65},
  1: {steer:10.5, recover:5.2, breakaway:.90, grip:1.08, lateral:13.1},
  2: {steer:9.6, recover:5, breakaway:.92, grip:1.055, lateral:12.8},
  3: {steer:8.2, recover:4.1, breakaway:.97, grip:.96, lateral:11.4},
  4: {steer:11.2, recover:3.9, breakaway:1.08, grip:.965, lateral:12.25}
}

// Estimate how much steering an upcoming curve consumes before aiming for
// the chosen lane. Uses the same axle, steering and understeer model below.
const steeringRange = (tune,fast) => tune.steering/100*(1-.18*fast)
const gripLoss = excess => 1+.028*excess
export function cornerAssist(id,tune,speed,bend,correction){
  const demand=bend*speed*speed/(tune.grip/100*axles[id].grip)
  const assist=demand*.194*gripLoss(Math.max(0,Math.abs(demand)-19))
  return (correction+assist)/(11.5*steeringRange(tune,clamp((speed-29)/58,0,1)))
}

// Track coordinates: positive bend, offset, steering and slip turn right.
// Lateral demand grows with velocity squared. Beyond the tyre's grip budget
// the nose washes out progressively; lifting and trail braking restore grip.
export function cornering(dt,id,tune,drift,speed,curve,turn,handbrake,brake,gas,steer,slip,dx,recovery=0){
  const car=axles[id], fast=clamp((speed-29)/58,0,1)
  const grip=tune.grip/100*car.grip
  const travel=clamp(speed/11,0,1)
  const sliding=handbrake&&speed>7
  const countersteer=turn*slip<0
  const catching=!sliding&&recovery>0&&speed>7
  const request=turn*steeringRange(tune,fast)
  const response=car.steer*(1-.27*fast)*(request*steer<0?1.46:turn?1:1.24)
  steer=blend(steer,request,response*(sliding || (catching && countersteer) ? 1.36 : 1),dt)
  const transfer=brake?1.08:gas?1:1.046
  const demand=curve*speed*speed/(grip*transfer)
  const excess=Math.max(0,Math.abs(demand)-(drift?31:19))
  const wash=1/gripLoss(excess)
  const kick=clamp(demand*.016,-.29,.29)
  // Drop rear grip quickly on handbrake entry. Keep the
  // standard tyre model untouched until the driver actually starts a slide.
  const powered=gas&&!brake
  let yaw=drift?steer*Math.min(.5,speed*.009+Math.abs(curve)*4)
    :steer*.07+clamp(demand*.002,-.05,.05)
  let rate=car.recover*(countersteer?1.55:drift?.73:1)
  if(sliding){
    yaw=steer*car.breakaway*(powered ? 1.08 : .76)+kick+.21*slip
    rate=countersteer?16:11.8
  }else if(catching){
    // Hold some rotation on power. Lifting or countersteering restores grip
    // faster. A bounded release phase keeps later ordinary corners unchanged.
    const hold=powered&&turn*slip>0
    rate=car.recover*(countersteer ? 3.3 : hold ? .70 : 1.72)
  }
  const previous=slip
  slip=blend(slip,clamp(yaw/grip,-1,1)*travel,rate,dt)
  const load=Math.abs(slip)
  const loose=sliding||catching
  recovery=sliding&&load*tune.angle>=6 ? .36
    : catching&&load*tune.angle>=4&&previous*slip>0 ? Math.max(0,recovery-dt) : 0
  const tyres=Math.min(speed*.64,car.lateral)*(1-load*(loose ? .44 : .56))*wash
  const out=clamp(demand*(drift?.123:.194),-12,12)
  const side=steer*tyres-out+slip*1.16*travel
  const bite=(7.65-4.3*load)*(1-.24*fast)*Math.sqrt(grip)
  dx=blend(dx,side,loose?bite*1.3:bite,dt)*Math.min(1,speed/1.8)
  const loss=load*4.6+(sliding?2.6:0)+Math.min(5,excess*.144)
  return {steer,slip,dx,recovery,loss,angle:load*tune.angle,load:clamp(demand/22,-1,1)}
}
