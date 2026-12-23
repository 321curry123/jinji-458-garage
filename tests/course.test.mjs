import test from 'node:test'
import assert from 'node:assert/strict'
import { course, courseMap } from '../site/course.mjs'

const distance = (a,b) => Math.hypot(a.x-b.x, a.z-b.z)
const angle = (a,b) => Math.atan2(Math.sin(a-b),Math.cos(a-b))

test('Jinji Lake has a full standing-start straight, three splits and linked S bends', () => {
  const {L,check,sample,finalBend}=course(false)
  assert.equal(L,8000)
  assert.deepEqual(check,[2000,4000,6000,8000])
  assert.equal(distance(sample(0),sample(3200)),3200)
  for (let d=0; d<=3200; d+=1) {
    assert.equal(sample(d).z,0)
    assert.equal(sample(d).k,0)
  }
  assert.ok(sample(3210).k>0)
  assert.ok(sample(finalBend+10).k>0)
  const signs=[]
  for(let d=4100;d<finalBend;d+=10) {
    const k=sample(d).k
    if(Math.abs(k)>.001 && Math.sign(k)!==signs.at(-1)) signs.push(Math.sign(k))
  }
  assert.deepEqual(signs,[-1,1,-1,1,-1,1,-1,1,-1,1,-1,1,-1])
  const {bends}=course(false)
  assert.equal(bends.length,15)
  assert.equal(bends[0].entry,3200)
  assert.deepEqual(bends.slice(1,-1).map(b=>b.turn),signs)
  for(const [i,bend] of bends.entries()){
    assert.ok(bend.start<=bend.apex && bend.apex<=bend.end)
    assert.ok(i===0 || bend.start>bends[i-1].end)
    assert.equal(Math.sign(sample(bend.apex).k),bend.turn)
    assert.ok(bend.advisory>=100 && bend.advisory<=245)
  }
  assert.ok(bends.filter(b=>b.advisory<=120).length>=6)
  assert.ok(bends.some(b=>b.advisory>=190),'retain a fast sweeper between technical sections')
  assert.ok(bends.at(-1).entry-finalBend>300,'the last turn tightens late')
})

for(const key of ['lake','port','drift']){
  const {sample,p,L,bends,practice}=course(key==='drift',key)
  test(key+' keeps both road edges continuous and separate from other parts of the lap',()=>{
    for(const [i,v] of p.entries()){
      const next=p[(i+1)%p.length]
      assert.ok(Math.abs(v.k)*8<.55,'inside edge must not fold over')
      assert.ok(Math.abs(v.k-next.k)<(key==='drift'?.009:.0015),'abrupt change at sample '+i)
    }
    // At 8 m intervals even the nearest pair of samples to a crossing
    // would be within 8 m of one another. Allow for two 8 m half-widths.
    const points=[]
    for(let d=0;d<L;d+=8)points.push(sample(d))
    for(let i=0;i<points.length;i++)for(let j=i+6;j<points.length&&(j-i)*8<=L-48;j++){
      assert.ok(distance(points[i],points[j])>24,'overlapping track at '+i*8+' and '+j*8)
    }
  })
  if(key!=='drift')test(key+' pace notes and S training use the new corner positions',()=>{
    for(const [i,b] of bends.entries()){
      assert.ok(b.entry<=b.apex && b.apex<=b.end)
      assert.equal(Math.sign(sample(b.apex).k),b.turn)
      if(i){
        assert.ok(b.entry>bends[i-1].apex+75)
        assert.equal(Math.sign(sample(b.entry).k),b.turn)
      }
    }
    const pair=bends.filter(b=>b.apex>practice&&b.apex<practice+430)
    assert.ok(pair.length>=2)
    assert.equal(pair[0].turn,-pair[1].turn)
  })
}

for(const drift of [false,true]){
  const route=drift?'waterfront drift':'Jinji Lake'
  test(route+' has a closed centreline with consistent road and physics distances', () => {
    const {p,L,sample}=course(drift)
    const expected=drift?1148.8035672095177:8000
    assert.ok(Math.abs(L-expected)<.001)
    let length=0
    for(const [i,v] of p.entries()) {
      const next=p[(i+1)%p.length]
      const metres=distance(v,next)
      length+=metres
      assert.ok(Math.abs(metres-L/p.length)<.01)
      assert.ok(Math.abs(angle(v.h,next.h))<(drift?.12:.02))
      assert.ok(Number.isFinite(v.k))
      assert.ok(distance(v,sample(i*L/p.length))<1e-7)
    }
    assert.ok(Math.abs(length-expected)<(drift?.1:.02))
    for(const x of [-8,0,8]){
      assert.deepEqual(sample(0,0,x),sample(L,0,x))
      assert.ok(distance(sample(-.001,0,x),sample(.001,0,x))<.003)
    }
  })

  test(route+' fits both the lobby and HUD without clipping the position marker', () => {
    for(const [w,h,pad] of [[800,670,72],[320,210,22]]){
      const {project,points}=courseMap(drift,w,h,pad)
      const {p}=course(drift)
      assert.deepEqual(points[0],project(p[0]))
      for(const v of p){
        const a=project(v)
        assert.ok(a.x>=pad-1e-8 && a.x<=w-pad+1e-8)
        assert.ok(a.y>=pad-1e-8 && a.y<=h-pad+1e-8)
      }
    }
  })
}
