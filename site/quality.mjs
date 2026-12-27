// Classify the primary input device, not every available input. A Windows
// laptop with a fine pointer can also expose a multi-touch digitizer.
export function deviceClass({coarse, mobile, shortSide, cores, memory}) {
  if (coarse || mobile) return shortSide < 680 ? 'phone' : 'tablet'
  return cores >= 12 && memory >= 8 ? 'fast' : 'desktop'
}

export const modes = ['auto', 'smooth', 'high', 'ultra']
const pixels = {
  // Automatic starting point, economy, high definition, maximum.
  phone:   [1050000,  640000, 1450000, 2400000],
  tablet:  [2400000, 1350000, 3500000, 4600000],
  desktop: [2600000, 1550000, 4147200, 6000000],
  fast:    [3686400, 1800000, 5308416, 8294400]
}
const limits = {
  phone:   [1.6, 1.25, 2, 2.5],
  tablet:  [1.65, 1.25, 2, 2.5],
  desktop: [2, 1, 2, 2.5],
  fast:    [2, 1, 2, 2.5]
}

export function renderScale(device, mode, width, height, dpr, level = 0, maxSize = 16384) {
  if (!(width > 0 && height > 0)) return 1
  const index = Math.max(0, modes.indexOf(mode))
  const budget = pixels[device], cap = limits[device]
  const native = Math.max(.5, dpr || 1)
  const resolution = (i, ratio) => Math.min(ratio, cap[i], Math.sqrt(budget[i] / (width * height)))
  const desktop = device === 'desktop' || device === 'fast'
  // Extra samples on a conventional 1x panel also smooth thin geometry.
  const ratio = desktop && index >= 2 ? Math.max(native, index === 2 ? 1.2 : 1.5) : native
  let scale = resolution(index, ratio)
  if (!index) {
    const factor = [0.65, 0.75, 0.875, 1, 1.1, 1.2][level + 3] ?? 1
    // Avoid flooring exact pixel boundaries such as 2240 to 2239 after scaling.
    if (factor !== 1) scale = Math.min(resolution(2, native), scale * factor + 1e-10)
  }
  return Math.min(scale, maxSize / width, maxSize / height)
}

// Count slow frames in windows instead of chasing one shader compile or GC.
// Use elapsed time so the policy is independent of refresh rate.
export class ResolutionGovernor {
  level = 0
  cooldown = 0
  elapsed = 0
  frames = 0
  stable = 0

  resetWindow() {
    this.elapsed = this.frames = this.stable = 0
  }
  sample(ms, ceiling = 2) {
    if (!(ms > 0 && ms < 250)) {
      if (ms >= 250) this.resetWindow()
      return false
    }
    if (this.cooldown > 0) {
      this.cooldown -= ms
      return false
    }
    this.elapsed += ms
    this.frames++
    if (this.elapsed < 1000) return false
    const mean = this.elapsed / this.frames
    this.elapsed = this.frames = 0
    this.stable = mean < 17.65 ? this.stable + 1 : 0
    const change = mean > 28 ? -2 : mean > 20 ? -1 : this.stable >= 4 ? 1 : 0
    const next = Math.max(-3, Math.min(ceiling, this.level + change))
    if (next === this.level) return false
    this.level = next
    this.stable = 0
    this.cooldown = change > 0 ? 1400 : 2200
    return true
  }
}

export function picture(device, mode, level) {
  const mobile = device === 'phone' || device === 'tablet'
  const low = mode === 'smooth' || (mode === 'auto' && level < 0)
  const ultra = mode === 'ultra'
  const high = mode === 'high' || ultra
  const width = mobile ? (low ? 288 : high ? 480 : 360) : low ? 400 : ultra ? 800 : high ? 704 : 576
  return {
    width, height: Math.round(width / 4.5),
    samples: ultra && !mobile ? 4 : high ? 2 : 0,
    hz: mobile ? (high ? 20 : 12) : (low ? 15 : high ? 30 : 20),
    // Protect input latency before increasing light resolution. A dropped
    // auto tier immediately returns to contact shadows and direct lighting.
    shadowSize: low || mobile ? 0 : ultra ? 1024 : high ? 768 : 512,
    glowWidth: low || (mobile && !high) ? 0 : mobile ? 320 : ultra ? 960 : high ? 704 : 512,
    // Maximum long edge of the selective wet-road pass.
    reflectionSize: low || (mobile && !high) ? 0 : mobile ? (ultra ? 480 : 320) : ultra ? 960 : high ? 640 : 384,
    trafficLights: !low,
    wetReflection: !low,
    sharpen: low ? 0 : high ? .58 : .38
  }
}
