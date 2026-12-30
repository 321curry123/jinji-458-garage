// SF90 Spider. Retain the fixed frunk tub, cowl, motor, rear wing and stop lamps.
function pickSpider({name,x0,x1,y0,y1,z0,z1}){
 if(x0 < -2.15 && x1 < -.99 && x1 > -1.05 && y0 > .53 && y1 < .83 && (name==='Body_18_40'||name==='Body_2_6'))return 1
 if(x0 > -2.13 && x1 < -1.69 && y0 > .54 && y1 < .70 && z0 < -.47 && z1 > .47 && (name==='Body_3_9'||name==='Body_5_11'))return 1
 if(x0 < 1.17 || x1 > 2.15 || y0 < .75 || Math.max(-z0,z1) > .62)return 0
 if(name==='Body_14_27'||name==='Body_9_15'||name==='Body_1_3'&&y0>.88)return 2
 if(name==='Body_2_6'&&x0<1.22&&x1>2.1)return 2
 if(name==='Body_3_9'&&x1<1.95&&Math.max(-z0,z1)<.4&&y0>.78&&x1>1.35)return 2
 return 0
}
// Huracán. The glazing and two carbon louvres lift as one over the V10.
function pickHuracan({name,x0,x1,y0,y1,z0,z1}){
 if(name==='Mesh1_phong2_0'&&x0< -2.1&&x1 < -1.16 && y0 > .45 && y1 > .76)return 1
 if(x0<.74||x1>2.05||y0<.8||Math.max(-z0,z1)>.53)return 0
 if(name==='Mesh1_black1_0'&&x0>1.65&&x1>1.9&&y1>.9)return 2
 if(name==='Mesh1_Carbon_Fiber_0'||name==='Mesh1_window_0'||name==='Mesh1_black5_0')return 2
 return 0
}
// Urus SE — hinge axes [-.975,1.126] and [1.457,1.461], both parallel to Z.
function pickUrus({name,x0,x1,y0,y1,z0,z1}){
 if(!/^(Body_|glass_)/.test(name))return 0
 // Bonnet and shield. The lower black seal and lamp housings stay on the body.
 if(x0<-2.32&&x1<-.94&&y0>.75&&(name==='Body_17'||name==='Body_3'))return 1
 // Split inner tail lamps, glass, roof spoiler and hatch trim at the actual shut line.
 if(x0<1.43||y0<.71||Math.max(-z0,z1)>.63)return 0
 if(name==='Body_17'||x0>2.06||y0>1.30||y1>1.38)return 2
 if(name==='Body_14'&&x0>1.93&&y0>1.13)return 2
 return 0
}
// RX-7 FD — hinge axes [-.425,.768] and [.837,1.11], both parallel to Z.
function pickRX({name,x0,x1,y0,z0,z1}){
 // The nose badge and pop-up headlight lids are separate from the bonnet.
 if(/^carosserie/.test(name)&&x0<-1.5&&x1<-.4&&y0>.56&&z0<0&&z1>0)return 1
 // Rear window, its seals, hatch panel and wing. Keep quarter glass fixed.
 if(x0>.82&&y0>.75&&Math.max(-z0,z1)<.63&&/^(carosserie|Vitre_de_l_auto|Join_de_l_auto)/.test(name))return 2
 return 0
}

// Car coordinates in metres, front points towards -X. Pivot axes run across Z.
const profiles = [
 null,
 {pick:pickSpider, mesh:/^Body_(1|2|3|5|9|14|18)_/, pivots:[[-1.035,.824,-1.08],[1.266,1.003,1.08]]},
 {pick:pickHuracan, mesh:/^Mesh1_(phong2|black1|black5|window|Carbon_Fiber)_/, pivots:[[-1.196,.788,-1.10],[.755,1.079,1.04]]},
 {pick:pickUrus, mesh:/^(Body_|glass_)/, pivots:[[-.975,1.126,-1.02],[1.457,1.461,1.32]]},
 {pick:pickRX, mesh:/^(carosserie|Vitre_de_l_auto|Join_de_l_auto)/, pivots:[[-.425,.768,-1.04],[.837,1.11,1.08]]}
]

