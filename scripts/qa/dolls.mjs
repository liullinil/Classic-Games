// Внешности героев — по кадру на куклу (по пояс или в рост) и одним листом.
//   node scripts/qa/dolls.mjs <src: main | chNN> [--shot half|full|face] [--name имя]
// Источник: art3d/cast.ts (main) или art3d/cast/<src>.ts. Лист: .qa/dolls/<имя>-1.jpg

import { basename, join } from 'node:path'
import { OUT, args, makeSheets, openPage, saveDataUrl, sleep } from './cdp.mjs'

const { pos, opt } = args()
const src = pos[0] ?? 'main'
const shot = opt.shot ?? 'full'
const name = opt.name ?? `${src}-${shot}`
const page = await openPage({ width: 520, height: 640 })
await page.go(`dolls&src=${src}&cam=all`)
await page.waitFor('!!window.dio', 90000)
await sleep(9000)
const ids = await page.ev(`Object.keys(window.dio.def.views).filter((v) => !/-(face|half)$/.test(v) && !['group', 'faces', 'all', 'all2', 'all3'].includes(v))`)
const files = []
for (const id of ids) {
  const view = shot === 'full' ? id : `${id}-${shot}`
  const url = await page.ev(`(() => { const d = window.dio; d.setView(${JSON.stringify(view)}, true); d.renderNow(); return d.canvas.toDataURL('image/jpeg', 0.86) })()`)
  files.push(saveDataUrl(join(OUT, 'dolls', name, `${id}.jpg`), url))
}
await page.close()
const sheets = await makeSheets(files, join(OUT, 'dolls', name), { cols: 8, per: 24, thumbW: 200, caption: (f) => basename(f, '.jpg') })
console.log('лист:', sheets.join(', '), page.errors.length ? page.errors : '')
