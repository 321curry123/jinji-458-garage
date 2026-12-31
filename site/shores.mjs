import {shoreSample} from './shore-view.mjs?v=61'
import {pools,shadeGLSL} from './night-lights.mjs?v=100'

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
 uniform float twilight;
 uniform sampler2D lake,marina,grain;
 uniform float cruise,purple,bearing,wind;
 varying vec3 ray;
 ${shoreSample()}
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
   if(twilight>0.){
     // Use the same view ray as the skyline. Keep luminous windows and dark silhouettes.
     float h=abs(height);
     float band=1.-smoothstep(.017,.21,h);
     float blue=smoothstep(.0,.024,col.b-col.r);
     float haze=mix(.10,1.,blue)*smoothstep(.0,.043,h);
     vec3 dusk=mix(vec3(.055,.092,.205),vec3(.27,.14,.29),band*band);
     float water=step(height,-.004);
     float mask=mix(haze,.065+.17*blue,water);
     col+=dusk*mask*twilight*(1.-smoothstep(.16,.42,h))*(.56+.44*twilight);
   }
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
 }`
}

export const pavement={
 vertexShader:`
 attribute float corner;
 varying vec3 roadPoint;
 varying vec2 v;
 varying float dep,curve;
 void main(){
   v=uv;curve=corner;
   roadPoint=position;
   vec4 eye=modelViewMatrix*vec4(position,1.);
   dep=-eye.z;
   gl_Position=projectionMatrix*eye;
 }`,
 fragmentShader:`
 varying vec2 v;
 varying float dep,curve;
 varying vec3 roadPoint;
 uniform float twilight;
 uniform sampler2D grain,asphalt,wearMap,lake,marina;
 uniform sampler2D streetImage;
 uniform vec2 streetPixel;
 uniform float bearing,wetDetail;
 ${shoreSample()}
 ${pools}
 ${shadeGLSL}
 uniform float drift,cruise,span,pace,spacing,stripeStart;
 uniform vec3 cover,startSignal;
 uniform float harbourRoad;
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
   // Fit a whole number of wear tiles per lap, even on the shorter course.
   float tile=y*floor(span/16.+.5)/(4.*span);
   vec3 condition=texture2D(wearMap,vec2(x/16.+.5+.045*sin(18.84956*y/span),tile)).rgb;
   // Stagger tyre marks and attenuate the repeat on long straights.
   condition=mix(vec3(0.,.502,.502),condition,.64+.36*smoothstep(-.18,.11,large.g));
   vec3 chip=texture2D(asphalt,v*.25).rgb-.5;
   float nearRoad=1.-smoothstep(12.,65.,dep);
   float stone=dot(fine,vec3(.061,.039,.019))+medium.b*.023+chip.b*.113;
   float film=smoothstep(.29,.79,condition.r+medium.r*.47+fine.b*.14+large.b*.23);
   float patches=(condition.g-.502)*nearRoad;
   float wet=.57+large.r*.38+medium.g*.14+fine.r*.31;
   float normal=large.g*.11+medium.r*.25+fine.b*.21;
   normal+=chip.r*(.6-.45*film);
   wet+=film*.37;
   float racing=abs(x-clamp(curve*510.,-4.4,4.4));
   float rubber=band(.39,.35,racing-.82)*min(1.,abs(curve*215.));
   float wear=band(.48,.32,abs(r-2.36)-1.5);
   vec3 c=vec3(.102,.125,.162)+stone+large.b*.028;
   c+=vec3(.027,.041,.067)*wet+vec3(.032,.044,.056)*wear;
   c*=1.-.31*rubber-.17*film;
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
   c+=twilight*(1.-shade)*vec3(.04,.024,.068)*(.29+wet*(.42+.48*puddle));
   vec3 neon=mix(mix(vec3(.16,.78,1.),vec3(1.,.23,.86),drift),vec3(1.,.46,.14),cover.z);
   float reflection=shine((r-5.35+normal*1.7)*1.55)+.46*shine((r-5.1+normal)*6.);
   c=c*(1.-shade*.44)+shade*wet*reflection*neon*(.58+.7*puddle);
   c+=shade*vec3(.14,.2,.27)*wet*shine((r-1.27+normal)*3.4);
   // Separate spill from the lamp's specular streak. Warm pools on the
   // city side and low, cool fixtures on the lake side stop at the portal.
   float lampZ=min(pole,1.-pole)*spacing;
   float flood=shine(lampZ*.165)*shine((x+5.61)*.235);
   c+=mix(vec3(.019,.058,.096)*shine((x-6.74)*.72)+vec3(.221,.149,.083)*flood,
          neon*.134*shine((r-6.16)*.87),shade);
   c+=carLight(roadPoint,normal)*(.88+.22*wet+1.37*stone);
   c+=shade*vec3(.027,.035,.046)*(.65+.35*cos(y*.45));
   // The same four horizon sectors as the sky, broken up by the road normal.
   // Smooth mode keeps the broad lamp reflections and skips the sky lookup.
   if(wetDetail>.5){
     vec3 view=normalize(roadPoint-cameraPosition);
     float az=atan(view.x,-view.z)+bearing;
     float h=clamp(-.39*view.y+.019*normal,-.034,.33);
     vec3 reflected=scenery(az+.045*normal,h+chip.g*.009);
     float gloss=(.14+.86*film)*nearRoad*(1.-shade)*smoothstep(.1,.95,1.+view.y);
     c+=min(reflected*vec3(.64,.75,.89),vec3(.48))*gloss;
     c+=vec3(.055,.081,.116)*gloss*(1.+.62*normal);
     if(streetPixel.x>0. && dep<80.){
       // The reflected camera is below the road. Break highlights with
       // the same aggregate as the asphalt so they stay fixed in turns.
       vec2 p=gl_FragCoord.xy*streetPixel;
       p.y=1.-p.y;
       float rough=(1.-.65*film)*(1.-smoothstep(14.,80.,dep));
       vec2 wobble=vec2(chip.g+.32*medium.g,normal);
       p+=vec2(.013,.072)*wobble*rough;
       vec2 dy=vec2(0.,.002+.009*rough);
       vec3 lights=texture2D(streetImage,p).rgb*.5;
       lights+=.25*(texture2D(streetImage,p+dy).rgb+texture2D(streetImage,p-dy).rgb);
       float clearEdge=smoothstep(0.,.05,min(min(p.x,1.-p.x),min(p.y,1.-p.y)));
       float sheen=clearEdge*smoothstep(.16,.88,1.+view.y)*(1.-smoothstep(33.,80.,dep));
       vec3 radiance=max(lights-vec3(.115,.145,.18),vec3(0.));
       c+=radiance*(.21+.45*film+.22*wet)*sheen*(1.-min(c,vec3(1.)));
     }
   }
   if(harbourRoad>.5){
     // Lamp pools, sheen beneath the tunnel fittings and broken kerb light.
     float lamp=shine((r-5.9+normal*1.45)*1.43)*(.3+.7*puddle)*wet;
     c=c*vec3(.94,.9,.85)+vec3(.39,.27,.15)*lamp;
     if(cover.z>.5&&y>5850.){
       float shop=shine((x+5.1+normal*2.)*1.1)*(.6+.4*cos(y*.1848))*wet;
       c+=mix(vec3(.58,.11,.06),vec3(.12,.36,.45),smoothstep(-.6,.7,sin(y*.066)))*shop;
     }
     c+=vec3(.26,.19,.11)*shade*shine((r-2.73+normal)*2.3)*(.58+.42*cos(.7854*y));
   }
   c*=1.+1.21*patches;
   c+=vec3(.052,.065,.089)*(condition.b-.502)*nearRoad;
   // Painted lane stripes, small edge reflectors and ribbed rumble strips.
   float dash=band(2.,along,mod(y+2.,10.)-5.);
   float white=max(band(.078,aa,r-2.5)*dash,band(.105,aa,r-7.18));
   float fleck=smoothstep(.15,.49,chip.b+medium.g*.34+fine.g*.18);
   float paint=.948-nearRoad*(.47*fleck+.26*abs(patches));
   vec3 stripe=vec3(.75,.81,.85)+stone*1.55+.08*film;
   c=mix(c,stripe,white*paint);
   float stud=band(.07,aa,r-7.5)*band(.15,along,mod(y,5.)-2.5);
   c+=vec3(.95,.8,.5)*stud*(1.-smoothstep(22.,64.,dep));
   vec3 tint=mix(vec3(.07,.83,.83),vec3(.94,.17,.79),drift);
   float curb=max(drift,smoothstep(.002,.006,abs(curve)));
   float bars=smoothstep(-min(1.,along*1.5),min(1.,along*1.5),sin(y*2.0944));
   vec3 edge=mix(vec3(.75,.065,.075),vec3(.83,.86,.87),bars);
   float rib=sin(y*12.56637)*(1.-smoothstep(.035,.25,along));
   float seam=band(.027,along,mod(y+.75,1.5)-.75)*(1.-smoothstep(.04,.21,along));
   edge*=1.+.125*rib-.47*seam-.19*fleck;
   edge+=vec3(.17,.16,.14)*band(.027,aa,r-6.78);
   c=mix(c,edge+stone,curb*smoothstep(6.68-aa,6.75+aa,r)*.88);
   c+=tint*shine((r-6.42+normal)*2.3)*(.15+.76*drift)*(.21+puddle)*wet;
   if(drift+cruise<.5){
     float ahead=y<32.?32.-y:mod(-y,span);
     float gate=1.-smoothstep(0.,28.,ahead);
     vec3 rim=tint*gate*.8;
     if(startSignal.x>0.&&y<28.){
       float lamp=shine((y-startSignal.x)*.39);
       vec3 light=startSignal.y>3.5?vec3(.06,1.,.59):vec3(1.,.037,.017)*(.52+startSignal.y*.16);
       rim=mix(rim,light*1.14,lamp);
       c+=light*lamp*shine((r-6.8+normal)*1.04)*wet*.53;
     }
     c+=rim*shine((r-7.12+normal)*1.4);
     float arrow=abs(mod(y+r*.66,6.)-3.);
     if(startSignal.z<.5||y<4.*span-18.)
       c+=tint*band(.26,along,arrow)*(1.-smoothstep(1.32,1.52,r))*(1.-smoothstep(46.,72.,ahead))*.71;
     float check=y-stripeStart;
     if(check>=0.&&check<1.6)c=vec3(.095+.65*mod(floor(x*2.5)+floor(check*2.5),2.))+stone;
   }
   c+=pace*vec3(.064,.094,.12)*puddle*smoothstep(3.,7.,r)*(1.-smoothstep(5.,27.,dep));
   c*=1.-.33*smoothstep(7.28,7.98,r);
   c*=1.-(.47-.12*shade)*chassisShade(roadPoint);
   gl_FragColor=vec4(mix(c,vec3(.21,.275,.34),smoothstep(46.,228.,dep)),1.);
 }`
}
