import {cars, sliders, settings, isTuned, nitroLimit} from './drivetrain.mjs?v=67'
import {sprint} from './sprint.mjs?v=67'

const cache = new Map()
const storageKey = id => 'jinji.tuning.v2.' + id
const migrated = new Set()

export function readTune(id) {
  if (!cache.has(id)) {
    let saved
    try {
      saved = JSON.parse(localStorage.getItem(storageKey(id)))
      if (!saved) {
        const legacy = JSON.parse(localStorage.getItem('jinji.tuning.v1.' + id))
        if (legacy) {
          saved = settings(id, {...legacy, nitro:true})
          if (!legacy.nitro) migrated.add(id)
          localStorage.setItem(storageKey(id), JSON.stringify(saved))
        }
      }
    } catch {}
    cache.set(id, settings(id, saved))
  }
  return cache.get(id)
}

const $ = id => document.getElementById(id)
const menu = $('modes'), dialog = $('tuning'), form = $('setupForm')
const trigger = $('tuneCar'), fields = $('sliders')
const temporary = new Set()
let driver

function summary() {
  const id = Number(menu.dataset.driver)
  if (!cars[id]) return
  const tuned = isTuned(id, readTune(id))
  menu.dataset.nitro=readTune(id).nitro?'on':'off'
  menu.dispatchEvent(new Event('tunechange'))
  $('upgrade').hidden = !migrated.has(id)
  trigger.classList.toggle('custom', tuned)
  $('setupState').textContent = temporary.has(id) ? '仅本页' : tuned ? '已调校' : '原厂'
}

menu.addEventListener('close', () => migrated.clear())
let previousRun
function updateSpeed() {
  const limit = +form.elements.limit.value
  $('topSpeed').textContent = '常规上限 ' + limit + ' km/h　·　' +
    (form.elements.nitro.checked ? '氮气上限 ' + Math.round(nitroLimit(limit)) + ' km/h' : '氮气已关闭')
  const power=+form.elements.power.value,grip=+form.elements.grip.value
  const key=[driver,limit,power,grip].join('.')
  if(key===previousRun)return
  previousRun=key
  const {trace,shifts,times}=sprint(driver,{limit,power,grip})
  const xy=([time,kmh])=>(time*8).toFixed(2)+' '+(59-kmh/400*57).toFixed(2)
  $('speedPlot').setAttribute('d','M'+trace.map(xy).join('L'))
  $('changeDots').setAttribute('d',shifts.map(p=>'M'+xy(p)+'h.01').join(''))
  for(const n of [100,200,400])$('sprint'+n).textContent=times[n]?times[n].toFixed(2)+' s':'—'
}
form.addEventListener('input', updateSpeed)

for (const [key, [name, min, max, step, unit]] of Object.entries(sliders)) {
  const label = document.createElement('label')
  const input = document.createElement('input')
  const value = document.createElement('output')
  input.type = 'range'
  input.name = key
  input.min = min
  input.max = max
  input.step = step
  input.setAttribute('aria-label', name)
  input.oninput = () => {
    const v = input.valueAsNumber
    value.textContent = (key === 'power' ? (v/100).toFixed(2) : v) + unit
    input.setAttribute('aria-valuetext', value.textContent)
    input.style.setProperty('--progress', 100*(v-min)/(max-min) + '%')
  }
  label.append(name, value, input)
  fields.append(label)
}

function fill(values) {
  for (const [key, value] of Object.entries(values)) {
    const input = form.elements.namedItem(key)
    if (input.type === 'checkbox') input.checked = value
    else { input.value = value; input.oninput() }
  }
  updateSpeed()
}

trigger.onclick = () => {
  if (menu.classList.contains('entering')) return
  driver = Number(menu.dataset.driver)
  $('setupCar').textContent = driver===3?'Urus SE':cars[driver].name
  fill(readTune(driver))
  dialog.showModal()
  dialog.scrollTop = 0
}
$('stock').onclick = () => fill(settings(driver))
$('cancelSetup').onclick = () => dialog.close()
form.onsubmit = event => {
  event.preventDefault()
  const values = {}
  for (const input of form.querySelectorAll('input')) {
    values[input.name] = input.type === 'checkbox' ? input.checked : input.valueAsNumber
  }
  const tune = settings(driver, values)
  cache.set(driver, tune)
  migrated.delete(driver)
  try {
    localStorage.setItem(storageKey(driver), JSON.stringify(tune))
    temporary.delete(driver)
  } catch { temporary.add(driver) }
  summary()
  dialog.close()
}
$('challenge').addEventListener('click', summary)
$('driverPick').addEventListener('click', summary)
