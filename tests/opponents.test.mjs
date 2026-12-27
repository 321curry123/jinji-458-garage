import test from 'node:test'
import assert from 'node:assert/strict'
import {createOpponents,resultRows,liveries} from '../site/opponents.mjs'
import {course} from '../site/course.mjs'
import {createRivals} from '../site/rivals.mjs'
import {RaceClock} from '../site/session.mjs'
import {layout} from '../site/challenges.mjs'

class Node {
  children=[]
  rotation={}
  position={set:(...xyz)=>{this.xyz=xyz}}
  constructor(geometry,material){this.geometry=geometry;this.material=material;this.userData={}}
  clone(){
    const node=new Node(this.geometry,this.material)
    node.add(...this.children.map(c=>c.clone()))
    return node
  }
  add(...nodes){
    for(const child of nodes){
      child.removeFromParent()
      this.children.push(child)
      child.parent=this
    }
  }
  removeFromParent(){
    if(this.parent)this.parent.children.splice(this.parent.children.indexOf(this),1)
    this.parent=null
  }
}
const vec=(x,y,z)=>({x,y,z})
const cars=['ai1','ai2','ai3'].map((id,i)=>({
  id,d:-8*(i+1),x:i-1,vel:20,progress:-8*(i+1),steer:0,slip:0,angle:0,braking:i===0
}))

test('three pooled 458s share assets but isolate paint, brakes, positions and resets',()=>{
  const world=new Node(),car=new Node(),shadow=new Node()
  const paint={name:'458_ext',clone:()=>({}),onBeforeCompile:s=>s.uniforms.driverColor={value:'original'}}
  const lamp={uniforms:{power:{value:1}},clone(){return {uniforms:structuredClone(this.uniforms)}}}
  car.add(new Node({},paint),new Node({},lamp),new Node({},{name:'glass'}))
  const opponents=createOpponents({world,car,shadow,group:Node,mesh:Node,vec,
    geo:()=>({}),quad:(w,h,mat)=>new Node([w,h],mat),shader:class{constructor({uniforms}){this.uniforms=uniforms}}
  })
  car.add(new Node()) // player-specific attachments must stay out of the template
  const route=course(false,'port')
  opponents.reset(cars)
  opponents.update(cars,route,0,.1)
  const rigs=world.children.slice()
  assert.equal(rigs.length,3)
  const colors=rigs.map((chassis,i)=>{
    const [model]=chassis.children
    const [body,light,glass,strip]=model.children
    assert.equal(model.children.length,4)
    assert.ok(strip)
    assert.equal(body.geometry,car.children[0].geometry)
    assert.equal(glass.material,car.children[2].material)
    const shader={uniforms:{}}
    body.material.onBeforeCompile(shader)
    // With the running lights on, only the braking car approaches full power.
    const power=light.material.uniforms.power.value
    if(cars[i].braking)assert.ok(power>3 && power<=3.1)
    else assert.equal(power,.83)
    const a=route.sample(cars[i].d,0,cars[i].x)
    assert.deepEqual(chassis.xyz,[a.x,0,a.z])
    return JSON.stringify(shader.uniforms.driverColor.value)
  })
  assert.equal(new Set(colors).size,3)
  assert.equal(lamp.uniforms.power.value,1)
  const lens=route.sample(cars[0].d,1.5,cars[0].x)
  opponents.update(cars,route,0,.1,lens)
  assert.equal(rigs[0].visible,false,'the chase camera cannot see inside a rival')
  opponents.update(cars,route,0,.1,{...lens,y:8})
  assert.equal(rigs[0].visible,true,'the high starting shot still shows the field')
  // The last pre-finish snapshot of a real four-car port race. The final
  // competitor is still driving, but the listener is parked on the line.
  const arrivals=cars.map((car,i)=>({...car,d:4197.8553,x:i?3.4:-.0451}))
  opponents.update(arrivals,route,4200,.1,null,.182)
  assert.equal(rigs[0].visible,false,'a finishing car must not be drawn through the parked player')
  assert.equal(rigs[1].visible,true,'another lane stays visible')
  opponents.update(arrivals,route,4200,.1)
  assert.equal(rigs[0].visible,true,'running players still see the entire field')
  opponents.update(cars,route,900,.1)
  assert.ok(rigs.every(r=>!r.visible))
  opponents.detach()
  assert.equal(world.children.length,0)
  opponents.reset(cars)
  opponents.reset(cars)
  assert.equal(world.children.length,3)
  rigs.forEach((r,i)=>{
    assert.equal(world.children[i],r)
    assert.equal(r.children[0].children[1].material.uniforms.power.value,.83)
  })
})

