// Cabin coordinates are metres. X points aft, Y up and Z to the driver's door.
// Rows: station, half-width, face, bolster rise, centre-panel half-width, back.
// Curves are continuous through the head restraint and around the thigh rolls.
const fdBack = [
 [ .315,.174,.145,.011,.115,.231],
 [ .370,.208,.131,.045,.126,.251],
 [ .432,.224,.124,.088,.128,.261],
 [ .506,.227,.123,.102,.124,.276],
 [ .585,.222,.147,.097,.120,.297],
 [ .665,.217,.182,.093,.121,.315],
 [ .731,.210,.197,.084,.125,.331],
 [ .772,.197,.208,.067,.124,.341],
 [ .806,.174,.222,.036,.119,.352],
 [ .839,.139,.224,.014,.104,.358],
 [ .878,.124,.221,.002,.098,.363],
 [ .941,.117,.220,.000,.093,.361],
 [ .975,.109,.230,.000,.086,.352],
 [ .999,.091,.246,.000,.070,.337],
 [1.013,.054,.264,.000,.037,.321],
 [1.017,.012,.280,.000,.007,.304]
]
const evoBack = [
 [ .305,.190,.136,.025,.134,.238],
 [ .367,.225,.119,.081,.124,.247],
 [ .427,.238,.115,.130,.115,.258],
 [ .481,.236,.125,.153,.112,.266],
 [ .546,.223,.147,.141,.109,.275],
 [ .610,.213,.174,.118,.112,.292],
 [ .661,.223,.188,.086,.125,.309],
 [ .717,.245,.197,.086,.149,.318],
 [ .750,.246,.205,.076,.151,.326],
 [ .781,.232,.211,.055,.143,.333],
 [ .812,.194,.222,.033,.129,.341],
 [ .846,.143,.226,.011,.109,.344],
 [ .873,.127,.218,.007,.099,.345],
 [ .956,.121,.208,.003,.099,.341],
 [ .987,.113,.212,.000,.090,.334],
 [1.002,.093,.227,.000,.074,.326],
 [1.006,.055,.251,.000,.042,.303]
]
const fdBase = [
 [-.268,.139,.328,.003,.085,.302],[-.254,.187,.375,.004,.118,.277],
 [-.223,.207,.401,.013,.137,.269],[-.18,.219,.406,.025,.143,.263],
 [-.10,.226,.386,.051,.137,.260],[.003,.223,.366,.071,.128,.260],
 [.088,.218,.358,.068,.125,.261],[.164,.212,.352,.033,.120,.264],
 [.219,.187,.327,.009,.118,.276],[.245,.148,.310,.001,.095,.288]
]
const evoBase = [
 [-.294,.156,.316,.007,.105,.297],[-.277,.202,.375,.015,.134,.270],
 [-.242,.218,.396,.024,.142,.258],[-.165,.234,.389,.051,.141,.252],
 [-.075,.24,.364,.089,.128,.251],[.031,.238,.343,.121,.117,.253],
 [.128,.227,.339,.096,.115,.253],[.194,.202,.319,.027,.111,.262],
 [.225,.178,.305,.007,.093,.279]
]
const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
const gaussian=(s,k,r)=>Math.exp(-(((s-k)/r)**2))
function sample(rows,steps=3){
 const points=[]
 for(let i=0;i<rows.length-1;i++){
  const a=rows[Math.max(i-1,0)],b=rows[i],c=rows[i+1],d=rows[Math.min(i+2,rows.length-1)]
  for(let j=0;j<steps;j++){
   const t=j/steps
   points.push(b.map((v,k)=>v+.5*t*(c[k]-a[k]+t*(2*a[k]-5*v+4*c[k]-d[k]+t*(3*(v-c[k])+d[k]-a[k])))))
  }
 }
 return points.concat([rows.at(-1)])
}

