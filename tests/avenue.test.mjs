import test from 'node:test'
import assert from 'node:assert/strict'
import {exposureTravel, plantAvenue} from '../site/avenue.mjs'

test('tree exposure follows speed in m/s, respects reduced motion, and is capped',()=>{
 assert.equal(exposureTravel(0,false),0)
 assert.equal(exposureTravel(5,false),0)
 assert.equal(exposureTravel(75,true),0)
 const medium=exposureTravel(25,false),high=exposureTravel(50,false)
 assert.ok(medium>0&&medium<high)
 assert.equal(exposureTravel(130,false),exposureTravel(80,false))
})

function build({phone=false,drift=false,clear=()=>false}={}){
 const trees=[]
 const travel={value:{}},viewport={value:{}}
 const sample=(d,y,x)=>{trees.push({d,x});return {x,y,z:-d,h:0}}
 class Shader{constructor(options){Object.assign(this,options)}}
 class Mesh{constructor(g,m){this.material=m}}
 const geo=(v,uv,indices)=>{
   assert.equal(v.length/3,uv.length/2)
   assert.ok(indices.every(i=>i>=0&&i<v.length/3))
   return {setAttribute(){}}
 }
 const trackGroup={add(mesh){
   assert.equal(mesh.material.uniforms.travel,travel)
   assert.equal(mesh.material.uniforms.viewport,viewport)
 }}
 plantAvenue({L:420,sample,drift,phone,wind:{value:0},travel,viewport,trackGroup,
  geo,mesh:Mesh,shader:Shader,trees:{},Attr:class{},clear})
 return trees
}
test('both shoulders stay outside the guardrails, leaving gaps in special districts',()=>{
 for(const phone of [true,false])for(const drift of [true,false]){
  const clear=d=>d>105&&d<210
  const rows=build({drift,phone,clear})
  assert.ok(rows.some(t=>t.x>8)&&rows.some(t=>t.x< -8))
  assert.ok(!rows.some(t=>Math.abs(t.x)<8))
  assert.ok(!rows.some(t=>t.x>0&&clear(t.d)))
  assert.equal(build({drift,phone,clear:()=>true}).length,0)
 }
})
