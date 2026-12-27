import {createBrakeLights} from './brake-lights.mjs?v=73'
import {createRollingWheels} from './rolling.mjs?v=61'
import {fitContact} from './contact-shadow.mjs?v=61'
import {heading} from './traffic.mjs?v=78'
import {formatTime} from './session.mjs?v=67'

export const liveries={ai1:'#ffad24',ai2:'#539dff',ai3:'#ef69ff',player:'#45ffe2'}

export function resultRows(order,length){
  return order.map((car,index)=>({
    id:car.id,rank:index+1,name:car.id==='player'?'你':car.name,
    time:car.finished?formatTime(car.finishTime):'还剩 '+Math.max(1,Math.ceil(length-car.progress))+' m'
  }))
}

// Clone the flat 458 before the player's wheel rig reparents its meshes.
// The stock body shader uses an atlas mask. Override only its paint uniform.
function paintCar(model,color,vec){
  const paint={value:vec(...color.slice(1).match(/../g).map(hex=>parseInt(hex,16)/255))}
  const materials=new Map()
  for(const part of model.children){
    const source=part.material
    if(source.uniforms?.power){
      part.material=source.clone()
    }else if(source.name.endsWith('_ext')){
      if(!materials.has(source)){
        const coat=source.clone()
        coat.customProgramCacheKey=source.customProgramCacheKey
        coat.onBeforeCompile=(shader,renderer)=>{
          source.onBeforeCompile(shader,renderer)
          shader.uniforms.driverColor=paint
        }
        materials.set(source,coat)
      }
      part.material=materials.get(source)
    }
  }
}

export function createOpponents({world,car,shadow,group,mesh,plane,vec,quad,shader,geo,grain}){
  const template=car.clone()
  const rigs=new Map()
  function build(id){
    const chassis=new group(),model=template.clone(),shade=shadow.clone()
    paintCar(model,liveries[id],vec)
    model.rotation.y=-Math.PI/2
    shade.rotation.z=Math.PI/2
    chassis.add(model,shade)
    const brakes=createBrakeLights({quad,shader,geo,mesh,chassis,grain})
    const wheels=createRollingWheels({group,mesh,vec,plane})
    brakes.setCar(0,model)
    return {chassis,brakes,wheels,model,shade,origin:0}
  }
  return {
    reset(cars){
      for(const {id,progress} of cars){
        if(!rigs.has(id))rigs.set(id,build(id))
        const rig=rigs.get(id)
        rig.origin=progress
        const {chassis,brakes,wheels,model}=rig
        brakes.reset()
        const hubs=wheels.setCar(0,model)
        if(rig.shade.material?.uniforms?.front)fitContact(rig.shade,hubs)
        wheels.update(0,0,0,false)
        if(!chassis.parent)world.add(chassis)
      }
    },
    update(cars,route,station,dt,camera,parkedX=null){
      for(const car of cars){
        const {chassis,brakes,wheels,origin}=rigs.get(car.id)
        const gap=Math.abs(car.d-station)%route.L
        const separation=Math.min(gap,route.L-gap)
        // Finished cars no longer collide. Only the parked driver's view
        // needs to hide a live rival passing through its stationary 458.
        const overlap=parkedX!=null && separation<4.8 && Math.abs(car.x-parkedX)<2.2
        chassis.visible=!car.finished && !overlap && separation<340
        if(!chassis.visible)continue
        const a=route.sample(car.d,0,car.x)
        // A close chase view must not put a roof or rear window across the camera.
        if(camera && Math.abs(camera.y)<2.8 && (camera.x-a.x)**2+(camera.z-a.z)**2<3.6**2){
          chassis.visible=false
          continue
        }
        chassis.position.set(a.x,0,a.z)
        chassis.rotation.y=-a.h-heading(car)
        wheels.update(car.progress-origin,car.steer,car.slip,false)
        brakes.update(dt,car.braking)
      }
    },
    // createRace lives for the whole page. Keep a bounded pool of three rigs.
    detach(){
      for(const {chassis} of rigs.values())chassis.removeFromParent()
    }
  }
}
