import test from 'node:test'
import assert from 'node:assert/strict'
import {locateLights, createNightLights, markCasters} from '../site/night-lights.mjs'
import {haloSize} from '../site/halo.mjs'
import {picture} from '../site/quality.mjs'

test('light tiers reduce the bright pass and never allocate a shadow map for touch devices', () => {
  for (const device of ['phone','tablet','desktop']) {
    for (const config of [picture(device,'smooth',0),picture(device,'auto',-1)]) {
      assert.equal(config.shadowSize,0)
      assert.equal(config.glowWidth,0)
      assert.equal(config.trafficLights,false)
    }
  }
  for (const device of ['phone','tablet']) {
    assert.equal(picture(device,'auto',0).glowWidth,0)
    assert.equal(picture(device,'high',0).glowWidth,320)
    assert.equal(picture(device,'ultra',0).shadowSize,0)
  }
  assert.deepEqual(['auto','high','ultra'].map(m=>picture('desktop',m,0).shadowSize),[512,768,1024])
  assert.deepEqual(haloSize(3840,2160,512),[512,288])
  assert.deepEqual(haloSize(390,844,320),[148,320])
  assert.deepEqual(haloSize(640,360,960),[320,180])
})

test('track-space beams wrap at the lap seam, follow the car and suppress stale traffic', () => {
  const player={position:{x:6,z:-7},rotation:{y:-Math.PI/2}}
  const lights={beams:{value:new Float32Array(16)},rearLight:{value:new Float32Array(4)},beamCount:{}}
  const route={L:4200,sample:(d,y,x)=>({x,z:-d,h:0})}
  const field=[{d:6,x:-3,vel:25,boosting:true},{d:8389,x:2,vel:45,braking:true,boosting:true},
    {d:4204,x:1,finished:true},{d:200,x:0}]
  locateLights(lights,player,false,.6,field,route,4198,true)
  assert.equal(lights.beamCount.value,3)
  const b=lights.beams.value
  assert.equal(b[2],1)
  assert.ok(Math.abs(b[3])<1e-6)
  assert.deepEqual([...b.slice(4,12)],[-3,-6,0,-1,2,-8389,0,-1])
  assert.deepEqual([...lights.rearLight.value],[Math.fround(-.6),-1,1,0])
  locateLights(lights,player,true,1,field,route,4198,false)
  assert.equal(lights.beamCount.value,1)
  assert.equal(lights.rearLight.value[0],1)
})

test('only body pieces cast onto asphalt, retaining the normal camera layer', () => {
  const seen=[]
  const part=(isMesh,raceHull)=>({isMesh,material:{userData:{raceHull}},
    layers:{enable:layer=>seen.push(layer)}})
  markCasters({traverse:visit=>[part(true,true),part(true,false),part(false,true),{}].forEach(visit)})
  assert.deepEqual(seen,[3])
})

test('shadow pass reuses its target and restores the renderer even if drawing fails', () => {
  let allocations=0, disposed=0
  class Target {
    constructor(width) { this.width=width;this.texture={};allocations++ }
    dispose(){disposed++}
  }
  const lens={layers:{set(){}},up:{set(){}},position:{set(){}},lookAt(){},updateMatrixWorld(){},
    updateProjectionMatrix(){},projectionMatrix:{clone:()=>({multiplyMatrices(){}})}}
  const sun={position:{x:1,z:1},shadow:{camera:{clone:()=>lens}}}
  const world={overrideMaterial:'old'}
  const renderer={
    target:'frame',alpha:1,
    getRenderTarget(){return this.target},setRenderTarget(t){this.target=t},
    getClearAlpha(){return this.alpha},setClearAlpha(a){this.alpha=a},
    render(w,c){assert.equal(c,lens);assert.notEqual(w.overrideMaterial,'old');assert.equal(this.alpha,0)}
  }
  const night=createNightLights(renderer,world,sun,Target,class {})
  const cast=shadowSize=>night.cast({shadowSize},{position:{x:4,z:-6}},.5)
  cast(0);cast(512);cast(512)
  assert.equal(allocations,1)
  renderer.render=()=>{throw Error('frame interrupted')}
  assert.throws(()=>cast(1024),/frame interrupted/)
  assert.deepEqual([world.overrideMaterial,renderer.target,renderer.alpha],['old','frame',1])
  assert.equal(disposed,1)
  cast(0);night.release()
  assert.equal(disposed,2)
  assert.equal(night.uniforms.shadowMask.value,null)
  assert.equal(night.uniforms.shadowTexel.value,0)
})
