import {createHash} from 'node:crypto'
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'

// Pages restores the same asset in its workflow. Local players may have a
// fresh checkout, or an older generated file. Never overwrite a local copy.
export function prepareRx7() {
  const file=new URL('../site/rx7.glb',import.meta.url)
  const expected=readFileSync(new URL('../models/rx7.sha256',import.meta.url),'utf8').trim().split(/\s+/)[0]
  const present=existsSync(file)
  const model=present?readFileSync(file):gunzipSync(readFileSync(new URL('../models/rx7.glb.gz',import.meta.url)))
  if(createHash('sha256').update(model).digest('hex')!==expected) {
    throw Error(present?'site/rx7.glb 与当前版本不符。请先移出旧文件，再重新启动。':'RX-7 模型校验失败，请检查 models 目录。')
  }
  if(!present)writeFileSync(file,model,{flag:'wx'})
}

if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  prepareRx7()
  console.log('RX-7 SHA-256 OK')
}
