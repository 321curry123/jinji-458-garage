import assert from 'node:assert/strict'

// Start a thumb on the current rail and drag relative to that anchor.
// Keep pointer IDs stable while sliding between pedals or adding nitro.
export async function drivingTouch(page,cdp) {
  async function point(selector,id,position=.5) {
    const r=await page.locator(selector).boundingBox()
    assert.ok(r?.width&&r.height,'Visible driving control '+selector)
    return {id,x:r.x+r.width*position,y:r.y+r.height/2}
  }
  const rail='#steerRail'
  return {
    gas:await point('[data-btn=gas]',1),
    brake:await point('[data-btn=brake]',1),
    center:await point(rail,2),
    left:await point(rail,2,.1),
    right:await point(rail,2,.9),
    boost:await point('[data-btn=boost]',3),
    touch:(type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints}),
    axis:value=>page.waitForFunction(v=>document.getElementById('steerRail').getAttribute('aria-valuenow')===String(v),value)
  }
}
