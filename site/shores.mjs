import {cityGrade} from './rosso/night.mjs?v=45'
// Stationary, band-limited detail for both road aggregate and capillary waves.
// Each channel has an independent seed. The GPU filters the mip chain as
// perspective compresses the surface; no screen-space random speckle.
export function detailTexture(Texture, anisotropy){
 const c=document.createElement('canvas')
 c.width=c.height=512
 const context=c.getContext('2d'),pixels=context.createImageData(512,512)
 let n=8513
 for(let i=0;i<pixels.data.length;i+=4){
   for(let j=0;j<3;j++){
     n=(Math.imul(n,1664525)+1013904223)>>>0
     pixels.data[i+j]=n>>>24
   }
   pixels.data[i+3]=255
 }
 context.putImageData(pixels,0,0)
 const map=new Texture(c)
 map.wrapS=map.wrapT=1000 // Three.RepeatWrapping
 map.anisotropy=Math.min(anisotropy,4)
 return map
}

// The four shore paintings share one horizon. Blend only their narrow gutters.
// Keep a fixed angular scale so wide FOVs and the reverse straight don't
// mirror the city or stretch the last texel across half the sky.
export const panorama={
 vertexShader:`
 varying vec3 ray;
 void main(){
   ray=vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
   gl_Position=vec4(position.xy,1.,1.);
 }`,
 fragmentShader:`
 uniform sampler2D lake,marina,grain,neonPlate;
 uniform float night;
 ${cityGrade}
 uniform float cruise,purple,bearing,wind;
 varying vec3 ray;
 vec3 shore(float section,float offset,float height){
   float idx=mod(section,4.);
   float level=idx<.5?.633:idx<1.5?.139:idx<2.5?.632:.126;
   float base=(idx<.5||(idx>1.5&&idx<2.5))?.5:0.;
   vec2 st=vec2(clamp(.5+offset*.526,.003,.997),clamp(level+height,.004+base,.496+base));
   vec3 c=idx<1.5?texture2D(lake,st).rgb:texture2D(marina,st).rgb;
   if(night>.5){
     // One lake-facing sector reuses the showroom skyline. Keep continuous
     // angular motion, the other three shorelines and the treeline intact.
     vec2 uv=vec2(.518+offset*.47,.515+height);
     float gate=idx<.5?1.-smoothstep(.54,.73,abs(offset)):0.;
     vec3 city=texture2D(neonPlate,uv).rgb;
     c=c*vec3(.62,.89,1.48)+vec3(.038,.003,.07)*smoothstep(.12,.72,c.r);
     c=mix(c,promenade(city,uv),gate*(1.-smoothstep(.25,.31,height))*smoothstep(-.091,-.04,height));
   }
   return mix(c,vec3(.003,.025,.056),smoothstep(.28,.39,height));
 }
 vec3 scenery(float a,float h){
   float t=a/1.57079633;
   float q=floor(t+.5),u=t-q;
   vec3 c=shore(q,u*1.57079633,h);
   // Narrow the crossfade above the tree line so buildings stay opaque.
   float blend=mix(.085,.006,smoothstep(.006,.094,h));
   if(abs(u)>.5-blend){
     float d=sign(u);
     vec3 edge=shore(q+d,(u-d)*1.57079633,h);
     c=mix(c,edge,smoothstep(.5-blend,.5+blend,abs(u)));
   }
   return c;
 }
 void main(){
   vec3 dir=normalize(ray);
   float elevation=asin(dir.y);
   float a=atan(dir.x,-dir.z)+bearing;
   float height=elevation*.72;
   vec3 col;
   if(height>-.004){
     col=scenery(a,height);
   }else{
     // Intersect the view ray with the lake, avoiding any dependence on
     // resolution or frame rate. Two wave fronts travel at different speeds.
     float distanceToWater=(cameraPosition.y+1.05)/max(.003,-dir.y);
     vec2 p=cameraPosition.xz+dir.xz*distanceToWater;
     vec2 windUV=vec2(.0016,-.0025)*wind;
     vec2 swell=texture2D(grain,p*vec2(.004,.0016)+windUV).rg-.5;
     vec2 riffle=texture2D(grain,p.yx*vec2(.003,.012)-windUV*1.42).gb-.5;
     float reach=smoothstep(.004,.078,-height);
     float wave=(swell.x+.42*riffle.y)*reach;
     float roll=sin(p.x*2.3+p.y*1.4+wind*1.9)*.0018*reach;
     float u=a+.018*wave+.005*riffle.x*reach;
     float v=height+roll+wave*.026;
     vec3 water=scenery(u,max(v,-.116));
     vec3 reflected=scenery(u+wave*.034,clamp(-v*.78+.09*riffle.x*reach,.001,.32));
     vec3 glint=scenery(u+wave*.065,-.042+wave*.081);
     float nearWater=smoothstep(.044,.122,-height);
     col=mix(water,reflected*.53+glint*(.32+wave*.48),nearWater);
     col=mix(col,col*vec3(.69,.8,.97)+vec3(.002,.013,.019),reach);
     col+=vec3(.038,.071,.093)*pow(max(0.,wave+.49),6.)*reach;
   }
   col*=mix(vec3(1.),vec3(1.17,1.02,.94),cruise)*mix(vec3(1.),vec3(1.20,.83,1.24),purple);
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
 }`
}

