// Local-only launcher. The first QR opens the game. The in-game room QR
// contains a private invitation and is generated only after the host creates it.
import {execFileSync,spawn} from 'node:child_process'
import {networkInterfaces,tmpdir} from 'node:os'
import {mkdtempSync,writeFileSync,unlinkSync,rmdirSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {encode} from '../site/online/vendor/uqr.mjs'
import {options,privateIPv4,startServer} from './server.mjs'

export function wifiIP(ports,interfaces){
 const iface=ports.match(/(?:Wi-Fi|AirPort|无线局域网|無線區域網路)[^\n]*\n[^:：\n]+[:：]\s*(en\d+)/i)?.[1]
 const address=interfaces[iface]?.find(i=>!i.internal&&privateIPv4(i.address))?.address
 if(!address)throw Error('请让 Mac 和两位玩家连到同一个可信 Wi-Fi，再重新启动。')
 return address
}
export function landing(url){
 const qr=encode(url,{ecc:'M',border:4})
 const matrix=qr.data.map((row,y)=>row.map((bit,x)=>bit?'M'+x+' '+y+'h1v1h-1Z':'').join('')).join('')
 return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>CTRL//R · 局域网入口</title>
<style>
*{box-sizing:border-box}body{display:grid;place-items:center;margin:0;min-height:100dvh;background:radial-gradient(ellipse at 20% 0,#392765,transparent 65%),#090a13;color:#faf8ff;font:17px/1.55 system-ui}
main{max-width:940px;padding:clamp(22px,4vw,52px);display:grid;grid-template-columns:minmax(260px,340px) 1fr;gap:42px;align-items:center}
svg{width:100%;border:10px solid white;display:block;border-radius:20px}section{padding:16px}b{color:#dfff35}i{font:italic 1000 28px Arial;letter-spacing:-1px}h1{line-height:1.2;font-size:clamp(26px,3vw,40px);margin:20px 0}
p{margin:16px 0}small{color:#bbb9d0;font-size:14px}a{color:#e2d6ff;display:block;padding:14px 0;text-align:center}
@media(max-width:700px){main{grid-template-columns:1fr;gap:0}svg{max-width:280px;margin:auto}}
</style>
<main><div><svg role="img" aria-label="游戏入口二维码" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${qr.size} ${qr.size}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="${matrix}"/></svg>
<a href="${url}" target="_blank" rel="noopener">${url}</a></div>
<section><i>CTRL<b>//</b>R</i>　<small>同一 Wi-Fi　·　2–4 人</small>
<h1>用第一台设备扫码</h1>
<p><b>01　</b>第一台 iPad 或手机扫左边的码，进入游戏后点「面对面联机」→「开好友房」。</p>
<p><b>02　</b>第二台设备扫<b>第一台屏幕上的房间码</b>，点「入座」。也可扫左图进游戏，再输入六位房号。</p>
<p><b>03　</b>等大家就绪，房主点「发车」。</p>
<small>比赛时保持 Mac 唤醒和终端运行。若无法连接，请检查本地网络权限和 Wi-Fi 设备隔离。结束后回到终端按 Control + C。</small></section></main></html>`
}
async function main(){
 const test=process.argv[2]==='--check'
 const config=test?{host:'127.0.0.1',port:0}:options(['--lan',wifiIP(execFileSync('/usr/sbin/networksetup',['-listallhardwareports'],{encoding:'utf8'}),networkInterfaces())])
 const service=await startServer(config)
 const url=service.url+'/'
 console.log('CTRL//R  ·  面对面联机   '+url)
 if(test){
  try{
   const page=await (await fetch(url)).text()
   if(!page.includes('name="neon-room" content="same-origin"')||!landing(url).includes('viewBox'))throw Error('房间服务检查失败')
   console.log('本机自检通过')
  }finally{await service.close()}
  return
 }
 const dir=mkdtempSync(join(tmpdir(),'ctrl-r-wifi-'))
 const page=join(dir,'play.html')
 writeFileSync(page,landing(url),{mode:0o600})
 let closing=false
 const stop=async()=>{
  if(closing)return
  closing=true
  await service.close()
  unlinkSync(page)
  rmdirSync(dir)
 }
 for(const sig of ['SIGINT','SIGTERM','SIGHUP'])process.once(sig,stop)
 console.log('请让玩家用系统相机扫码，或在浏览器打开上方地址。保持此窗口打开，结束时按 Control + C。')
 spawn('/usr/bin/open',[page],{stdio:'ignore'}).on('error',()=>console.log('可以手动输入上方地址。'))
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 main().catch(e=>{console.error(e.code==='EADDRINUSE'?'端口已占用。请查看是否已打开过联机窗口。':e.message);process.exitCode=1})
}
