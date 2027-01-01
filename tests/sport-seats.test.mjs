import test from 'node:test'
import assert from 'node:assert/strict'
import {seatSurfaces, instrumentParts} from '../site/sport-seats.mjs'

for(const evo of [true,false])test((evo?'Huracán':'RX-7')+' buckets fit between the tunnel, door and headliner',()=>{
 const parts=seatSurfaces(evo)
 for(const part of parts){
  assert.ok(part.rows.every(row=>row.length===part.rows[0].length))
  for(const [x,y,z] of part.rows.flat()){
   assert.ok([x,y,z].every(Number.isFinite))
   assert.ok(x>-.31 && x<.4)
   assert.ok(y>.235 && y<1.035)
   const side=(evo?.392:.365)+z
   assert.ok(side>.121 && side<(evo?.67:.60))
   if(y>1)assert.ok(side<(evo?.555:.47))
  }
 }
 const backs=parts.filter(p=>p.back&&p.name==='hide'&&p.skip)
 assert.equal(backs.length,2)
 const [a,b]=backs
 for(const [i,row] of a.rows.entries())for(const [j,[x,y,z]] of row.entries()){
   const [x2,y2,z2]=b.rows[i][j]
   assert.ok(x===x2&&y===y2&&z===-z2)
 }
})

test('Only the Huracán has two openings through both faces at shoulder level',()=>{
 for(const evo of [true,false]){
  const patches=seatSurfaces(evo).filter(p=>p.back&&p.skip)
  const front=patches.find(p=>p.name==='hide')
  const count=col=>front.rows.slice(0,-1).filter((_,i)=>patches.every(p=>p.skip(i,col))).length
  assert.equal(count(2),evo?5:0)
  assert.equal(count(16),evo?5:0)
  assert.equal(count(0),0)
 }
})

test('RX-7 is round-shouldered and narrower across the back than the flared sport shell',()=>{
 const width=evo=>Math.max(...seatSurfaces(evo).filter(p=>p.back).flatMap(p=>p.rows.flat()).filter(([,y])=>y>.70&&y<.80).map(p=>p[2]))
 assert.ok(width(true)-width(false)>.028)
})

for(const evo of [true,false])test((evo?'Huracán':'RX-7')+' wheel mesh is indexed and fits its own rim profile',()=>{
 const parts=instrumentParts(evo)
 const y=[]
 for(const {xyz,faces} of parts.values()){
  assert.ok(xyz.length>0 && xyz.length%3===0 && xyz.every(Number.isFinite))
  assert.ok(faces.length>0 && faces.length%3===0)
  assert.ok(faces.every(i=>Number.isInteger(i)&&i>=0&&i<xyz.length/3))
  for(let i=1;i<xyz.length;i+=3)y.push(xyz[i])
 }
 const top=Math.max(...y),bottom=Math.min(...y)
 assert.ok(top>.16 && top<.18)
 assert.ok(evo ? bottom>-.15 && bottom<-.14 : Math.abs(top+bottom)<.001)
})
