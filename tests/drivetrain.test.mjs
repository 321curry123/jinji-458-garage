import test from 'node:test'
import assert from 'node:assert/strict'
import {Drivetrain, isTuned, settings} from '../site/drivetrain.mjs'

function run(drive, seconds, speed = 0, boost = false) {
  for (let i=0; i<seconds*90; i++) speed = drive.step(1/90, speed, true, false, boost, 0)
  return speed
}

for (const [id, limit, first, zeroTo100] of [[0,325,74,3.20],[2,325,78,3.03],[4,250,63,4.76]]) {
  test('stock power curve and automatic gearbox, car ' + id, () => {
    const drive = new Drivetrain(id)
    assert.equal(isTuned(id, drive.tune), false)
    let v = 0, ticks = 0
    while (v*3.6 < 100 && ticks < 900) {
      v = drive.step(1/90, v, true, false, false, 0)
      ticks++
    }
    assert.ok(Math.abs(ticks/90-zeroTo100)<.04)
    assert.equal(drive.gear, 2)
    assert.equal(run(drive, 120, v), limit/3.6)
  })

  test('manual limiter, safe shifts and restart, car ' + id, () => {
    const d = new Drivetrain(id, {manual:true})
    const speed = run(d, 8)
    assert.equal(speed, first/3.6)
    d.shift(-1, speed)
    assert.equal(d.gear, 1)
    d.shift(1, speed)
    d.shift(1, speed)
    assert.equal(d.gear, 2)
    const faster = run(d, 2, speed)
    assert.ok(faster > speed)
    d.shift(-1, faster)
    assert.equal(d.gear, 2)
    d.shift(-1, speed/2)
    assert.equal(d.gear, 1)
    d.reset()
    assert.equal(d.cut, 0)
  })

  test('custom speed limits, car ' + id, () => {
    for (const top of [100,400]) {
      const d = new Drivetrain(id, {limit:top, power:150})
      assert.equal(run(d, 150), top/3.6)
      assert.ok(isTuned(id, d.tune))
    }
  })
}

test('invalid cache falls back field by field', () => {
  assert.deepEqual(settings(4, {limit:null, power:101, grip:0, brake:Infinity, manual:'false'}), settings(4))
  assert.deepEqual(settings(0, {limit:200, angle:999}), {...settings(0),limit:200})
})

for (const drift of [true,false]) {
  test('nitro charge, recovery, brake priority and restart, drift=' + drift, () => {
    const d = new Drivetrain(2, {nitro:true}, drift)
    const stock = new Drivetrain(2, {}, drift)
    assert.ok(run(d, 1, 0, true) > run(stock, 1, 0, true))
    assert.equal(stock.charge, 1)
    run(d, 2.1, 0, true)
    assert.ok(d.charge < .02 && d.cooldown > 0 && !d.boosting)
    assert.ok(d.step(.01, 20, true, true, true, 0) < 20)
    run(d, 10)
    assert.equal(d.charge, 1)
    run(d, 1, 0, true)
    d.reset()
    assert.equal(d.charge, 1)
    assert.equal(d.boosting, false)
  })

  test('power, braking, cap and coasting, drift=' + drift, () => {
    const d = new Drivetrain(0, {power:200, brake:150, limit:100}, drift)
    const stock = new Drivetrain(0, {}, drift)
    assert.ok(run(d, .5) > run(stock, .5))
    assert.equal(run(d, 10), 100/3.6)
    assert.ok(d.step(.1, 25, true, true, false, 0) < stock.step(.1, 25, true, true, false, 0))
    assert.equal(d.step(.1, 0, false, false, false, 0), 0)
  })
}
