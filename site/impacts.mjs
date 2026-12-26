// A small pool of transient streaks, tumbling chips and asphalt scuffs in
// world coordinates. No motion is applied to the racing bodies here.
export function createImpacts({world, mesh, geo, shader, phone}) {
  const sparks=phone?16:32, n=sparks+8
  const uv=[],indices=[]
  for(let i=0;i<n;i++){
    const j=i*4, type=i<sparks?0:i<sparks+5?1:2
    uv.push(0,type,1,type,0,type,1,type)
    indices.push(j,j+1,j+2,j+2,j+1,j+3)
  }
  const pool=[]
  let next=0
  function build(){
    const fade={value:1}
    const g=geo(new Float32Array(n*12),uv,indices)
    const mat=new shader({uniforms:{fade},transparent:true,depthWrite:false,side:2,
      vertexShader:`varying vec2 tex;
        void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`uniform float fade; varying vec2 tex;
        void main(){
          vec3 flame=mix(vec3(1.,.29,.045),vec3(1.,.98,.67),tex.x);
          vec3 paint=tex.y<.5?flame:tex.y<1.5?vec3(.29,.33,.39):vec3(.025,.038,.061);
          gl_FragColor=vec4(paint,tex.y>1.5?.65*fade:tex.y>.5?.96:.28+.72*tex.x);
        }`})
    const obj=new mesh(g,mat)
    obj.visible=false;obj.frustumCulled=false;obj.renderOrder=7;world.add(obj)
    return {obj,fade,position:g.attributes.position}
  }
  function emit(hit,sample){
    const batch=pool[next]??=build()
    next=(next+1)%4
    const {x,d,side,end,strength,speed,time}=hit
    const a=sample(d+end*2,.46,x+side*(end ? .59 : 1.03))
    Object.assign(batch,{a,side,strength,speed,time})
    batch.obj.visible=true
  }
  function update(now,reduced){
    for(const b of pool){
      if(!b.obj.visible)continue
      const {a,side,strength,speed,time,position}=b
      const t=Math.max(0,now-time)
      if(reduced||t>=2.2){b.obj.visible=false;continue}
      b.fade.value=1-t/2.2
      const c=Math.cos(a.h),s=Math.sin(a.h)
      function vertex(i,l,h,f){position.setXYZ(i,a.x+l*c+f*s,h,a.z+l*s-f*c)}
      for(let i=0;i<n;i++){
        const j=i*4, k=i*2.39996, r=(i*37%89)/89
        const scuff=i>=sparks+5,chip=i>=sparks
        if(scuff){
          const x=-side*(.05+.12*(i-sparks-5)),end=-(.65+3*strength)*(.5+r)
          vertex(j,x,.033,0);vertex(j+1,x,.033,end)
          vertex(j+2,x+.05,.033,0);vertex(j+3,x+.009,.033,end)
          continue
        }
        const m=.55+strength, life=(.23+.31*r)*(chip?1.45:1)
        if(t>=life||(!chip&&i>sparks*(.35+.7*strength))){
          position.array.fill(0,j*3,j*3+12);continue
        }
        const drift=Math.sin(k)*5*m-side*1.4
        const along=speed*(.23+.57*r)-Math.cos(k)*7
        const lift=chip?1.7:2.9*m
        const y=u=>.028+Math.abs(.46+(lift+2*Math.cos(k))*u-8.4*u*u)*(1-.65*u/life)
        const w=chip ? .073 : .012+.013*strength, u=Math.max(0,t-(chip ? .004 : .022))
        const off=chip?Math.cos(t*29+k)*w:0
        vertex(j,drift*u-w,y(u)-off,along*u);vertex(j+1,drift*t-w,y(t)+w,along*t)
        vertex(j+2,drift*u+w,y(u)+off,along*u);vertex(j+3,drift*t+w,y(t)-w,along*t)
      }
      position.needsUpdate=true
    }
  }
  return {emit,update,reset(){for(const b of pool)b.obj.visible=false}}
}