// Construct two symmetric half shells. Slot walls return into the rear face,
// so the EVO's harness openings have real depth from both sides.
export function seatSurfaces(evo){
 const parts=[]
 for(const back of [true,false]){
  function patch(name,rows,reverse=false,skip=null){parts.push({name,rows,reverse,skip,back})}
  const profile=sample(back?(evo?evoBack:fdBack):(evo?evoBase:fdBase))
  const isPort=back&&evo
  for(const sign of [1,-1]){
   const section=profile.map(([s,w,f,h,c,b])=>{
    const pt=(z,r)=>back?[f-r,s,sign*z]:[s,f+r,sign*z]
    const rise=back?b-f:f-b
    const u=w-c
    const crease=back?(evo?[.426,.556,.656,.839]:[.448,.562,.685,.779,.846]):(evo?[-.19,-.065,.064]:[-.174,-.063,.051])
    const fold=crease.reduce((p,q)=>p-.006*gaussian(s,q,.007),0)
    const lip=Math.min(.011,rise*.22)
    const round=back?(evo?.72:.55):.62
    const edge=pt(w,h*round-lip)
    return [
     pt(0,fold),pt(c*.25,fold-.001),pt(c*.5,fold-.002),
     pt(c*(evo?(back?.58+.34*Math.min(1,Math.max(0,(s-.38)/.29)):.78):.77),fold-.003),pt(c*.945,fold-.006),pt(c,-.011),
     pt(c+u*.07,-.006),pt(c+u*.16,h*.39),pt(c+u*.32,h*.84),
     pt(c+u*.49,h),pt(c+u*.69,h*.97-.002),pt(c+u*.9,h*.85-.006),
     edge,pt(w*.995,-rise*.46),pt(w*.95,-rise*.76),
     pt(w*.90,-rise*.91),pt(w*.77,-rise),pt(w*.55,-rise-.004),
     pt(w*.28,-rise-.006),pt(0,-rise-.007)
    ]
   })
   // Main surface is parameterised from the centre seam round to the spine.
   const first=21,last=26,neg=sign<0
   if(isPort){
    for(let i=first;i<=last;i++){
     const row=section[i], y=profile[i][0],t=(i-first)/(last-first)
     const a=.060+.028*t,b=.146-.016*t
     const rim=(z,isRear)=>[isRear?profile[i][5]-.007:profile[i][2]-.004,
       y+.163*(z-.11),sign*z]
     for(const [k,z] of [[1,a-.013],[2,a],[3,b-.014],[4,b],[5,b+.007],[18,a],[17,b-.014],[16,b]])row[k]=rim(z,k>=16)
    }
    // Split at the actual aperture, including the upper and lower returns.
    patch('edge',section.slice(first,last+1).map(r=>[r[2],r[18]]),neg)
    patch('edge',section.slice(first,last+1).map(r=>[r[16],r[4]]),neg)
    for(const i of [first,last]){
     const r=section[i]
     patch('edge',[[r[2],r[3],r[4]],[r[18],r[17],r[16]]],neg!==(i===first))
    }
   }
   // Each cell belongs to exactly one fabric. No overlapping skins at grazing angles.
   function surface(i,j){
    if(isPort&&i>=first&&i<last&&((j>=2&&j<4)||(j>=16&&j<18)))return null
    if(evo&&j>=12&&j<16&&i>=3&&i<section.length-4)return 'edge'
    if(evo&&back&&i>=5&&i<17&&j===7)return 'inlay'
    if(i>=4&&i<(back?(evo?19:26):(evo?17:19))&&j<(evo?3:5))return 'inlay'
    return 'hide'
   }
   for(const name of (evo?['hide','edge','inlay']:['hide','inlay'])){
    patch(name,section,neg,(i,j)=>surface(i,j)!==name)
   }
   for(const i of [0,section.length-1]){
    const r=section[i],outer=r.slice(0,13),rear=r.slice(12).reverse()
    patch('hide',[outer,outer.map((_,j)=>rear[Math.round(j*(rear.length-1)/(outer.length-1))])],neg!==(i===0))
   }
   function welt(start,end,column,width){
    const rows=[]
    for(const r of section.slice(start,end+1)){
     const at=t=>{
      const p=blend(r[column],r[column+1],t)
      p[back?0:1]+=back?-.0014:.0014
      return p
     }
     rows.push([at(.08),at(.08+width)])
    }
    patch('welt',rows,neg)
   }
   welt(3,section.length-5,9,.104)
   if(!evo)welt(4,back?26:19,5,.21)
  }
 }
 return parts
}