// These GLBs group faces by material. Weld coincident UV seams for connectivity
// only. Output indices still reference the original normals, tangents and UVs.
export function panelIndices(id, name, points, indices) {
 const {pick} = profiles[id]
 const n = points.length/3, parent = new Uint32Array(n), weld = new Map()
 const root = i => {
  while(i!==parent[i]){parent[i]=parent[parent[i]]; i=parent[i]}
  return i
 }
 for(let i=0;i<n;i++){
  const x=Math.round(points[i*3]*1e4), y=Math.round(points[i*3+1]*1e4), z=Math.round(points[i*3+2]*1e4)
  const key=(x*65536+y)*65536+z
  if(!weld.has(key))weld.set(key,i)
  parent[i]=weld.get(key)
 }
 for(let i=0;i<indices.length;i+=3){
  const a=root(indices[i])
  parent[root(indices[i+1])]=a
  parent[root(indices[i+2])]=a
 }
 const bounds=new Map()
 for(let i=0;i<n;i++){
  const r=root(i), x=points[i*3], y=points[i*3+1], z=points[i*3+2]
  let b=bounds.get(r)
  if(!b){bounds.set(r,{name,x0:x,x1:x,y0:y,y1:y,z0:z,z1:z});continue}
  b.x0=Math.min(b.x0,x); b.x1=Math.max(b.x1,x)
  b.y0=Math.min(b.y0,y); b.y1=Math.max(b.y1,y)
  b.z0=Math.min(b.z0,z); b.z1=Math.max(b.z1,z)
 }
 const owner=new Uint8Array(n)
 let moves=false
 for(const [r,b] of bounds){owner[r]=pick(b); if(owner[r])moves=true}
 if(!moves)return null
 const groups=[[],[],[]]
 for(let i=0;i<indices.length;i+=3){
  const a=indices[i]
  groups[owner[root(a)]].push(a,indices[i+1],indices[i+2])
 }
 return groups
}

export function fitPanels(body,model,id,{Group,Mesh,vec}){
 const profile=profiles[id]
 const hinges=profile.pivots.map(([x,y,angle],j)=>{
  const hinge=new Group()
  hinge.position.set(x,y,0)
  hinge.userData.lidIndex=j
  body.add(hinge)
  return {hinge,angle}
 })
 body.updateWorldMatrix(true,true)
 const meshes=[]
 model.traverseVisible(m=>{if(m.isMesh&&profile.mesh.test(m.name))meshes.push(m)})
 const v=vec()
 for(const mesh of meshes){
  const geo=mesh.geometry, pos=geo.attributes.position
  const pts=new Float64Array(pos.count*3)
  for(let i=0;i<pos.count;i++)v.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld).toArray(pts,3*i)
  const groups=panelIndices(id,mesh.name,pts,geo.index?.array??Uint32Array.from({length:pos.count},(_,i)=>i))
  if(!groups)continue
  for(let j=0;j<2;j++){
   const indices=groups[j+1]
   if(!indices.length)continue
   const part=new geo.constructor()
   for(const [key,attr] of Object.entries(geo.attributes))part.setAttribute(key,attr)
   part.setIndex(indices)
   const panel=new Mesh(part,mesh.material)
   panel.name=mesh.name
   panel.castShadow=mesh.castShadow
   panel.receiveShadow=mesh.receiveShadow
   panel.renderOrder=mesh.renderOrder
   const {hinge}=hinges[j]
   hinge.matrixWorld.clone().invert().multiply(mesh.matrixWorld).decompose(panel.position,panel.quaternion,panel.scale)
   hinge.add(panel)
  }
  if(groups[0].length)geo.setIndex(groups[0])
  else mesh.removeFromParent()
 }
 return hinges
}
