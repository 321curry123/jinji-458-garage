import {createServer as http} from 'node:http'
import {createServer as https} from 'node:https'
import {readFileSync} from 'node:fs'
import {once} from 'node:events'
import {serve} from '../room/assets.mjs'
import {prepareRx7} from '../room/model.mjs'

// Mirror Pages' site/ artifact under a project path, never a root alias.
// No WebSocket handler, service injection or same-origin room fallback.
export async function startPages(tls) {
  prepareRx7()
  const mount='/jinji-458-garage'
  const html=readFileSync(new URL('../site/index.html',import.meta.url),'utf8')
  let document=html
  const server=tls?https(tls):http()
  server.on('request',(req,res)=>{
    if(!req.url.startsWith(mount+'/')||req.headers.host!=='127.0.0.1:'+server.address().port) {
      res.writeHead(404)
      return res.end()
    }
    req.url=req.url.slice(mount.length)
    const path=req.url.split('?')[0]
    if(path==='/'||path==='/index.html') {
      res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'})
      return res.end(document)
    }
    serve(req,res)
  })
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  const origin=(tls?'https':'http')+'://127.0.0.1:'+server.address().port
  return {
    origin,url:origin+mount,
    // Only the split-origin TLS test sets a deployment-specific meta tag.
    configure(endpoint) {
      document=html.replace('<meta name="neon-room" content="">','<meta name="neon-room" content="'+endpoint+'">')
    },
    close:()=>new Promise(resolve=>{server.close(resolve);server.closeAllConnections()})
  }
}
