// Only scenery that can contribute a visible highlight goes into this
// layer. In particular, the pavement never samples its own render target.
const lightLayer = 4

export function reflectOnRoad(mesh) {
  mesh.layers.enable(lightLayer)
  return mesh
}

export function reflectionSize(width, height, limit) {
  if (!(width > 0 && height > 0 && limit > 0)) return null
  const scale = Math.min(1, limit / Math.max(width, height))
  return [Math.max(1, Math.round(width * scale)), Math.max(1, Math.round(height * scale))]
}

// Reflect across the y=0 track plane, flipping the image vertically to
// preserve winding. Reflecting both camera axes also handles banking in
// a corner. The main camera and the real rear-view lens stay untouched.
export function mirrorPose(lens, camera) {
  const {x,y,z,w} = camera.quaternion
  lens.position.copy(camera.position)
  lens.position.y *= -1
  lens.quaternion.set(-x,y,-z,w)
  lens.fov = camera.fov
  lens.aspect = camera.aspect
  lens.zoom = camera.zoom
  lens.near = camera.near
  lens.far = Math.min(camera.far, 116)
  lens.updateProjectionMatrix()
}

export function streetReflection(renderer, world, Camera, Target) {
  const lens = new Camera()
  lens.layers.set(lightLayer)
  const map = {value:null}, pixel = {value:new Float32Array(2)}
  let buffer

  function release() {
    buffer?.dispose()
    buffer = null
    map.value = null
    pixel.value.fill(0)
  }

  function draw(camera, limit) {
    const {width,height} = renderer.domElement
    const size = reflectionSize(width,height,limit)
    if (!size) {
      if (buffer) release()
      renderer.render(world,camera)
      return
    }
    if (buffer?.width !== size[0] || buffer.height !== size[1]) {
      release()
      buffer = new Target(...size, {stencilBuffer:false})
      map.value = buffer.texture
    }
    mirrorPose(lens,camera)
    const previous = renderer.getRenderTarget(), alpha = renderer.getClearAlpha()
    try {
      renderer.setRenderTarget(buffer)
      renderer.setClearAlpha(0)
      renderer.render(world,lens)
    } finally {
      renderer.setClearAlpha(alpha)
      renderer.setRenderTarget(previous)
    }
    // A reflection belongs to one eye only. The rear-view mirror keeps
    // the environment reflection and never reuses this camera's image.
    try {
      pixel.value[0] = 1 / width
      pixel.value[1] = 1 / height
      renderer.render(world,camera)
    } finally {
      pixel.value.fill(0)
    }
  }

  return {uniforms:{streetImage:map, streetPixel:pixel}, draw, release}
}
