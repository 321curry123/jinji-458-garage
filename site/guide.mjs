import {bypass} from './challenges.mjs?v=107'

// A visual aid only. This module has no access to gas, brake or steering.
// At each station, walk backward from the next corner to solve the maximum
// approach speed for a comfortable stop. Include the previous lap at the seam.
const clamp=(x,l,h)=>Math.max(l,Math.min(h,x))
const smooth=x=>x*x*(3-2*x)
export const guideModes=['关闭','仅刹车','完整路线']

export function linePlan(route,tune,events){
  const {L,sample}=route
  const N=Math.round(L/4),step=L/N
  const speed=new Float32Array(N),lane=new Float32Array(N)
  for(let i=0;i<N;i++){
    const d=i*step,k=sample(d).k
    speed[i]=Math.min(160,Math.sqrt(16*tune.grip/100/Math.max(.00001,Math.abs(k))))
    // Set up wide, tighten through the apex. Interpolate smoothly into a
    // collection gate or around a barricade, accounting for the car's width.
    const ahead=sample(d+68).k
    const apex=clamp(k*315,-2.65,2.65)
    let x=apex-clamp(ahead*190,-1.85,1.85)*(1-Math.abs(apex)/2.65)
    const near=events.find(e=>Math.abs(e.d-d)<64)
    if(near){
      let target=near.kind==='block'?bypass(near,sample):near.x
      // Allow 2 m for the rear to swing out. Approach from the outside of
      // the bend (even on a mirrored lap), then sweep through the opening.
      if(near.kind==='slide'){
        const turn=Math.sign(sample(near.d).k)
        target-=turn*2*smooth(clamp((near.d-d+8)/22,0,1))
      }
      x+=(target-x)*smooth(1-Math.abs(near.d-d)/64)
    }
    lane[i]=x
  }
  const brake=14.6*tune.brake/100
  for(let j=2*N-1;j>=0;j--){
    const i=j%N
    speed[i]=Math.min(speed[i],Math.sqrt(speed[(i+1)%N]**2+2*brake*step))
  }
  // Smooth the path through inflection points without moving the gate aims.
  const points=[]
  for(let i=0;i<=N;i++){
    let x=0
    for(let t=-6;t<=6;t++)x+=lane[(i+t+N)%N]*(7-Math.abs(t))/49
    points.push({d:i*step,x,speed:speed[(i+5)%N]})
  }
  return points
}

export function buildGuide({route,mesh,geo,shader,trackGroup,Attr}){
  const n=Math.round(route.L/4)
  const pos=[],uv=[],idx=[]
  for(let i=0;i<=n;i++){
    for(const side of [-1,1]){pos.push(0,.018,0);uv.push(side,route.L*i/n)}
    if(i){const j=i*2;idx.push(j-2,j-1,j,j,j-1,j+1)}
  }
  const geometry=geo(pos,uv,idx)
  const limit=new Attr(new Float32Array((n+1)*2),1)
  geometry.setAttribute('limit',limit)
  const uniforms={velocity:{value:0},station:{value:0},lengthM:{value:route.L},full:{value:0}}
  const line=new mesh(geometry,new shader({side:2,uniforms,transparent:true,depthWrite:false,
    vertexShader:`
     attribute float limit;
     varying vec2 st;
     varying float target;
     void main(){
       st=uv;
       target=limit;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,
    fragmentShader:`
     varying vec2 st;
     varying float target;
     uniform float velocity,station,lengthM,full;
     void main(){
       float d=mod(st.y-station+lengthM,lengthM);
       float fade=smoothstep(2.,12.,d)*(1.-smoothstep(88.,154.,d));
       float delta=velocity-target;
       float warn=smoothstep(-4.,.5,delta);
       float strength=max(.48*full,warn)*fade;
       if(strength<.01)discard;
       vec3 c=mix(vec3(.12,.93,.93),vec3(1.,.74,.14),warn);
       c=mix(c,vec3(1.,.115,.064),smoothstep(-.3,4.8,delta));
       float row=abs(mod(st.y+abs(st.x)*1.34,8.)-4.);
       float aa=clamp(fwidth(st.y)*.5,.06,.8);
       float dash=1.-smoothstep(.9-aa,.9+aa,row);
       float edge=1.-smoothstep(.81,1.,abs(st.x));
       gl_FragColor=vec4(c,strength*edge*(.11+.76*dash));
     }`
  }))
  line.renderOrder=1
  trackGroup.add(line)
  function place(tune,events){
    const p=geometry.attributes.position
    const points=linePlan(route,tune,events)
    for(const [i,v] of points.entries()){
      for(const side of [0,1]){
        const a=route.sample(v.d,.018,v.x+(side-.5)*1.16)
        p.setXYZ(i*2+side,a.x,a.y,a.z)
        limit.setX(i*2+side,v.speed)
      }
    }
    p.needsUpdate=limit.needsUpdate=true
    geometry.computeBoundingSphere()
  }
  function update(dist,velocity,mode){
    line.visible=mode>0
    uniforms.station.value=dist
    uniforms.velocity.value=velocity
    uniforms.full.value=+(mode===2)
  }
  return {place,update}
}
