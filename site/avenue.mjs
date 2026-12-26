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
// Metres travelled during the virtual shutter interval. Independent of FPS.
export function exposureTravel(metresPerSecond, reducedMotion){
 if(reducedMotion||metresPerSecond<=5)return 0
 // A 10 ms shutter keeps nearby branches readable even at racing speed.
 return Math.min(.672,(metresPerSecond-5)*.01)
}

export function plantAvenue({L,sample,drift,phone,wind,travel,viewport,trackGroup,geo,mesh,shader,trees,Attr,clear}){
 let seed=67
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const leaves=new shader({
   uniforms:{trees:{value:trees},wind,travel,viewport},side:2,alphaToCoverage:true,
   vertexShader:`
   uniform float wind;
   uniform vec3 travel,viewport;
   varying vec2 trail;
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
     vec4 clip=projectionMatrix*eye;
     gl_Position=clip;
     vec4 previous=projectionMatrix*(eye+vec4(mat3(viewMatrix)*travel,0.));
     // Project the vehicle path into screen pixels. The far canopy stays crisp.
     vec2 here=clip.xy/max(.5,clip.w);
     vec2 there=previous.xy/max(.5,previous.w);
     vec2 shift=.5*(there-here)*viewport.xy;
     trail=shift*min(1.,viewport.z/max(.01,length(shift)))
           *(1.-smoothstep(24.,68.,depth))*smoothstep(.025,.61,length(here));
   }`,
   fragmentShader:`
   uniform sampler2D trees;
   varying vec2 trail;
   varying vec3 light;
   varying vec2 st;
   varying float depth;
   void main(){
     vec4 leaf=texture2D(trees,st);
     vec2 dx=dFdx(st),dy=dFdy(st);
     vec2 sweep=dx*trail.x+dy*trail.y;
     float coverage=0.;
     if(dot(trail,trail)>1.){
       // Integrate premultiplied foliage only. Do not bleed across the atlas seam.
       float lo=st.x<.55?.002:.555,hi=st.x<.55?.546:.998;
       const int samples=${phone?5:9};
       vec4 sum=vec4(0.);
       for(int i=0;i<samples;i++){
         float f=float(i)/float(samples-1)-.5;
         vec2 p=st+f*sweep;
         vec4 tap=textureGrad(trees,clamp(p,vec2(lo,.002),vec2(hi,.998)),dx,dy);
         float alpha=tap.a*step(lo,p.x)*step(p.x,hi);
         sum+=vec4(tap.rgb*alpha,alpha);
       }
       leaf.rgb=sum.rgb/max(sum.a,.001);
       leaf.a=sum.a/float(samples);
       coverage=smoothstep(1.,6.,length(trail));
     }
     float opacity=mix(smoothstep(.22,.66,leaf.a),smoothstep(.05,.84,leaf.a),coverage);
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
     // Break up the waterfront with occasional trees, leaving long lake views.
     // Use a separate placement pattern to preserve the original left avenue.
     if(i%4===1){
       const span=drift?5.5:7.3,bank=drift?9.4:9.75
       tree(d,bank,span,span*.92,!gold,-.38,lit,-flip)
       tree(d,bank,span*.94,span*.77,!gold,-1.81,lit*.74,flip)
     }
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