export const pavement={
 vertexShader:`
 attribute float corner;
 varying vec2 v;
 varying float dep,curve;
 void main(){
   v=uv;curve=corner;
   vec4 eye=modelViewMatrix*vec4(position,1.);
   dep=-eye.z;
   gl_Position=projectionMatrix*eye;
 }`,
 fragmentShader:`
 varying vec2 v;
 varying float dep,curve;
 uniform sampler2D grain;
 uniform float drift,cruise,span,lane,pace,spacing,night;
 uniform vec3 cover;
 float band(float width,float edge,float s){
   return 1.-smoothstep(width-edge,width+edge,abs(s));
 }
 float shine(float r){return 1./(1.+r*r);}
 void main(){
   float x=v.x,y=v.y,r=abs(x),aa=clamp(.52*fwidth(x),.006,.19);
   float along=clamp(fwidth(y)*.6,.01,2.);
   vec3 large=texture2D(grain,v*vec2(.00056,.00032)).rgb-.5;
   vec3 medium=texture2D(grain,v*vec2(.008,.003)).rgb-.5;
   vec3 fine=texture2D(grain,v*vec2(.105,.088)).rgb-.5;
   float stone=dot(fine,vec3(.075,.048,.024))+medium.b*.025;
   float wet=.57+large.r*.38+medium.g*.14+fine.r*.31;
   float normal=large.g*.11+medium.r*.25+fine.b*.21;
   float racing=abs(x-clamp(curve*510.,-4.4,4.4));
   float rubber=band(.39,.35,racing-.82)*min(1.,abs(curve*215.));
   float wear=band(.48,.32,abs(r-2.36)-1.5);
   vec3 c=vec3(.102,.125,.162)+stone+large.b*.028;
   c+=vec3(.027,.041,.067)*wet+vec3(.032,.044,.056)*wear;
   c*=1.-.23*rubber;
   // Broad sky reflection fades into narrow, broken highlights under lamps.
   float pole=fract(y/spacing);
   float puddle=pow(.5+.5*cos(6.2831853*(pole-.38+normal*.33)),3.);
   float streak=sin(x*2.76+normal*.6)*.5+.5;
   float spread=(.48+wet)*(.28+.72*streak);
   float warm=x+5.62+normal*.95;
   float cool=x-5.87+normal;
   float lobe=shine(warm*1.27)+.61*shine((warm-1.2)*3.1);
   c+=vec3(1.,.68,.38)*lobe*spread*(.16+.66*puddle);
   c+=mix(vec3(.19,.57,.93),vec3(1.,.48,.28),cruise*.76)
     *(.54*shine(cool*1.86)+.39*shine((cool+2.)*2.8))*wet*(.22+.78*puddle);
   c+=vec3(.044,.076,.119)*wet*shine((r-3.5+normal)*.7);
   float shade=smoothstep(cover.x-8.,cover.x+6.,y)*(1.-smoothstep(cover.y-6.,cover.y+8.,y));
   vec3 neon=mix(mix(vec3(.16,.78,1.),vec3(1.,.23,.86),drift),vec3(1.,.46,.14),cover.z);
   float reflection=shine((r-5.35+normal*1.7)*1.55)+.46*shine((r-5.1+normal)*6.);
   c=c*(1.-shade*.44)+shade*wet*reflection*neon*(.58+.7*puddle);
   c+=shade*vec3(.14,.2,.27)*wet*shine((r-1.27+normal)*3.4);
   c+=vec3(.13,.144,.145)*shine((x-lane+normal)*.34)*smoothstep(6.,15.,dep)*(1.-smoothstep(16.,47.,dep));
   if(night>.5){
     vec3 sign=mix(vec3(.01,.58,1.),vec3(1.,.014,.52),smoothstep(-.6,.5,sin(.077*y)+.15*x));
     c*=vec3(.66,.87,1.19);
     c+=sign*wet*(.21+.68*puddle)*(.74*lobe+.62*shine(cool*1.62));
   }
   // Painted lane stripes, small edge reflectors and ribbed rumble strips.
   float dash=band(2.,along,mod(y+2.,10.)-5.);
   float white=max(band(.078,aa,r-2.5)*dash,band(.105,aa,r-7.18));
   c=mix(c,vec3(.76,.82,.85)+stone*1.4,white*.94);
   float stud=band(.07,aa,r-7.5)*band(.15,along,mod(y,5.)-2.5);
   c+=vec3(.95,.8,.5)*stud*(1.-smoothstep(22.,64.,dep));
   vec3 tint=mix(vec3(.07,.83,.83),vec3(.94,.17,.79),drift);
   float curb=max(drift,smoothstep(.002,.006,abs(curve)));
   float bars=smoothstep(-min(1.,along*1.5),min(1.,along*1.5),sin(y*2.0944));
   vec3 edge=mix(vec3(.75,.065,.075),vec3(.83,.86,.87),bars);
   c=mix(c,edge+stone,curb*smoothstep(6.68-aa,6.75+aa,r)*.86);
   c+=tint*shine((r-6.42+normal)*2.3)*(.15+.76*drift)*(.21+puddle)*wet;
   if(drift+cruise<.5){
     float ahead=y<32.?32.-y:mod(-y,span);
     float gate=1.-smoothstep(0.,28.,ahead);
     c+=tint*gate*shine((r-7.12+normal)*1.4)*.8;
     float arrow=abs(mod(y+r*.66,6.)-3.);
     c+=tint*band(.26,along,arrow)*(1.-smoothstep(1.32,1.52,r))*(1.-smoothstep(46.,72.,ahead))*.71;
     if(y>3.&&y<4.6)c=vec3(.095+.65*mod(floor(x*2.5)+floor((y-3.)*2.5),2.))+stone;
   }
   c+=pace*vec3(.064,.094,.12)*puddle*smoothstep(3.,7.,r)*(1.-smoothstep(5.,27.,dep));
   c*=1.-.26*smoothstep(7.47,7.98,r);
   gl_FragColor=vec4(mix(c,vec3(.21,.275,.34),smoothstep(46.,228.,dep)),1.);
 }`
}
