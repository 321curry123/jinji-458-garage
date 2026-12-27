// Measured in driver-model space (+X rear, +Y up, Z lateral). The 458
// and Huracán have recessed centre lenses. The FD's strip sits behind
// the curved smoked panel between the two pairs of circular lamps.
const profiles = {
  0: {centre:[2.165,.907,.183,.009,.001], lamps:[2.075,.831,.773]},
  1: {centre:[2.281,.895,.172,.006,.001], lamps:[2.155,.806,.726]},
  2: {centre:[2.233,.841,.237,.007,.001], lamps:[2.162,.769,.610]},
  3: {centre:[1.792,1.408,.249,.032,.0035], lamps:[2.221,1.08,.604]},
  4: {centre:[2.059,.785,.161,.007,.004], lamps:[2.014,.722,.526]}
}

// The stop strip follows the curved rear fascia. Filter the emitter row
// to line coverage when it becomes smaller than a pixel in far chase view.
const stopStrip = {
  vertexShader:`
    uniform float halfWidth,curve,drop;
    varying vec2 local;
    void main(){
      local=position.xy;
      float bend=pow(min(abs(local.x)/halfWidth,1.),2.);
      vec3 surface=vec3(local.x,local.y-drop*bend,-curve*bend);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(surface,1.);
    }`,
  fragmentShader:`
    uniform float halfWidth,pressure;
    varying vec2 local;
    void main(){
      vec2 edge=vec2(max(0.,abs(local.x)-halfWidth),local.y);
      float r=length(edge);
      float aa=max(.0005,fwidth(local.y)*.5);
      float line=(1.-smoothstep(.006-aa,.006+aa,r))*min(1.,.006/aa);
      float leds=1.+.14*cos(local.x*405.)*(1.-smoothstep(.002,.013,fwidth(local.x)));
      vec3 ruby=vec3(.20,.008,.026);
      vec3 hot=vec3(1.,.67,.39)*leds;
      float glow=pressure*exp(-length(edge*vec2(15.,29.)))*(1.-smoothstep(.06,.136,r));
      vec3 colour=mix(vec3(1.,.032,.018),mix(ruby,hot,pressure),line);
      gl_FragColor=vec4(colour,max(line,glow*.85));
    }`
}

