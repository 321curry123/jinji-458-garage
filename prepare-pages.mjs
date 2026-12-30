// Run on the deployment copy only. Local multiplayer keeps its original URLs.
import {readFileSync, writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {strict as assert} from 'node:assert'
import {dirname} from 'node:path'

const read = name => readFileSync('site/'+name)
const packed = {}
for(const name of ['italia30','rosso/cabin','rx7','spider','huracan','urus','assembly']){
  const file = name+'.glb'
  const bytes = read(file)
  const zip = execFileSync('gzip',['-9nc','site/'+file],{maxBuffer:32*1024*1024})
  assert(bytes.equals(gunzipSync(zip)),file)
  const hash = createHash('sha256').update(zip).digest('hex').slice(0,16)
  const path = file+'.'+hash+'.bin'
  writeFileSync('site/'+path,zip)
  packed[file]=path
  console.log(file,bytes.length,'→',zip.length)
}
let html = read('index.html').toString()
assert(html.includes('/*pages-models*/{}'))
html = html.replace('/*pages-models*/{}',JSON.stringify(packed))
// Preserve cascade order and relative asset paths, without blocking on 15 requests.
html = html.replace(/<link rel="stylesheet" href="([^"?]+\.css)(?:\?[^"]*)?">/g,(_,path)=>{
  const css = read(path).toString()
  assert(!/<\/style|@import/i.test(css),path)
  assert(dirname(path)==='.'||!/url\s*\(/i.test(css),path)
  return '<style>\n'+css+'\n</style>'
})
assert(!html.includes('rel="stylesheet"'))
writeFileSync('site/index.html',html)