// Combine all patches by finish, and instance the geometry on the other side.
export function installSportSeats(shell,evo,{Group,Plane,Mesh,Material,pad,decal,redraw}){
 const finishes={
  hide:[evo?0x1b1c23:0x242832,evo?.78:.51],
  inlay:[evo?0xbd7804:0x32343a,evo?.77:.61],
  edge:[0x0e1015,.35],
  welt:[evo?0xf9b62c:0x777982,.71]
 }
 const chair=new Group()
 chair.name=evo?'Huracán · sport shell':'FD · touring seat'
 const parts=seatSurfaces(evo)
 for(const [name,[color,roughness]] of Object.entries(finishes)){
  const xyz=[],indices=[],uv=[]
  for(const p of parts.filter(part=>part.name===name)){
   const refs=new Map(),width=p.rows[0].length
   function vertex(r,k){
    const key=r*width+k
    if(!refs.has(key)){
     const point=p.rows[r][k]
     refs.set(key,xyz.length/3)
     xyz.push(...point)
     if(name==='inlay')uv.push(point[2],point[p.back?1:0])
    }
    return refs.get(key)
   }
   for(let i=1;i<p.rows.length;i++){
    for(let j=1;j<width;j++){
     if(p.skip?.(i-1,j-1))continue
     const a=vertex(i-1,j-1),b=vertex(i-1,j),c=vertex(i,j-1),d=vertex(i,j)
     if(p.reverse)indices.push(a,c,b,b,c,d)
     else indices.push(a,b,c,b,d,c)
    }
   }
  }
  if(!xyz.length)continue
  const g=new Plane(1,1),Attribute=g.attributes.position.constructor
  g.deleteAttribute('uv');g.deleteAttribute('normal')
  g.setAttribute('position',new Attribute(new Float32Array(xyz),3))
  if(uv.length)g.setAttribute('uv',new Attribute(new Float32Array(uv),2))
  g.setIndex(indices)
  g.computeVertexNormals()
  const mat=new Material({name:chair.name+' · '+name,color,roughness,metalness:0,side:2,
   emissive:color,emissiveIntensity:name==='welt'?.48:.19})
  // Average the two centreline normals, including the specular on the head pad.
  const normals=g.attributes.normal
  for(let i=0;i<normals.count;i++)if(Math.abs(xyz[i*3+2])<1e-7)normals.setZ(i,0)
  g.normalizeNormals()
  if(name==='inlay')upholstery(mat,evo)
  const m=new Mesh(g,mat)
  m.castShadow=true
  chair.add(m)
 }
 for(const side of [-1,1]){
  pad(chair,-.005,.242,side*.147,.474,.025,.034,0x0e1016,0,.005)
  pad(chair,-.013,.259,side*.147,.412,.022,.027,0x343841,0,.005)
 }
 if(evo){
  const crest=new Image()
  const badge=decal(chair,crest,.207,.92,0,.044,.051,-Math.PI/2,-.105)
  badge.material.alphaTest=.38
  badge.material.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
     '#include <map_fragment>\n if (diffuseColor.r < 0.045) discard;')
  }
  crest.onload=()=>{badge.material.map.needsUpdate=true;redraw()}
  crest.src='lamborghini.png'
 }
 const spacing=evo?.392:.365
 for(const side of [1,-1]){
  const seat=side>0?chair:chair.clone()
  seat.position.set(evo?-.009:.035,0,side*spacing)
  shell.add(seat)
  pad(shell,.092,.394,side*(spacing-.229),.052,.076,.028,0x14141b,.19,.012)
  pad(shell,.083,.432,side*(spacing-.229),.037,.013,.023,0xa6211b,.19,.004)
 }
}

