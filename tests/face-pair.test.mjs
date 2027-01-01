import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {checkSDP,inviteURL,newPair,readPair,writePair,MAX_PAIR,PAIR_MS} from '../site/online/pair-code.mjs'
import {createPairing} from '../site/online/pairing.mjs'
import {readFrame} from '../site/online/scanner.mjs'

const page='https://example.test/ctrl-r/'
const description=type=>({type,sdp:[
  'v=0','o=- 123 2 IN IP4 127.0.0.1','s=-','t=0 0','a=group:BUNDLE 0',
  'm=application 9 UDP/DTLS/SCTP webrtc-datachannel','c=IN IP4 0.0.0.0',
  'a=candidate:1 1 udp 123 demo.local 9600 typ host generation 0 network-id 2',
  'a=candidate:2 1 UDP 222 192.0.2.2 11000 typ host',
  'a=candidate:x3 1 tcp 333 2001:db8::2 9 typ host tcptype active',
  'a=ice-ufrag:Demo','a=ice-pwd:FakeForTestsOnlyXyZ012345',
  'a=fingerprint:sha-256 '+Array(32).fill('AB').join(':'),
  'a=setup:'+(type==='offer'?'actpass':'active'),'a=mid:0','a=sctp-port:5000',
  'a=max-message-size:262144','a=end-of-candidates',''
].join('\r\n')})
const offer=description('offer'),answer=description('answer')
const read=(text,kind='offer',session=null,now=Date.now())=>readPair(text,kind,session,page,now)

test('fragment-only invite and standalone reply round trip all host ICE and SDP bytes',async()=>{
  const pair=newPair(),invite=await writePair(offer,pair),link=inviteURL(invite,page+'?scene=sh#old')
  const reply=await writePair(answer,pair)
  assert.ok(link.startsWith(page+'#face=CR70I.'))
  assert.ok(reply.startsWith('CR70A.')&&!reply.includes('://'))
  assert.ok(link.length<offer.sdp.length)
  assert.deepEqual(await read(link),{...pair,description:offer})
  assert.deepEqual(await read('  '+invite+'\n'),{...pair,description:offer})
  assert.deepEqual(await readPair(link,'offer',null,page+'index.html'),{...pair,description:offer})
  assert.deepEqual(await read(reply,'answer',pair),{...pair,description:answer})
})
test('wrong game, altered text, wrong role, mismatched response, clock and size limits',async()=>{
  const pair=newPair(),invite=await writePair(offer,pair),reply=await writePair(answer,pair)
  for(const url of ['https://another.test/ctrl-r/','https://example.test/other/','https://a@example.test/ctrl-r/'])
    await assert.rejects(read(inviteURL(invite,url)),/invalid/)
  await assert.rejects(read(invite+'x'),/invalid/)
  await assert.rejects(read(invite.slice(0,-1)+(invite.endsWith('X')?'Y':'X')),/invalid/)
  await assert.rejects(read('x'.repeat(MAX_PAIR+1)),/size/)
  await assert.rejects(read('123456'),/invalid/)
  await assert.rejects(read(invite,'answer'),/role/)
  await assert.rejects(read(reply),/role/)
  await assert.rejects(read(reply,'answer',newPair()),/mismatch/)
  await assert.rejects(read(reply,'answer',{...pair,until:pair.until+1}),/mismatch/)
  await assert.rejects(read(invite,'offer',null,pair.until),/expired/)
  await assert.rejects(read(invite,'offer',null,pair.until-PAIR_MS-60001),/expired/)
})
test('untrusted SDP is restricted to one data channel media section and complete host candidates',()=>{
  const bad=[
    ['m=application','m=audio'],['a=setup:actpass','a=setup:active'],['a=mid:0','m=video 9 RTP 0'],
    ['a=mid:0','a=ice-ufrag:Again'],['a=mid:0','a=bad\0data'],['a=mid:0','a='+'x'.repeat(1025)],
    ['2001:db8::2','invalid::address'],['192.0.2.2','999.0.0.1'],['demo.local','example.org'],
    ['9600 typ host','65536 typ host'],['9600 typ host','0 typ host'],['typ host','typ relay'],
    ['a=mid:0','a=remote-candidates:1 127.0.0.1 123'],['a=mid:0','a=ice-lite'],
    ['a=fingerprint:sha-256','a=fingerprint:md5'],['a=ice-pwd:','a=other:']
  ]
  for(const [from,to] of bad)assert.throws(()=>checkSDP({...offer,sdp:offer.sdp.replace(from,to)}),/invalid/)
  assert.throws(()=>checkSDP({...offer,sdp:offer.sdp.replace(/^a=candidate:.*\r\n/gm,'')}),/network/)
})
test('the bundled offline decoder and its license match the installed dev dependency',()=>{
  for(const [src,dst] of [['dist/jsQR.js','jsQR.js'],['LICENSE','jsQR.LICENSE']]) {
    const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8').replaceAll('\r\n','\n')
    const expected=read('node_modules/jsqr/'+src)
    assert.ok(read('site/online/vendor/'+dst)===(src==='LICENSE'?expected.replace(/\n+$/,'\n'):expected))
  }
})

