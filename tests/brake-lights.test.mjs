import test from 'node:test'
import assert from 'node:assert/strict'
import {createBrakeLights} from '../site/brake-lights.mjs'

// The race mesh owns independent light-guide and glow materials.
class Node {
  children=[]
  rotation={}
  position={set:(...xyz)=>{this.xyz=xyz}}
  constructor(geometry,material){this.geometry=geometry;this.material=material}
  add(child){
    const old=child.parent?.children
    if(old)old.splice(old.indexOf(child),1)
    this.children.push(child)
    child.parent=this
  }
}
function rig(){
  const chassis=new Node()
  const brakes=createBrakeLights({chassis,mesh:Node,
    quad:(w,h,material)=>new Node([w,h],material),
    geo:(p,uv,index)=>({p,uv,index}),shader:class {constructor({uniforms}){this.uniforms=uniforms}}
  })
  const [reflection]=chassis.children
  return {brakes,reflection}
}

test('brake lamps follow the pedal, decay on release and reset on changing cars',()=>{
  const {brakes,reflection}=rig()
  let previous
  for(const [id,x,y] of [[0,2.165,.907],[2,2.233,.841],[4,2.059,.785],[0,2.165,.907]]){
    const model=new Node(),guide={value:1},glow={value:1}
    for(const power of [guide,glow])model.add(new Node(null,{uniforms:{power}}))
    brakes.setCar(id,model)
    if(previous){
      assert.equal(previous.model.children.length,2)
      assert.equal(previous.guide.value,guide.value)
    }
    const strip=model.children[2]
    assert.deepEqual(strip.xyz,[x,y,0])
    const level=strip.material.uniforms.pressure
    assert.equal(level,reflection.material.uniforms.pressure)
    assert.equal(level.value,0)
    const idle=guide.value
    brakes.update(.016,true)
    assert.ok(level.value>.7 && guide.value>idle)
    assert.equal(guide.value,glow.value)
    brakes.update(.3,true)
    assert.equal(level.value,1)
    brakes.update(.016,false)
    assert.ok(level.value>0 && level.value<1)
    brakes.update(.3,false)
    assert.equal(guide.value,idle)
    brakes.update(.3,true)
    previous={model,guide}
  }
  brakes.reset()
  assert.equal(reflection.material.uniforms.pressure.value,0)
})

test('light response depends on elapsed time at different frame rates',()=>{
  const levels=[30,60,120].map(fps=>{
    const {brakes,reflection}=rig()
    brakes.setCar(2,new Node())
    const pressure=reflection.material.uniforms.pressure
    for(let i=0;i<fps/30;i++)brakes.update(1/fps,true)
    const on=pressure.value
    for(let i=0;i<fps/30;i++)brakes.update(1/fps,false)
    return [on,pressure.value]
  })
  for(const [on,off] of levels){
    assert.ok(Math.abs(on-levels[0][0])<1e-9)
    assert.ok(Math.abs(off-levels[0][1])<1e-9)
  }
})

test('colour changes and braking reuse one road reflection receiver',()=>{
  const {brakes,reflection}=rig()
  const chassis=reflection.parent,uniforms=reflection.material.uniforms
  for(const [id,rgb] of [[0,[.97,.055,.07]],[2,[1,.769,0]],[4,[.149,.482,.459]],[0,[.1,.47,1]]]){
    brakes.setCar(id,new Node(),rgb)
    brakes.update(.3,true)
    assert.equal(uniforms.pressure.value,1)
    brakes.reset()
    assert.equal(uniforms.paint.value,rgb)
    assert.equal(uniforms.pressure.value,0)
    assert.equal(chassis.children.length,1)
    assert.equal(chassis.children[0],reflection)
  }
})
