import test from 'node:test'
import assert from 'node:assert/strict'
import {aggregate,wearAtlas} from '../site/road-surface.mjs'
import {axleFootprints,contactMaterial,fitContact} from '../site/contact-shadow.mjs'
import {reflectionAtlas} from '../site/vehicle-finish.mjs'
import {picture} from '../site/quality.mjs'

test('asphalt stays fixed across reloads with balanced slopes at both tile seams',()=>{
  const n=48,pixels=aggregate(n)
  assert.deepEqual(pixels,aggregate(n))
  assert.equal(pixels.length,4*n*n)
  let min=255,max=0
  for(let i=0;i<n;i++){
    let dx=0,dy=0
    for(let j=0;j<n;j++){
      const k=4*(i*n+j)
      dx+=pixels[k]-128
      dy+=pixels[4*(j*n+i)+1]-128
      assert.equal(pixels[k+3],255)
      min=Math.min(min,pixels[k+2])
      max=Math.max(max,pixels[k+2])
    }
    // A periodic height derivative sums to zero apart from 8-bit rounding.
    assert.ok(Math.abs(dx)<n*.5 && Math.abs(dy)<n*.5)
  }
  assert.ok(max-min>140)
})

function recordAtlas(){
  const lines=[],pools=[],curves=[]
  const gradient={addColorStop(){}}
  const context={
    save(){},restore(){},scale(){},fillRect(){},fill(){},stroke(){},
    beginPath(){},closePath(){},moveTo(){},
    createLinearGradient(){return gradient},
    createRadialGradient(){return gradient},
    translate(...pos){pools.push(pos)},
    lineTo(...pos){lines.push(pos)},
    bezierCurveTo(...pos){curves.push(pos)}
  }
  wearAtlas(context)
  return {lines,pools,curves}
}

test('repairs, branching cracks and old skid pairs stay inside the repeating wear map',()=>{
  const map=recordAtlas()
  assert.deepEqual(map,recordAtlas())
  assert.ok(map.pools.length>0 && map.lines.length>50 && map.curves.length>0)
  for(const path of [...map.lines,...map.pools,...map.curves]){
    for(let i=0;i<path.length;i+=2){
      assert.ok(path[i]>2 && path[i]<510)
      assert.ok(path[i+1]>2 && path[i+1]<2046)
    }
  }
  assert.equal(map.curves.length%6,0)
  for(let i=0;i<map.curves.length;i+=6){
    assert.equal(map.curves[i+3][5],map.curves[i][5])
    assert.ok(Math.abs(map.curves[i+3][4]-map.curves[i][4]-50)<1e-6)
  }
})

function rig(){
  const wheel=(x,z,width)=>({pivot:{position:{x,z}},min:{z:z-width},max:{z:z+width}})
  return [wheel(-1.2,-.86,.125),wheel(-1.2,.86,.125),wheel(1.54,-.81,.16),wheel(1.54,.81,.16)]
}

test('tyre prints follow front and rear axle centres, track and contact widths',()=>{
  const [front,rear]=axleFootprints(rig())
  assert.deepEqual(front.slice(0,2),[1.2,.86])
  assert.deepEqual(rear.slice(0,2),[-1.54,.81])
  assert.ok(Math.abs(front[2]-.125)<1e-6 && Math.abs(rear[2]-.16)<1e-6)
  const hubs=rig()
  hubs[0].min.z-=5
  assert.equal(axleFootprints(hubs)[0][2],.19)
  assert.deepEqual(axleFootprints([]),axleFootprints(undefined))
})

test('changing player car and moving lamp leave the shared AI footprints untouched',()=>{
  const vec=()=>({set(...xyz){this.xyz=xyz}})
  const player={material:contactMaterial(vec)},ai={material:contactMaterial(vec)}
  fitContact(player,rig())
  fitContact(ai,rig())
  player.material.uniforms.offset.value.set(.06,-.1,0)
  fitContact(player,[])
  assert.deepEqual(ai.material.uniforms.front.value.xyz,axleFootprints(rig())[0])
  assert.equal(ai.material.uniforms.offset.value.xyz,undefined)
  assert.notDeepEqual(ai.material.uniforms.rear.value.xyz,player.material.uniforms.rear.value.xyz)
  assert.equal(ai.material.depthWrite,false)
})

test('car and road reflection copies preserve the original sky and colour space',()=>{
  const draws=[]
  const ctx={drawImage(...args){draws.push(args)}}
  const source=Object.freeze({image:{},colorSpace:'srgb',generateMipmaps:false})
  class Texture{constructor(image){this.image=image}}
  const old=globalThis.document
  try{
    globalThis.document={createElement:()=>({getContext:()=>ctx})}
    const {value}=reflectionAtlas(Texture,source)
    assert.notEqual(value.image,source.image)
    assert.equal(value.colorSpace,source.colorSpace)
    assert.deepEqual(draws,[[source.image,0,0,512,256]])
    assert.equal(source.generateMipmaps,false)
  }finally{
    if(old===undefined)delete globalThis.document
    else globalThis.document=old
  }
})

test('wet reflections turn off with economy or automatic downshift, then recover',()=>{
  for(const device of ['phone','tablet','desktop','fast']){
    assert.equal(picture(device,'smooth',0).wetReflection,false)
    assert.equal(picture(device,'auto',-1).wetReflection,false)
    for(const mode of ['auto','high','ultra'])assert.equal(picture(device,mode,0).wetReflection,true)
  }
})