test('mobile software scanner keeps the full frame and cycles bounded, centred crops',t=>{
  const old=Object.getOwnPropertyDescriptor(globalThis,'jsQR')
  t.after(()=>{if(old)Object.defineProperty(globalThis,'jsQR',old);else delete globalThis.jsQR})
  let draws=[],calls=0
  const filters=[]
  globalThis.jsQR=(_,w,h,options)=>{
    assert.ok(w<=1024&&h<=1024)
    assert.equal(options.inversionAttempts,'dontInvert')
    calls++
    return {data:'sample'}
  }
  const ctx={canvas:{},filter:'none',drawImage(_,...args){draws.push(args);filters.push(this.filter)},getImageData(){return {}}}
  const video={videoWidth:1280,videoHeight:960}
  for(let i=0;i<5;i++)assert.equal(readFrame(ctx,video,i),'sample')
  assert.deepEqual(draws,[
    [0,0,1280,960,0,0,1024,768],[384,224,512,512,0,0,1024,1024],
    [160,0,960,960,0,0,960,960],[384,224,512,512,0,0,1024,1024],
    [0,0,1280,960,0,0,1024,768]
  ])
  assert.deepEqual(filters,['none','none','none','contrast(200%)','none'])
  delete ctx.filter
  readFrame(ctx,video,3)
  assert.deepEqual(draws.at(-1),draws[0])
  assert.ok(!('filter' in ctx))
  draws=[]
  for(const [width,height] of [[960,1280],[480,640],[2160,3840]]) {
    for(let i=0;i<3;i++)readFrame(ctx,{width,height},i)
    for(const [x,y,w,h] of draws)assert.ok(x>=0&&y>=0&&x+w<=width&&y+h<=height)
    draws=[]
  }
  readFrame(ctx,{width:0,height:0},0)
  assert.equal(calls,15)
})

function harness(t) {
  let pc
  const timers=new Map(),failures=[],open=[]
  t.mock.method(globalThis,'setTimeout',(fn,ms)=>{timers.set(ms,fn);return ms})
  t.mock.method(globalThis,'clearTimeout',key=>{timers.delete(key)})
  const old=Object.getOwnPropertyDescriptors(globalThis)
  class Peer {
    constructor(config) {
      assert.deepEqual(config,{iceServers:[]})
      pc=this
      this.channels=[]
      this.iceGatheringState='complete'
      this.applied=0
    }
    createDataChannel(label,options) {
      const ch={label,...options,close(){this.readyState='closed'}}
      this.channels.push(ch)
      return ch
    }
    async setRemoteDescription(){this.applied++}
    async createOffer(){return offer}
    async createAnswer(){return answer}
    async setLocalDescription(d){this.localDescription=d}
    close(){this.closed=true}
  }
  for(const [key,value] of Object.entries({RTCPeerConnection:Peer,location:{href:page}})) {
    Object.defineProperty(globalThis,key,{value,configurable:true})
    t.after(()=>old[key]?Object.defineProperty(globalThis,key,old[key]):delete globalThis[key])
  }
  const pair=createPairing({onFailure:s=>failures.push(s),onOpen:args=>open.push(args)})
  return {pair,pc,timers,failures,open}
}
test('a wrong reply leaves the offer live, accepted replies are one-use and both channels must open',async t=>{
  const {pair,pc,timers,failures,open}=harness(t)
  await pair.start()
  await assert.rejects(pair.answer(await writePair(answer,newPair())),/mismatch/)
  assert.equal(pc.applied,0)
  const reply=await writePair(answer,pair)
  await pair.answer(reply)
  await assert.rejects(pair.answer(reply),/used/)
  assert.equal(pc.applied,1)
  const [control,drive]=pc.channels
  assert.equal(control.negotiated,true)
  assert.equal(drive.maxRetransmits,0)
  assert.equal(drive.ordered,false)
  control.readyState='open'
  control.onopen()
  assert.equal(open.length,0)
  drive.readyState='open'
  drive.onopen()
  assert.equal(open.length,1)
  assert.equal(open[0].pc,pc)
  assert.equal(timers.size,0)
  assert.deepEqual(failures,[])
})
test('gather timeout and cancellation release the peer and both channels, ignoring late ICE',async t=>{
  const {pair,pc,timers,failures,open}=harness(t)
  pc.iceGatheringState='gathering'
  const task=pair.start()
  await Promise.resolve()
  await Promise.resolve()
  timers.get(10000)()
  assert.equal(await task,undefined)
  pair.close()
  assert.ok(pc.closed&&pc.channels.every(c=>c.readyState==='closed'))
  assert.equal(pc.onicegatheringstatechange,null)
  assert.equal(timers.size,0)
  assert.deepEqual(failures,['gather'])
  assert.deepEqual(open,[])
})
test('an accepted answer with no open data path times out and releases the connecting peer',async t=>{
  const {pair,pc,timers,failures}=harness(t)
  await pair.start()
  await pair.answer(await writePair(answer,pair))
  timers.get(16000)()
  assert.ok(pc.closed)
  assert.equal(timers.size,0)
  assert.deepEqual(failures,['network'])
})