// The FD uses a five-speed lever and a separate handbrake on a low tunnel.
export function fitFdTunnel(shell,pad){
 const hide=0x1c2028,trim=0x0f1117,alloy=0x777981
 pad(shell,-.006,.364,0,1.04,.182,.239,trim,0,.038)
 pad(shell,.142,.461,0,.356,.064,.219,hide,0,.027)
 pad(shell,-.176,.453,0,.267,.026,.201,hide,0,.012)
 pad(shell,-.204,.472,0,.145,.018,.143,trim,0,.009)
 for(let i=0;i<5;i++)pad(shell,-.205+i*.003,.482+i*.009,0,.128-i*.018,.016,.118-i*.017,i%2?hide:trim,.02,.007)
 pad(shell,-.187,.533,0,.024,.062,.024,alloy,-.107,.009)
 pad(shell,-.184,.569,0,.058,.061,.056,hide,0,.027)
 pad(shell,-.184,.599,0,.032,.004,.032,alloy,0,.002)
 pad(shell,.016,.475,.115,.196,.037,.032,trim,-.17,.013)
 pad(shell,-.111,.5,.115,.124,.031,.032,hide,-.17,.014)
 pad(shell,-.179,.512,.115,.014,.018,.019,alloy,-.17,.006)
 const x=-.398
 pad(shell,x,.534,0,.131,.251,.234,hide,.41,.037)
 pad(shell,x+.058,.565,0,.013,.097,.189,trim,.41,.006)
 pad(shell,x+.072,.533,0,.014,.037,.151,0x151e22,.41,.005)
 for(let i=-1;i<=1;i++){
  pad(shell,x+.039,.625,i*.065,.029,.039,.043,trim,.41,.013)
  pad(shell,x+.055,.63,i*.065,.006,.025,.026,alloy,.41,.003)
 }
}

// Leather perforations fade beyond the close-up distance to avoid moiré.
// Work in seat-local coordinates so this detail follows the exploded view.
function upholstery(mat,evo){
 mat.customProgramCacheKey=()=>evo?'seat-evo':'seat-fd'
 mat.onBeforeCompile=shader=>{
  const varying='varying vec2 upholsteryUV;\n'
  shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n upholsteryUV=uv;')
  shader.fragmentShader=varying+shader.fragmentShader.replace('#include <dithering_fragment>',`
   vec2 uvLeather=upholsteryUV;
   float along=uvLeather.y;
   vec2 micro=uvLeather*186.;
   float dx=max(fwidth(micro.x),fwidth(micro.y));
   micro.x+=.5*mod(floor(micro.y),2.);
   float dimples=(1.-smoothstep(.088,.196+.14*dx,length(fract(micro)-.5)))*(1.-smoothstep(.29,.97,dx));
   float joint=abs(fract((along+.007)/${evo?'0.112':'0.103'})-.5);
   float seam=(1.-smoothstep(.006,.018+fwidth(along)*7.,joint))*(1.-smoothstep(.004,.012,fwidth(along)));
   float thread=step(.26,fract(uvLeather.x*172.))*(1.-smoothstep(.38,.86,dx));
   float stitch=(1.-smoothstep(.004,.012+fwidth(along)*5.,abs(joint-.042)))*thread;
   gl_FragColor.rgb*=1.-.36*dimples-.42*seam;
   gl_FragColor.rgb+=vec3(.12,.113,.095)*stitch;
   #include <dithering_fragment>
  `)
 }
}

