// Normalised exhaust space: +Z points out of a tailpipe, Z = 0 is the rim.
// All outlets share the same mesh buffers. Only uniforms and scale animate.
export function rocketGeometry(geo) {
  const pos=[], uv=[], idx=[], sides=12, rings=48
  for(let j=0;j<=rings;j++){
    for(let i=0;i<sides;i++){
      const theta=2*Math.PI*i/sides, k=j*sides+i, next=j*sides+(i+1)%sides
      pos.push(Math.cos(theta),Math.sin(theta),j/rings)
      uv.push(i/sides,j/rings)
      if(j<rings)idx.push(k,next,k+sides,k+sides,next,next+sides)
    }
  }
  return geo(pos,uv,idx)
}

// The first expansion and the following compression cells are stationary in
// nozzle space. The smaller ripples and glowing gas travel downstream.
export const flameCore = {
  vertexShader:`
    uniform float phase, seed, flare;
    varying float t, heat, facing;
    void main(){
      t=position.z;
      float a=uv.x*6.2831853;
      float stream=t*27.-phase*32.+seed;
      float cell=cos(33.*t-6.*t*t+.32*sin(phase*9.+seed));
      float wrinkle=sin(stream+3.*a)+.5*sin(1.7*stream-5.*a);
      float expand=smoothstep(0.,.135,t);
      float radius=.036+.029*expand+.012*flare*expand;
      radius*=1.-.24*expand*cell+.14*t*wrinkle;
      radius*=1.-smoothstep(.20,.94+.045*wrinkle,t);
      vec2 offset=vec2(sin(stream*.63),cos(stream*.81))*t*t*.032;
      vec3 local=vec3(position.xy*radius+offset,t);
      vec4 eye=modelViewMatrix*vec4(local,1.);
      vec3 n=normalize(mat3(modelViewMatrix)*vec3(position.xy,0.));
      facing=abs(dot(n,normalize(eye.xyz)));
      heat=.5+.5*cell+.095*wrinkle;
      gl_Position=projectionMatrix*eye;
    }`,
  fragmentShader:`
    varying float t, heat, facing;
    uniform float power;
    void main(){
      float edge=smoothstep(.0,.45,facing);
      vec3 gas=mix(vec3(.12,.52,1.),vec3(1.,.45,.07),smoothstep(.05,.32,t));
      vec3 white=mix(vec3(.58,.95,1.),vec3(1.,.95,.65),smoothstep(.10,.28,t));
      float hot=(.13+.48*edge+.65*heat)*(1.-smoothstep(.25,.8,t));
      vec3 col=mix(gas,white,clamp(hot,0.,1.));
      gl_FragColor=vec4(col,power*(.59+.26*edge)*(1.-smoothstep(.48,.9,t)));
    }`
}

// A soft light envelope around the solid core. Offset only across the jet
// axis, so the origin stays put when the driver turns or changes the camera.
export const flameLight = {
  vertexShader:`
    varying vec2 v;
    void main(){
      v=uv;
      vec3 root=modelViewMatrix[3].xyz, axis=modelViewMatrix[1].xyz;
      vec3 across=cross(root,axis);
      across=length(across)>.00001?normalize(across):normalize(modelViewMatrix[0].xyz);
      vec3 p=root+position.y*axis+position.x*across*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*vec4(p,1.);
    }`,
  fragmentShader:`
    varying vec2 v;
    uniform float phase, power, seed, flare;
    void main(){
      float t=1.-v.y, x=v.x*2.-1.;
      float flow=t*24.-phase*27.+seed;
      float ripple=sin(flow+x*15.)*.55+sin(flow*1.7-x*25.)*.29+sin(flow*3.1+x*52.)*.16;
      x+=.078*t*t*sin(flow*.73);
      float r=abs(x);
      float width=.105+.24*smoothstep(.0,.28,t)+.09*flare;
      width*=1.-.12*cos(33.*t-6.*t*t)+.24*ripple;
      width*=1.-.76*smoothstep(.33,.99,t);
      float flame=(1.-smoothstep(.24,1.,r/width))*(1.-smoothstep(.49,1.,t-.13*ripple));
      float veil=exp(-4.4*r)*(1.-smoothstep(.22,.98,t));
      vec3 color=mix(vec3(.05,.34,1.),vec3(1.,.27,.024),smoothstep(.08,.42,t));
      color=mix(color,vec3(1.,.07,.008),smoothstep(.48,.97,t));
      vec3 radiance=color*(flame*.86+veil*.45);
      radiance+=vec3(.38,.55,.98)*exp(-15.*r)*exp(-6.*t);
      gl_FragColor=vec4(radiance,power*(1.+flare*.3)*(1.-smoothstep(.92,1.,t)));
    }`
}

// A batch of slender quads. Per-particle seeds are deterministic across restarts.
export function streakGeometry(geo,count){
  const pos=[],uv=[],idx=[]
  for(let i=0;i<count;i++){
    const j=4*i
    for(let k=0;k<4;k++)pos.push((i*.618034)%1,(i*.414214+.23)%1,(i*.754878+.42)%1)
    uv.push(-1,0,1,0,-1,1,1,1)
    idx.push(j,j+1,j+2,j+1,j+2,j+3)
  }
  return geo(pos,uv,idx)
}

export const embers={
  vertexShader:`
    uniform float phase,seed,power,flare;
    varying float intensity;
    void main(){
      float age=fract(position.z+phase*(2.1+position.y*2.)+seed);
      float t=age+.09*uv.y;
      float a=position.x*6.2831853+seed;
      float spread=.09+(.15+.34*position.y+flare*.15)*t*t;
      vec3 pt=vec3(vec2(cos(a),sin(a))*spread,t*(.81+.38*position.z));
      pt.y=max(-.18,pt.y-.085*t*t);
      vec4 eye=modelViewMatrix*vec4(pt,1.);
      vec2 dir=normalize((modelViewMatrix*vec4(pt,0.)).xy+vec2(.0001));
      eye.xy+=vec2(-dir.y,dir.x)*uv.x*(.0025+.004*uv.y);
      intensity=power*smoothstep(.13,.35,age)*(1.-smoothstep(.66,1.,age))*(.19+.8*uv.y);
      gl_Position=projectionMatrix*eye;
    }`,
  fragmentShader:`varying float intensity;
    void main(){gl_FragColor=vec4(1.,.54,.15,intensity);}`
}

// Keep the road and the centre of the player's view clear, including in cockpit view.
export const speedLines={
  vertexShader:`
    uniform float phase,pace,flare,power;
    varying float intensity,side;
    void main(){
      side=position.x<.5?-1.:1.;
      float age=fract(position.z+phase*(.88+position.y*.65+pace*.48));
      float r=.5+.72*age+.22*uv.y;
      float y=(fract(position.x*2.)-.5)*2.26;
      vec2 p=vec2(r*side,y*r+.08+uv.x*(.0008+.0022*position.y)*r);
      gl_Position=vec4(p,0.,1.);
      intensity=power*(.16+.25*pace+.38*flare)*smoothstep(.0,.34,age)*(.12+.88*uv.y);
    }`,
  fragmentShader:`varying float intensity,side;
    void main(){gl_FragColor=vec4(side<0.?vec3(1.,.74,.47):vec3(.56,.92,1.),intensity);}`
}
