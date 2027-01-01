// The player, wet road and car paint use one world-space skyline. Bake the
// showroom views to the four overlapping quadrants used by shoreSample.
import {reflectionAtlas} from './vehicle-finish.mjs?v=77'
import {bundEdge} from './north-bund.mjs?v=94'

function canvas(w,h){
 const el=document.createElement('canvas')
 el.width=w;el.height=h
 return el.getContext('2d')
}

export function shanghaiCity(Texture,skyline,bund,phone,edge=bundEdge){
 const west=edge!==bundEdge
 const S=phone?1024:1792, quarter=S/4
 const arc=Math.round(S*.526*Math.PI/2), W=4*arc
 // The strip wraps across north. Each sector also includes both gutters.
 const photo=canvas(W,quarter)
 const horizon=Math.round(quarter*.735)
 const sky=photo.createLinearGradient(0,0,0,horizon)
 const blue=[[0,'#0a183e'],[.25,'#163579'],[.58,'#417bc5'],[.79,'#847da3'],[.93,'#d1a38f'],[1,'#263352']]
 for(const [y,c] of west?blue:[[0,'#273668'],[.24,'#674c91'],[.54,'#da7997'],[.74,'#ffa47f'],[1,'#29243c']])sky.addColorStop(y,c)
 photo.fillStyle=sky;photo.fillRect(0,0,W,horizon)
 // Carry the high clouds around the arc, mirrored at the panorama seam.
 photo.save()
 photo.globalCompositeOperation='soft-light'
 photo.globalAlpha=west?.36:.65
 for(let i=0;i<4;i++){
  photo.save();photo.translate((i+i%2)*arc,0);if(i%2)photo.scale(-1,1)
  photo.drawImage(skyline,0,0,skyline.width,skyline.height*.21,0,0,arc,horizon)
  photo.restore()
 }
 photo.restore()
 const water=photo.createLinearGradient(0,horizon,0,quarter)
 water.addColorStop(0,west?'#38628c':'#8b5467');water.addColorStop(1,'#202441')
 photo.fillStyle=water;photo.fillRect(0,horizon,W,quarter-horizon)

 // Keep the amber facades at the waterline while fading the night sky into dusk.
 function sector(image,centre,width,height,waterline,fade){
  const layer=canvas(Math.round(width),quarter)
  const y=horizon-height*waterline
  layer.drawImage(image,0,y,width,height)
  layer.globalCompositeOperation='destination-in'
  const horizontal=layer.createLinearGradient(0,0,width,0)
  for(const [t,a] of [[0,0],[.17,1],[.83,1],[1,0]])horizontal.addColorStop(t,'rgba(0,0,0,'+a+')')
  layer.fillStyle=horizontal;layer.fillRect(0,0,width,quarter)
  const vertical=layer.createLinearGradient(0,y,0,y+height)
  for(const [t,a] of fade)vertical.addColorStop(t,'rgba(0,0,0,'+a+')')
  layer.fillStyle=vertical;layer.fillRect(0,0,width,quarter)
  for(const shift of [-W,0,W])photo.drawImage(layer.canvas,centre-width/2+shift,0)
 }
 const blend=[[0,0],[.33,0],[.48,.44],[.64,1],[.86,1],[1,0]]
 if(west){
  // A lower, more distant opposite shore leaves the cranes legible.
  for(let i=0;i<4;i++)sector(skyline,(i+.5)*arc,arc*1.34,quarter*.35,.8,blend)
  photo.fillStyle='rgba(19,47,103,.3)';photo.fillRect(0,0,W,quarter)
 }else for(let i=0;i<4;i++)sector(bund,(i+.5)*arc,arc*1.36,quarter*.68,.72,blend)
 if(!west)sector(skyline,0,S*.515,quarter*.73,.80,[[0,0],[.195,1],[.77,1],[.92,.10],[1,0]])
 // River pin lights and fine vertical reflections below the skyline seam.
 for(let i=0;i<W;i+=5){
  const seed=(i*997%311)/311
  photo.fillStyle=seed>.46?'#ffe5ad':'#ff98a2'
  photo.globalAlpha=.18+.7*seed
  photo.fillRect(i,horizon,3,1)
  for(let j=1;j<14;j++){
   photo.globalAlpha=.2*(1-j/14)*seed
   photo.fillRect(i+1.3*Math.sin(i+j),horizon+j*2,3,1)
  }
 }
 photo.globalAlpha=1
 const skyMaps=[0,2].map(first=>{
  const atlas=canvas(S,quarter*2)
  for(let row=0;row<2;row++){
   const index=first+row
   const waterline=Math.round([.734,.722,.736,.748][index]*quarter)
   atlas.save();atlas.translate(0,row*quarter)
   atlas.beginPath();atlas.rect(0,0,S,quarter);atlas.clip()
   atlas.fillStyle='#273668';atlas.fillRect(0,0,S,quarter)
   for(const wrap of [-W,0,W])atlas.drawImage(photo.canvas,S/2-index*arc+wrap,waterline-horizon)
   atlas.restore()
  }
  const map=new Texture(atlas.canvas)
  map.colorSpace='srgb';map.generateMipmaps=false;map.minFilter=1006;map.needsUpdate=true
  return map
 })
 return {sky:skyMaps,coast:skyMaps.map(map=>reflectionAtlas(Texture,map).value),edge}
}
