import {pools} from './night-lights.mjs?v=100'

// Grazing highlights, vertical light spill and panel grain in world space.
// Leave emissive strips and direction signs readable at night.
export const finishStructures=`
 varying vec3 c,local;
 varying float depth,trim;
 uniform sampler2D grain;
 uniform vec3 neon;
 ${pools}
 void main(){
   vec3 normal=normalize(cross(dFdx(local),dFdy(local)));
   float h=local.y;
   float br=max(c.r,max(c.g,c.b));
   float emit=smoothstep(.71,.965,br);
   vec2 st=vec2(local.x*.7+local.z*.82,h+.19*local.z);
   vec3 detail=texture2D(grain,st*.063).rgb-.5;
   float pool=sin(st.x*.36+h*.15);
   float n=sin(h*4.4+st.x*.063)*.5+.5;
   float spill=1./(1.+4.5*abs(h-4.09));
   float shadow=.42+.45*smoothstep(-.08,3.6,h)+.13*pool;
   float diffuse=abs(dot(normal,normalize(vec3(.3,.78,.45))));
   vec3 eye=normalize(cameraPosition-local);
   float edge=1.-clamp(abs(dot(eye,normal)),0.,1.);
   vec3 col=c*(shadow+.15*diffuse+.075*n+detail.g*.29)+detail.r*.043;
   col+=vec3(.068,.096,.162)*edge*edge;
   col+=neon*(.105*spill+.055/(1.+10.*abs(h-1.44))+.028*pool);
   col+=vec3(.21,.149,.089)*pow(.5+.5*pool,3.)*smoothstep(4.6,7.8,h)*(1.-smoothstep(8.,11.,h));
   // Batched road trim only. Use the two rail heights to form a folded
   // steel edge, with a faint longitudinal brush and grime at the kerb.
   float dh=max(fwidth(h),.003);
   if(trim>.5){
     float closeUp=1.-smoothstep(12.,62.,depth);
     if(trim<1.5){
       float upper=step(.83,h);
       float across=(h-mix(.64,.97,upper))/mix(.05,.07,upper);
       float bevel=1.-smoothstep(.015,.15+dh*11.,abs(across-.81));
       float brush=sin(480.*h+detail.g*.56)*(1.-smoothstep(.002,.008,dh));
       float spec=smoothstep(.08,.9,edge)*(.65+.35*pool);
       col*=.72+.39*across+.09*brush;
       col+=(vec3(.52,.62,.78)*bevel+neon*.14*spec)*closeUp;
     }else{
       float lip=1.-smoothstep(.002,.034+dh,.35-h);
       float dirt=1.-smoothstep(.0,.14,h);
       col*=1.-.43*dirt;
       col+=(detail.b*.063+vec3(.107,.152,.178)*lip)*closeUp;
     }
   }
   // Project running lights onto the guardrail and the lower tunnel wall.
   if(depth<74. && h<2.9)col+=carLight(local,detail.r)*(.67+.24*edge);
   col+=neon*(.13/(1.+4.2*abs(h-1.42))+.083*spill)*smoothstep(.12,.6,br);
   col=mix(col,c,emit);
   // The wet-road camera looks from below. Suppress the underside of
   // the banks and fade bright stays before its shorter far plane.
   if(cameraPosition.y<0.)col*=smoothstep(0.,.21,h)*(1.-smoothstep(70.,114.,depth));
   #ifdef NORTH_BUND
   gl_FragColor=vec4(mix(col,vec3(.37,.29,.44),.74*smoothstep(70.,345.,depth)),1.);
   #else
   gl_FragColor=vec4(mix(col,vec3(.12,.21,.31),smoothstep(48.,240.,depth)),1.);
   #endif
 }`