// One receiver for both lamps. The strongest reflection is where the
// eye-to-mirrored-lamp ray meets the road. It slides with the camera
// through a drift and stays on the asphalt while the suspension pitches.
const wetReflection = {
  vertexShader:`
    varying vec2 road,world;
    varying vec3 leftLamp,rightLamp,bodyPatch;
    uniform float spacing,height;
    vec3 projectLamp(float x,vec2 eye){
      vec2 lamp=vec2(x,0.);
      vec2 delta=eye-lamp;
      float dist=max(.01,length(delta));
      vec2 dir=delta/dist;
      vec2 p=road-lamp;
      float peak=dist*height/(height+max(cameraPosition.y,.2));
      return vec3(dot(p,vec2(dir.y,-dir.x)),dot(p,dir),peak);
    }
    void main(){
      vec4 pos=modelMatrix*vec4(position,1.);
      vec3 view=cameraPosition-modelMatrix[3].xyz;
      road=vec2(position.x,2.-position.y);
      vec2 eye=vec2(dot(view,modelMatrix[0].xyz),2.-dot(view,modelMatrix[1].xyz));
      leftLamp=projectLamp(-spacing,eye);
      rightLamp=projectLamp(spacing,eye);
      // Approximate the painted bumper as a band below the lights. The
      // mirror point moves with the chase camera, including during drifts.
      float ratio=.56*height/(.56*height+max(cameraPosition.y,.2));
      bodyPatch=vec3(road-eye*ratio,1.-ratio);
      world=pos.xz;
      gl_Position=projectionMatrix*viewMatrix*pos;
    }`,
  fragmentShader:`
    varying vec2 road,world;
    varying vec3 leftLamp,rightLamp,bodyPatch;
    uniform vec3 paint;
    uniform float pressure;
    #ifdef ROAD_GRAIN
      uniform sampler2D grain;
    #endif
    vec2 reflection(vec3 lamp,float waviness){
      float lateral=lamp.x+waviness;
      float along=lamp.y;
      float width=.105+.081*max(along,0.);
      vec2 q=vec2(lateral/width,(along-lamp.z)*.84);
      float streak=exp(-dot(q,q));
      float spill=exp(-3.*lateral*lateral-1.4*along*along);
      return vec2(streak,spill)*smoothstep(-.35,.24,along);
    }
    void main(){
      vec2 grainNoise=vec2(0.);
      #ifdef ROAD_GRAIN
        grainNoise=texture2D(grain,world*vec2(.105,.088)).rb-.5;
      #endif
      float roughness=.13*grainNoise.y;
      vec2 light=reflection(leftLamp,roughness)+reflection(rightLamp,roughness);
      float fade=(1.-smoothstep(3.,4.5,road.y))*(1.-smoothstep(2.4,3.5,abs(road.x)));
      // Break the reflection up with the same grain already sampled for
      // the lamps. Leave a dark gap below the tyres and exhaust.
      vec2 patchUV=(bodyPatch.xy+vec2(roughness,.18*grainNoise.x))/bodyPatch.z;
      float edge=abs(patchUV.x);
      float bumper=(1.-smoothstep(.73,1.22,edge))*exp(-1.45*patchUV.y*patchUV.y);
      bumper*=smoothstep(.04,.49,road.y)*(.52+.48*smoothstep(.17,.61,edge));
      vec3 lamps=light.x*vec3(.82,.063,.037)+light.y*vec3(.32,.013,.026);
      vec3 c=lamps*(.45+.63*pressure)+paint*bumper*.24;
      gl_FragColor=vec4(c,fade*clamp(.82+.62*grainNoise.x,0.,1.));
    }`
}

export function createBrakeLights({quad,shader,geo,mesh,chassis,grain}) {
  const pressure={value:0},spacing={value:0},height={value:0}
  const paint={value:null}
  const halfWidth={value:0},curve={value:0},drop={value:0}
  const options={transparent:true,depthWrite:false,toneMapped:false}
  const floor=quad(7,5,new shader({...options,...wetReflection,blending:2,
    defines:grain?{ROAD_GRAIN:1}:{},
    uniforms:{pressure,spacing,height,grain,paint}}))
  floor.rotation.x=-Math.PI/2
  floor.renderOrder=3
  chassis.add(floor)

  const pos=[],uv=[],index=[]
  for(let i=0;i<=24;i++){
    const x=(i-12)/32
    pos.push(x,-.14,0,x,.14,0)
    uv.push(i/24,0,i/24,1)
    if(i){const j=i*2;index.push(j-2,j,j-1,j-1,j,j+1)}
  }
  const strip=new mesh(geo(pos,uv,index),new shader({...options,...stopStrip,
    uniforms:{pressure,halfWidth,curve,drop}}))
  strip.rotation.y=Math.PI/2
  strip.renderOrder=7

  let optics=[]
  function apply(level){
    pressure.value=level
    for(const lens of optics)lens.value=.83+2.27*level
  }
  return {
    setCar(id,model,colour=[0,0,0]){
      apply(0)
      paint.value=colour
      // Only the race model owns these cloned guide and bloom uniforms.
      optics=model.children.map(m=>m.material?.uniforms?.power).filter(Boolean)
      const {centre:[x,y,w,c,d],lamps:[z,h,s]}=profiles[id]
      strip.position.set(x,y,0)
      halfWidth.value=w;curve.value=c;drop.value=d
      model.add(strip)
      floor.position.set(0,.021,z+2)
      spacing.value=s;height.value=h
      apply(0)
    },
    reset(){apply(0)},
    update(dt,braking){
      const target=braking?1:0
      if(target===pressure.value)return
      const residual=(pressure.value-target)*Math.exp(-dt*(braking?87:28))
      apply(Math.abs(residual)<.001?target:target+residual)
    }
  }
}
