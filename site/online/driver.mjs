import {linePlan} from '../guide.mjs?v=107'
import {attackLines, attackTurn, approachBlock} from '../legend.mjs?v=107'
import {cornering} from '../handling.mjs?v=67'
import {settings} from '../drivetrain.mjs?v=67'
import {layout} from '../challenges.mjs?v=107'
import {clamp} from './protocol.mjs?v=69'

const stock=settings(0)
const RAIL=6.68
// A proposal is shared by authoritative cars and short local prediction.
// Only the authority runs contacts, awards and the timing gates afterwards.
export function propose(c,route,dt,key) {
  const {turn,gas,brake,slide,boost}=key
  const {sample}=route
  const k=sample(c.d).k
  const bend=(sample(c.d-7).k+2*k+sample(c.d+7).k)*.25
  const ty=cornering(dt,0,stock,false,c.vel,bend,turn,slide,brake,gas,c.steer,c.slip,c.dx,c.recovery)
  c.steer=ty.steer
  c.slip=ty.slip
  c.angle=ty.angle
  c.dx=ty.dx
  c.recovery=ty.recovery
  c.lean+=(ty.load-c.lean)*(1-Math.exp(-dt*4.2))
  c.vel=c.drive.step(dt,c.vel,gas,brake,boost,ty.loss,ty.load)
  c.body?.step(dt,c.vel,c.steer*.8+c.lean*.38,brake,c.drive.boosting,c.drive.accel)
  c.x+=c.dx*dt
  let hit
  if(Math.abs(c.x)>RAIL) {
    const side=Math.sign(c.x)
    c.x=side*RAIL
    if(c.body) {
      hit=c.body.collide(dt,c.vel,c.dx,side)
      c.dx=hit.lateral
      c.vel=hit.speed
      hit.side=side
    } else c.dx=0
  }
  c.d+=c.vel*dt*(1-.08*Math.abs(c.steer))/(1-k*c.x)
  return hit
}

// Vary reaction, steering and braking decisions only. No bonus power, grip,
// rubber-banding, free fuel or teleporting when a driver loses connection.
const styles={
  casual:   {reaction:.76,cap:49,look:.53,pace:.87,jet:false},
  standard: {reaction:.38,cap:68,look:.25,pace:1,jet:true},
  expert:   {reaction:.19,cap:85,look:.14,pace:.85,jet:true,attack:true},
  legend:   {reaction:.04,cap:107,look:.025,pace:.99,jet:true,attack:true}
}
export function pilots(route,level) {
  const {L,sample}=route, style=styles[level]
  const events=layout(route.key),blocks=events.filter(e=>e.kind==='block')
  const lines=style.attack?attackLines(route,0,stock,events):[linePlan(route,stock,events)]
  const rel=delta=>delta-Math.round(delta/L)*L
  return (c,peers,elapsed)=>{
    const speed=c.vel,d=c.d, x=c.x
    if(elapsed<style.reaction+.08*c.slot)return {gas:elapsed<0,brake:false,turn:0,boost:false,slide:false}
    const line=lines[c.slot%lines.length]
    const at=v=>line[Math.floor(((v%L+L)%L)/4)]
    let aim=at(d+speed*.38).x
    let target=Math.min(style.cap,at(d+style.look*speed).speed*style.pace)
    target*=1-.012*((c.slot+2)%4)
    if(d<60)aim=c.gridX
    for(const o of peers) {
      if(o.id===c.id || o.finished)continue
      const gap=rel(o.d-d),across=x-o.x
      if(gap< -5||gap>8+Math.max(0,speed-o.vel)*1.4)continue
      if(Math.abs(across)>3.5 && Math.abs(aim-o.x)>3)continue
      let side=Math.sign(across)||Math.sign(aim-o.x)||1
      if(Math.abs(o.x+side*3.2)>6)side=-side
      aim=o.x+side*Math.max(3.2,side*(aim-o.x))
      if(gap>0&&Math.abs(across)<2.25)target=Math.min(target,Math.max(2,o.vel+(gap-6)*1.5))
    }
    for(const e of blocks) {
      const gap=rel(e.d-d)
      if(gap>=0 && gap<speed*1.56)aim=approachBlock(aim,x,speed,gap,e,at(e.d).x,.86)
    }
    const turn=attackTurn(c,0,stock,aim,sample(d+speed*.125).k)
    const gas=speed<target, brake=speed>target+.7
    const boost=style.jet && gas && speed+9<target && speed>c.slot*2 &&
      at(d+speed*.6).speed>speed+7 && Math.abs(sample(d).k)<.0006
    return {gas,brake,turn,boost,slide:false}
  }
}
