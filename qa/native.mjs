// Playwright's normal context forces a tab to stay visible. For lifecycle
// tests only, launch our own disposable Chrome, then attach without overrides.
import {spawn} from 'node:child_process'
import {mkdtemp,realpath,rm} from 'node:fs/promises'
import {resolve,dirname,basename} from 'node:path'
import {chromium} from 'playwright-core'

export async function nativeChrome(dir,executablePath,args) {
  const root=await realpath(dir)
  const profile=await mkdtemp(resolve(root,'qa-profile-'))
  const child=spawn(executablePath||chromium.executablePath(),[
    '--headless=new','--no-default-browser-check','--no-startup-window',
    '--disable-background-networking','--disable-sync','--remote-debugging-address=127.0.0.1',
    '--remote-debugging-port=0','--user-data-dir='+profile,...args,'about:blank'
  ],{windowsHide:true,stdio:['ignore','ignore','pipe']})
  const exited=new Promise(resolve=>child.once('close',resolve))
  let browser
  async function close() {
    if(browser?.isConnected()) {
      try {await (await browser.newBrowserCDPSession()).send('Browser.close')}catch {}
    }
    const stop=setTimeout(()=>child.kill(),3000)
    await exited
    clearTimeout(stop)
    if(dirname(profile)===root && /^qa-profile-[a-zA-Z0-9_-]+$/.test(basename(profile)) && await realpath(profile)===profile)
      await rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200})
  }
  try {
    const endpoint=await new Promise((resolve,reject)=>{
      const timeout=setTimeout(()=>reject(Error('Chrome startup timeout')),15000)
      let buf=''
      child.stderr.on('data',chunk=>{
        buf=(buf+chunk).slice(-4096)
        const url=buf.match(/DevTools listening on (ws:\/\/127\.0\.0\.1:\d+\/devtools\/browser\/[\da-f-]{36})/)
        if(url){clearTimeout(timeout);resolve(url[1])}
      })
      child.once('error',e=>{clearTimeout(timeout);reject(e)})
      child.once('close',()=>{clearTimeout(timeout);reject(Error('Chrome quit during launch'))})
    })
    browser=await chromium.connectOverCDP(endpoint,{noDefaults:true})
    const page=await browser.contexts()[0].newPage()
    return {page,version:()=>browser.version(),close}
  } catch(e) {
    await close()
    throw e
  }
}
