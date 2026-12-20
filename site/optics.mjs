// The 458 shell, stepped reflectors and convex projector share rest space
// in italia30.glb. These snippets run after the output colour conversion.
export const cover458 = `
 vec3 bounce=inverseTransformDirection(reflect(-normalize(vViewPosition),N),viewMatrix);
 float rim=pow(1.-clamp(abs(dot(N,normalize(vViewPosition))),0.,1.),4.);
 float strip=pow(max(0.,dot(bounce,normalize(vec3(.62,.77,-.12)))),64.);
 float sky=smoothstep(.12,.68,bounce.y);
 c=mix(vec3(.12,.16,.21),vec3(.72,.82,.92),sky*.83+strip*.17);
 gl_FragColor.a=min(.63,.039+rim*.48+strip*.28+.055*sky);
`;

export const housing458 = `
 if(P.y>1.39 && abs(P.x)>.53 && -P.z>.44){
  vec2 face=vec2(abs(P.x)-.67367,-P.z-.59415);
  float r=length(face), aa=clamp(fwidth(r),.0004,.006);
  vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),N),viewMatrix);
  float refl=smoothstep(-.6,.8,ray.y);
  float gloss=pow(max(0.,dot(ray,normalize(vec3(-.47,.81,.35)))),16.);
  float bright=.25+.4*refl+.32*smoothstep(.03,.15,abs(ray.y))+.08*gloss;
  vec3 alloy=vec3(.91,.955,.985)*bright;
  c=vec3(.048,.054,.068)+vec3(.105,.12,.15)*refl+.08*edge+.11*gloss;

  // Polished shelves behind the clear cover.
  float u=abs(P.x)-(.800-.193*(P.y-1.50));
  float rail=1.-smoothstep(.001,.0025+aa,abs(u+.027));
  float q=(-P.z-.639)/.018;
  float row=abs(fract(q+.5)-.5);
  float led=1.-smoothstep(.64,1.+aa*32.,length(vec2(u/.011,row/.39)));
  if(P.y<1.825 && -P.z>.648 && abs(u)<.038){
   float fin=1.-smoothstep(.35,.47,row);
   c=mix(c,alloy,.29*fin+.31*rail);
   c+=vec3(.17,.19,.22)*exp(-abs(u)*76.)*(.6+lit);
   c+=vec3(.73,.81,.87)*led*(.73+.50*lit);
   c+=vec3(.12,.16,.21)*lit*exp(-abs(u)*93.);
  }

  // Turned bezel, inner gasket and coated glass. The convex projector
  // is a separate mesh with a 45 mm radius recessed in the wing.
  if(r<.074 && P.y>1.71){
   vec3 bucket=c;
   float ring=1.-smoothstep(.005,.006+aa,abs(r-.0535));
   float trim=1.-smoothstep(.0005,.0014+aa,abs(r-.063));
   float seat=1.-smoothstep(.0001,.0011+aa,abs(r-.048));
   vec2 radial=face/max(r,.0001);
   float turn=.54+.23*radial.y+.17*sin(9.*radial.x+4.*radial.y);
   c=mix(c,alloy*turn+.12,ring)+trim*.39*alloy+seat*.54*alloy;
   c+=vec3(.07,.13,.21)*lit*exp(-26.*abs(r-.039));
   float glass=1.-smoothstep(.044-aa,.045+aa,r);
   vec2 p=face/.045;
   vec3 bulb=mix(vec3(.024,.046,.073),vec3(.126,.23,.32),refl);
   bulb+=vec3(.19,.116,.03)*smoothstep(.3,.86,-p.y);
   bulb+=vec3(.083,.17,.26)*pow(max(0.,1.-abs(length(p)-.76)),8.);
   bulb+=vec3(.63,.68,.69)*gloss+.19*smoothstep(.83,.96,ray.y);
   bulb+=vec3(.23,.28,.36)*exp(-32.*abs(p.y-.46+.14*p.x*p.x))*smoothstep(.0,.7,-p.x);
   float hot=1.-smoothstep(.54,1.1,length(p));
   bulb=mix(bulb,vec3(.39,.61,.82)+vec3(.88,.71,.53)*hot,lit);
   c=mix(c,bulb,glass)+vec3(.15,.21,.26)*lit*exp(-r*15.);
   c=mix(bucket,c,smoothstep(1.78,1.807,P.y)*(1.-smoothstep(1.848,1.875,P.y)));
  }
 }
`;
