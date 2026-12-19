const clamp = (x,min,max) => Math.min(max,Math.max(min,x))
const blend = (a,b,hz,dt) => a+(b-a)*(1-Math.exp(-hz*dt))

// Parameters of the lateral response at 100% tune, in m/s and inverse seconds.
// The rotary has a lighter rear, the AWD car recovers lateral grip more quickly.
const axles = {
  0: {steer:10.2, recover:4.4, breakaway:.99, grip:1, lateral:12.65},
  2: {steer:9.6, recover:5, breakaway:.92, grip:1.055, lateral:12.8},
  4: {steer:11.2, recover:3.9, breakaway:1.08, grip:.965, lateral:12.25}
}

// Track coordinates: positive bend, offset, steering and slip turn right.
// Lateral demand grows with velocity squared. Beyond the tyre's grip budget
// the nose washes out progressively; lifting and trail braking restore grip.
export function cornering(dt,id,tune,drift,speed,curve,turn,handbrake,brake,gas,steer,slip,dx){
  const car=axles[id], fast=clamp((speed-29)/58,0,1)
  const grip=tune.grip/100*car.grip
  const travel=clamp(speed/11,0,1)
  const sliding=handbrake&&speed>7
  const request=turn*tune.steering/100*(1-.18*fast)
  const response=car.steer*(1-.27*fast)*(request*steer<0?1.46:turn?1:1.24)
  steer=blend(steer,request,response,dt)
  const transfer=brake?1.08:gas?1:1.046
  const demand=curve*speed*speed/(grip*transfer)
  const excess=Math.max(0,Math.abs(demand)-(drift?31:19))
  const wash=1/(1+.028*excess)
  const kick=clamp(demand*.016,-.29,.29)
  const yaw=sliding?steer*car.breakaway+kick+.28*slip
    :drift?steer*Math.min(.5,speed*.009+Math.abs(curve)*4)
    :steer*.07+clamp(demand*.002,-.05,.05)
  const countersteer=turn*slip<0
  const rate=sliding?6.3:car.recover*(countersteer?1.55:drift?.73:1)
  slip=blend(slip,clamp(yaw/grip,-1,1)*travel,rate,dt)
  const load=Math.abs(slip)
  const tyres=Math.min(speed*.64,car.lateral)*(1-load*.56)*wash
  const out=clamp(demand*(drift?.123:.194),-12,12)
  const side=steer*tyres-out+slip*1.16*travel
  const bite=(7.65-4.3*load)*(1-.24*fast)*Math.sqrt(grip)
  dx=blend(dx,side,bite,dt)*Math.min(1,speed/1.8)
  const loss=load*4.6+(sliding?2.6:0)+Math.min(5,excess*.144)
  return {steer,slip,dx,loss,angle:load*tune.angle,load:clamp(demand/22,-1,1)}
}
