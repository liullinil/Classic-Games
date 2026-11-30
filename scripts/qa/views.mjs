// Все виды камеры объёмной сцены — по кадру на вид и одним листом. С --zf ещё и поиск мерцания (z-fighting).
//
//   node scripts/qa/views.mjs <сцена> [--time evening] [--f "k=v,k2=v2"] [--only a,b,c] [--size 800x720] [--name имя] [--zf] [--warp 6]
//
// Кадры: .qa/views/<имя>/<вид>.jpg, лист: .qa/views/<имя>-1.jpg
// --zf:  .qa/views/<имя>/zf-<вид>.png и лист .qa/views/<имя>-zf-1.jpg; в выводе — «рябь» по видам:
//        мерцающие наложенные поверхности дают рябые красные пятна (тонкие линии по краям — норма).
//        Рябь выше ~0.3 % — повод присмотреться к листу.
// Сцена берётся прямо из файла books/<книга>/art3d/<сцена>.ts (регистрировать не нужно).

import { join } from 'node:path'
import { OUT, READY, args, flagsQuery, makeSheets, openPage, saveDataUrl, sleep } from './cdp.mjs'

const { pos, opt } = args()
const scene = pos[0]
if (!scene) {
  console.log('node scripts/qa/views.mjs <сцена> [--time t] [--f "k=v"] [--only a,b] [--size 800x720] [--name имя] [--zf] [--warp 6]')
  process.exit(1)
}
const [w, h] = String(opt.size ?? '800x720').split('x').map(Number)
const name = opt.name ?? [scene, opt.time, opt.f ? String(opt.f).replace(/[^\wа-яё=,-]/gi, '') : ''].filter(Boolean).join('_')
const dir = join(OUT, 'views', name)

const page = await openPage({ width: w, height: h })
const q = new URLSearchParams({ s3d: scene, cam: 'wide' })
if (opt.time) q.set('time', opt.time)
if (opt.f) q.set('f', flagsQuery(opt.f))
// куклы, идущие на свои места по флагам, «проматываются» на первом кадре (--warp 0 — снимать как есть)
const warp = Number(opt.warp ?? 6)
if (warp > 0) q.set('warp', String(warp))
await page.go(q.toString())
if (!(await page.waitFor(READY, 180000))) {
  console.log('сцена не подготовилась за 3 минуты', page.errors)
  await page.close()
  process.exit(1)
}
await sleep(400)
const prep = await page.ev('JSON.stringify(window.__prep?.[0] ?? null)')
let names = await page.ev('Object.keys(window.__dio.def.views)')
if (opt.only) names = String(opt.only).split(',').filter((n) => names.includes(n))
console.log(`сцена ${scene}: ${names.length} видов · подготовка ${prep}`)

const files = []
const zfFiles = []
const ripple = []
for (const v of names) {
  const r = await page.ev(`(() => {
    const dio = window.__dio
    dio.hold(true)
    dio.setView(${JSON.stringify(v)}, true)
    dio.renderNow()
    const cv = dio.canvas
    const frame = cv.toDataURL('image/jpeg', 0.86)
    if (!${!!opt.zf}) { dio.hold(false); return { frame } }
    const grab = () => {
      dio.renderNow()
      const c = document.createElement('canvas')
      c.width = cv.width
      c.height = cv.height
      const g = c.getContext('2d')
      g.drawImage(cv, 0, 0)
      return g.getImageData(0, 0, c.width, c.height)
    }
    const a = grab()
    dio.nudge(0.37, 0.23)
    const b = grab()
    dio.nudge(-0.74, 0.31)
    const d2 = grab()
    dio.setView(${JSON.stringify(v)}, true)
    const W = a.width, H = a.height
    const out = new ImageData(W, H)
    let hot = 0
    for (let i = 0; i < a.data.length; i += 4) {
      const db = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2])
      const dc = Math.abs(a.data[i] - d2.data[i]) + Math.abs(a.data[i + 1] - d2.data[i + 1]) + Math.abs(a.data[i + 2] - d2.data[i + 2])
      const dv = Math.min(db, dc)
      const gray = ((a.data[i] + a.data[i + 1] + a.data[i + 2]) / 3) * 0.35
      out.data[i] = Math.min(255, gray + dv * 5)
      out.data[i + 1] = gray
      out.data[i + 2] = gray
      out.data[i + 3] = 255
      if (dv > 40) hot++
    }
    const c = document.createElement('canvas')
    c.width = W
    c.height = H
    c.getContext('2d').putImageData(out, 0, 0)
    dio.hold(false)
    return { frame, diff: c.toDataURL('image/png'), hot: ((hot / (W * H)) * 100).toFixed(2) }
  })()`)
  files.push(saveDataUrl(join(dir, `${v}.jpg`), r.frame))
  if (r.diff) {
    zfFiles.push(saveDataUrl(join(dir, `zf-${v}.png`), r.diff))
    ripple.push([v, Number(r.hot)])
  }
}
await page.close()

const sheets = await makeSheets(files, join(OUT, 'views', name), { cols: 3, per: 12, thumbW: 420, caption: (f) => f.split(/[\\/]/).pop().replace(/\.jpg$/, '') })
console.log('лист:', sheets.join(', '))
if (zfFiles.length) {
  const zs = await makeSheets(zfFiles, join(OUT, 'views', `${name}-zf`), { cols: 3, per: 12, thumbW: 420, caption: (f) => f.split(/[\\/]/).pop().replace(/^zf-|\.png$/g, '') })
  ripple.sort((a, b) => b[1] - a[1])
  console.log('рябь по видам:', ripple.map(([v, x]) => `${v} ${x}%`).join(' · '))
  console.log('лист мерцания:', zs.join(', '))
}
if (page.errors.length) console.log('ошибки на странице:', page.errors)
