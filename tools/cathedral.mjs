// Run from the repository root with Node and FFmpeg. All motion repeats at 12 seconds.
import { execFileSync, spawn } from 'node:child_process'
import { once } from 'node:events'
import { strict as assert } from 'node:assert'

const width = 1672, height = 940, fps = 24, frames = 12 * fps
const dir = 'public/brand/wallpaper'
const plate = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', 'artwork/cathedral.png',
  '-vf', 'crop=1410:793:460:0,scale=1672:940:flags=lanczos', '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-'], { maxBuffer: 6000000 })
assert.equal(plate.length, width * height * 3)
const pixels = Buffer.alloc(plate.length)
const { sin, cos, PI, round, max } = Math
const tau = 2 * PI

// Stable scatter, so rebuilding the wallpaper reproduces the same night sky.
let seed = 79
function random() {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
const stars = Array.from({ length: 206 }, () => ({
  x: round(random() * width), y: round(random() * 250), phase: random() * tau,
  speed: 2 + Math.floor(random() * 4), size: random() ** 4
})).filter(({ x, y }) => {
  const i = 3 * (width * y + x)
  return plate[i] > 13 && plate[i] < 39 && plate[i + 2] > 34 && (x < 920 || y < 112)
})
const ripples = Array.from({ length: 1250 }, () => {
  const x = round(434 + random() * 1190), y = round(826 + random() * 111)
  const i = 3 * (width * y + x)
  return { x, y, phase: random() * tau, speed: 3 + Math.floor(random() * 4),
    length: random() * 28 + 6, color: [255, Math.min(255, plate[i + 1] + 55), 245] }
}).filter(({ x, y }) => (x > 710 || y < 787) && (x < 1240 || y < 962 - (x - 1240) * .59)
  && plate[(width * y + x) * 3] > 70)
const violet = [216, 192, 255], white = [255, 245, 252], night = [17, 10, 35]

function dot(x, y, color, opacity) {
  if (x < 0 || y < 0 || x >= width || y >= height) return
  let i = (y * width + x) * 3
  for (let c = 0; c < 3; c++, i++) pixels[i] += (color[c] - pixels[i]) * opacity
}

function sparkle(x, y, brightness, radius) {
  dot(x, y, white, brightness)
  for (let r = 1; r < radius; r++) {
    const a = brightness * (1 - r / radius) ** 1.5
    dot(x - r, y, violet, a)
    dot(x + r, y, violet, a)
    dot(x, y - r, white, a)
    dot(x, y + r, white, a)
  }
}

// Each bat has two jointed, scalloped wings. The outer tips trail the downstroke.
function bat(x, y, span, beat) {
  for (let d = -span; d <= span; d++) {
    const u = Math.abs(d) / span
    const arch = -.25 * sin(PI * u)
    const flap = .48 * u * sin(beat - u * 1.1)
    const top = round(span * (arch + flap - (Math.abs(d) <= 1 ? .17 : 0)))
    const depth = (1 - u) * (.46 - .12 * Math.abs(sin(u * 3 * PI)))
    for (let k = 0; k <= round(span * depth); k++) dot(x + d, y + top + k, night, .97)
  }
}

function render(index) {
  plate.copy(pixels)
  const phase = tau * (index % frames) / frames
  for (const s of stars) {
    const light = (.5 + .5 * cos(s.speed * phase + s.phase)) ** 3
    sparkle(s.x, s.y, .16 + .78 * light, 1 + s.size * (1 + 4 * light))
  }
  // Brief, tapered shooting star above the lake.
  const progress = (index % frames - 173) / 27
  if (progress > 0 && progress < 1) {
    for (let d = 0; d < 98; d++) {
      const x = round(630 - 280 * progress) + d, y = round(9 + 86 * progress - .307 * d)
      const light = sin(progress * PI) * (1 - d / 98) ** 2
      dot(x, y, white, light)
      dot(x, y + 1, violet, light * .5)
      if (!d) sparkle(x, y, light, 4)
    }
  }
  for (let b = 0; b < 11; b++) {
    const t = (phase / tau + .17 - b * .011 + 1) % 1
    const x = round(1800 - t * 1910 + 12 * sin(b * 4.7))
    const y = round(80 + 217 * t + 25 * cos(4 * PI * t) + 38 * sin(b * 4.1)
      + 7 * sin(phase * 5 + b * 2))
    bat(x, y, 6 + b % 6, (39 + b % 7) * phase + b * 2)
  }
  for (const r of ripples) {
    const p = phase * r.speed + r.phase
    const strength = sin(p)
    const half = round(r.length * (.5 + .42 * cos(p)))
    const x = r.x + round(7 * sin(p + r.y))
    for (let d = -half; d <= half; d++) {
      dot(x + d, r.y, strength > 0 ? r.color : night, .48 * strength ** 2 * (1 - Math.abs(d) / (half + 1)))
    }
  }
  return pixels
}

const still = Buffer.from(render(0))
assert.deepEqual(render(frames), still)
assert.notDeepEqual(render(frames / 2), still)
const input = ['-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24',
  '-s', width + 'x' + height, '-r', String(fps), '-i', '-']
const exports = [
  ['cathedral', 'scale=3840:2160:flags=lanczos'],
  ['cathedral-portrait', 'crop=529:940:885:0,scale=2160:3840:flags=lanczos'],
  ['scene', 'scale=iw:ih:flags=lanczos']
]
for (const [name, filter] of exports) {
  const web = name === 'scene'
  execFileSync('ffmpeg', [...input, '-vf', filter, '-frames:v', '1',
    ...(web ? ['-quality', '89'] : []), dir + '/' + name + (web ? '.webp' : '.png')], {input: still})
}
const outputs = exports.flatMap(([name, filter]) => ['-map', '0:v', '-vf', filter + ':out_color_matrix=bt709,format=yuv420p,setsar=1',
  '-c:v', 'libx264', '-threads', '6', '-preset', 'fast', '-crf', name === 'scene' ? '20' : '17',
  '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', dir + '/' + name + '.mp4'])
const encoder = spawn('ffmpeg', [...input, ...outputs], {stdio: ['pipe', 'ignore', 'inherit']})
const finished = once(encoder, 'close')
for (let i = 0; i < frames; i++) {
  if (!encoder.stdin.write(Buffer.from(render(i)))) await once(encoder.stdin, 'drain')
}
encoder.stdin.end()
assert.equal((await finished)[0], 0)
