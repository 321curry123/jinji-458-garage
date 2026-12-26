// Share the racing sky orientation and atlas gutters with paint and wet tarmac.
export function shoreSample(west='lake',east='marina'){
 return `
 vec3 shore(float section,float offset,float height){
   float idx=mod(section,4.);
   float level=idx<.5?.633:idx<1.5?.139:idx<2.5?.632:.126;
   float base=(idx<.5||(idx>1.5&&idx<2.5))?.5:0.;
   vec2 st=vec2(clamp(.5+offset*.526,.003,.997),clamp(level+height,.004+base,.496+base));
   vec3 c=idx<1.5?texture2D(${west},st).rgb:texture2D(${east},st).rgb;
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
`
}
