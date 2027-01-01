import {newPair,readPair,writePair} from './pair-code.mjs?v=114'

// One non-trickled offer and one answer, scoped to this live page. Both
// browsers create the same two negotiated channels before exchanging SDP.
export function createPairing({invitation,onOpen,onFailure}) {
  const host=!invitation
  const {id,until}=invitation||newPair()
  const pc=new RTCPeerConnection({iceServers:[]})
  let control,drive,deadline,gather,complete,done=false,started=false,applied=false,accepting=false
  function clear() {
    done=true
    clearTimeout(gather)
    clearTimeout(deadline)
    complete?.()
    pc.onicegatheringstatechange=pc.oniceconnectionstatechange=pc.onconnectionstatechange=null
    for(const ch of [control,drive])if(ch)ch.onopen=ch.onclose=ch.onerror=null
  }
  function close() {
    if(done)return
    clear()
    control?.close()
    drive?.close()
    pc.close()
  }
  function fail(reason) {
    if(done)return
    close()
    onFailure(reason)
  }
  function expiry() {
    if(Date.now()>=until)fail('expired')
    return done
  }
  function opened() {
    if(expiry()||!applied||control.readyState!=='open'||drive.readyState!=='open')return
    clear()
    onOpen({host,pc,control,drive})
  }
  function broken() {fail('network')}
  try {
    control=pc.createDataChannel('room',{negotiated:true,id:0})
    drive=pc.createDataChannel('drive',{negotiated:true,id:1,ordered:false,maxRetransmits:0})
    for(const channel of [control,drive]) {
      channel.onopen=opened
      channel.onerror=channel.onclose=broken
    }
    pc.onconnectionstatechange=pc.oniceconnectionstatechange=()=>{
      if(pc.connectionState==='failed'||pc.iceConnectionState==='failed')broken()
    }
    deadline=setTimeout(()=>fail('expired'),Math.max(0,until-Date.now()))
  } catch {close();throw Error('unsupported')}

  async function start() {
    if(expiry()||started)return
    started=true
    gather=setTimeout(()=>fail('gather'),10000)
    try {
      if(!host)await pc.setRemoteDescription(invitation.description)
      if(expiry())return
      const local=host?await pc.createOffer():await pc.createAnswer()
      if(expiry())return
      await pc.setLocalDescription(local)
      if(expiry())return
      if(pc.iceGatheringState!=='complete')await new Promise(resolve=>{
        complete=resolve
        pc.onicegatheringstatechange=()=>{
          if(pc.iceGatheringState==='complete')resolve()
        }
      })
      clearTimeout(gather)
      if(expiry())return
      const code=await writePair(pc.localDescription,{id,until})
      if(expiry())return
      applied=!host
      return code
    } catch(e) {fail(e.message==='network'?'network':'description')}
  }
  async function answer(text) {
    if(!host||accepting||applied||expiry())throw Error('used')
    accepting=true
    try {
      const reply=await readPair(text,'answer',{id,until})
      if(expiry())return
      try {await pc.setRemoteDescription(reply.description)}
      catch {throw Error('invalid')}
      if(expiry())return
      applied=true
      clearTimeout(deadline)
      deadline=setTimeout(()=>fail(Date.now()>=until?'expired':'network'),Math.min(16000,until-Date.now()))
      opened()
    } finally {accepting=false}
  }
  return {id,until,start,answer,close}
}
