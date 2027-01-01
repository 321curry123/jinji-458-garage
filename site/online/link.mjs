import {buttons, HZ, IDS, NAMES, isSlot, validInput, validCue} from './protocol.mjs?v=69'
import {createPresentation} from './presentation.mjs?v=107'
import {liveries} from '../opponents.mjs?v=79'
import {formatTime} from '../session.mjs?v=67'

export function createLink(wire,initial,leave,failed,saved=null) {
  const slot=wire.slot, host=slot===0
  const {rules,round,grid}=initial
  const view=createPresentation(rules,round,slot,grid)
  const paint=liveries[IDS[slot]].slice(1).match(/../g).map(hex=>parseInt(hex,16)/255)
  let room=initial,callbacks,worker,booted=!host,rendered=false,stopped=false,settled=false
  let started=false,pendingResult,away=false,mask=0,seq=0,lastCue=0,hold=false,needSync=false
  let status='',statusUntil=0
  let checkpoint=saved
  const cues=[]
  function send(type,values={}) {return wire.send({type,round,...values})}
  function loaded() {
    if(!booted||!rendered||document.hidden)return
    if(room.phase==='loading' && !room.players[slot]?.loaded)send('loaded')
    if(room.phase==='race' && room.players[slot]?.recovering)send('restored')
  }
  function receive(from,m) {
    if(stopped || room.phase!=='race' || m?.round!==round || !isSlot(from))return
    if(host) {
      if(from && room.players[from]?.connected && validInput(m))
        worker?.postMessage({type:'drive',slot:from,input:m})
    } else if(from===0) {
      if(m.type==='frame')view.accept(m,performance.now())
      if(m.type==='cue')cue(m.event)
    }
  }
  function cue(event) {
    if(!validCue(event) || event.id<=lastCue)return
    lastCue=event.id
    if(!away && !hold && cues.length<12)cues.push(event)
  }
  if(host) {
    worker=new Worker(new URL('./worker.mjs?v=107',import.meta.url),{type:'module',name:'neon-referee'})
    worker.onerror=()=>{if(!stopped)failed()}
    worker.onmessage=({data:m})=>{
      if(stopped)return
      if(m.type==='boot') {
        checkpoint=m.saved
        view.accept(m.frame,performance.now())
        booted=true
        loaded()
      } else if(m.type==='sample') {
        checkpoint=m.saved
        view.accept(m.frame,performance.now())
        for(let i=1;i<4;i++)if(room.players[i]?.connected)wire.packet(i,m.frame)
      } else if(m.type==='cue') {
        if(m.slot===0)cue(m.event)
        else wire.packet(m.slot,{type:'cue',round,event:m.event})
      } else if(m.type==='finish') {
        pendingResult=m.rows
        send('finish',{rows:m.rows})
      }
    }
    worker.postMessage({type:'init',rules,round,grid,saved})
  }
  function drive() {
    if(stopped||room.phase!=='race'||hold||away||!wire.connected||settled)return
    // A reloaded tab starts without its old input counter. Catch up to
    // the last acknowledged sequence before sending another button edge.
    seq=Math.max(seq,view.ack)+1
    const m={type:'input',round,seq,tick:view.tick,mask}
    view.push(m)
    if(host)worker.postMessage({type:'drive',slot,input:m})
    else wire.packet(0,m)
  }
  // A full button state at each edge and every 50 ms. A lost release cannot
  // strand a pedal; an old repeat cannot overtake a newer release.
  const repeat=setInterval(drive,50)
  function input(down) {
    const state=buttons(down)
    if(state===mask)return
    mask=state
    drive()
  }
  function suspend(value) {
    if(hold===value)return
    hold=value
    cues.length=mask=0
    callbacks?.clear()
    worker?.postMessage({type:'hold',value})
  }
  function connection(connected) {
    if(!connected) {
      needSync=true
      suspend(true)
    }
  }
  function update(m) {
    const previous=room
    room=m
    suspend(!wire.connected || room.hold || (host && document.hidden))
    if(needSync&&wire.connected)loaded()
    if(room.phase==='race') {
      // Only a null seat has been released. A disconnected driver can
      // return during the grace period, even while AI is steering.
      const flags=room.players.map(p=>p?(!p.connected || p.away):null)
      // A hidden host freezes everybody. Only a local driving menu should
      // put car 01 on autopilot when simulation resumes.
      if(host)flags[0]=away
      worker?.postMessage({type:'away',flags})
      if(started && !hold) {
        let note=''
        if(needSync || previous.hold)note='已恢复比赛 · 请重新按下油门'
        else for(let i=0;i<4;i++) {
          if(i===slot || !grid[i])continue
          const p=room.players[i],old=previous.players[i]
          const label='#'+NAMES[i]
          if(old && !p)note=label+' 已离开 · AI 补位'
          else if(p && old && p.connected!==old.connected)
            note=label+(p.connected?' 已重连':' 掉线 · AI 代驾')
          else if(p && old && p.away!==old.away)
            note=label+(p.away?' 暂离 · AI 代驾':' 已接手')
        }
        if(note){status=note;statusUntil=performance.now()+2200}
      }
      if(!started) {
        started=true
        worker?.postMessage({type:'run',time:performance.timeOrigin+performance.now()+room.green-wire.serverNow()})
        drive()
      }
      if(needSync && wire.connected && pendingResult)send('finish',{rows:pendingResult})
      if(!room.players[slot].recovering && room.players[slot].away!==(away||document.hidden))send('away',{away:away||document.hidden})
    }
    if(room.phase==='finished') {
      const ready=room.players.filter(p=>p?.ready).length
      const total=room.players.filter(Boolean).length
      if(!settled) {
        settled=true
        worker?.terminate()
        clearInterval(repeat)
        const rows=room.result.map(({slot:i,metres,time,assisted},index)=>({
          id:IDS[i],you:i===slot,rank:index+1,name:(grid[i]?'车手 ':'AI ')+NAMES[i]+(assisted?' · 托管':''),
          time:time!=null?formatTime(time):'还剩 '+Math.ceil((rules.route==='port'?4200:8000)*rules.laps-metres)+' m'
        }))
        callbacks?.finish(rows)
      }
      callbacks?.vote(room.players[slot].ready,ready,total)
    }
    if(wire.connected)needSync=false
  }
  function menu(value) {
    if(away===value)return
    away=value
    mask=0
    cues.length=0
    if(room.phase==='race')send('away',{away:value||document.hidden})
    if(!away)drive()
  }
  function render(now) {
    const data=view.sample(now,host?0:Math.min(95,wire.info(0).rtt*.5),hold)
    const wait=room.phase==='loading'||(!hold && room.green>wire.serverNow()+3000)
    if(wait)data.time=-3
    else if(!hold && data.time<0)data.time=Math.max(-3,Math.min(0,(wire.serverNow()-room.green)/1000))
    data.message=!wire.connected?'连接中断 · 正在重连':room.hold?'等待房主恢复':wait?'等待车手就绪':''
    if(data.me.finished)data.driversLeft=data.order.filter(c=>room.players[c.slot] && !c.finished).length
    data.status=data.time>1 && now<statusUntil?status:''
    data.cues=cues.splice(0).filter(e=>view.tick-e.tick<HZ)
    return data
  }
  function visibility() {
    mask=0
    callbacks?.clear()
    if(document.hidden && host)suspend(true)
    if(!document.hidden)loaded()
  }
  function dispose() {
    if(stopped)return
    stopped=true
    clearInterval(repeat)
    worker?.terminate()
    callbacks?.exit()
    callbacks=null
  }
  update(initial)
  return {
    rules,round,slot,paint,host,paired:!!wire.paired,label:'#'+NAMES[slot],grid,receive,update,menu,visibility,render,input,
    leave,dispose,connection,again:()=>send('again'),get stopped(){return stopped},
    bind(c){callbacks=c},get checkpoint(){return checkpoint},
    rendered(){if(!rendered){rendered=true;loaded()}}
  }
}