// Showroom instruments, independent of the overlaid driving camera. The face is
// drawn once per loaded car. Both the dial binnacle and the wheel have depth.
function instrumentFace(evo){
 const cv=document.createElement('canvas')
 cv.width=960;cv.height=360
 const g=cv.getContext('2d')
 const amber='#ffe2a7',white='#eef3ff',gold='#ffd244',red='#ff4837'
 const pi=Math.PI
 function text(t,x,y,size,col=white,weight=600){
  g.font=weight+' '+size+'px Arial';g.fillStyle=col;g.textAlign='center'
  g.textBaseline='middle';g.fillText(t,x,y)
 }
 function disc(x,y,r,color){
  g.beginPath();g.arc(x,y,r,0,2*pi);g.fillStyle=color;g.fill()
 }
 function stroke(x,y,r,a,b,w,col){
  g.beginPath();g.arc(x,y,r,a,b);g.lineWidth=w;g.strokeStyle=col;g.stroke()
 }
 function tick(x,y,r,a,n,w,col){
  g.save();g.translate(x,y);g.rotate(a);g.fillStyle=col;g.fillRect(r-n,-w/2,n,w);g.restore()
 }
 function meter(x,y,r,steps,scale,needle,label){
  const a=.74*pi,span=1.52*pi
  disc(x,y,r,'#444856');disc(x,y,r-3,'#161820');disc(x,y,r-10,'#06070b')
  const shade=g.createRadialGradient(x,y,0,x,y,r)
  shade.addColorStop(0,'#151622');shade.addColorStop(1,'#09090c')
  disc(x,y,r-14,shade)
  for(let i=0;i<=steps*5;i++){
   const q=a+span*i/(steps*5),strong=i%5===0
   const col=label==='x1000 r/min'&&i>=37?red:amber
   tick(x,y,r*.88,q,(strong?.116:.054)*r,strong?4:2,col)
   if(strong)text(i/5*scale,x+r*.66*Math.cos(q),y+r*.66*Math.sin(q),r*.184,col)
  }
  text(label,x,y+r*.38,r*.11,amber)
  tick(x,y,r*.81,a+needle*span,r*.96,5,'#ff6a27')
  disc(x,y,11,'#555361');disc(x,y,8,'#17151b')
 }
 if(evo){
  g.fillStyle='#080d16';g.beginPath()
  for(const [x,y]of [[5,104],[117,6],[843,6],[955,104],[926,338],[34,338]])g.lineTo(x,y)
  g.closePath();g.fill()
  stroke(480,183,155,.77*pi,2.24*pi,9,'#586070')
  stroke(480,183,155,1.955*pi,2.24*pi,10,red)
  for(let i=0;i<=45;i++){
   const a=(.77+i*1.47/45)*pi
   tick(480,183,145,a,i%5?8:17,i%5?2:5,i>=39?red:white)
   if(i%5===0)text(i/5,480+109*Math.cos(a),183+109*Math.sin(a),24,i>=39?red:white)
  }
  text('N',480,159,94,gold,900);text('0',480,230,43);text('km/h',480,266,17)
  text('STRADA',480,319,20,gold);text('OIL',157,122,22);text('FUEL',809,122,22)
  for(let i=0;i<12;i++){
   g.fillStyle=i<7?gold:'#535564';g.fillRect(74+i*15,157,10,19)
   g.fillStyle=i<10?'#92dafa':'#535564';g.fillRect(706+i*15,157,10,19)
  }
  text('90 °C',162,223,34);text('78 %',800,223,34)
 }else{
  g.fillStyle='#09090e';g.beginPath();g.roundRect(0,12,960,336,125);g.fill()
  meter(326,179,158,9,1,.093,'x1000 r/min')
  meter(633,179,146,14,20,0,'km/h')
  for(const [x,y,tag,a,b,q]of [[91,116,'OIL','0','8',.62],[91,247,'FUEL','E','F',.7],[865,179,'TEMP','C','H',.45]]){
   disc(x,y,65,'#3e4350');disc(x,y,62,'#101119')
   for(let i=0;i<=10;i++)tick(x,y,54,(1.1+.08*i)*pi,i%5?5:10,3,amber)
   text(a,x-38,y+1,17,amber);text(b,x+38,y+1,17,amber)
   text(tag,x,y+29,16,amber)
   tick(x,y,45,(1.1+.8*q)*pi,50,4,red);disc(x,y,6,'#5c616a')
  }
 }
 return cv
}

