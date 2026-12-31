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
