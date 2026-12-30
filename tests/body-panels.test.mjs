import test from 'node:test'
import assert from 'node:assert/strict'
import {panelIndices} from '../site/body-panels.mjs'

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