// Station ranges are shared by the road highlights, the scenery and the
// car lighting. Leave gaps for the junction of successive districts.
export function districts(key){
  const lake=key==='lake',port=key==='port'
  const hk=['central','crossing','pier'].includes(key)
  const tunnel=hk?(key==='crossing'?[2460,4460]:[-200,-150]):lake?[2220,2650]:port?[1470,1760]:[555,680]
  const bridge=lake?[480,1280]:port?[3910,4180]:null
  const festival=hk?[]:lake?[[1500,1820],[4670,4930],[6770,7110]]:port?[[2200,2450],[3020,3360]]:[[12,185],[748,985]]
  const dock=port?[[0,390],[790,1200],[2500,2850],[3480,3810]]:[]
  const within=(d,range,pad=0)=>range&&d>=range[0]-pad&&d<=range[1]+pad
  if(key==='xuhui')return {
    tunnel:[-200,-150],bridge:null,festival:[],dock:[],within,
    open:d=>within(d,[38,124])||within(d,[335,485])||within(d,[800,915])||
      within(d,[1115,1420])||within(d,[1640,1740])||within(d,[2640,2990])||
      within(d,[3750,3890])||within(d,[5310,5480]),shade:()=>0
  }
  if(key==='bund'||key==='bundDrift'){
    const drift=key==='bundDrift'
    return {tunnel:[-200,-150],bridge:drift?null:[1450,1640],festival:[],dock:[],within,
      open:d=>drift||d<2980||d>4620,shade:()=>0}
  }
  const open=d=>hk?(key==='central'?(d<315||d>800):key==='pier'||within(d,tunnel,16)||d>5830||d<260):within(d,tunnel,8)||within(d,bridge,6)||dock.some(r=>within(d,r,6))
  const shade=d=>Math.min(1,Math.max(0,(d-tunnel[0]+10)/16),Math.max(0,(tunnel[1]-d+10)/16))
  return {tunnel,bridge,festival,dock,open,shade,within}
}

