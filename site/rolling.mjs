// Work only on the flattened race copies. After rigCar splits the two
// sides, an index buffer can still address both axles of a shared mesh.
function rig(model,group,mesh,vec,plane){
  const point=vec(),parts=[]
  const hubs=Array.from({length:4},(_,i)=>({
    front:i<2, pivot:new group(),spin:new group(),
    min:vec(Infinity,Infinity,Infinity),max:vec(-Infinity,-Infinity,-Infinity)
  }))
  for(const part of model.children){
    const kind=part.userData.wheelPart
    if(!kind)continue
    const g=part.geometry,attr=g.attributes.position,idx=g.index
    const slots=[[],[],[],[]]
    const vertex=i=>idx?idx.getX(i):i
    const read=i=>point.fromBufferAttribute(attr,i).applyMatrix4(part.matrix)
    for(let i=0;i<(idx?.count??attr.count);i+=3){
      const a=vertex(i),b=vertex(i+1),c=vertex(i+2)
      read(a)
      const slot=(point.x>0?2:0)+(point.z>0?1:0)
      slots[slot].push(a,b,c)
    }
    for(let i=0;i<4;i++){
      const indices=slots[i],hub=hubs[i]
      if(!indices.length)continue
      if(kind==='tyre')for(const index of indices){
        read(index)
        hub.min.min(point)
        hub.max.max(point)
      }
      parts.push({part,kind,indices,hub})
    }
  }
  // A missing tyre marker should leave the whole car intact.
  if(hubs.some(h=>h.max.y-h.min.y<.3))return []
  for(const hub of hubs){
    hub.pivot.position.addVectors(hub.min,hub.max).multiplyScalar(.5)
    hub.radius=(hub.max.y-hub.min.y)*.5
    hub.pivot.add(hub.spin)
    model.add(hub.pivot)
  }
  for(const {part,kind,indices,hub} of parts){
    const original=part.geometry
    let moving=part
    if(indices.length!==(original.index?.count??original.attributes.position.count)){
      // Share attributes in their original coordinate system. The brushed
      // metal shaders depend on these rest coordinates.
      const sub=new plane(1,1)
      for(const name of Object.keys(sub.attributes))sub.deleteAttribute(name)
      for(const [name,attr] of Object.entries(original.attributes))sub.setAttribute(name,attr)
      sub.setIndex(indices)
      moving=new mesh(sub,part.material)
      moving.applyMatrix4(part.matrix)
      moving.renderOrder=part.renderOrder
      part.removeFromParent()
    }
    moving.position.sub(hub.pivot.position)
    const parent=kind==='caliper'?hub.pivot:hub.spin
    parent.add(moving)
  }
  return hubs
}

export function createRollingWheels({group,mesh,vec,plane}){
  const rigs=new WeakMap()
  let wheels=[],last=0,rear=0
  return {
    setCar(id,model){
      if(!rigs.has(model))rigs.set(model,rig(model,group,mesh,vec,plane))
      wheels=rigs.get(model)
      last=rear=0
      return wheels
    },
    update(distance,steer,slip,handbrake){
      if(distance<last)rear=0
      else if(!handbrake)rear+=distance-last
      last=distance
      // Model forward is -X, so rolling is about +Z. Countersteer as
      // the tail steps out, keeping the front tyres inside their arches.
      const turn=Math.max(-.15,Math.min(.15,-.14*steer+.24*slip))
      for(const h of wheels){
        if(h.front)h.pivot.rotation.y=turn
        h.spin.rotation.z=((h.front?distance:rear)/h.radius)%(Math.PI*2)
      }
    }
  }
}