test('finish list keeps official order and distinguishes actual times from distance left',()=>{
  const order=[{id:'ai3',finished:true,finishTime:84.27},{id:'player',finished:true,finishTime:84.29},
    {id:'ai2',progress:4199.8},{id:'ai1',progress:3875}]
  const rows=resultRows(order,4200)
  assert.deepEqual(rows.map(r=>r.time),['01:24.27','01:24.29','还剩 1 m','还剩 325 m'])
  assert.equal(rows[1].name,'你')
  assert.equal(rows[1].rank,2)
  assert.equal(new Set(rows.map(r=>liveries[r.id])).size,4)
})

for(const key of ['lake','port']){
  test(key+': order and distance remaining across lap two use the completed lap exactly once',()=>{
    const route=course(false,key),L=route.L
    const rivals=createRivals({route,laps:2,eventsForLap:()=>layout(key,0,true)})
    const player=Object.freeze({id:'player',dist:0,x:0,vel:0,lap:1,completed:0,finished:false,elapsed:0,finishTime:null})
    const clock=new RaceClock(route,2)
    const seen=new Set()
    const verify=(state,snap)=>{
      const order=rivals.standings(state)
      const metres=new Map(snap.map(c=>[c.id,c.d]))
      metres.set('player',state.completed*L+state.dist)
      const expected=[...metres.keys()].sort((a,b)=>metres.get(b)-metres.get(a))
      assert.deepEqual(order.map(c=>c.id),expected)
      const rows=resultRows(order,2*L)
      for(const [i,c] of order.entries()){
        const d=metres.get(c.id)
        assert.equal(c.position,i+1)
        assert.equal(c.completed,Math.floor(d/L))
        assert.equal(c.lap,c.completed+1)
        assert.equal(c.progress,d)
        assert.equal(c.finished,false)
        assert.equal(rows[i].id,c.id)
        assert.equal(rows[i].rank,i+1)
        assert.equal(rows[i].time,'还剩 '+Math.ceil(2*L-d)+' m')
      }
      return order
    }
    let snap=rivals.snapshot()
    for(let i=0;i<90*300;i++){
      const leader=Math.max(...snap.map(c=>c.d))
      if(!seen.size && leader>=L-1){
        assert.ok(leader<L)
        clock.advance(L-0.01,i/90)
        const before=verify({...player,dist:clock.dist,completed:clock.completed},snap)
        assert.equal(before[0].id,'player')
        seen.add('before')
      }
      snap=rivals.step(1/90,player)
      if(seen.size===1 && snap.some(c=>c.d>=L)){
        // The leading AI has crossed, the player is still 1 cm short.
        const after=verify({...player,dist:clock.dist,completed:clock.completed},snap)
        assert.notEqual(after[0].id,'player')
        assert.equal(after[1].id,'player')
        assert.equal(after[0].progress,L+after[0].d%L)
        clock.advance(1,1/90)
        assert.equal(clock.completed,1)
        const ahead=verify({...player,dist:clock.dist,completed:clock.completed},snap)
        assert.equal(ahead[0].id,'player')
        assert.equal(ahead[0].progress,L+clock.dist)
        seen.add('after')
      }
      if(snap.every(c=>c.d>L+100)){
        const middle=snap.map(c=>c.d).sort((a,b)=>a-b)
        const d=(middle[1]+middle[2])/2
        const order=verify({...player,completed:1,dist:d-L},snap)
        assert.equal(order[1].id,'player')
        seen.add('mid')
        break
      }
    }
    assert.deepEqual([...seen],['before','after','mid'])
    rivals.reset()
    assert.equal(rivals.standings(player)[0].id,'player')
    assert.ok(rivals.snapshot().every(car=>car.progress<0))
  })
}