// Populate existing 60–80 m scenery batches. This keeps distant sections
// frustum culled without creating a draw call per cable, rib or container.
export function districtBuilder({key,district,sample,face,strip}){
  const {bridge,tunnel,festival,dock,within}=district
  const port=key==='port',drift=key==='drift'
  const ice=key==='crossing'?0xffe5ac:drift?0xff87f5:port?0xffcc6c:0x75f9ff
  const shade=drift?0xa637c2:port?0xbb592d:0x26719c
  const edge=drift?0x652381:port?0x75412b:0x24425c
  const at=(s,x,y)=>sample(s,y,x)
  function panel(d,l,y,r,h,c){face(at(d,l,y),at(d,r,y),at(d,r,h),at(d,l,h),c)}
  // Inclined box beam, with independently shaded faces. All positions are
  // road stations so the bridge follows the local reference frame.
  function beam(d,x,y,end,X,Y,w,depth,front,side,top){
    const a=at(d,x-w,y),b=at(d,x+w,y),c=at(end,X+w,Y),f=at(end,X-w,Y)
    const a1=at(d+depth,x-w,y),b1=at(d+depth,x+w,y),c1=at(end+depth,X+w,Y),f1=at(end+depth,X-w,Y)
    face(a,b,c,f,front)
    face(a,f,f1,a1,side);face(b,c,c1,b1,side)
    face(f,c,c1,f1,top);face(a1,b1,c1,f1,side)
  }
  function pylon(d,high,reach){
    // A pair of V-shaped pylons with a fan of cable stays on each bank.
    for(const side of [-1,1]){
      const leg=side*10.55,tip=side*3.25
      beam(d,leg,-1,d,tip,high,1.12,3.6,0x466384,0x243650,0xa9bed4)
      beam(d-.05,leg,.25,d-.05,tip,high,.67,.035,0x708ca6,0x54748f,0xd9f2ff)
      beam(d-.09,leg-side*.61,.25,d-.09,tip-side*.61,high,.068,.06,ice,ice,ice)
      beam(d,leg-1.55*side,9.8,d,tip+side*.82,high-9,.24,2.8,0x324057,0x557189,ice)
      panel(d-.15,tip-.24,high-.8,tip+.24,high-.22,0xff5e40)
      for(let k=1;k<16;k++){
        const t=k/16,h=high*t,x=leg+(tip-leg)*t
        panel(d-.11,x-.56,h,x+.56,h+.066,k%4===0?ice:0x293958)
      }
      for(let k=1;k<=10;k++){
        const y=high*(.53+.041*k)
        const x=leg+(tip-leg)*y/high
        for(const dir of [-1,1]){
          const anchor=d+dir*(k*reach/10)
          const mid=at(d+1.8,x,y),foot=at(anchor,side*9.35,1.25)
          const light=k%3?0x91aebc:ice
          face(at(d+1.8,x+.1,y),at(anchor,side*9.35+.1,1.25),foot,mid,light)
          face(at(d+1.8,x,y-.17),at(anchor,side*9.35,1.08),foot,mid,0x6187a1)
          strip(anchor-.35,anchor+.35,side*9.35,.35,side*9.35,1.39,0x536676)
          // Illuminated cable sockets, with a recessed amber marker.
          strip(anchor-.43,anchor+.43,side*9.23,.46,side*9.23,1.59,0x1a2d46)
          strip(anchor-.32,anchor+.32,side*9.21,1.26,side*9.21,1.48,ice)
          panel(anchor-.42,side*9.16,1.31,side*9.56,1.5,0xffd385)
        }
      }
    }
    for(const h of [11.6,high-4]){
      const r=10.55-7.3*h/high
      panel(d+.38,-r,h,r,h+1.1,0x375068)
      panel(d+.36,-r,h+.12,r,h+.23,ice)
      strip(d+.38,d+3.34,-r,h,r,h,0x15233b)
    }
  }
  function gallery(d,end,i,entrance){
    if(key==='crossing'){
      // Flat coffered ceiling and ceramic cladding, batched with the barrier.
      const joint=i%12===0
      strip(d,end,-8.56,6.54,8.56,6.54,joint?0x22262d:0x393a40)
      for(const s of [-1,1]){
        const x=8.56*s
        strip(d,end,x,0,x,6.54,joint?0x717676:0xb9b7ab)
        strip(d,end,x-.04*s,1,x-.04*s,1.68,0x4a655e)
        strip(d,end,x-.05*s,1.68,x-.05*s,1.77,0xc8b884)
        for(const y of [2.35,3.15,3.95,4.75,5.55])strip(d,end,x-.025*s,y,x-.025*s,y+.025,0x616862)
        strip(d,end,x-.06*s,4.21,x-.06*s,4.55,0x317471)
        strip(d,end,x,5.6,7.5*s,6.54,0x555657)
        for(const a of [2.45,6.3]){
          strip(d,end,a*s,6.39,(a+.41)*s,6.39,0x1c1d22)
          if(i%4<3)strip(d,end,(a+.07)*s,6.36,(a+.34)*s,6.36,0xffebc6)
        }
        if(i%32===0){
          strip(d,d+1.7,x-.1*s,1.35,x-.1*s,3.92,0x313532)
          strip(d+.2,d+1.5,x-.14*s,1.56,x-.14*s,3.25,0xae3820)
          strip(d,d+1.7,x-.15*s,3.47,x-.15*s,3.86,0x40ffab)
        }
        if(entrance)panel(d,x,0,s*12,7,0x6a727c)
      }
      if(entrance){panel(d,-12,6.54,12,9,0x58616a);panel(d-.06,-12,8.5,12,8.7,0xffe8bb)}
      if((i-1230)%100===0){
        const t=d+.18
        panel(t,-8.55,5.17,8.55,6.5,0x1a2023)
        for(const a of [-5,0,5]){
          panel(d,a-.71,5.21,a+.71,6.46,0x041815)
          panel(d-.04,a-.09,5.55,a+.09,6.28,0x50ff98)
          for(const s of [-1,1]){
            const p=(u,y)=>at(d-.04,a+s*u,y)
            face(p(0,5.32),p(.48,5.8),p(.48,6.04),p(0,5.56),0x45ff94)
          }
        }
      }
      return
    }
    // Faceted vaulted roof with continuous rails and inset strip lighting.
    const rib=i%8===0,bright=i%32===0
    const rear=rib?0x273852:0x101929
    strip(d,end,-6.2,7.72,6.2,7.72,rear)
    if(entrance){
      panel(d,-10.7,7.7,10.7,9.6,0x233744)
      panel(d-.04,-10.8,8.18,10.8,8.5,ice)
      panel(d-.05,-10.8,8.65,10.8,8.77,shade)
    }
    for(const s of [-1,1]){
      const x=s*8.72
      if(entrance)panel(d,x,0,10.7*s,8.22,0x3d5060)
      strip(d,end,x,0,x,5.15,rib?0x425575:0x273647)
      strip(d,end,x,5.15,6.2*s,7.72,rib?0x536276:0x142238)
      // Recessed service joints, high cable tray and low marker lamps.
      // Follow local stations through the chicane instead of stretching
      // one long box diagonally across a corner.
      if(i%2===0)strip(d,d+.052,8.68*s,1.83,8.68*s,3.94,0x0c1422)
      strip(d,end,8.65*s,4.63,8.65*s,4.99,0x0a1425)
      strip(d,end,8.62*s,4.66,8.62*s,4.74,0x637185)
      strip(d,end,8.62*s,4.86,8.62*s,4.92,0x48678a)
      if(i%8===4){
        strip(d,end,8.61*s,1.69,8.61*s,1.82,0xffca74)
        strip(d,end,8.59*s,1.78,8.59*s,1.82,0xfff6da)
      }
      if(i%8>=2&&i%8<=5){
        strip(d,end,8.65*s,2.31,8.65*s,3.48,0x0a1728)
        for(let j=0;j<6;j++){
          const h=2.38+j*.18
          strip(d,end,8.61*s,h,8.64*s,h+.079,0x44566b)
        }
        strip(d,d+.07,8.6*s,2.31,8.6*s,3.48,0x1a2633)
      }
      strip(d,end,x-.04*s,.95,x-.04*s,1.83,edge)
      strip(d,end,x-.06*s,1.38,x-.06*s,1.52,ice)
      strip(d,end,x-.045*s,3.93,x-.045*s,4.3,shade)
      for(const y of [2.14,2.52,2.9,3.28,3.66]){
        strip(d,end,x-.025*s,y,x-.025*s,y+.024,0x162333)
      }
      strip(d,end,s*4.95,7.51,s*4.95,7.71,0x19232e)
      strip(d,end,s*4.95,7.51,s*4.76,7.51,0x3b5461)
      if(i%24===1){
        strip(d,d+1.53,x-.09*s,1.85,x-.09*s,3.65,0x121d28)
        strip(d+.09,d+1.4,x-.12*s,1.86,x-.12*s,3.55,0x354255)
        strip(d+.1,d+1.4,x-.15*s,3.25,x-.15*s,3.55,0x99ffbb)
      }
      strip(d,end,x-.05*s,4.04,x-.05*s,4.18,ice)
      strip(d,end,s*5.3,7.67,s*5.67,7.67,edge)
      strip(d,end,s*1.14,7.67,s*1.22,7.67,0x42617b)
      strip(d,end,s*2.84,7.66,s*2.84,7.45,0x183050)
      strip(d,end,s*2.84,7.45,s*3.22,7.45,0x384461)
      strip(d,end,s*2.84,7.43,s*2.90,7.43,shade)
      if(i%8>=1&&i%8<=6)strip(d,end,s*2.96,7.42,s*3.16,7.42,ice)
      if(i%8<5)strip(d,end,s*5.33,7.62,s*5.59,7.62,0xfff1df)
      if(rib){
        const inner=x-.21*s
        panel(d,x,0,inner,5.22,0x172236)
        strip(d,d+.45,inner,0,inner,5.15,0x43536d)
        strip(d,d+.46,inner,5.15,s*6,7.55,0x44506a)
        strip(d,d+.42,s*6,7.4,0,7.4,0x202d44)
        strip(d,d+.068,s*6,7.38,0,7.38,0x758697)
        strip(d,d+.43,s*8.34,4.4,s*8.34,5.24,0x102032)
        strip(d+.055,d+.36,s*8.33,4.49,s*8.33,5.06,0xffdca1)
        if(bright){
          strip(d,d+.23,inner-.04*s,1.72,inner-.04*s,5.15,ice)
          strip(d,d+.23,inner-.04*s,5.15,s*6,7.49,ice)
          strip(d,d+.23,s*6,7.36,0,7.36,ice)
        }
      }
    }
  }
  function crane(d,side){
    // Working quay: braced steel legs, diagonal jib, hoist and service cabin.
    const x=side*17
    // The first crane straddles the lap seam, where the quay ends.
    // Support both running rails over the water on a piled concrete apron.
    const left=x-5.3,right=x+5.3
    strip(d-7.8,d+8.2,left,.02,right,.02,0x394454)
    for(const edge of [left,right]){
      strip(d-7.8,d+8.2,edge,-1.16,edge,.02,0x1c2a3d)
      strip(d-7.8,d+8.2,edge,.02,edge,.14,0xd89546)
    }
    for(const end of [d-7.8,d+8.2]){
      panel(end,left,-1.16,right,.02,0x253449)
      panel(end,left,.02,right,.14,0xeda753)
      for(let j=0;j<5;j++){
        const a=left+.36+j*2.36
        panel(end-.04,a,-1.16,a+.59,.18,0x111d2a)
        panel(end-.05,a,.045,a+.59,.14,0xffcc6a)
      }
    }
    for(const dir of [-1,1]){
      const track=x+dir*3
      strip(d-7.48,d+7.96,track-.38,.072,track+.38,.072,0x8a94a3)
      strip(d-7.5,d+7.95,track,.072,track,.31,0x354051)
      for(let i=-7;i<8;i++)strip(d+i,d+i+.52,track-side*.055,.13,track-side*.055,.28,0xffc95a)
      beam(d+dir*6,x+dir*3,0,d,x+dir*1.6,14,.46,1.1,0xd05e25,0x883a1f,0xf9b256)
      beam(d, x+dir*1.57,14,d,x,23,.22,.36,0xd88a46,0x4a2c29,0xffcea5)
      strip(d-6,d+6,x+dir*3,.18,x+dir*3,1.2,0x412f29)
    }
    for(const h of [14,15.4])strip(d-14,d+20,x,h,x,h+.4,0xff9e4c)
    for(let j=-14;j<20;j+=2){
      face(at(d+j,x,14.36),at(d+j+.23,x,14.36),at(d+j+2,x,15.43),at(d+j+1.77,x,15.43),0xc27633)
      strip(d+j,d+j+.09,x,14.35,x,15.5,0x874320)
    }
    for(let j=0;j<9;j++){
      const f=j/9
      const y=f*14,x1=x-(3-1.4*f),x2=x+(3-1.4*f)
      face(at(d-6*(1-f),x1,y),at(d+6*(1-f),x2,y+1.4),at(d+6*(1-f),x2,y+1.6),at(d-6*(1-f),x1,y+.2),0xb1542a)
    }
    strip(d-9,d-5,x-side*.06,12.1,x-side*.06,15.4,0x293445)
    strip(d-8.8,d-5.2,x-side*.14,13.3,x-side*.14,14,0xffda78)
    for(const dir of [-1,1]){
      const tip=d+(dir<0?-14:20)
      face(at(d,x,23),at(tip,x,15.6),at(tip,x,15.47),at(d,x,22.87),0xb4abb1)
    }
    panel(d-.1,x-.26,22.9,x+.26,23.35,0xff4d2f)
    for(const j of [13,14])strip(d+j,d+j+.07,x,8.1,x,14,0x302536)
    strip(d+12.6,d+14.4,x,7.8,x,8.44,ice)
  }
  function cargo(d,i){
    const palette=[0x296689,0xb35032,0x33517a,0x177072,0xbc6431,0x644b62]
    const n=1+(i*7%3)
    const x=-11.6
    for(let j=0;j<n;j++){
      const col=palette[(i+2*j)%palette.length],y=j*2.66
      panel(d,-14.1,y,x,y+2.64,0x222e3f)
      for(const dx of [.09,.65,1.22,1.34,1.94,2.45]){
        panel(d-.03,x-dx,y+.065,x-dx-.034,y+2.56,0x637681)
      }
      for(let k=0;k<5;k++){
        const h=y+.17+k*.51
        panel(d-.02,-14.1,h,x,h+.05,0x131d2e)
      }
      strip(d,d+9.7,x,y,x,y+2.64,col)
      strip(d,d+9.7,x,y+2.64,x-2.6,y+2.64,0x657583)
      strip(d,d+9.7,x+.05,y+.08,x+.05,y+.16,0x161e30)
      for(let k=0;k<24;k++)strip(d+.22+k*.4,d+.31+k*.4,x+.05,y+.21,x+.05,y+2.49,0x203548)
      strip(d+.86,d+2.18,x+.08,y+1.36,x+.08,y+2.04,0xa5b5b4)
      for(let k=0;k<4;k++){
        const h=y+1.48+k*.13
        strip(d+.94,d+2.04-.39*(k%2),x+.1,h,x+.1,h+.048,0x183347)
      }
      strip(d+8.81,d+9.25,x+.08,y+2.24,x+.08,y+2.49,0xffca72)
    }
  }
  function flags(d,i){
    const col=i%3===0?ice:drift?0x8d68ff:port?0xfd5c43:0x0bd9ac
    for(const s of [-1,1]){
      const x=9*s
      strip(d,d+.12,x,0,x,6.4,0x495063)
      const a=(t,y,offset=.044)=>at(d+t*.7-offset,x-t*.54*s,y)
      face(a(0,2.1,0),a(1.55,3.1,0),a(1.55,6.4,0),a(0,6.4,0),col)
      for(let k=0;k<3;k++){
        const h=3.2+k*.86
        face(a(.18,h),a(1.45,h+.62),a(1.45,h+.82),a(.18,h+.2),0x142634)
      }
      strip(d,d+.2,x,6.4,x,6.56,0xf6ffff)
    }
  }
  return (d,end,i)=>{
    const crossed=s=>s>=d&&s<end
    if(within(d,tunnel)){
      gallery(d,end,i,d-tunnel[0]<end-d-.0001)
      return true
    }
    if(within(d,bridge)){
      for(const s of [-1,1]){
        strip(d,end,s*9.45,0,s*9.45,1.32,0x25374a)
        strip(d,end,s*9.39,1.1,s*9.39,1.19,ice)
        if(i%4===0){
          strip(d,d+.3,s*9.37,.22,s*9.37,1.42,0x708b98)
          strip(d,d+.31,s*9.36,1.37,s*9.36,1.52,ice)
        }
      }
      if(port){
        if(crossed(4040))pylon(4040,34,116)
      }else for(const s of [680,1080])if(crossed(s))pylon(s,52,184)
      return true
    }
    if(i%10===0&&festival.some(r=>within(d,r)))flags(d,i/10)
    if(dock.some(r=>within(d,r))){
      if(i%9===0)cargo(d,i/9)
      if(i%96===0)crane(d,1)
      strip(d,end,8,0,24,-.1,i%6===0?0x1e2c3b:0x192839)
      strip(d,end,10.92,-.003,11.12,-.003,0xd69548)
      strip(d,end,24,-1.15,24,-.1,0x1e2c3d)
      if(i%6===0)strip(d,end,11.17,0,11.31,0,0xffd28b)
      if(i%12===2){
        strip(d,d+.37,11.02,0,11.02,.86,0x252f3d)
        strip(d,d+.37,11.02,.7,11.02,.84,0xffb25d)
        panel(d,10.93,.81,11.45,.95,0xffde87)
      }
      if(!dock.some(r=>within(d-(end-d),r)))panel(d,8,-1.11,24,-.1,0x1a2a3c)
      if(!dock.some(r=>within(end,r)))panel(end,8,-1.11,24,-.1,0x1a2a3c)
    }
    return false
  }
}
