import test from 'node:test'
import assert from 'node:assert/strict'
import {BodyFeedback, createJets} from '../site/feedback.mjs'
import {rocketGeometry, streakGeometry} from '../site/rocket.mjs'

test('a hard impact rebounds and costs more speed than a glancing scrape', () => {
  for (const side of [-1,1]) {
    const body=new BodyFeedback()
    const light=body.collide(1/90,55,side,side)
    body.reset()
    const heavy=body.collide(1/90,55,10*side,side)
    assert.ok(heavy.speed < light.speed && light.speed<55)
    assert.ok(heavy.strength>light.strength)
    assert.ok(heavy.lateral*side<0)
    for(let i=0;i<90;i++){
      body.step(1/90,30,side,false,false)
      assert.equal(body.collide(1/90,30,side,side).strength,0)
    }
    assert.ok(body.kick<.01 && body.scrape>.4)
    body.step(.5,30,0,false,false)
    assert.ok(body.collide(1/90,30,side,side).strength>0)
  }
})

test('braking, boost and impact feedback settle and reset',()=>{
  const body=new BodyFeedback()
  body.step(.5,50,1,true,false)
  assert.ok(body.pitch>0 && body.roll>0)
  body.step(.5,50,0,false,true)
  assert.ok(body.pitch<0 && body.boost>.9)
  body.collide(1/90,50,9,1)
  body.reset()
  assert.deepEqual(body,new BodyFeedback())
})

test('ignition peaks only at the start of a burn and settles under braking',()=>{
  const body=new BodyFeedback()
  assert.equal(body.ignition,0)
  body.step(.08,50,0,false,true)
  assert.ok(body.ignition>.98)
  body.step(.72,50,0,false,true)
  assert.ok(body.ignition<.005 && body.boost>.99)
  body.step(.2,50,0,true,false)
  assert.equal(body.ignition,0)
  assert.ok(body.boost<.01)
  body.step(.08,50,0,false,true)
  assert.ok(body.ignition>.98)
})

test('rocket geometry spans the rim to the tip and all indices are in bounds',()=>{
  const geometry=(pos,uv,idx)=>({pos,uv,idx})
  const shape=rocketGeometry(geometry)
  const depth=shape.pos.filter((_,i)=>i%3===2)
  assert.equal(Math.min(...depth),0)
  assert.equal(Math.max(...depth),1)
  for(const {pos,uv,idx} of [shape,streakGeometry(geometry,13),streakGeometry(geometry,64)]){
    assert.equal(pos.length/3,uv.length/2)
    assert.ok(pos.every(Number.isFinite))
    assert.ok(idx.every(i=>Number.isInteger(i)&&i>=0&&i<pos.length/3))
  }
})

// Use a minimal scene graph to catch a drifting flame origin or stale mounts
// when switching cars, without requiring a GPU to run the unit tests.
test('all exhausts stay anchored to the active model as plume length changes',()=>{
  class Group {
    children=new Set()
    position={set:(...p)=>{this.xyz=p}}
    rotation={}
    scale={setScalar(value){this.x=this.y=this.z=value}}
    geometry={translate:(...p)=>{this.origin=p}}
    add(o){this.children.add(o);o.parent=this}
    removeFromParent(){this.parent?.children.delete(this)}
  }
  const world=new Group()
  const jets=createJets({quad:()=>new Group(),shader:class {},group:Group,chassis:new Group(),
    world,geo:()=>({}),mesh:Group})
  let previous
  for (const [id,n] of [[0,3],[2,4],[4,1],[0,3]]) {
    const model=new Group()
    model.userData={outlet:[2.086,.277,.47]}
    jets.setCar(id,model)
    if(previous)assert.equal(previous.children.size,0)
    assert.equal(model.children.size,n)
    const anchors=[...model.children].map(m=>m.xyz)
    if(id===4)assert.deepEqual(anchors[0],model.userData.outlet)
    if(id===2)assert.equal(new Set(anchors.map(p=>p[0])).size,2)
    for(const strength of [0,.4,1,.25,0]){
      jets.update(.65,strength)
      for(const [i,m] of [...model.children].entries()){
        assert.deepEqual(m.xyz,anchors[i])
        assert.equal(m.visible,strength>0)
        const [,flame,core,sparks]=m.children
        assert.deepEqual(flame.origin,[0,-.5,0])
        assert.ok(Math.abs(flame.position.z)<.01)
        if(strength>0){
          assert.ok(Number.isFinite(core.scale.z) && core.scale.z>0)
          assert.equal(flame.scale.y,sparks.scale.z)
        }
      }
    }
    const [mount]=model.children
    const [,flame,,embers]=mount.children
    assert.ok(flame.renderOrder>0 && embers.renderOrder>=flame.renderOrder)
    jets.update(1,1,0)
    const length=flame.scale.y
    jets.update(1,1,100)
    assert.ok(flame.scale.y>length)
    assert.ok(embers.visible && [...world.children][0].visible)
    jets.update(1,1,100,0,true)
    assert.ok(!embers.visible && ![...world.children][0].visible)
    previous=model
  }
})