// Dimensions in metres. Optical axis is +X, positive Z is driver's left.
// Batch the grip, spokes and trim by material to keep showroom draw calls low.
export function instrumentParts(evo){
 const batches=new Map()
 const tau=2*Math.PI
 const leather=0x171822,graphite=0x292b35,grain=0x373947,silver=0xafb4be
 const black=0x090a0f,stitch=evo?0xf5b022:0x858790
 function surface(color,rows,wrap=false){
  if(!batches.has(color))batches.set(color,{xyz:[],faces:[]})
  const {xyz,faces}=batches.get(color)
  const n=rows[0].length,start=xyz.length/3
  rows.forEach((row,j)=>row.forEach((p,i)=>{
   xyz.push(...p)
   if(j||wrap){
    const a=start+j*n+i,b=start+j*n+(i+1)%n
    const prev=j?n:-n*(rows.length-1)
    faces.push(a,a-prev,b,b,a-prev,b-prev)
   }
  }))
 }
 function ring(n,point){return Array.from({length:n},(_,i)=>point(i*tau/n))}
 function plate(col,points,x0,x1,bevel=.07){
  const cy=points.reduce((s,p)=>s+p[0],0)/points.length,cz=points.reduce((s,p)=>s+p[1],0)/points.length
  const dx=Math.min(.003,(x1-x0)/4)
  surface(col,[[x0,0],[x0,1-bevel],[x0+dx,1],[x1-dx,1],[x1,1-bevel],[x1,0]].map(([x,k])=>
    points.map(([y,z])=>[x,cy+k*(y-cy),cz+k*(z-cz)])))
 }
 function disc(col,x,y,z,r,length){
  plate(col,ring(36,t=>[y+r*Math.cos(t),z+r*Math.sin(t)]),x-length,x)
 }
 function rim(a,r){
  const sn=Math.sin(a),cs=Math.cos(a)
  const y=evo?Math.max(-.126,r*sn):r*sn
  return [y,r*cs]
 }
 // For the D wheel the lower grip follows the normal of the flattened rim.
 const slices=96
 const path=ring(slices,a=>rim(a,evo?.153:.156))
 const grip=path.map(([y,z],i)=>{
  const [y0,z0]=path[(i+slices-1)%slices],[y1,z1]=path[(i+1)%slices]
  const d=Math.hypot(y1-y0,z1-z0),ny=(z0-z1)/d,nz=(y1-y0)/d
  const radius=evo?.018+.005*Math.exp(-((y-.045)**2)/.0017):.015
  return ring(12,t=>[radius*1.16*Math.cos(t),y+radius*ny*Math.sin(t),z+radius*nz*Math.sin(t)])
 })
 surface(leather,grip,true)
 // Stitched inner rim.
 for(let i=0;i<slices;i+=2)surface(stitch,[i,i+1].map(j=>ring(4,t=>{
  const [x,y,z]=grip[j][11];return [x+.0006+.0009*Math.cos(t),y+.0008*Math.sin(t),z]
 })))
 disc(black,-.015,0,0,.038,.184)
 disc(graphite,.006,0,0,.052,.058)
 if(evo){
  for(const s of [-1,1]){
   const mirror=ps=>ps.map(([y,z])=>[y,s*z])
   plate(silver,mirror([[.116,.075],[.099,.098],[.027,.128],[-.055,.107],[-.042,.088],[.052,.083]]),-.067,-.056)
   plate(black,mirror([[.106,.078],[.091,.094],[.035,.119],[-.037,.104],[-.031,.094],[.051,.089]]),-.056,-.054)
   plate(silver,mirror([[.021,.032],[.04,.145],[.003,.155],[-.042,.054]]),-.016,.009)
   plate(leather,mirror([[.019,.034],[.034,.148],[.002,.151],[-.031,.054]]),.008,.018)
   disc(grain,.023,.007,.098*s,.016,.008)
   disc(silver,.024,.007,.098*s,.009,.003)
   disc(black,.026,.007,.098*s,.007,.004)
   for(let j=0;j<3;j++)disc(silver,.022,.016-j*.01,.071*s,.003,.005)
  }
  plate(silver,[[-.02,.049],[-.02,-.049],[-.128,-.026],[-.128,.026]],-.009,.014)
  plate(black,[[-.044,.036],[-.044,-.036],[-.128,-.022],[-.128,.022]],.012,.019)
  plate(graphite,[[.046,.034],[.046,-.034],[0,-.065],[-.052,-.03],[-.052,.03],[0,.065]],-.003,.036,.17)
  plate(leather,[[.04,.031],[.04,-.031],[0,-.058],[-.047,-.026],[-.047,.026],[0,.058]],.032,.039)
  disc(silver,.024,-.09,0,.019,.007)
  disc(0xc51b16,.029,-.09,0,.016,.006)
  plate(black,[[-.084,.011],[-.084,-.011],[-.097,-.011],[-.097,.011]],.029,.033)
 }else{
  for(let j=0;j<3;j++){
   const a=[.074,Math.PI-.074,Math.PI*1.5][j]
   const turn=(r,v)=>[r*Math.sin(a)+v*Math.cos(a),r*Math.cos(a)-v*Math.sin(a)]
   plate(grain,[[.025,-.032],[.151,-.018],[.151,.018],[.026,.032]].map(p=>turn(...p)),-.017,.004)
   plate(0x787c86,[[.03,-.028],[.137,-.014],[.137,.014],[.03,.028]].map(p=>turn(...p)),.003,.007)
   for(const r of [.078,.11]){
    const [y,z]=turn(r,0)
    disc(black,.008,y,z,.009,.004)
   }
  }
  disc(0x5b5f6c,.016,0,0,.056,.018)
  disc(leather,.03,0,0,.051,.017);disc(black,.033,0,0,.037,.006)
  for(let j=0;j<6;j++)disc(silver,.031,.043*Math.sin(j*tau/6),.043*Math.cos(j*tau/6),.0027,.003)
 }
 return batches
}

