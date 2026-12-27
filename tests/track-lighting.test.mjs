import test from 'node:test'
import assert from 'node:assert/strict'
import {course} from '../site/course.mjs'
import {districtBuilder,districts} from '../site/landmarks.mjs'
import {RIVALS} from '../site/rivals.mjs'
import {liveries} from '../site/opponents.mjs'
import {picture} from '../site/quality.mjs'
import {gridPaint, framework, signalStep, stripeStart} from '../site/gantry.mjs'
import {mirrorPose,reflectOnRoad,reflectionSize,streetReflection} from '../site/street-reflection.mjs'

test('track light reflections follow quality, device and the canvas long edge',()=>{
  for(const device of ['desktop','fast','phone','tablet']){
    const limit=(mode,level=0)=>picture(device,mode,level).reflectionSize
    assert.equal(limit('smooth'),0)
    assert.equal(limit('auto',-1),0)
    const mobile=device==='tablet'||device==='phone'
    assert.equal(limit('auto'),mobile?0:384)
    assert.equal(limit('high'),mobile?320:640)
    assert.equal(limit('ultra'),mobile?480:960)
  }
  assert.deepEqual(reflectionSize(3840,2160,640),[640,360])
  assert.deepEqual(reflectionSize(1080,1920,320),[180,320])
  assert.deepEqual(reflectionSize(322,153,384),[322,153])
  assert.equal(reflectionSize(0,720,640),null)
  assert.equal(reflectionSize(1280,720,0),null)
})

class Camera {
  layers={set:n=>{this.layer=n}}
  position={copy(v){Object.assign(this,v)}}
  quaternion={set(x,y,z,w){Object.assign(this,{x,y,z,w})}}
  updateProjectionMatrix(){this.ready=true}
}
const eye={position:{x:31,y:1.9,z:92},quaternion:{x:.1,y:.3,z:-.2,w:Math.sqrt(.86)},
  fov:52,aspect:16/9,near:.08,far:350,zoom:1}

test('the wet camera mirrors height, pitch and roll without rolling the driver or the rear view',()=>{
  const c=new Camera()
  mirrorPose(c,eye)
  assert.deepEqual([c.position.x,c.position.y,c.position.z],[31,-1.9,92])
  const {x,y,z,w}=c.quaternion
  assert.deepEqual([x,y,z,w],[-.1,.3,.2,eye.quaternion.w])
  assert.equal(eye.position.y,1.9)
  assert.equal(eye.quaternion.x,.1)
  assert.ok(c.ready&&c.far<eye.far)
  assert.equal(c.aspect,eye.aspect)
  assert.equal(c.fov,eye.fov)
})

test('the light layer reuses one buffer, restores the renderer and disables sampling between frames',()=>{
  let created=0,released=0,lights=0,main=0,layer,fail=false
  class Buffer{
    constructor(width,height){created++;Object.assign(this,{width,height,texture:{}})}
    dispose(){released++}
  }
  const marked={layers:{enable(n){layer=n}}}
  assert.equal(reflectOnRoad(marked),marked)
  const renderer={
    domElement:{width:1280,height:720},target:'main',alpha:1,
    getRenderTarget(){return this.target},setRenderTarget(t){this.target=t},
    getClearAlpha(){return this.alpha},setClearAlpha(a){this.alpha=a},
    render(world,c){
      if(c===eye){
        main++
        assert.equal(this.target,'main')
        assert.equal(this.alpha,1)
        assert.equal(pixel[0]>0,!!uniforms.streetImage.value)
      }else{
        lights++
        assert.equal(c.layer,layer)
        assert.equal(this.alpha,0)
        assert.equal(pixel[0],0)
        assert.equal(this.target.texture,uniforms.streetImage.value)
        if(fail)throw Error('interrupted')
      }
    }
  }
  const {uniforms,draw,release}=streetReflection(renderer,{},Camera,Buffer)
  const pixel=uniforms.streetPixel.value
  draw(eye,0);draw(eye,640);draw(eye,640)
  assert.deepEqual([created,lights,main,released],[1,2,3,0])
  assert.deepEqual([...pixel],[0,0])
  renderer.domElement={width:720,height:1280}
  fail=true
  assert.throws(()=>draw(eye,640),/interrupted/)
  assert.deepEqual([renderer.target,renderer.alpha,created,released],['main',1,2,1])
  draw(eye,0);release()
  assert.equal(released,2)
  assert.equal(uniforms.streetImage.value,null)
})

test('red lamps rise on the countdown beats and go green exactly on GO, including after a restart',()=>{
  assert.deepEqual([-3,-2.001,-2,-1.01,-1,-.001,0,.01,12,-3].map(signalStep),
    [1,1,2,2,3,3,4,4,4,1])
})

test('the chequered paint clears pole, then starts exactly at every timing line, including the replay freeze',()=>{
  assert.equal(stripeStart(0),3)
  assert.equal(stripeStart(351),3)
  for(const key of ['lake','port','central','crossing']){
    const {L}=course(false,key)
    for(const d of [L-350,L-.1,L,L+1,L*9])assert.equal(stripeStart(d),0)
  }
})

test('four painted slots follow the grid on the loops and the open-ended harbour sprint',()=>{
  for(const key of ['lake','port','central','crossing']){
    const route=course(false,key), slots=[{x:0,back:0},...RIVALS]
    const {positions,colors,indices}=gridPaint(route,RIVALS,liveries)
    assert.equal(positions.length,colors.length)
    assert.ok(indices.every(n=>n>=0&&n<positions.length/3))
    const step=positions.length/slots.length
    for(const [i,slot] of slots.entries()){
      const left=route.sample(2.52-slot.back,.011,slot.x-1.44)
      assert.deepEqual(positions.slice(i*step,i*step+3),[left.x,left.y,left.z])
      assert.ok(Math.abs(slot.x)+1.44<7.92)
    }
  }
})

test('gantry supports stay outside the barriers and the crossbeam clears all three driving views',()=>{
  const {positions,colors,indices}=framework(0x35f7e4)
  assert.equal(positions.length,colors.length)
  assert.ok(positions.every(Number.isFinite))
  assert.ok(indices.every(n=>n>=0&&n<positions.length/3))
  for(let i=0;i<positions.length;i+=3){
    if(positions[i+1]<3.2)assert.ok(Math.abs(positions[i])>=7.92)
  }
})

test('the gantry crane at station zero has a continuous quay under both legs across the lap seam',()=>{
  const decks=[]
  const scenery=districtBuilder({
    key:'port',district:districts('port'),sample:()=>({}),face(){},
    strip(start,end,x,y,right,h){
      if(y===h&&x<=14&&right>=20&&y>=0)decks.push({start,end})
    }
  })
  scenery(0,1.25,0)
  assert.ok(decks.some(d=>d.start<=-6&&d.end>=6))
})
