// Render the lesson films with Canvas 2D. Only the compact encodes are served.
import { createCanvas, GlobalFonts } from '@napi-rs/canvas'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { writeFileSync } from 'node:fs'
const W = 1280,
  H = 720,
  fps = 24
GlobalFonts.registerFromPath(
  'node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2',
  'Sans',
)
GlobalFonts.registerFromPath(
  'node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-standard-normal.woff2',
  'Serif',
)
const canvas = createCanvas(W, H),
  g = canvas.getContext('2d')
const ink = '#182e36',
  paper = '#f9f4e6',
  coral = '#b54826',
  gold = '#d9a356',
  stone = '#ddb678',
  water = '#216978',
  sage = '#99ae9e'
const clamp = (x) => Math.max(0, Math.min(1, x))
function ease(t) {
  const c = clamp(t)
  return c * c * (3 - 2 * c)
}
function box(x, y, w, h, c, r = 0) {
  g.fillStyle = c
  g.beginPath()
  g.roundRect(x, y, w, h, r)
  g.fill()
}
function dot(x, y, r, c) {
  g.fillStyle = c
  g.beginPath()
  g.arc(x, y, r, 0, Math.PI * 2)
  g.fill()
}
function line(x, y, u, v, c = ink, width = 2) {
  g.strokeStyle = c
  g.lineWidth = width
  g.beginPath()
  g.moveTo(x, y)
  g.lineTo(u, v)
  g.stroke()
}
function label(str, x, y, size = 26, c = ink, align = 'left', family = 'Sans') {
  g.fillStyle = c
  g.font = size + 'px ' + family
  g.textAlign = align
  g.fillText(str, x, y)
}
function heading(tag, title) {
  box(0, 0, W, H, paper)
  for (let i = 0; i <= W; i += 32) for (let j = 0; j <= H; j += 32) dot(i, j, 1.1, '#ebe2ce')
  label('E P O C H     /     ' + tag, 70, 64, 22, coral)
  line(70, 87, 1210, 87, '#c9b995', 1)
  label(title, 67, 162, 58, ink, 'left', 'Serif')
}
function aqueduct(t) {
  const explain = t >= 9.3 && t < 21.8
  heading(
    '01     WATER',
    t < 9.3
      ? 'How does water cross a valley?'
      : explain
        ? 'A little fall goes a long way'
        : t < 27.8
          ? 'Whose work? Whose water?'
          : 'What can an object tell us?',
  )
  const fall = explain ? 95 * ease((t - 9.3) / 3) : 10
  const y = (x) => 295 + (fall * (x - 112)) / 1056
  box(70, 543, 1140, 28, '#96c4c1', 4)
  for (let i = 0; i < 17; i++) {
    const x = 80 + ((i * 69 + t * 22) % 1090)
    line(x, 555, x + 26, 555, '#f5f2de', 3)
  }
  for (let i = 0; i < 7; i++) {
    const x = 112 + i * 176,
      base = y(x)
    box(x - 14, base + 18, 28, 547 - base - 18, stone)
    box(x - 20, 531, 40, 16, '#b68c53')
    for (let j = 0; j < 3; j++) line(x - 14, 520 - j * 26, x + 14, 520 - j * 26, '#ab834b', 1)
    if (i === 6) break
    const cx = x + 88,
      cy = y(cx) + 116
    for (let j = 0; j < 13; j++) {
      const a = Math.PI + (j * Math.PI) / 13,
        b = a + Math.PI / 13
      g.fillStyle = j === 6 ? gold : stone
      g.beginPath()
      g.arc(cx, cy, 102, a, b)
      g.arc(cx, cy, 74, b, a, true)
      g.closePath()
      g.fill()
      g.strokeStyle = paper
      g.lineWidth = 1.5
      g.stroke()
    }
    line(x, base + 15, x + 176, y(x + 176) + 15, stone, 32)
  }
  line(78, y(78) - 3, 1202, y(1202) - 3, ink, 8)
  line(78, y(78) - 15, 1202, y(1202) - 15, water, 12)
  for (let i = 0; i < 13; i++) {
    let x = 83 + ((i * 84 + Math.max(0, t - 1.1) * 60) % 1100)
    line(x, y(x) - 16, x + 17, y(x + 17) - 16, '#cce4dc', 3)
  }
  if (explain) {
    line(112, 222, 1168, 222, ink)
    line(112, 213, 112, 234)
    line(1168, 213, 1168, 234)
    box(550, 199, 180, 43, paper)
    label('1 kilometre', 640, 232, 26, ink, 'center')
    g.setLineDash([6, 6])
    line(112, 274, 1168, 274, coral)
    g.setLineDash([])
    line(1180, 274, 1180, y(1180) - 22, coral, 4)
    label(Math.round((fall / 95) * 20) + ' cm', 1140, 316, 30, coral, 'right')
    label('Hypothetical channel   /   vertical scale exaggerated', 640, 619, 24, ink, 'center')
  } else if (t < 9.3) {
    label('Gravity flow   /   assume no pump or extra pressure difference', 640, 615, 24, ink, 'center')
    label('Open channel', 118, 252, 28, water)
  } else if (t < 27.8) {
    for (const [i, s] of ['Surveyors', 'Stoneworkers', 'Residents'].entries()) {
      if (t >= 21.8 + i * 1.9) {
        const x = 210 + i * 425
        dot(x, 249, 7, coral)
        label(s, x + 18, 257, 29)
      }
    }
  } else {
    const i = t < 30.6 ? 0 : t < 31.9 ? 1 : t < 36 ? 2 : 3
    label(
      ['Read the evidence', 'Test a model', 'Question its limits', 'Start with one object'][i],
      640,
      242,
      36,
      coral,
      'center',
    )
    label('Pont du Gard   /   first century CE   /   schematic', 640, 614, 25, ink, 'center')
  }
}
function loom(t) {
  const changed = t >= 12.1
  heading(
    '02     TEXTILES',
    t < 11.9
      ? 'How does a loom read a pattern?'
      : t < 15.7
        ? 'Change one card'
        : 'Who designed the pattern?',
  )
  const row = Math.min(7, Math.floor(Math.max(0, t - 1) * 0.78))
  const hole = (i, j) => (i + j) % 4 < 2 !== (j === 4 && changed)
  label('Punch cards', 106, 232, 28)
  label('Warp threads', 750, 232, 28)
  for (let i = 0; i < 8; i++) {
    const x = 764 + i * 51
    line(x, 246, x, 566, ink, 16)
    line(x - 4, 246, x - 4, 566, '#47616a', 3)
  }
  for (let j = 0; j < 8; j++) {
    const y = 267 + j * 39
    const active = changed ? j === 4 : row === j
    box(100, y - 16, 414, 33, active ? coral : '#ead2a3', 5)
    label(String(j + 1), 124, y + 8, 21, active ? paper : ink, 'center')
    if (j <= row) box(740, y - 12, 406, 24, gold, 7)
    for (let i = 0; i < 8; i++) {
      const x = 764 + i * 51
      if (hole(i, j)) {
        dot(163 + i * 45, y, 10, active ? paper : ink)
        if (j <= row) {
          box(x - 8, y - 16, 16, 32, water, 2)
          line(x - 5, y - 13, x - 5, y + 12, '#81aca8', 3)
        }
      }
    }
    if (active) {
      line(532, y, 705, y, coral, 3)
      line(686, y - 9, 705, y, coral, 3)
      line(686, y + 9, 705, y, coral, 3)
      dot(545 + ((t * 110) % 144), y, 6, coral)
    }
  }
  label('Teaching model   /   one hole selects one raised thread', 640, 612, 24, ink, 'center')
}
function web(t) {
  heading(
    '03     NETWORKS',
    t < 11.8
      ? 'One page, several requests'
      : t < 24.7
        ? 'The Web uses a network'
        : 'What happens when a link breaks?',
  )
  const closed = t > 25.8
  box(83, 224, 395, 327, ink, 14)
  box(99, 269, 363, 264, paper, 4)
  for (let i = 0; i < 3; i++) dot(111 + i * 24, 247, 6, [coral, gold, sage][i])
  function paragraph(n) {
    for (let i = 0; i < 4; i++) box(127, n + 17 * i, i === 3 ? 174 : 291, 6, ink, 3)
  }
  if (t < 5 || t > 6.9) paragraph(307)
  if ((t < 5 || t > 9.7) && !closed) {
    box(127, 400, 149, 100, sage, 4)
    dot(179, 435, 18, paper)
    g.fillStyle = water
    g.beginPath()
    g.moveTo(127, 500)
    g.lineTo(206, 440)
    g.lineTo(276, 500)
    g.fill()
  } else if (closed) {
    box(127, 400, 149, 100, '#efd4bf', 4)
    label('Missing', 201, 457, 24, coral, 'center')
  }
  if (t < 5 || t > 11.4)
    for (let i = 0; i < 15; i++) {
      let h = 10 + Math.cos(i * 4 + t * 4) * 7 + 13 * Math.sin(i / 5)
      box(300 + i * 9, 450 - h, 6, h * 2, water, 4)
    }
  label('Browser', 276, 598, 28, ink, 'center')
  if (t < 4.6) {
    label('Text, image and sound', 847, 415, 40, ink, 'center', 'Serif')
    return
  }
  for (let i = 0; i < 3; i++) {
    const y = 270 + i * 120,
      failed = closed && i === 1
    box(935, y - 43, 259, 86, failed ? coral : ink, 9)
    label(['Document', 'Image', 'Audio'][i], 1064, y + 10, 29, paper, 'center')
    const path = [
      [502, y],
      [634, y],
      [700, 390],
      [782, y],
      [913, y],
    ]
    for (let j = 0; j < 4; j++) if (!failed || j !== 3) line(...path[j], ...path[j + 1], sage, 5)
    for (const p of path.slice(1, -1)) dot(...p, 10, water)
    const q = (Math.max(0, t - 4.7 - i * 1.9) * 0.37) % 2,
      u = (q > 1 ? 2 - q : q) * 4
    const k = Math.min(3, Math.floor(u))
    const [x0, y0] = path[k],
      [x1, y1] = path[k + 1]
    if (t >= 4.7 + i * 1.9 && !failed)
      dot(x0 + (x1 - x0) * (u - k), y0 + (y1 - y0) * (u - k), 11, q > 1 ? coral : gold)
    if (failed) {
      line(830, y - 12, 854, y + 12, coral, 6)
      line(830, y + 12, 854, y - 12, coral, 6)
    }
  }
  label('Network', 707, 598, 28, ink, 'center')
  label('Resources', 1063, 598, 28, ink, 'center')
}
const films = { intro: [41.4, aqueduct], industry: [29.16, loom], digital: [31.4, web] }
for (const [id, [duration, paint]] of Object.entries(films)) {
  if (process.argv[2] && id !== process.argv[2]) continue
  const path = 'public/media/' + id
  const ff = spawn(
    'ffmpeg',
    [
      '-hide_banner',
      '-v',
      'error',
      '-nostdin',
      '-y',
      '-f',
      'rawvideo',
      '-vcodec',
      'rawvideo',
      '-pixel_format',
      'rgba',
      '-video_size',
      W + 'x' + H,
      '-framerate',
      String(fps),
      '-i',
      '-',
      '-i',
      path + '.mp3',
      '-c:v',
      'libx264',
      '-threads',
      '3',
      '-pix_fmt',
      'yuv420p',
      '-preset',
      'veryfast',
      '-crf',
      '19',
      '-movflags',
      '+faststart',
      '-c:a',
      'aac',
      '-b:a',
      '112k',
      '-shortest',
      path + '.mp4',
    ],
    { stdio: ['pipe', 'inherit', 'inherit'] },
  )
  const finished = once(ff, 'exit')
  for (let frame = 0; frame < Math.ceil(duration * fps); frame++) {
    const time = frame / fps
    paint(time)
    box(0, H - 8, (W * time) / duration, 8, coral)
    if (frame === fps * (id === 'intro' ? 14 : 9))
      writeFileSync(path + '.webp', canvas.toBuffer('image/webp', 88))
    if (!ff.stdin.write(canvas.data())) await once(ff.stdin, 'drain')
  }
  ff.stdin.end()
  const [code] = await finished
  if (code) throw Error('ffmpeg failed for ' + id)
  console.log(id + ' encoded')
}
