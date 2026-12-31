import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {panelIndices,engineLiner,dressRotary} from '../site/body-panels.mjs'

test('painted body splits into independently hinged panels without moving the stationary shell',()=>{
 const points=[
   -1.6,.62,-.4, -1.6,.62,.4, -.46,.76,.4,
   -.46,.76,.4, -.46,.76,-.4, -1.6,.62,-.4,
   .85,1.10,-.47, .85,1.10,.47, 1.85,.88,.40,
   -.1,.26,.58, .1,.4,.57, .5,.5,.61
 ]
 const triangles=Uint16Array.from({length:12},(_,i)=>i)
 const [fixed,front,rear]=panelIndices(4,'carosserie',points,triangles)
 assert.deepEqual(fixed,[9,10,11])
 assert.deepEqual(front,[0,1,2,3,4,5])
 assert.deepEqual(rear,[6,7,8])
 assert.equal(panelIndices(4,'Fender',points,triangles),null)
})

test('Urus inner taillight follows the hatch, outboard light stays put',()=>{
 const pts=[2.15,1.08,.38,2.27,1.05,.49,2.19,1.1,.62,2.13,1.08,.64,2.23,1.08,.78,2.17,1.06,.8]
 assert.deepEqual(panelIndices(3,'glass_004',pts,[0,1,2,3,4,5]),[[3,4,5],[],[0,1,2]])
})

test('Urus donor hatch carries its inner panel and switches but not the parcel shelf or floor',()=>{
 const file=readFileSync(new URL('../site/urus.glb',import.meta.url))
 const end=20+file.readUInt32LE(12)
 const {nodes,meshes,accessors,bufferViews}=JSON.parse(file.subarray(20,end))
 const cabin=nodes.find(n=>n.name==='Cockpit_16')
 const part=meshes[cabin.mesh].primitives[0]
 function read(i){
  const a=accessors[i],v=bufferViews[a.bufferView]
  const ArrayType={5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType]
  return new ArrayType(file.buffer,file.byteOffset+end+8+v.byteOffset+(a.byteOffset||0),a.count*(a.type==='VEC3'?3:1))
 }
 const bounds=meshes.flatMap(m=>m.primitives.map(p=>accessors[p.attributes.POSITION]))
 const min=k=>Math.min(...bounds.map(a=>a.min[k])),max=k=>Math.max(...bounds.map(a=>a.max[k]))
 const scale=4.88/(max(0)-min(0))
 const offset=[-(min(0)+max(0))/2,.025/scale-min(1),-(min(2)+max(2))/2]
 const pts=Float64Array.from(read(part.attributes.POSITION),(v,i)=>(v+offset[i%3])*scale)
 const indices=read(part.indices)
 const [fixed,front,rear]=panelIndices(3,cabin.name,pts,indices)
 assert.equal(front.length,0)
 assert.equal(fixed.length+rear.length,indices.length)
 const moving=new Set(rear)
 const check=(name,match,shouldMove)=>{
  const found=Array.from(new Set(indices)).filter(i=>match(pts[3*i],pts[3*i+1],Math.abs(pts[3*i+2])))
  assert.ok(found.length,name)
  assert.ok(found.every(i=>moving.has(i)===shouldMove),name)
 }
 check('inner face and controls',(x,y,z)=>x>2.145&&x<2.19&&y>.82&&y<1.12&&z<.25,true)
 check('shelf',(x,y,z)=>x>1.84&&x<2.04&&y>1.165&&y<1.205&&z<.44,false)
 check('sill trim',(x,y,z)=>x>2.15&&x<2.25&&y>.756&&y<.765&&z>.12&&z<.42,false)
})

test('front liners terminate inboard of the bumper and narrow at the lamps',()=>{
 for(const [id,nose,limit,halfWidth] of [[4,-1.50,.50,.35],[3,-2.08,.75,.46]]){
  const xyz=engineLiner(id)
  assert.equal(xyz.length%9,0)
  assert.ok(xyz.length&&xyz.every(Number.isFinite))
  for(let i=0;i<xyz.length;i+=3){
   assert.ok(xyz[i]>nose)
   if(xyz[i]<nose+.1)assert.ok(xyz[i+1]<limit&&Math.abs(xyz[i+2])<halfWidth)
  }
 }
})

test('assembled RX-7 engine details stay behind the nose and below the closed bonnet',()=>{
 function check(x,y,z){
  assert.ok(x> -1.5&&x<-.57&&Math.abs(z)<.51)
  assert.ok(y<(x< -1.32?.61:x< -1.1?.67:.723))
 }
 dressRotary({},(_,x,y,z,w,h,d)=>check(x-w/2,y+h/2,Math.abs(z)+d/2),
  (_,a,b,r)=>{for(const [x,y,z] of [a,b])check(x-r,y+r,Math.abs(z)+r)})
})
