import {cars, sliders, settings, isTuned} from './drivetrain.mjs'

const cache = new Map()
const storageKey = id => 'jinji.tuning.v1.' + id

export function readTune(id) {
  if (!cache.has(id)) {
    let saved
    try { saved = JSON.parse(localStorage.getItem(storageKey(id))) } catch {}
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
  trigger.classList.toggle('custom', tuned)
  $('setupState').textContent = temporary.has(id) ? '仅本页' : tuned ? '已调校' : '原厂'
}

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
}

trigger.onclick = () => {
  if (menu.classList.contains('entering')) return
  driver = Number(menu.dataset.driver)
  $('setupCar').textContent = cars[driver].name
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
  try {
    localStorage.setItem(storageKey(driver), JSON.stringify(tune))
    temporary.delete(driver)
  } catch { temporary.add(driver) }
  summary()
  dialog.close()
}
$('challenge').addEventListener('click', summary)
$('driverPick').addEventListener('click', summary)
