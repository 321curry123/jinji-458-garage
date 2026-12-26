// In the race the car points down -Z, while the showroom quad's +X points
// forward. Wheel hubs are in the flattened model's -X forward coordinates.
export function axleFootprints(hubs){
  if(hubs?.length!==4)return [[1.16,.83,.12],[-1.50,.81,.15]]
  return [0,2].map(i=>{
    const a=hubs[i],b=hubs[i+1]
    const halfWidth=(a.max.z-a.min.z+b.max.z-b.min.z)/4
    return [-(a.pivot.position.x+b.pivot.position.x)/2,
      Math.abs(a.pivot.position.z-b.pivot.position.z)/2,
      Math.min(.19,Math.max(.095,halfWidth))]
  })
}

export function fitContact(shadow,hubs){
  const {front,rear}=shadow.material.uniforms
  const [a,b]=axleFootprints(hubs)
  front.value.set(...a)
  rear.value.set(...b)
}

export function contactMaterial(vec){
  return {
    transparent:true,depthWrite:false,
    uniforms:{offset:{value:vec()},front:{value:vec()},rear:{value:vec()}},
    vertexShader:`
      varying vec2 ground;
      void main(){
        ground=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform vec3 offset,front,rear;
      varying vec2 ground;
      void main(){
        // Lamp spill can move the penumbra, never the contact points.
        vec2 hull=abs(ground-offset.xy);
        float outer=length(max(hull-vec2(1.61,.57),0.)*vec2(.84,1.05));
        float core=length(max(abs(ground)-vec2(1.66,.63),0.)*vec2(.70,1.));
        float chassis=.43*(1.-smoothstep(.13,1.20,outer))+.49*(1.-smoothstep(.07,.52,core));
        vec3 axle=ground.x>0.?front:rear;
        vec2 q=vec2(ground.x,abs(ground.y))-axle.xy;
        float printDist=length(q/vec2(.27,axle.z+.048));
        float footprint=1.-smoothstep(.38,1.39,printDist);
        float occlusion=1.-smoothstep(.4,2.4,printDist);
        float alpha=1.-(1.-chassis)*(1.-.58*occlusion)*(1.-.99*footprint);
        gl_FragColor=vec4(.004,.007,.015,alpha);
      }`
  }
}
