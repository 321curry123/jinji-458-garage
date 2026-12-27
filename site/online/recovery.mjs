import {VERSION,grace,isSlot,isToken} from './protocol.mjs?v=69'

// A tab-local, one-use handoff across a reload. No address or credential in
// the fragment, persistent garage preferences, analytics, or multiplayer data.
const KEY='neon.friends.tab.1'
export function clearSeat(){
  try {sessionStorage.removeItem(KEY)}catch {}
}
export function parkSeat(url,wire,state,checkpoint){
  if(!isToken(wire?.seatKey) || !state)return false
  const {slot,seatKey:key}=wire
  const {phase,round}=state
  const saved=!slot && phase==='race'?checkpoint:null
  try {
    sessionStorage.setItem(KEY,JSON.stringify({version:VERSION,path:location.pathname,
      url,slot,key,phase,round,at:Date.now(),saved}))
    return true
  } catch {return false}
}
export function takeSeat(url){
  let entry
  try {entry=JSON.parse(sessionStorage.getItem(KEY))}catch {}
  clearSeat()
  if(!entry || performance.getEntriesByType('navigation')[0]?.type!=='reload' ||
     entry.version!==VERSION || entry.url!==url || entry.path!==location.pathname ||
     !isSlot(entry.slot) || !isToken(entry.key) || !Number.isFinite(entry.at) ||
     Date.now()-entry.at>=grace(entry.slot,entry.phase))return null
  return entry
}
