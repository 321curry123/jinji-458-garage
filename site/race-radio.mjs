// Each original Mandarin take has a fixed window in race-radio.mp3,
// with silence on both sides for MP3 priming and output resampling.
// Keep the caption and audio together, even if the mix is muted.
export const lineSeconds = 2.3
export const radioLines = {
  ai1: [
    {slot:0, text:'油门烫脚啊？'},
    {slot:1, text:'这也得踩刹车？'},
    {slot:2, text:'你搁这儿遛弯呢？'},
    {slot:3, text:'后视镜里见！'},
    {slot:4, text:'这车跟你有仇吧？'},
    {slot:5, text:'让得挺专业啊！'}
  ],
  ai2: [
    {slot:6, text:'直道都能输啊？'},
    {slot:7, text:'你在等红灯吗？'},
    {slot:8, text:'发动机挺响，车呢？'},
    {slot:9, text:'你这走线，画符呢？'},
    {slot:10, text:'尾灯好看吧？'},
    {slot:11, text:'踩油门，不用写申请。'},
    {slot:12, text:'后面凉快吧？'},
    {slot:13, text:'你跑的是观光组？'},
    {slot:14, text:'别急，终点还没下班。'}
  ],
  ai3: [
    {slot:15, text:'驾照抓娃娃送的？'},
    {slot:16, text:'你这车，按帧跑的？'},
    {slot:17, text:'弯没过，瘾倒是过了。'},
    {slot:18, text:'这么慢，还装尾翼？'},
    {slot:19, text:'借过，你挡着冠军了。'},
    {slot:20, text:'就这？还玩改装？'},
    {slot:21, text:'你是来给我垫底的？'},
    {slot:22, text:'挺稳啊，稳居后排。'},
    {slot:23, text:'弯道之王？拐哪儿去了？'}
  ],
  player: [
    {slot:24, text:'想超我？想得挺美！'},
    {slot:25, text:'就这？还想超车？'},
    {slot:26, text:'探个头就怂啦？'},
    {slot:27, text:'门给你开了，都进不来？'},
    {slot:28, text:'没胆超，就排队！'},
    {slot:29, text:'再来一次，我还挡你！'},
    {slot:30, text:'油门踩穿了也没用！'},
    {slot:31, text:'差一点？差得远呢！'}
  ]
}

// Independent player-pass.mp3 bank. A successful pass and a successfully
// defended position should never use each other's lines.
export const overtakes = {
  pass: [
    {slot:0, text:'借过！你挡着我提速了。'},
    {slot:1, text:'刚才挺狂啊，车呢？'},
    {slot:2, text:'尾灯好看吗？多看会儿！'},
    {slot:3, text:'油门在右边，记住了！'},
    {slot:4, text:'你这防守，跟没关门似的。'},
    {slot:5, text:'这就过了？我还没使劲呢！'},
    {slot:6, text:'后视镜里，你倒挺快。'},
    {slot:7, text:'别追了，省点油吧！'}
  ],
  lead: [
    {slot:8, text:'第一我收了，你们慢慢争。'},
    {slot:9, text:'冠军的位子，坐热了吗？'},
    {slot:10, text:'领跑体验卡，到期了！'}
  ],
  combo: [
    {slot:11, text:'都排好队，别挤啊！'},
    {slot:12, text:'一个个来？一起上吧！'},
    {slot:13, text:'哟，买一送一啊！'}
  ]
}
const banks={...radioLines,...overtakes}

// One shuffled deck per driver and situation. Keep it across restarts; neither the
// choices nor the voice playback feed into the simulation or standings.
export function createLinePicker(random = Math.random) {
  const decks = new Map()
  return speaker => {
    let deck = decks.get(speaker)
    if (!deck) {
      deck = {left:[], last:null}
      decks.set(speaker,deck)
    }
    const {left} = deck
    if (!left.length) {
      left.push(...banks[speaker])
      for (let i=left.length-1; i>0; i--) {
        const j = Math.floor(random()*(i+1))
        ;[left[i],left[j]] = [left[j],left[i]]
      }
      if (left.at(-1) === deck.last) left.unshift(left.pop())
    }
    deck.last = left.pop()
    return deck.last
  }
}
