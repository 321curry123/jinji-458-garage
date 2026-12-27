import {shoreSample} from './shore-view.mjs?v=61'

// The full-resolution sky is intentionally unfiltered. Keep that sampler
// intact and mipmap only two small copies for curved panels and road ripples.
export function reflectionAtlas(Texture,source){
  const c=document.createElement('canvas')
  c.width=512
  c.height=256
  const ctx=c.getContext('2d')
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(source.image,0,0,c.width,c.height)
  const value=new Texture(c)
  value.colorSpace=source.colorSpace
  return {value}
}

// x = sky yaw, y = tunnel coverage, z = showroom (0), lake (1) or port (2).
// The same uniform follows the race camera during the lap and highlight replay.
export const clearLayer=`
 uniform vec3 surfaceView;
 ${shoreSample('waterfront','eastbank')}
 vec3 reflectedSky(vec3 ray,float elevation){
   vec3 sky=vec3(0.);
   if(surfaceView.z<.5)sky=lakeView(ray,elevation);
   else{
     vec3 skyline=scenery(atan(ray.x,-ray.z)+surfaceView.x,clamp(elevation,-.106,.31));
     vec3 stripColor=mix(vec3(.09,.57,.89),vec3(1.,.43,.078),step(1.5,surfaceView.z));
     float tunnelStrip=1.-smoothstep(.004,.046,abs(abs(ray.x)-.58));
     vec3 ceiling=vec3(.012,.021,.038)+stripColor*(.035+.64*tunnelStrip)*smoothstep(-.38,.26,ray.y);
     sky=mix(skyline*vec3(.83,.96,1.13),ceiling,surfaceView.y);
   }
   return sky;
 }
 // Base flakes are locked to the car, not the camera. Integrate subpixel
 // variation into the mean to avoid glitter crawling under motion.
 float metallicFlake(vec3 p){
   vec2 uv=vec2(p.x+.53*p.y,p.z-.74*p.y)*365.;
   vec2 span=fwidth(uv);
   float resolved=1.-smoothstep(.39,1.38,max(span.x,span.y));
   vec3 seed=fract(floor(uv.xyx)*vec3(.1031,.1030,.0973));
   seed+=dot(seed,seed.yzx+33.33);
   float m=fract((seed.x+seed.y)*seed.z);
   return (m*m*m-.25)*resolved;
 }
 vec3 clearGlint(vec3 ray,float f){
   // A cool edge and a warm key reflected by the clear layer above the pigment.
   float horizon=ray.y+.16*ray.x-.09*ray.z;
   float width=max(.003,fwidth(horizon));
   float line=1.-smoothstep(.004,.018+width,abs(horizon-.22));
   float key=max(0.,dot(ray,normalize(vec3(-.57,.64,-.51))));
   return (vec3(.53,.76,1.)*line*(.014/(width+.014))+
           vec3(1.,.83,.61)*(pow(key,96.)+.26*pow(key,18.)))*(.18+.57*f)*(1.-.68*surfaceView.y);
 }
`

export const sportsRubber=`
   float side=abs(widthAt);
   float tread=smoothstep(.92,.987,shoulder)*(1.-smoothstep(.79,1.02,side));
   float angle=atan(face.y,face.x);
   // Use a whole number of tread blocks around each wheel. Filter by the
   // angular footprint without relying on a continuous atan at the wrap.
   float phase=angle*7.639437+.87*side+.64*side*side;
   float blockAA=length(fwidth(face))*7.64/max(.03,radius);
   float channelAA=fwidth(widthAt)*2.38;
   float channel=abs(fract(widthAt*2.38)-.5);
   float slash=abs(fract(phase)-.5);
   float cuts=(1.-smoothstep(.047,.102+channelAA*.18,channel))*(1.-smoothstep(.17,.7,channelAA));
   float notch=(1.-smoothstep(.033,.088+blockAA*.16,slash))*(1.-smoothstep(.14,.7,blockAA));
   cuts=max(cuts,notch*smoothstep(.08,.49,side));
   float relief=1.-smoothstep(.005,.023,fwidth(shoulder));
   float bead=1.-smoothstep(.005,.014,abs(shoulder-.90));
   bead+=.58*(1.-smoothstep(.003,.012,abs(shoulder-.834)));
   float ribs=(.5+.5*cos(angle*136.))*(1.-smoothstep(.018,.061,abs(shoulder-.954)));
   float shine=pow(max(0.,dot(R,normalize(vec3(-.46,.83,.31)))),8.);
   float ambient=.52+.52*smoothstep(-.67,.77,keyLight);
   vec3 rubberColor=vec3(.019,.022,.027)*(ambient+(.46*bead+.28*ribs)*relief*(1.-tread));
   rubberColor+=vec3(.018,.022,.029)*(rimLight+.75*shine)+vec3(.007,.008,.009)*max(W.y,0.);
   rubberColor+=vec3(.006,.006,.007)*tread*(1.-cuts);
`

export const machinedWheel=`
   vec2 spokeDir=face/max(.01,radius);
   float radialAA=1.-smoothstep(.001,.005,fwidth(radius));
   float lathe=sin(radius*1392.)*radialAA;
   float facet=dot(spokeDir,vec2(.68,.733));
   float streak=pow(abs(facet),14.);
   float lip=1.-smoothstep(.001,.009+fwidth(radius),abs(radius-.225));
   alloy*=.71+.20*facet*facet+.052*lathe+.13*grain;
   alloy+=vec3(.77,.86,.99)*(.12*streak+.16*lip)*(.35+.65*facing);
`
