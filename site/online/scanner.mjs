// Try one view per poll. Downscaling a whole frame can merge the tiny
// squares of a dense code. Keep the wide view for off-centre codes and
// alternate with centred crops, at most 1 MP each. Extra contrast can
// help a slightly blurred frame on browsers with canvas filters.
export function readFrame(ctx,source,attempt) {
  const width=source.videoWidth||source.width,height=source.videoHeight||source.height
  if(!width||!height)return
  const filters='filter' in ctx
  const view=attempt%(filters?4:3)
  const side=Math.min(width,height,view%2?512:1024)
  const sw=view?side:width,sh=view?side:height
  const scale=view%2?2:Math.min(1,1024/Math.max(sw,sh))
  const w=Math.round(sw*scale),h=Math.round(sh*scale)
  const canvas=ctx.canvas
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  if(filters)ctx.filter=view===3?'contrast(200%)':'none'
  ctx.drawImage(source,Math.floor((width-sw)/2),Math.floor((height-sh)/2),sw,sh,0,0,w,h)
  return globalThis.jsQR(ctx.getImageData(0,0,w,h).data,w,h,{inversionAttempts:'dontInvert'})?.data
}

// Local, opt-in video only. A late permission grant must not restart an
// abandoned scan. Neither frames nor decoder errors leave this function.
export function scanCode(video,read,failed) {
  const canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d',{willReadFrequently:true})
  let active=true,stream,timer,detector,misses=0,attempt=0
  const deadline=setTimeout(()=>finish(null,'scanTime'),45000)
  function stop() {
    if(!active)return
    active=false
    clearTimeout(timer)
    clearTimeout(deadline)
    stream?.getTracks().forEach(track=>track.stop())
    if(video.srcObject===stream){
      video.pause()
      video.srcObject=null
    }
    canvas.width=canvas.height=1
  }
  function finish(text,reason) {
    if(!active)return
    stop()
    if(text)read(text)
    else failed(reason)
  }
  async function frame() {
    if(!active)return
    try {
      if(video.readyState>=2&&video.videoWidth) {
        if(detector) {
          try {
            const [qr]=await detector.detect(video)
            if(!active)return
            if(qr?.rawValue)return finish(qr.rawValue)
          } catch {detector=null}
        }
        if(!active)return
        // Some native detectors miss dense codes. Periodically try the
        // bundled software decoder even when native detection is available.
        if(!detector||++misses%4===0) {
          await import('./vendor/jsQR.js?v=1.4.0')
          if(!active)return
          const text=readFrame(ctx,video,attempt++)
          if(text)return finish(text)
        }
      }
    } catch {if(!detector)return finish(null,'scan')}
    if(active)timer=setTimeout(frame,170)
  }
  async function run() {
    if(!active)return
    if(!navigator.mediaDevices?.getUserMedia)return finish(null,'camera')
    try {
      const media=await navigator.mediaDevices.getUserMedia({
        video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:960}},audio:false
      })
      if(!active||document.hidden){media.getTracks().forEach(track=>track.stop());return stop()}
      stream=media
      stream.getVideoTracks()[0]?.addEventListener('ended',()=>finish(null,'camera'),{once:true})
      video.srcObject=media
      await video.play()
      if(!active)return
      try {detector=new BarcodeDetector({formats:['qr_code']})}catch{}
      frame()
    } catch(e) {finish(null,e.name==='NotAllowedError'?'denied':'camera')}
  }
  // Let the caller install its cancellation handle even on devices with no camera.
  queueMicrotask(run)
  return stop
}
