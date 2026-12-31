import {heading} from './traffic.mjs?v=78'

// Four positions and directions in the road's world XZ plane. This also
// works during replay and for a car just across the timing line.
export function locateLights(lights, player, braking, boost, field, route, distance, traffic) {
  const beams=lights.beams.value, rear=lights.rearLight.value
  function put(i,p,yaw,brake,power){
    const j=i*4
    beams[j]=p.x
    beams[j+1]=p.z
    beams[j+2]=Math.sin(yaw)
    beams[j+3]=-Math.cos(yaw)
    rear[i]=brake?1:-Math.min(1,Math.max(0,power||0))
  }
  put(0,player.position,-player.rotation.y,braking,boost)
  let n=1
  if(traffic && field)for(const car of field){
    const gap=car.d-distance
    if(car.finished || Math.abs(gap-Math.round(gap/route.L)*route.L)>105)continue
    const p=route.sample(car.d,0,car.x)
    put(n++,p,p.h+(car.dir ? car.turn+(car.dir<0?Math.PI:0) : heading(car)),car.braking,+car.boosting)
    if(n===4)break
  }
  lights.beamCount.value=n
}

export const pools=`
 uniform vec4 beams[4],rearLight;
 uniform int beamCount;
 uniform vec3 playerLamp;
 // The twin low beams have a short near-field cutoff, broad spill and a
 // brighter core. Brake and exhaust light follow the rear of each vehicle.
 vec3 carLight(vec3 surface,float ripple){
   vec3 lightPool=vec3(0.);
   for(int i=0;i<4;i++){
     if(i>=beamCount)break;
     vec4 car=beams[i];
     vec2 delta=surface.xz-car.xy;
     float z=dot(delta,car.zw);
     float x=abs(dot(delta,vec2(-car.w,car.z)));
     if(z>1.8 && z<46. && x<11.){
       float near=smoothstep(1.85,4.2,z);
       float reach=1.-smoothstep(11.,46.,z);
       float spread=.54+.128*z;
       float axis=(x-.71-.018*z)/spread;
       float core=1./(1.+axis*axis*axis*axis);
       float fringe=1.-smoothstep(1.1,2.45,x/spread);
       float height=1.-smoothstep(.46,1.15+z*.036,surface.y);
       float power=near*reach*height*(.69*core+.31*fringe);
       lightPool+=(i==0?playerLamp*.32:vec3(.68,.84,1.)*.123)*power;
     }
     if(z< -1.68 && z> -11. && x<3.2 && surface.y<1.45){
       float t=-z-1.68;
       float side=(x-.71+ripple*.22)/(.29+.125*t);
       float tail=smoothstep(.0,.77,t)*(1.-smoothstep(.82,8.,t));
       tail*=(1.-smoothstep(.38,1.45,surface.y))/(1.+side*side);
       float brake=max(rearLight[i],0.);
       lightPool+=vec3(.95,.052,.016)*tail*(.092+.34*brake);
       float jet=max(0.,-rearLight[i]);
       lightPool+=vec3(.045,.51,1.)*jet*.146*smoothstep(.04,.74,t)*(1.-smoothstep(.84,6.5,t))/(1.+x*x*2.5);
     }
   }
   return min(lightPool,vec3(.42,.45,.49));
 }
`

// Only the flattened race copies get this layer. It is invisible as a
// separate pass to the driver's camera, mirror and showroom.
const casterLayer=3
export function markCasters(car){
  car.traverse(part=>{
    if(part.isMesh && part.material?.userData?.raceHull)part.layers.enable(casterLayer)
  })
}

export const shadeGLSL=`
 uniform mat4 lightMatrix;
 uniform sampler2D shadowMask;
 uniform float shadowTexel;
 float chassisShade(vec3 point){
   if(shadowTexel==0.)return 0.;
   vec2 uv=(lightMatrix*vec4(point,1.)).xy*.5+.5;
   float edge=max(abs(uv.x-.5),abs(uv.y-.5));
   if(edge>=.5)return 0.;
   vec2 t=vec2(shadowTexel*.98,0.);
   float sum=texture2D(shadowMask,uv).a*2.;
   sum+=texture2D(shadowMask,uv+t.xy).a+texture2D(shadowMask,uv-t.xy).a;
   sum+=texture2D(shadowMask,uv+t.yx).a+texture2D(shadowMask,uv-t.yx).a;
   return sum*(1.-smoothstep(.36,.49,edge))/6.;
 }
`

// A single local orthographic silhouette, projected onto the flat circuit.
// The car meshes provide the actual rotating silhouette. Glass, lamps,
// tracks, sprites, distant scenery and cabin internals never enter this pass.
export function createNightLights(renderer,world,sun,Target,Shader){
  const lens=sun.shadow.camera.clone()
  lens.layers.set(casterLayer)
  lens.up.set(0,0,-1)
  Object.assign(lens,{left:-23,right:23,bottom:-23,top:23,near:.1,far:135})
  lens.updateProjectionMatrix()
  const body=new Shader({
    depthWrite:false,depthTest:false,side:2,toneMapped:false,
    vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'void main(){gl_FragColor=vec4(1.);}'
  })
  const uniforms={
    playerLamp:{value:new Float32Array([1,1,1])},beams:{value:new Float32Array(16)},rearLight:{value:new Float32Array(4)},beamCount:{value:0},
    lightMatrix:{value:lens.projectionMatrix.clone()},shadowMask:{value:null},shadowTexel:{value:0}
  }
  let mask
  function release(){
    mask?.dispose()
    mask=null
    uniforms.shadowMask.value=null
    uniforms.shadowTexel.value=0
  }
  function cast(config,player,shade){
    const size=config.shadowSize
    if(!size){if(mask)release();return}
    if(mask?.width!==size){
      release()
      mask=new Target(size,size,{depthBuffer:false,stencilBuffer:false})
      uniforms.shadowMask.value=mask.texture
      uniforms.shadowTexel.value=1/size
    }
    const {x,z}=player.position
    const dir=sun.position
    // Under a tunnel the key comes from the ceiling strips, not the moon.
    const scale=3.6*(1-.78*shade)
    lens.position.set(x+dir.x*scale,28,z+dir.z*scale)
    lens.lookAt(x,0,z)
    lens.updateMatrixWorld()
    uniforms.lightMatrix.value.multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse)
    const lastTarget=renderer.getRenderTarget(),alpha=renderer.getClearAlpha(),override=world.overrideMaterial
    try{
      renderer.setRenderTarget(mask)
      renderer.setClearAlpha(0)
      world.overrideMaterial=body
      renderer.render(world,lens)
    }finally{
      world.overrideMaterial=override
      renderer.setClearAlpha(alpha)
      renderer.setRenderTarget(lastTarget)
    }
  }
  return {uniforms,cast,release}
}
