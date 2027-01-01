// The invitation lives in the URL fragment. A reply is plain text so it can
// only be used on the original host page. No signalling URL is accepted.
export const PAIR_MS=180000, MAX_PAIR=24576
const MAX_SDP=16000
const base64=bytes=>btoa(bytes).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
export const newPair=()=>({
  id:base64(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16)))),
  until:Date.now()+PAIR_MS
})
const fail=reason=>{throw Error(reason)}
const token=i=>String.fromCharCode(128+i)
// Replace common ASCII substrings with one byte. This keeps codes small on
// phones, without requiring CompressionStream or guessing any missing lines.
// Unrecognised SDP stays byte-for-byte intact, including every host candidate.
const words=[
  'v=0\r\no=- ',' IN IP4 127.0.0.1\r\ns=-\r\nt=0 0\r\n','a=group:BUNDLE ',
  'a=extmap-allow-mixed\r\n','a=msid-semantic: WMS\r\n',
  'm=application 9 UDP/DTLS/SCTP webrtc-datachannel\r\n','c=IN IP4 0.0.0.0\r\n',
  'a=candidate:',' 1 udp ',' typ host',' generation 0',' network-id ',' network-cost ',
  '.local ','a=ice-ufrag:','a=ice-pwd:','a=ice-options:trickle\r\n','a=fingerprint:sha-256 ',
  'a=setup:actpass','a=setup:active','a=mid:','a=sctp-port:5000','a=max-message-size:',
  'a=end-of-candidates','\r\n'
]
function pack(sdp) {
  for(const [i,word] of words.entries())sdp=sdp.replaceAll(word,token(i))
  return base64(sdp)
}
function unpack(text) {
  let bytes
  try {bytes=atob(text.replaceAll('-','+').replaceAll('_','/'))}catch{fail('invalid')}
  if(base64(bytes)!==text)fail('invalid')
  let sdp=''
  for(const ch of bytes) {
    const n=ch.charCodeAt(0)
    if(n>=128+words.length)fail('invalid')
    sdp+=n<128?ch:words[n-128]
    if(sdp.length>MAX_SDP)fail('size')
  }
  return sdp
}
function address(value) {
  if(/^[A-Za-z0-9-]{1,63}\.local$/i.test(value))return true
  if(/^\d{1,3}(\.\d{1,3}){3}$/.test(value))return value.split('.').every(n=>+n<256)
  if(!/^[\da-f:.]{2,45}$/i.test(value))return false
  try {return new URL('https://['+value+']/').hostname.startsWith('[')}catch{return false}
}
export function checkSDP({type,sdp}) {
  if(!['offer','answer'].includes(type)||typeof sdp!=='string'||sdp.length>MAX_SDP||
     !sdp.startsWith('v=0\r\n')||!sdp.endsWith('\r\n'))fail('invalid')
  const lines=sdp.slice(0,-2).split('\r\n')
  if(lines.length>128||lines.some(line=>!/^([vostmcab])=[ -~]{1,1024}$/.test(line)))fail('invalid')
  const one=(prefix,pattern)=>{
    const found=lines.filter(line=>line.startsWith(prefix))
    if(found.length!==1||!pattern.test(found[0]))fail('invalid')
  }
  one('m=',/^m=application \d{1,5} (?:UDP\/)?DTLS\/SCTP (?:webrtc-datachannel|\d+)$/)
  one('a=setup:',type==='offer'?/^a=setup:actpass$/:/^a=setup:(active|passive)$/)
  one('a=ice-ufrag:',/^a=ice-ufrag:[a-zA-Z0-9+/]{4,256}$/)
  one('a=ice-pwd:',/^a=ice-pwd:[a-zA-Z0-9+/]{22,256}$/)
  one('a=fingerprint:',/^a=fingerprint:sha-256 (?:[\da-f]{2}:){31}[\da-f]{2}$/i)
  // Browsers here only exchange full local descriptions, never a list of
  // remote destinations or a request to use an ICE-lite server.
  if(lines.some(line=>/^a=(?:remote-candidates:|ice-lite(?:$|:))/i.test(line)))fail('invalid')
  const candidates=lines.filter(l=>/^a=candidate:/i.test(l))
  if(!candidates.length)fail('network')
  for(const line of candidates) {
    const parts=line.split(' ')
    if(!/^a=candidate:[\w+/-]{1,64} 1 (?:udp|tcp) \d{1,10} \S+ \d{1,5} typ host(?: [\w-]+ [\w+/-]+)*$/i.test(line)||
       !address(parts[4])||+parts[5]<1||+parts[5]>65535)fail('invalid')
  }
}
// A typo check, not proof of identity. Only exchange codes with your friend.
async function checksum(text) {
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text))
  return base64(String.fromCharCode(...new Uint8Array(hash,0,6)))
}
export async function writePair(description,{id,until}) {
  checkSDP(description)
  const body=['CR70'+(description.type==='offer'?'I':'A'),until.toString(36),id,pack(description.sdp)].join('.')
  return body+'.'+await checksum(body)
}
export function inviteURL(code,page=location.href) {
  const url=new URL(page)
  url.search=''
  url.hash='face='+code
  return url.href
}
export async function readPair(input,expected,session=null,page=location.href,now=Date.now()) {
  if(typeof input!=='string'||input.length>MAX_PAIR)fail('size')
  let text=input.trim()
  if(/^https?:\/\//i.test(text)) {
    const base=new URL(page)
    let url
    try {url=new URL(text)}catch{fail('invalid')}
    const path=u=>u.pathname.replace(/\/index\.html$/,'/')
    if(url.origin!==base.origin||path(url)!==path(base)||url.search||url.username||url.password||
       !url.hash.startsWith('#face='))fail('invalid')
    text=url.hash.slice(6)
  }
  if(!/^CR70[IA]\.[0-9a-z]{8,10}\.[\w-]{22}\.[\w-]+\.[\w-]{8}$/.test(text))fail('invalid')
  const [tag,stamp,id,body,check]=text.split('.')
  if(await checksum(text.slice(0,-9))!==check)fail('invalid')
  const until=parseInt(stamp,36),type=tag==='CR70I'?'offer':'answer'
  if(type!==expected)fail('role')
  if(until<=now||until>now+PAIR_MS+60000)fail('expired')
  if(session&&(session.id!==id||session.until!==until))fail('mismatch')
  const description={type,sdp:unpack(body)}
  checkSDP(description)
  return {id,until,description}
}
