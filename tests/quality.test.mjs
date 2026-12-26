import test from 'node:test'
import assert from 'node:assert/strict'
import {deviceClass,modes,picture,renderScale,ResolutionGovernor} from '../site/quality.mjs'
import {exposureTravel} from '../site/avenue.mjs'
import {clarityPass} from '../site/clarity.mjs'

test('a touchscreen laptop with a mouse keeps its desktop pixel budget',()=>{
  const laptop={cores:16,memory:16,shortSide:1080,maxTouchPoints:20,coarse:false}
  assert.equal(deviceClass(laptop),'fast')
  assert.equal(deviceClass({...laptop,memory:undefined}),'desktop')
  assert.equal(deviceClass({...laptop,shortSide:390,coarse:true}),'phone')
  assert.equal(deviceClass({...laptop,shortSide:820,mobile:true}),'tablet')
  assert.equal(deviceClass({...laptop,coarse:true}),'tablet')
})

test('4K auto starts at 1440p on a fast PC and normal desktops can draw native 1080p',()=>{
  assert.equal(renderScale('fast','auto',1920,1080,2),4/3)
  assert.equal(renderScale('fast','auto',3840,2160,1),2/3)
  assert.equal(renderScale('desktop','auto',1920,1080,1),1)
  assert.equal(renderScale('fast','ultra',1920,1080,2),2)
  assert.equal(renderScale('phone','auto',844,390,3),1.6)
  assert.equal(renderScale('phone','high',844,390,3),2)
  assert.equal(renderScale('tablet','auto',1180,820,2),Math.sqrt(2400000/(1180*820)))
  assert.equal(renderScale('fast','ultra',10000,200,1,0,4096),.4096)
})

test('manual modes keep stable budgets across load changes and screen rotation',()=>{
  for(const device of ['phone','tablet','desktop','fast']){
    for(const [w,h,dpr] of [[568,320,1],[844,390,3],[2560,1440,1],[1920,1080,2]]) {
      const scales=modes.map(mode=>renderScale(device,mode,w,h,dpr))
      const [auto,smooth,high,ultra]=scales
      assert.ok(smooth>0 && smooth<=auto && auto<=high && high<=ultra)
      assert.ok(renderScale(device,'auto',w,h,dpr,-3)<auto)
      assert.ok(renderScale(device,'auto',w,h,dpr,2)<=high)
      for(const mode of modes.slice(1)){
        assert.equal(renderScale(device,mode,h,w,dpr,-3),renderScale(device,mode,w,h,dpr,2))
      }
    }
  }
  assert.equal(renderScale('desktop','unknown',1280,720,2),renderScale('desktop','auto',1280,720,2))
})

function run(g,ms,count){
  let changed=0
  for(let i=0;i<count;i++) if(g.sample(ms))changed++
  return changed
}

test('hitches, background tabs and restarting a short sample window do not reduce quality',()=>{
  const g=new ResolutionGovernor()
  run(g,16,18)
  g.sample(105)
  run(g,16,40)
  assert.equal(g.level,0)
  run(g,40,23)
  g.sample(1200)
  run(g,40,23)
  g.resetWindow()
  run(g,40,23)
  assert.equal(g.level,0)
})

test('auto mode steps down under sustained load and recovers slowly with hysteresis',()=>{
  const g=new ResolutionGovernor()
  assert.equal(run(g,25,40),1)
  assert.equal(g.level,-1)
  assert.equal(run(g,40,55),0)
  assert.equal(run(g,40,25),1)
  assert.equal(g.level,-3)
  assert.equal(run(g,40,305),0) // 2.2s cooldown and ten whole windows at the floor
  assert.equal(run(g,16,251),0)
  assert.equal(run(g,16,1),1)
  assert.equal(g.level,-2)
  assert.equal(run(g,16,2100),4)
  assert.equal(g.level,2)
  assert.equal(run(g,19,500),0)
})

test('native displays ignore invisible upgrades and immediately respond to a slow interval',()=>{
  const g=new ResolutionGovernor()
  for(let i=0;i<650;i++)assert.equal(g.sample(16,0),false)
  assert.equal(g.level,0)
  g.resetWindow()
  for(let i=0;i<40;i++)g.sample(25,0)
  assert.equal(g.level,-1)
})

test('smooth mode drops sharpening and mirror MSAA, high presets increase mirror detail',()=>{
  for(const device of ['phone','tablet','desktop','fast']){
    const [auto,low,hd,ultra]=modes.map(mode=>picture(device,mode,0))
    assert.deepEqual(picture(device,'auto',-1),low)
    assert.equal(low.sharpen,0)
    assert.equal(low.samples,0)
    assert.ok(hd.samples>0 && hd.sharpen>0 && ultra.samples>=hd.samples)
    assert.ok(low.width<auto.width && auto.width<hd.width && hd.width<=ultra.width)
    for(const p of [low,auto,hd,ultra])assert.ok(Math.abs(p.width/p.height-4.5)<.05)
  }
})

test('trees use a short speed-dependent shutter that can be fully disabled',()=>{
  assert.ok(Math.abs(exposureTravel(40,false)-.35)<1e-6)
  assert.ok(exposureTravel(115,false)<.7)
  assert.equal(exposureTravel(115,true),0)
})

function testPass(msaa) {
  const images=[],frames=[]
  class Texture {
    constructor(image){this.image=image}
    dispose(){this.freed=true}
  }
  class Mesh {
    constructor(geometry,material){this.material=material}
  }
  const types={
    Scene:class {add(item){this.item=item}},
    Mesh, Texture, Plane:class {},
    Shader:class {constructor(opts){Object.assign(this,opts)}}
  }
  const renderer={
    domElement:{width:1200,height:600},
    getContext:()=>({getContextAttributes:()=>({antialias:msaa}),getParameter:()=>msaa?4:0,isContextLost:()=>false}),
    copyFramebufferToTexture(image){images.push(image)},
    render(scene){frames.push(scene.item.material)}
  }
  const pass=clarityPass(renderer,types)
  return {draw:amount=>pass.draw({},amount),canvas:renderer.domElement,images,frames}
}

test('one resolve texture per surface size, released on resize and economy mode',()=>{
  const {draw,canvas,images,frames}=testPass(true)
  draw(0)
  assert.equal(images.length,0)
  draw(.38)
  draw(.58)
  assert.equal(images[0],images[1])
  assert.equal(frames[0].defines.AA_FALLBACK,0)
  assert.equal(frames[0].uniforms.amount.value,.58)
  canvas.width=1500
  draw(.58)
  assert.equal(images[0].freed,true)
  assert.notEqual(images[0],images[2])
  assert.equal(images[2].image.width,1500)
  draw(0)
  assert.equal(images[2].freed,true)
  assert.equal(images.length,3)
})

test('without hardware MSAA the edge filter stays active even when sharpening is disabled',()=>{
  const {draw,frames}=testPass(false)
  draw(0)
  assert.equal(frames[0].defines.AA_FALLBACK,1)
  assert.equal(frames[0].uniforms.amount.value,0)
})
