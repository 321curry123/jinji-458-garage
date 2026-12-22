// Self-contained mechanical latch and support-strut sounds.
export const latchSound=(()=>{
 let ac;
 return (open,back,stop=false)=>{
  if(document.body.dataset.mute==='1')return;
  try{
   ac??=new AudioContext();if(ac.state==='suspended'&&!ac.startRendering)ac.resume().catch(err=>console.warn('Audio blocked',err));
   const t=ac.currentTime, pitch=back?.83:1;
   function knock(hz,amp,dt,life){
    const o=ac.createOscillator(),g=ac.createGain(),start=t+dt;
    o.frequency.setValueAtTime(hz*pitch,start);
    o.frequency.exponentialRampToValueAtTime(hz*pitch*.6,start+life);
    g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(amp,start+.003);
    g.gain.exponentialRampToValueAtTime(.0001,start+life);
    o.connect(g).connect(ac.destination);o.start(start);o.stop(start+life+.01);
   }
   if(open&&!stop){knock(1410,.055,0,.05);knock(412,.13,.042,.098);knock(134,.17,.053,.19)}
   if(stop){knock(open?182:96,.19,0,.24);knock(741,.06,.011,.057);knock(247,.086,.031,.11);return}
   const dur=open?.68:.49,b=ac.createBuffer(1,Math.floor(ac.sampleRate*dur),ac.sampleRate);
   const data=b.getChannelData(0);
   for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.sin(i*Math.PI/data.length);
   const noise=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain();
   noise.buffer=b;filter.type='bandpass';filter.frequency.setValueAtTime(open?1120:470,t);
   filter.frequency.exponentialRampToValueAtTime(open?450:1050,t+dur);
   gain.gain.value=.037;noise.connect(filter).connect(gain).connect(ac.destination);noise.start(t+.03)
  }catch(err){console.warn('Latch sound unavailable',err)}
 }
})();
