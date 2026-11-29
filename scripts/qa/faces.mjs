// Фотокарточки говорящих главы — как их увидит игрок (снимаются с кукол).
//   node scripts/qa/faces.mjs ch4        → .qa/faces/ch4.jpg
//   node scripts/qa/faces.mjs            → последние лица книги
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { OUT, openPage } from './cdp.mjs'

const ch = process.argv[2] ?? ''
const page = await openPage({ width: 1240, height: 900 })
try {
  await page.go(`faces=${ch || '1'}`.replace(/=1$/, '='))
  await page.waitFor(`document.querySelectorAll('.faces-grid img').length > 0`, 240000, 400)
  const n = await page.ev(`document.querySelectorAll('.faces-grid img').length`)
  const h = await page.ev(`Math.min(4000, document.querySelector('.faces-grid').scrollHeight)`)
  await page.send('Emulation.setDeviceMetricsOverride', { width: 1240, height: h, deviceScaleFactor: 1, mobile: false })
  const dir = join(OUT, 'faces')
  mkdirSync(dir, { recursive: true })
  const file = join(dir, `${ch || 'all'}.jpg`)
  await page.shot(file)
  console.log(`портретов: ${n} · лист: ${file}`)
  if (page.errors.length) console.log('ошибки страницы:\n' + page.errors.join('\n'))
} finally {
  await page.close()
}
