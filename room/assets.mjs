import {createReadStream, readFileSync, realpathSync, statSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve, extname} from 'node:path'

// Explicit public build, even if someone keeps drafts or secrets under site/.
// The service never maps a request to a directory or follows an asset symlink.
const files=new Set((
  'index.html ctrl-r.svg ctrl-r-icon.svg ctrl-r-180.png ctrl-r-192.png ctrl-r-512.png neon-manifest.json sky30.jpg spider-preview.jpg urus-display.jpg '+
  'grid.css session82.css showroom.css cockpit.mjs dash/0.webp dash/1.webp dash/2.webp dash/3.webp dash/4.webp '+
  'grid-sh-free.webp grid-west.webp grid-west-wide.webp grid-sh-time.webp grid-sh-drift.webp grid-sh-drift-wide.webp '+
  'grid-458.webp grid-central.webp grid-central-sky.webp grid-gate.webp grid-lake.webp grid-sf90.webp grid-taxi.webp grid-kennedy.webp grid-wheel.webp grid-arts.webp grid-tunnel.webp '+
  'friends.js garage31.js interaction.js lobby.js race.js race-audio.js spider.js tuning.js '+
  'circuit.css compact.css driving-guide.css duel.css interaction.css lobby.css quality.css race.css rival-reactions.css tuning.css '+
  'assembly.glb huracan.glb italia30.glb rx7.glb spider.glb urus.glb '+
  'hk-city.mjs hk-routes.mjs north-bund.mjs west-bund.mjs shanghai-sky.mjs sh-routes.mjs harbour-modes.webp sf90-drift.webp se-amber.webp se-near.webp se-open.webp se-orange.webp se-seat.webp se-white.webp '+
  'avenue.mjs cruise.mjs city-cars.mjs body-panels.mjs sport-seats.mjs awareness.mjs brake-lights.mjs challenges.mjs clarity.mjs compact.mjs contact-shadow.mjs course.mjs course-props.mjs '+
  'display.mjs drive-controls.mjs drivetrain.mjs driving-guide.mjs feedback.mjs gantry.mjs guide.mjs halo.mjs handling.mjs '+
  'highlights.mjs impacts.mjs landmarks.mjs legend.mjs night-lights.mjs opponents.mjs optics.mjs quality.mjs race-radio.mjs '+
  'rival-reactions.mjs rivals.mjs road-surface.mjs rocket.mjs rolling.mjs session.mjs shores.mjs shore-view.mjs sprint.mjs '+
  'start-drive.mjs street-reflection.mjs traffic.mjs vehicle-finish.mjs '+
  '458-italia.mp3 drift0.mp3 drift1.mp3 drift3.mp3 drift4.mp3 drift-huracan-evo.mp3 huracan-evo.mp3 player-pass.mp3 race-radio.mp3 rx7.mp3 sf90.mp3 urus.mp3 '+
  'ferrari.png lamborghini.png mazda.png stitch.png trees.png '+
  'central.webp coast.webp cover30.webp dusk.webp eastbank-30.webp guide-barrier.webp guide-drift.webp guide-nitro.webp '+
  'harbour26.webp lakeside-30.webp menu34.webp quay.webp regent.webp shanghai-bund.webp shanghai-pudong.webp tsim.webp wan.webp '+
  'rosso/cabin.glb rosso/cabin.mjs rosso/lake.png rosso/lake.webp rosso/latches.mjs rosso/night.mjs rosso/paint.mjs rosso/style.css '+
  'online/direct.mjs online/host-core.mjs online/standings.mjs online/limits.mjs online/vendor/peerjs.min.js online/vendor/peerjs.LICENSE '+
  'online/lobby.mjs online/lobby.css online/vendor/uqr.mjs online/vendor/uqr.LICENSE online/protocol.mjs '+
  'online/pair-code.mjs online/pairing.mjs online/face.mjs online/scanner.mjs online/face-room.mjs online/face-wire.mjs '+
  'online/vendor/jsQR.js online/vendor/jsQR.LICENSE '+
  'online/recovery.mjs online/transport.mjs online/link.mjs online/presentation.mjs online/match.mjs online/driver.mjs online/worker.mjs'
).split(' '))
const root=realpathSync(fileURLToPath(new URL('../site/',import.meta.url)))
const mime={
  '.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css',
  '.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.glb':'model/gltf-binary',
  '.json':'application/json','.mp3':'audio/mpeg','.LICENSE':'text/plain; charset=utf-8'
}
export function publicAsset(path) {
  const name=path==='/'?'index.html':path.slice(1)
  return path.startsWith('/') && (files.has(name)||/^stills\/(real-0|view-[0-4])([0-2][0-2]|03)\.webp$/.test(name)) ? name : null
}
export function serve(req,res) {
  const fail=code=>{res.writeHead(code);res.end()}
  if(!['GET','HEAD'].includes(req.method))return fail(405)
  const name=publicAsset(req.url.split('?')[0])
  if(!name)return fail(404)
  const file=resolve(root,name)
  try {
    if(realpathSync(file)!==file)return fail(404)
    const info=statSync(file)
    if(!info.isFile())return fail(404)
    // Only this server provides /room. The static HTML in GitHub Pages
    // keeps the empty marker and never probes the site's root for a socket.
    const index=name==='index.html'?Buffer.from(readFileSync(file,'utf8').replace(
      '<meta name="neon-room" content="">','<meta name="neon-room" content="same-origin">')):null
    res.writeHead(200,{
      'Content-Type':mime[extname(name)],'Content-Length':index?.length??info.size,
      'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',
      'Referrer-Policy':'no-referrer','X-Frame-Options':'DENY',
      'Permissions-Policy':'camera=(), microphone=()'
    })
    if(req.method==='HEAD')return res.end()
    if(index)return res.end(index)
    createReadStream(file).on('error',()=>res.destroy()).pipe(res)
  } catch {fail(404)}
}
