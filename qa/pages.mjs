import {createServer as http} from 'node:http'
import {createServer as https} from 'node:https'
import {cpSync,mkdirSync,mkdtempSync,readFileSync,readdirSync,realpathSync,rmSync} from 'node:fs'
import {dirname,basename,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {execFileSync} from 'node:child_process'
import {once} from 'node:events'
import {serve} from '../room/assets.mjs'
import {prepareRx7} from '../room/model.mjs'

// Exercise the publication transform on a private scratch copy only. Keep
// the generated HTML and lossless models in memory until the fixture closes.
function buildPages(dir) {
  mkdirSync(dir,{recursive:true})
  const root=realpathSync(dir)
  const temp=mkdtempSync(join(root,'v70-build-'))
  try {
    const site=join(temp,'site')
    cpSync(new URL('../site/',import.meta.url),site,{recursive:true,
      filter:path=>!/\.[^/\\]+$/.test(basename(path))||/\.(?:html|glb|css)$/.test(path)})
    execFileSync(process.execPath,[fileURLToPath(new URL('../prepare-pages.mjs',import.meta.url))],
      {cwd:temp,windowsHide:true})
    const models=new Map()
    for(const name of readdirSync(site,{recursive:true}))if(/\.glb\.[\da-f]{16}\.bin$/.test(name))
      models.set('/'+name.replaceAll('\\','/'),readFileSync(join(site,name)))
    return {html:readFileSync(join(site,'index.html'),'utf8'),models}
  } finally {
    if(dirname(temp)===root&&/^v70-build-[\w-]+$/.test(basename(temp))&&realpathSync(temp)===temp)
      rmSync(temp,{recursive:true,force:true,maxRetries:3})
  }
}
// Mirror Pages' site/ artifact under a project path, never a root alias.
// No WebSocket handler, service injection or same-origin room fallback.
export async function startPages(tls,buildDir) {
  prepareRx7()
  const mount='/ctrl-r'
  const build=buildDir?buildPages(buildDir):null
  const html=build?.html||readFileSync(new URL('../site/index.html',import.meta.url),'utf8')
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
    if(build?.models.has(path)) {
      res.writeHead(200,{'content-type':'application/octet-stream'})
      return res.end(build.models.get(path))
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