export function installInstruments(shell,evo,{Group,Plane,Mesh,Material,pad,decal,redraw}){
 const y=evo?.631:.62,z=evo?.392:.365
 const dark=0x171922,shadow=0x0b0e13,metal=0x6e7681
 // Taper both ends away from the fenders. Keep the seals outside the fascia.
 const fascia=pad(shell,-.64,.599,0,.337,.221,evo?1.397:1.302,dark,-.065,.05)
 const p=fascia.geometry.attributes.position
 for(let i=0;i<p.count;i++){
  const fraction=Math.max(0,-p.getX(i)/.17)
  p.setZ(i,p.getZ(i)*(1-.105*fraction))
  p.setY(i,p.getY(i)-.029*(Math.abs(p.getZ(i))/.68)**4)
 }
 fascia.geometry.computeVertexNormals()
 const cap=pad(shell,-.5,.68,z,.19,.161,.389,dark,-.06,.061)
 cap.name='Gauge binnacle'
 pad(shell,-.413,.672,z,.052,.14,.366,shadow,.125,.024)
 const cluster=decal(shell,instrumentFace(evo),-.384,.672,z,.343,.129,Math.PI/2,.125)
 cluster.material.alphaTest=.4
 cluster.name=evo?'EVO · digital cluster':'FD · analogue cluster'
 for(const s of [-1,1]){
  const vent=pad(shell,-.458,.682,.087*s,.082,.057,.149,metal,0,evo?.009:.026)
  vent.rotation.x=s*(evo?.095:0)
  pad(shell,-.411,.682,.087*s,.017,.045,.136,shadow,0,.011).rotation.x=vent.rotation.x
  for(const dy of [-.009,.004,.017])pad(shell,-.4,.679+dy,.087*s,.004,.003,.114,metal,0,0).rotation.x=vent.rotation.x
 }
 pad(shell,-.472,.588,-.396,.021,.009,.46,evo?0xde900c:metal,.012,.004)
 pad(shell,-.474,.524,0,.044,.141,.259,shadow,0,.012)
 const hub=new Group()
 hub.name=evo?'EVO · flat-bottom wheel':'FD · three-spoke wheel'
 hub.position.set(evo?-.251:-.257,y,z)
 hub.rotation.z=evo?.20:.255
 shell.add(hub)
 for(const [color,{xyz,faces}] of instrumentParts(evo)){
  const g=new Plane(1,1),Attr=g.attributes.position.constructor
  g.deleteAttribute('uv');g.deleteAttribute('normal')
  g.setAttribute('position',new Attr(new Float32Array(xyz),3))
  g.setIndex(faces);g.computeVertexNormals()
  const metallic=color===0xafb4be||color===0x787c86
  const mat=new Material({color,roughness:metallic?.35:.64,metalness:metallic?.5:.04,side:2,
   emissive:color,emissiveIntensity:metallic?.39:.33})
  hub.add(new Mesh(g,mat))
 }
 const emblem=new Image()
 const badge=decal(hub,emblem,evo?.040:.034,0,0,evo?.042:.048,evo?.047:.038,Math.PI/2,0)
 badge.material.alphaTest=.4
 badge.material.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
    '#include <map_fragment>\n if (diffuseColor.r < 0.045) discard;')
 }
 emblem.onload=()=>{badge.material.map.needsUpdate=true;redraw()}
 emblem.src=evo?'lamborghini.png':'mazda.png'
}
