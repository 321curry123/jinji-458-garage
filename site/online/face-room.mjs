import {createLobby} from './host-core.mjs?v=115'
import {LAP,PORT_LAP} from '../course.mjs?v=107'
import {cleanRules,int,validResult,compare} from './protocol.mjs?v=69'

const grid=Object.freeze([true,true,false,false])
const distance=rules=>(rules.route==='port'?PORT_LAP:LAP)*rules.laps
const rows=data=>data.map(({slot,time,metres,assisted})=>({slot,time,metres,assisted})).sort(compare)

// A peer can only describe this two-seat grid. Never forward arbitrary
// incoming properties (invites, public rooms or executable actions) to the UI.
export function readRoom(m,previous) {
  if(m?.type!=='room'||!['lobby','loading','race','finished'].includes(m.phase)||
     !int(m.revision,1,2147483647)||!int(m.round,m.phase==='lobby'?0:1,2147483647)||
     !Number.isFinite(m.now)||m.now<0||typeof m.hold!=='boolean'||
     !Array.isArray(m.players)||m.players.length!==4||m.players[2]!==null||m.players[3]!==null)return null
  const rules=cleanRules(m.rules)
  if(!rules||!Array.isArray(m.grid)||m.grid.length!==4||grid.some((v,i)=>v!==m.grid[i]))return null
  if(previous) {
    const starting=previous.phase==='lobby'&&m.phase==='loading'
    if(m.now<previous.now||m.round!==previous.round+Number(starting))return null
    if(m.revision<previous.revision||(m.revision!==previous.revision&&m.phase!=='lobby'))return null
    if(m.revision===previous.revision&&['route','laps','level'].some(k=>rules[k]!==previous.rules[k]))return null
    if(m.phase!==previous.phase) {
      const next={lobby:['loading'],loading:['race','lobby'],race:['finished'],finished:['lobby']}
      if(!next[previous.phase].includes(m.phase))return null
      if(m.phase==='lobby'&&m.revision===previous.revision)return null
    }
  }
  const players=[]
  for(const p of m.players.slice(0,2)) {
    if(!p||p.connected!==true||!['ready','loaded','away'].every(k=>typeof p[k]==='boolean'))return null
    players.push({connected:true,ready:p.ready,loaded:p.loaded,away:p.away})
  }
  if(m.phase==='lobby'&&players.some(p=>p.loaded))return null
  if((m.phase==='loading'||m.phase==='race')&&players.some(p=>p.ready))return null
  if(m.phase==='race'&&(!Number.isFinite(m.green)||m.green>m.now+5000||m.green<0||
     players.some(p=>!p.loaded)))return null
  if(m.phase==='finished'&&(!validResult(m.result,distance(rules))||
     m.result.some(r=>r.time!==null&&r.time>360*rules.laps+1)))return null
  return {type:'room',phase:m.phase,now:m.now,revision:m.revision,round:m.round,rules,
    players:[...players,null,null],grid,green:m.phase==='race'?m.green:null,hold:m.hold,
    result:m.phase==='finished'?rows(m.result):null,reason:m.reason==='loading'?'loading':undefined}
}

// Bind the two live channels to the shared lobby. The host core owns the
// start barrier, result, timeouts and rematch just as in a six-digit room.
// Only the fixed, public-to-the-pair projection above leaves this adapter.
export function createFaceRoom(now,publish,closed) {
  const core=createLobby({now})
  let state,hidden=false,offline=false
  const host={ip:'host',end(){},send(m){
    if(m.type==='closed')return closed()
    if(m.type!=='room')return
    state=readRoom({...m,grid:m.grid??grid})
    if(state)publish(state)
    else closed()
  }}
  const guest={ip:'guest',end(){},send(){}}
  function background() {
    core.receive(host,{type:'background',hidden:hidden||offline})
  }
  return {
    refresh(){
      if(state)publish({...state,now:now()})
      else core.pair(host,guest,{route:'port',level:'casual',laps:1})
    },
    receive(slot,m){
      if(!state||!int(slot,0,1)||!m)return false
      // No discovery, admin commands, relays or signalling on this wire.
      if(!['ready','loaded','cancel','background','away','again'].includes(m.type)&&
         (slot!==0||!['rules','start','finish'].includes(m.type)))return false
      if(m.type==='again'&&state.players[slot].ready)return false
      const previous=state
      if(slot===0&&m.type==='background'&&typeof m.hidden==='boolean'){
        hidden=m.hidden
        background()
      } else core.receive(slot?guest:host,m)
      return previous!==state
    },
    pause(value){offline=value;background()},
    tick:core.expire
  }
}
