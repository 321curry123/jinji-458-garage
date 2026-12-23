// Color treatment of the reflection texture used by the Rosso paint and glass.
export const cityGrade = `vec3 promenade(vec3 rgb,vec2 uv){
 float x=uv.x,y=uv.y;
 float dx=abs(x-.518);
 float l=dot(rgb,vec3(.215,.675,.11));
 float lake=1.-smoothstep(.49,.526,y);
 float edges=smoothstep(.21,.44,dx);
 float lit=smoothstep(.009,.16,l);
 // Keep the gaps between signs dark, with cobalt rain and pools of violet mist.
 vec3 base=rgb*vec3(1.12,.87,1.04);
 float haze=exp(-abs(y-.565)*12.);
 base+=mix(vec3(.003,.016,.066),vec3(.056,.001,.053),smoothstep(.15,.4,dx))*haze;
 float strip=.5+.5*cos(52.*x+.4);
 float windows=smoothstep(.39,.95,strip)*lit*(1.-smoothstep(.705,.79,y));
 vec3 city=mix(vec3(1.7,.32,.054),vec3(1.84,.026,.51),smoothstep(.44,.91,x));
 base=mix(base,city*l,windows*.86);
 // Cyan and fuchsia signs keep their own hues on the wet forecourt.
 float pink=smoothstep(.012,.18,rgb.r-rgb.g);
 float cyan=smoothstep(.014,.18,rgb.g-rgb.r);
 base+=edges*(pink*rgb*vec3(.88,.065,.32)+cyan*rgb*vec3(.01,.64,.57));
 base*=1.+(.55+.88*lake)*lit;
 // Trace the three architectural edges in the source plate's pixel space.
 vec2 px=vec2(x,1.-y)*vec2(1672.,941.);
 float row=px.y, u=abs(px.x-868.+.006*(row-240.));
 float flank=89.5-2.*exp(-.016*max(0.,row-200.));
 float inner=43.6*sqrt(1.-exp(-.0146*max(0.,row-237.)));
 float shoulder=49.-40.*exp(-.015*max(0.,row-198.));
 float gateMask=(1.-smoothstep(flank,flank+3.,u))*smoothstep(192.,198.,row)*(1.-smoothstep(425.,448.,row));
 float frame=min(abs(u-flank),abs(row-199.));
 frame=min(frame,abs(u-shoulder));
 frame=min(frame,abs(u-inner)+max(0.,237.-row));
 float trim=1.-smoothstep(.78,2.18,frame);
 vec3 tower=vec3(.002,.017,.079)+vec3(.033,.213,.87)*l;
 vec3 champagne=vec3(1.78,.93,.29)*(.78+.5*lit);
 tower=mix(tower,champagne,trim)+vec3(.122,.043,.006)*exp(-.43*frame);
 float opening=smoothstep(237.,243.,row)*(1.-smoothstep(inner-4.,inner-1.,u));
 base=mix(base,vec3(.004,.015,.041)+haze*vec3(.007,.03,.09),opening*gateMask*(1.-smoothstep(335.,388.,row)));
 base=mix(base,tower,gateMask*(1.-opening));
 // Dry stone paving below the lake. Only the lake carries mirror reflections.
 float nearEdge=.428-y;
 vec2 groundUV=vec2((x-.5)*1.78,1.)/(.145+max(0.,nearEdge));
 vec2 joint=abs(fract(groundUV*vec2(.63,.46)+vec2(.5,.2))-.5);
 float seam=1.-smoothstep(.0,.006,min(joint.x,joint.y));
 float fleck=fract(sin(dot(floor(px),vec2(15.143,71.713)))*3719.57);
 vec3 stone=vec3(.012,.020,.041)*(.82+fleck*.31-.31*seam);
 vec3 spill=mix(vec3(.005,.088,.18),vec3(.205,.007,.134),.5+.5*sin(28.*x-.93));
 stone+=spill*(.11+.91*edges)*exp(-4.3*abs(nearEdge))*(.86+.24*fleck);
 stone*=1.-.65*exp(-260.*abs(nearEdge));
 stone+=vec3(.016,.022,.037)*exp(-730.*abs(nearEdge-.005));
 base=mix(base,stone,smoothstep(-.002,.001,nearEdge));
 return base;
}`
