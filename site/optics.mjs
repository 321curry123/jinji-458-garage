// The 458 shell, stepped reflectors and convex projector share rest space
// in italia30.glb. These snippets run after the output colour conversion.
export const cover458 = `
 vec3 bounce=inverseTransformDirection(reflect(-normalize(vViewPosition),N),viewMatrix);
 float rim=pow(1.-clamp(abs(dot(N,normalize(vViewPosition))),0.,1.),4.);
 float strip=pow(max(0.,dot(bounce,normalize(vec3(.62,.77,-.12)))),64.);
 float sky=smoothstep(.12,.68,bounce.y);
 c=mix(vec3(.12,.16,.21),vec3(.72,.82,.92),sky*.83+strip*.17);
 gl_FragColor.a=min(.63,.039+rim*.48+strip*.28+.055*sky);
 if(P.y>1.40 && abs(P.x)>.54 && -P.z>.46){
  // Stations along the two mirrored cover edges, measured in GLB rest space.
  float y=P.y;
  float outside=.838-.14*(y-1.428)-.056*max(y-1.584,0.)
    -.048*max(y-1.71,0.)-.19*max(y-1.895,0.)
    -.24*max(y-1.943,0.)-.39*max(y-1.987,0.)-.99*max(y-2.015,0.);
  float d=outside-abs(P.x);
  float width=clamp(fwidth(d),.0004,.006);
  float edgeDist=abs(d-.003);
  float clearZone=smoothstep(1.78,1.85,y)*(1.-smoothstep(1.93,1.994,y));
  float lip=(1.-smoothstep(.0006,.0018+width,edgeDist))*(1.-.93*clearZone);
  float arc=exp(-abs(d-.005)*103.)*smoothstep(1.49,1.63,y)*(1.-.84*clearZone);
  float key=pow(max(0.,1.-abs(bounce.y+.11*bounce.z-.59)),38.);
  float glint=.46*key+.18*strip;
  c=mix(vec3(.19,.26,.31),vec3(.81,.91,1.),.41*sky+.54*rim);
  c+=vec3(.46,.49,.51)*(glint+lip+.42*arc);
  gl_FragColor.a=min(.94,.056+.10*sky+.25*rim+glint+.11*lip+.05*arc+lit*(.46*lip+.28*arc));
 }
`;

export const housing458 = `
 if(P.y>1.39 && abs(P.x)>.53 && -P.z>.44){
  vec2 face=vec2(abs(P.x)-.67367,-P.z-.59415);
  float r=length(face), aa=clamp(fwidth(r),.0004,.006);
  vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),N),viewMatrix);
  float refl=smoothstep(-.6,.8,ray.y);
  float gloss=pow(max(0.,dot(ray,normalize(vec3(-.47,.81,.35)))),16.);
  float bright=.17+.27*refl+.45*pow(abs(ray.y),5.)+.14*gloss;
  vec3 alloy=vec3(.91,.955,.985)*bright;
  c=vec3(.048,.054,.068)+vec3(.105,.12,.15)*refl+.08*edge+.11*gloss;

  // The projector sits below the stepped row. Fit each diode to its own
  // shelf, keeping the divider and its chrome facet visible when lit.
  float h=-P.z;
  float q=(h-.639)/.018;
  float row=fract(q+.5)-.5;
  float u=abs(P.x)-(.800-.193*(P.y-1.50));
  if(P.y<1.806 && h>.63 && h<.765 && abs(u)<.056){
   vec2 lens=vec2(u/.0125,row/.392);
   float dist=length(lens);
   float bevel=1.-smoothstep(.04,.15+aa*25.,abs(dist-1.15));
   float led=1.-smoothstep(.63,1.+aa*23.,dist);
   float fin=1.-smoothstep(.01,.08,abs(row+.39));
   float rail=1.-smoothstep(.0006,.0028+aa,abs(u+.027));
   float facets=max(.0,.9-abs(u+.018)*46.)*smoothstep(-.32,.46,row);
   c*=.56;
   c+=alloy*(.21*fin+.28*rail+.52*facets+.76*bevel);
   c+=vec3(.095,.117,.134)*exp(-abs(u)*64.);
   c+=vec3(.86,.93,1.)*(.45+lit*1.02)*led;
   c+=vec3(.85,.87,.91)*lit*(.88*exp(-.84*dist)+.36*exp(-abs(u)*77.));
  }
  if(P.y>1.85){
   float lip=abs(h-.525-.38*(2.035-P.y));
   float shine=exp(-54.*lip)*(.24+.24*refl);
   c=c*.51+vec3(.86,.92,1.)*shine*(.63+.84*lit);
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
   float lathe=.5+.5*cos((r-.051)*1580.);
   c=mix(c*.43,alloy*(.36+.52*turn)+.06*lathe,ring)+trim*.61*alloy+seat*.85*alloy;
   c+=vec3(.07,.13,.21)*lit*exp(-26.*abs(r-.039));
   float glass=1.-smoothstep(.044-aa,.045+aa,r);
   vec2 p=face/.045;
   vec3 bulb=mix(vec3(.024,.046,.073),vec3(.126,.23,.32),refl);
   bulb+=vec3(.19,.116,.03)*smoothstep(.3,.86,-p.y);
   bulb+=vec3(.083,.17,.26)*pow(max(0.,1.-abs(length(p)-.76)),8.);
   bulb+=vec3(.63,.68,.69)*gloss+.19*smoothstep(.83,.96,ray.y);
   bulb+=vec3(.23,.28,.36)*exp(-32.*abs(p.y-.46+.14*p.x*p.x))*smoothstep(.0,.7,-p.x);
   float hot=1.-smoothstep(.54,1.1,length(p));
   bulb*=.56+.38*smoothstep(.25,.5,length(p));
   bulb+=vec3(.43,.51,.58)*exp(-abs(length(p)-.86)*45.);
   bulb+=vec3(.95,1.,1.)*exp(-138.*dot(p-vec2(.28,.45),p-vec2(.28,.45)));
   bulb=mix(bulb,vec3(.34,.39,.44)+vec3(1.08,.89,.71)*hot,lit);
   c=mix(c,bulb,glass)+vec3(.15,.21,.26)*lit*exp(-r*15.);
   c=mix(bucket,c,smoothstep(1.78,1.807,P.y)*(1.-smoothstep(1.848,1.875,P.y)));
  }
 }
`;
