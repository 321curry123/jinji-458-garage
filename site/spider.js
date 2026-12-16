const viewer=document.getElementById('spider-viewer');
document.getElementById('show-spider').onclick=()=>{
 viewer.showModal();
 const frame=document.createElement('iframe');
 frame.allow='fullscreen; autoplay';frame.title='Ferrari SF90 Spider · Ddiaz Design';
 document.getElementById('embed-box').replaceChildren(frame);
 const msg=document.getElementById('spider-message');
 msg.textContent='载入 Sketchfab 模型…';
 frame.style.opacity=0;const timer=setTimeout(()=>{frame.remove();msg.textContent='未能载入，请用下方链接查看模型。'},16000);
 viewer.onclose=()=>{clearTimeout(timer);frame.remove()};
 const modelURL=new URL(viewer.querySelector('a').href);
 const modelID=modelURL.pathname.split('/').pop();
 const fallback=()=>{
   if(!frame.isConnected)return;
   clearTimeout(timer);frame.style.opacity=1;
   frame.src=modelURL.href+'/embed?autostart=1';
   msg.textContent='Sketchfab';
 };
 const start=()=>{
 if(!frame.isConnected)return;
 if(!window.Sketchfab)return fallback();
 const client=new window.Sketchfab(frame);
 client.init(modelID,{autostart:1,transparent:1,ui_infos:0,success(api){
 api.addEventListener('viewerready',()=>{
 clearTimeout(timer);frame.style.opacity=1;msg.textContent='Ddiaz Design · Sketchfab';
 api.getMaterialList((err,materials)=>{
 if(err)return;
 for(const m of materials){
 const albedo=m.channels.AlbedoPBR;
 if(!albedo)continue;
 const [r,g,b]=albedo.color||[0,0,0];
 if(/(^|_)paint(_|$)|carpaint/i.test(m.name)||(r>.32&&g>.095&&b<.045&&!/light|brake|badge|calliper/i.test(m.name))){
 albedo.color=[.94,.96,1];albedo.factor=1;api.setMaterial(m)
 }
 }
 });
 });api.start()
 },error:fallback});
 };
 if(window.Sketchfab)return start();
 const sdk=document.createElement('script');
 sdk.src='https://static.sketchfab.com/api/sketchfab-viewer-1.12.1.js';
 sdk.onload=start;sdk.onerror=fallback;document.head.appendChild(sdk);
};
