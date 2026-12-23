// The two finishes share the original GLB, tuning colors and moving wheels.
// These highlights were art-directed in display space in the Rosso study.
import {cityGrade} from './night.mjs?v=48'
export function coat458(shader,glass){
 const vertex=`
   // Duct vertices below the front lamp lip.
   vec3 rest=vec3(-position.y,-position.z+.025,position.x);
   recess458=float(rest.x> -1.751 && rest.x< -1.53 && abs(rest.z)>.81 &&
       abs(rest.z)<.9 && abs(rest.y-.6445)<.0016);
 `
 shader.vertexShader='varying float recess458;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+vertex)
 shader.fragmentShader=`
 varying float recess458;
 uniform sampler2D reflection458;
 uniform float realFinish,driving458;
 ${cityGrade}
 `+shader.fragmentShader.replace('#include <colorspace_fragment>',`
 #include <colorspace_fragment>
 if(realFinish>.5){
   vec3 original=gl_FragColor.rgb;
   vec3 local458=vec3(-driverPoint.y,-driverPoint.z+.025,driverPoint.x);
   vec3 N=normalize(normal);
   vec3 W=inverseTransformDirection(N,viewMatrix);
   vec3 ray458=inverseTransformDirection(reflect(-normalize(vViewPosition),N),viewMatrix);
   float h458=ray458.y+.11*ray458.x-.05*ray458.z;
   float fres=pow(clamp(1.-abs(dot(N,normalize(vViewPosition))),0.,1.),4.);
   float belt=1.-smoothstep(.012,.09,abs(h458-.37));
   float roof=1.-smoothstep(.038,.115,abs(h458-.89));
   float az=atan(ray458.x,-ray458.z);
   float zone=smoothstep(.26,.76,.5+.5*sin(4.8*az+.6+local458.x*.68));
   vec3 neonTint=mix(vec3(.015,.73,1.),vec3(1.,.032,.56),zone);
   float arc=h458+.07*sin(az*5.);
   float streak=.18*exp(-4.*abs(arc))+.42*exp(-24.*abs(arc-.16))+.36*exp(-48.*abs(arc+.31));
   vec3 neon458=(neonTint*streak+mix(vec3(.1,.33,1.),vec3(.98,.04,.56),zone)*(.14*roof+.34*belt))*(.84+.51*fres);
   vec2 sampleUV=vec2(.5+.495*sin(az+local458.x*.16),clamp(.574+ray458.y*.62,.03,.98));
   vec3 city458=sqrt(max(vec3(0.),promenade(texture2D(reflection458,sampleUV,1.).rgb,sampleUV)))*vec3(.82,1.,1.12);
   vec3 c;
   ${glass?`
     c=neon458*.39+vec3(.012,.021,.045)+city458*(.32+.31*fres)+.18*roof+.11*fres;
     gl_FragColor.a=mix(clamp(.56+.28*fres+.38*roof+.17*belt,.42,.97),1.,driving458);
     gl_FragColor.rgb=c;
   `:`
     float key458=.5+.5*dot(W,normalize(vec3(-.5,.84,.53)));
     float sweep=smoothstep(-.18,.23,h458);
     float rise=smoothstep(-.08,.93,W.y);
     float shadow=smoothstep(.11,.75,abs(local458.y));
     float strength=(.215+.21*key458+.135*rise+.11*shadow+.09*sweep);
     strength*=.69+.31*smoothstep(.06,.71,original.r);
     strength+=.146*exp(-6.*abs(h458-.5));
     vec3 pigment=driverColor.r<0.?vec3(.739,.006,.014):.88*driverColor;
     vec3 baseRed=pigment*(strength*strength+.045);
     float contour=1.-smoothstep(.0,.032,abs(h458-.368));
     float strip=1.-smoothstep(.002,.047,abs(h458-.902));
     float edgeLight=1.-smoothstep(.0,.023,abs(ray458.x-.36*ray458.y+.78));
     vec3 coat=vec3(.67,.84,1.)*(.43*contour+.49*strip+.19*edgeLight);
     vec3 lit=city458*(.094+.31*fres)+neon458*.18;
     vec3 cold=mix(vec3(.18,.43,1.),vec3(.95,.17,.44),zone);
     c=baseRed+coat*(.43+.7*fres)+lit+vec3(.06,.08,.13)*fres;
     c+=cold*(.048*roof+.04*belt+.12*fres);
     float blade = exp(-112.*abs(h458-.376))+.83*exp(-160.*abs(h458-.913));
     c+=vec3(.54,.65,.8)*blade*(.61+.39*fres);
     float doorLight=exp(-55.*abs(ray458.y+.19+.07*ray458.z));
     c+=vec3(.038,.12,.245)*doorLight*(.42+.58*zone);
     c+=vec3(.07,.12,.23)*smoothstep(.56,.99,ray458.y)*fres;
     vec3 clearReflection=city458*city458;
     c+=clearReflection*vec3(.158,.202,.25)*(.39+.61*shadow);
     float softbox=dot(ray458,normalize(vec3(-.35,.85,-.38)));
     float ridge=abs(softbox-.58);
     float aa458=max(fwidth(softbox),.002);
     float ribbon=1.-smoothstep(.002,.017+aa458,ridge);
     c+=vec3(1.,.95,.87)*(.12*ribbon+.09*exp(-28.*ridge))*(.23+.77*rise);
     float grain458=fract(sin(dot(floor(vec2(local458.x+.41*local458.y,local458.z-.58*local458.y)*1550.),vec2(5.37,17.93)))*2742.);
     float metal458=pow(grain458,7.)*(.025+.085*key458)*(.7+.3*fres);
     c+=mix(pigment,vec3(1.),.5)*metal458;
     c*=vec3(1.,.88,.84);
     c=mix(c,baseRed*.28+vec3(.012,.005,.008),smoothstep(0.,.73,recess458));
     // Keep light from moving street fixtures, brake lights and tunnels.
     c+=driving458*min(vec3(.23),reflectedLight.directSpecular*.31);
     float mask=smoothstep(.022,.076,diffuseColor.r-1.48*diffuseColor.g);
     gl_FragColor.rgb=mix(original,c,mask);
   `}
 }`)
}
