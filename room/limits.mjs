// Per-process token buckets. Keep keys bounded, even when failed requests
// come from many addresses. No tokens, IP addresses or room codes in logs.
export function limiter(capacity,perMinute,now=Date.now) {
  const buckets=new Map()
  const clean=()=>{
    const t=now()
    for(const [key,b] of buckets)if(t-b.last>=60000*capacity/perMinute)buckets.delete(key)
  }
  function take(key) {
    const t=now()
    let b=buckets.get(key)
    if(!b) {
      if(buckets.size>=4096)return false
      b={last:t,left:capacity}
      buckets.set(key,b)
    }
    b.left=Math.min(capacity,b.left+Math.max(0,t-b.last)*perMinute/60000)
    b.last=t
    if(b.left<1)return false
    b.left--
    return true
  }
  return {take,clean}
}
