// One atlas, two rows of trees and a low planting strip. Each group of
// roadside meshes has its own bounds for frustum culling around the lake.
export async function loadCanopy(Texture,anisotropy){
 const image=new Image()
 image.src=new URL('./trees.png',import.meta.url).href
 await image.decode()
 const trees=new Texture(image)
 trees.anisotropy=Math.min(anisotropy,4)
 return trees
}
export function plantAvenue({L,sample,drift,phone,wind,trackGroup,geo,mesh,shader,trees,Attr,clear}){
 let seed=67
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const leaves=new shader({
   uniforms:{trees:{value:trees},wind},side:2,alphaToCoverage:true,
   vertexShader:`
   uniform float wind;
   attribute vec3 tint;
   varying vec3 light;
   varying vec2 st;
   varying float depth;
   void main(){
     vec3 v=position;
     float h=smoothstep(2.,10.,v.y);
     float wave=sin(wind*.86+position.x*.19+position.z*.32);
     v.x+=h*.076*wave;
     v.z+=h*.05*sin(wind+position.z*.13);
     vec4 eye=modelViewMatrix*vec4(v,1.);
     depth=-eye.z;
     light=tint;
     st=uv;
     gl_Position=projectionMatrix*eye;
   }`,
   fragmentShader:`
   uniform sampler2D trees;
   varying vec3 light;
   varying vec2 st;
   varying float depth;
   void main(){
     vec4 leaf=texture2D(trees,st);
     float opacity=smoothstep(.22,.66,leaf.a);
     if(opacity<.03)discard;
     vec3 shade=leaf.rgb*light+vec3(.012,.032,.059);
     float haze=smoothstep(28.,202.,depth);
     gl_FragColor=vec4(mix(shade,vec3(.156,.214,.259),haze),opacity*(1.-smoothstep(195.,325.,depth)));
   }`
 })
 const patches=Math.ceil(L/105)
 for(let j=0;j<patches;j++){
   const vs=[],us=[],ind=[],light=[]
   function tree(d,lane,h,width,gold,angle,lit,flip){
     const root=sample(d,0,lane)
     const dx=Math.cos(root.h+angle)*width,dz=Math.sin(root.h+angle)*width,n=vs.length/3
     const u0=gold?.555:.002,u1=gold?.998:.546,trunk=gold?.765:.255
     for(const side of [-1,1]){
       const u=side*flip<0?u0:u1,off=(u-trunk)*flip/(u1-u0)
       for(const top of [false,true]){
         vs.push(root.x+off*dx,top?h:-.19,root.z+off*dz)
         us.push(u,top?.999:.002)
         // Alternating warm street light and cooler blue ambient fill.
         const amber=lit*(top?.73:1.12)
         light.push(.21+.61*amber,.29+.45*amber,.42+.22*amber)
       }
     }
     ind.push(n,n+1,n+2,n+2,n+1,n+3)
   }
   const m=drift?6:12
   for(let i=0;i<m;i++){
     const d=(j+(i+rand()*.53)/m)*L/patches
     if(clear(d))continue
     const gold=rand()<.28+.24*Math.sin(d*.015)
     const h=6.5+rand()*4.8,w=h*(gold?.78:1.12)*(.89+rand()*.21)
     const lit=.57+rand()*.5,flip=rand()<.5?1:-1
     const lane=drift?-10.7:-12-rand()*2
     tree(d,lane,h,w,gold,.12+rand()*.44,lit,flip)
     tree(d,lane,h*.944,w*.87,gold,1.91,lit*.65,-flip)
     if(!drift){
       if(!phone||i%2===0)tree(d+1.6,-20-rand()*6,9+rand()*5,12+rand()*6,false,.5,.14,-flip)
       for(let k=0;k<3;k++){
         const pos=d+k*2.7
         tree(pos,-10.1-rand()*.65,.93+rand()*1.1,3.3+rand()*2,rand()<.08,1.42+rand()*.55,rand()*.6,flip)
       }
     }
   }
   if(!vs.length)continue
   const g=geo(vs,us,ind)
   g.setAttribute('tint',new Attr(new Float32Array(light),3))
   trackGroup.add(new mesh(g,leaves))
 }
}

// Shared billboard shader for street lamps and the much smaller waterside LEDs.
export const lampHalo={
 transparent:true,blending:2,depthWrite:false,
 vertexShader:`
 varying vec2 screen;
 varying float kind,falloff;
 void main(){
   kind=step(3.,position.y);
   vec4 eye=modelViewMatrix*vec4(position,1.);
   screen=uv*2.-1.;
   falloff=1.-smoothstep(36.,168.,-eye.z);
   eye.xy+=screen*mix(vec2(.57,.38),vec2(2.33,1.93),kind);
   eye.z+=.19;
   gl_Position=projectionMatrix*eye;
 }`,
 fragmentShader:`
 varying vec2 screen;
 varying float kind,falloff;
 void main(){
   float r=length(screen);
   vec3 hue=mix(vec3(.08,.74,1.),vec3(1.,.63,.29),kind);
   float hot=exp(-dot(screen*vec2(10.,24.),screen*vec2(10.,24.)));
   float glow=exp(-r*5.2)*.66+hot+.1*exp(-abs(screen.y)*52.-abs(screen.x)*4.);
   gl_FragColor=vec4(hue+hot*.67,glow*falloff*(1.-smoothstep(.76,1.,r)));
 }`
}
