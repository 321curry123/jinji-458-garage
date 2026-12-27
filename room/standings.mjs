// Only a settled, unchanged private grid scores. No cross-room identifiers,
// best times or other personal data are needed for this short-lived table.
export function scoreRound(room) {
  if(room.public || room.grid.some((racer,i)=>racer!==!!room.seats[i]))return null
  const previous=room.standings
  const entries=[]
  let points=4
  for(const row of room.result) {
    if(!room.grid[row.slot])continue
    const old=previous?.entries.find(e=>e.slot===row.slot)
    const earned=row.time!=null && !row.assisted?points--:0
    entries.push({slot:row.slot,earned,points:(old?.points||0)+earned,wins:(old?.wins||0)+Number(earned===4)})
  }
  entries.sort((a,b)=>b.points-a.points||b.wins-a.wins||a.slot-b.slot)
  for(const [i,entry] of entries.entries()) {
    const prev=entries[i-1]
    entry.rank=prev && entry.points===prev.points && entry.wins===prev.wins?prev.rank:i+1
  }
  return {rounds:(previous?.rounds||0)+1,entries}
}
