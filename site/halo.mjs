// A bright pass and two separable blurs, all well below screen resolution.
// Use the already resolved frame. No depth copies, extra world renders or DOM.
export function haloSize(width,height,budget){
  const scale=Math.min(.5,budget/Math.max(width,height))
  return [Math.max(1,Math.round(width*scale)),Math.max(1,Math.round(height*scale))]
}

export function createHalo(renderer,{Scene,Plane,Mesh,Shader,Target}){
  let a,b
  const scene=new Scene()
  const source={value:null},stride={value:[0,0]},axis={value:[0,0]}
  const base={
    depthTest:false,depthWrite:false,toneMapped:false,
    vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}'
  }
  const isolate=new Shader({...base,uniforms:{source,stride},
    fragmentShader:`
      varying vec2 v;
      uniform vec2 stride;
      uniform sampler2D source;
      vec3 bright(vec2 uv){
        vec3 c=texture2D(source,uv).rgb;
        float peak=max(c.r,max(c.b,c.g));
        float floorLight=min(c.b,min(c.r,c.g));
        // Prefer neon and lamps over road paint or medium grey body panels.
        float light=smoothstep(.72,.99,peak)*(.3+.7*smoothstep(.34,.85,peak-floorLight));
        light+=.52*smoothstep(.83,.99,floorLight);
        return c*c*light;
      }
      void main(){
        vec2 t=stride*.27;
        vec3 sum=bright(v+t)+bright(v-t)+bright(v+vec2(t.x,-t.y))+bright(v+vec2(-t.x,t.y));
        gl_FragColor=vec4((sum+bright(v))*.2,1.);
      }`})
  const blur=new Shader({...base,uniforms:{source,axis},
    fragmentShader:`
      varying vec2 v;
      uniform vec2 axis;
      uniform sampler2D source;
      vec3 pair(float r){
        return texture2D(source,v+axis*r).rgb+texture2D(source,v-axis*r).rgb;
      }
      void main(){
        vec3 sum=.16*texture2D(source,v).rgb+.228*pair(1.39)+.123*pair(3.35)+.052*pair(5.39)+.017*pair(8.3);
        gl_FragColor=vec4(sum,1.);
      }`})
  const screen=new Mesh(new Plane(2,2),isolate)
  screen.frustumCulled=false
  scene.add(screen)
  function release(){
    a?.dispose()
    b?.dispose()
    a=b=source.value=null
  }
  function draw(camera,frame,budget){
    if(!budget || !Target){if(a)release();return null}
    const [w,h]=haloSize(frame.image.width,frame.image.height,budget)
    if(a?.width!==w || a.height!==h){
      release()
      const options={depthBuffer:false,stencilBuffer:false}
      a=new Target(w,h,options)
      b=new Target(w,h,options)
      stride.value[0]=1/w
      stride.value[1]=1/h
    }
    const previous=renderer.getRenderTarget()
    const radius=Math.max(.83,Math.max(w,h)/480)
    function pass(mat,src,dest,x,y){
      screen.material=mat
      source.value=src
      axis.value[0]=x
      axis.value[1]=y
      renderer.setRenderTarget(dest)
      renderer.render(scene,camera)
    }
    try{
      pass(isolate,frame,a,0,0)
      pass(blur,a.texture,b,radius/w,0)
      pass(blur,b.texture,a,0,radius/h)
      return a.texture
    }finally{
      renderer.setRenderTarget(previous)
    }
  }
  return {draw,release}
}
