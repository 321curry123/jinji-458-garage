// Bounded pose recorder. Keep only pre-roll, one window per event type
// and seven fallback splits. No video buffers and no dependence on FPS.
const titles = {
  grid:'四车发车', pass:'漂亮超车', duel:'并肩争位', drift:'弯道漂移',
  boost:'氮气冲刺', hit:'激烈交锋', finish:'冲线瞬间'
}
const angles=['side','high','nose','chase']
const splitNames={side:'侧方追踪',high:'俯瞰赛道',nose:'车头特写',chase:'极速追踪'}

export function createHighlights(length){
  const recent=[], choices=new Map()
  let next=0, previousRank=1, split=1, pendingHit=null, pendingPass=null
  let wasBoosting=false, wasDrifting=false
  function save(key,at,kind,view){
    if(choices.has(key))return
    const start=kind==='grid'?0:at-1.8, end=start+3.6
    if(kind!=='grid'&&start<3.6)return
    choices.set(key,{start,end,kind,view,frames:recent.filter(f=>f.t>=start-.06)})
  }
  function sample(t,player,field,finished){
    if(t+1e-8<next&&!finished)return
    next=(Math.floor(t*30+1e-6)+1)/30
    const frame={t,player,field,hit:pendingHit}
    pendingHit=null
    recent.push(frame)
    while(recent[0].t<t-4)recent.shift()
    for(const shot of choices.values())if(t<=shot.end+.05)shot.frames.push(frame)
    if(!choices.has('grid'))save('grid',0,'grid','grid')
    const rank=1+field.filter(c=>c.progress>player.d).length
    if(rank<previousRank&&t>4)pendingPass={from:previousRank,t}
    if(pendingPass){
      if(rank>=pendingPass.from||frame.hit)pendingPass=null
      else if(t-pendingPass.t>.35){
        save('pass',pendingPass.t,'pass','high')
        pendingPass=null
      }
    }
    previousRank=rank
    if(frame.hit)save('hit',t,'hit','chase')
    if(player.boosting&&!wasBoosting)save('boost',t+.55,'boost','chase')
    if(player.angle>12&&!wasDrifting)save('drift',t+.5,'drift','high')
    if(field.some(c=>!c.finished&&Math.abs(c.progress-player.d)<5))save('duel',t,'duel','nose')
    wasBoosting=player.boosting
    wasDrifting=player.angle>12
    if(split<=7&&player.d>=length*split/8){
      save('split'+split,t,'split')
      split++
    }
  }
  function finish(){
    const last=recent.at(-1)?.t
    if(!last||last<15)return []
    const shots=[choices.get('grid'),{start:last-3,end:last,frames:recent,kind:'finish',view:'finish'}]
    const candidates=['pass','drift','boost','hit','duel','split4','split2','split6','split1','split3','split5','split7']
    for(const tag of candidates){
      const shot=choices.get(tag)
      if(!shot||shots.some(s=>shot.start<s.end&&shot.end>s.start))continue
      shots.push(shot)
      if(shots.length===6)break
    }
    shots.sort((a,b)=>a.start-b.start)
    let lastView, angle=0
    return shots.map((shot,i)=>{
      const slow=shot.kind==='finish'
      const offset=slow?shot.frames.at(-1).player.x:shot.frames.reduce((sum,f)=>sum+f.player.x,0)
      const flank=offset>0?-1:1
      let view=shot.view
      if(!view||view===lastView){
        do{view=angles[angle++%angles.length]}while(view===lastView||view===shots[i+1]?.view)
      }
      lastView=view
      return {...shot,view,flank,title:titles[shot.kind]||splitNames[view],duration:slow?5.4:shot.end-shot.start}
    })
  }
  return {sample,finish,impact(hit){pendingHit=hit},due(t){return t+1e-8>=next}}
}

const mix=(a,b,w)=>a+(b-a)*w
function pose(a,b,w){
  const result={...(w>=1?b:a)}
  for(const k of ['d','progress','x','vel','steer','slip','angle','pitch','roll','rpm','boost']){
    if(k in a)result[k]=mix(a[k],b[k],w)
  }
  return result
}

export function replayFrame(shots,seconds){
  let index=0
  while(index<shots.length-1&&seconds>=shots[index].duration){
    seconds-=shots[index++].duration
  }
  const shot=shots[index], {frames,start,end}=shot
  // Ease the final 1.2 s to 40% speed, then hold the exact finish pose.
  const offset=shot.kind==='finish'&&seconds>1.8?1.8+(seconds-1.8)*.4:seconds
  const t=Math.min(end,start+offset)
  let right=1
  while(right<frames.length-1&&frames[right].t<t)right++
  const a=frames[right-1], b=frames[right]||a
  const w=b.t>a.t?Math.max(0,Math.min(1,(t-a.t)/(b.t-a.t))):0
  const player=pose(a.player,b.player,w)
  const field=a.field.map((car,i)=>pose(car,b.field[i],w))
  return {shot,index,t,player,field,fraction:(t-start)/(end-start)}
}

// All offsets are measured along the sampled track, so the framing also
// works across a bend or lap seam. Keep each virtual lens inside the rails.
export function shotCamera(view,player,fraction,sample,reduced,flank,underCover=false){
  const {d,x}=player
  let back=-7, height=2.35, lane=x*.85, ahead=7, fov=54
  if(!reduced){
    switch(view){
      case 'grid': back=-26+fraction*13;height=9-5*fraction;lane=1;ahead=-4;break
      case 'side': back=-4;height=1.08;lane=flank*6;ahead=1;fov=48;break
      case 'high': back=-10;height=11;lane=-1;ahead=3;fov=58;break
      case 'nose': back=8;height=1.32;lane=flank*4;ahead=-1;fov=45;break
      case 'finish': back=-7+fraction*10;height=1.28;lane=flank*6.7;ahead=0;fov=51;break
      default: back=-6.5-fraction*1.2;height=1.2+fraction*.7
    }
  }
  return {eye:sample(d+back,underCover?Math.min(5.2,height):height,lane),aim:sample(d+ahead,.65,x),fov}
}
