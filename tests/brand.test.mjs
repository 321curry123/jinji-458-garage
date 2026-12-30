import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {publicAsset} from '../room/assets.mjs'

const text=file=>readFileSync(new URL('../site/'+file,import.meta.url),'utf8')
const html=text('index.html')
const app=JSON.parse(text('neon-manifest.json'))
const brand='CTRL//R · 失控键'

test('the brand stays in the tab when the location changes',()=>{
  assert.ok(html.includes('<title>'+brand+'</title>'))
  assert.ok(html.includes('alt="'+brand+'"'))
  assert.equal(app.name,brand)
  assert.equal(app.short_name,'CTRL//R')
  assert.ok(text('online/lobby.mjs').includes(brand))
  assert.doesNotMatch(text('garage31.js'),/document\.title\s*=/)
})

test('wordmark and app icons load from the same Pages subdirectory and room allowlist',()=>{
  const base=new URL('https://duang28.github.io/ctrl-r/')
  assert.equal(new URL(app.start_url,base).href,base.href)
  assert.equal(new URL(app.scope,base).href,base.href)
  for(const file of ['ctrl-r.svg','ctrl-r-icon.svg','ctrl-r-180.png']){
    assert.ok(html.includes('"'+file+'"'))
    assert.equal(publicAsset('/'+file),file)
  }
  for(const {src,sizes} of app.icons){
    const url=new URL(src,base)
    assert.ok(url.href.startsWith(base.href))
    const file=url.href.slice(base.href.length)
    assert.equal(publicAsset('/'+file),file)
    const png=readFileSync(new URL('../site/'+file,import.meta.url))
    assert.equal(png.readUInt32BE(16)+'x'+png.readUInt32BE(20),sizes)
  }
})
