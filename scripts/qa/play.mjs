// Автопрохождение главы: ждёт готовности каждой сцены, идёт «по роману» (или первым/иным вариантом),
// снимает кадр страницы при каждой смене места, камеры или освещения, в конце склеивает листы.
//
//   node scripts/qa/play.mjs <глава> [--name pt] [--phone] [--pick canon|alt|first] [--max 900] [--every]
//
// Кадры: .qa/play/<имя>/NNN-<сцена>-<вид>.jpg, листы: .qa/play/<имя>-1.jpg…, журнал: .qa/play/<имя>.log
// --every — кадр на каждом шаге (а не только при смене вида).
// Глава может быть и ещё не вышедшей (открывается по ?chapter=).

import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { OUT, args, makeSheets, openPage, sleep } from './cdp.mjs'

const { pos, opt } = args()
const chapter = pos[0]
if (!chapter) {
  console.log('node scripts/qa/play.mjs <глава> [--name pt] [--phone] [--pick canon|alt|first] [--max 900] [--every]')
  process.exit(1)
}
const name = opt.name ?? `${chapter}${opt.phone ? '-phone' : ''}`
const pick = opt.pick ?? 'canon'
const dir = join(OUT, 'play', name)
const logFile = join(OUT, 'play', `${name}.log`)
mkdirSync(dir, { recursive: true })
writeFileSync(logFile, '')
const log = (s) => {
  console.log(s)
  appendFileSync(logFile, s + '\n')
}

const page = await openPage(opt.phone ? { width: 390, height: 844, mobile: true } : { width: 1280, height: 720 })
await page.go(`chapter=${chapter}`)
await page.waitFor(`!!window.__game`, 60000)
await sleep(1500)
// карточка главы → «Читать»
await page.ev(`(() => { const b = [...document.querySelectorAll('button')].filter((x) => x.innerText.trim().toUpperCase() === 'ЧИТАТЬ'); b[b.length - 1]?.click() })()`)

const files = []
const caps = new Map()
let lastKey = ''
const t0 = Date.now()
let ended = false
for (let step = 0; step < Number(opt.max ?? 900); step++) {
  // ждать, пока сцена готовится
  await page.waitFor(`!document.querySelector('.play')?.classList.contains('stage-busy')`, 180000, 250)
  const st = await page.ev(`(() => {
    const g = window.__game
    const v = g?.view ?? {}
    const end = document.body.innerText.includes('СВЕРКА С РОМАНОМ')
    const last = [...document.querySelectorAll('.lines > *')].slice(-1)[0]?.innerText.replace(/\\s+/g, ' ').trim() ?? ''
    return { scene: v.scene ?? '', cam: v.cam ?? '', time: v.time ?? '', end, last, problems: g?.problems?.length ?? 0 }
  })()`)
  if (st.end) {
    log(`КОНЕЦ ГЛАВЫ на шаге ${step}`)
    ended = true
    // итог главы («сверка с романом», а после последней главы — «Конец романа») — последним кадром
    try {
      await sleep(900)
      const file = join(dir, `${String(files.length + 1).padStart(3, '0')}-itog.jpg`)
      await page.shot(file, { quality: 70 })
      const tail = await page.ev(`(document.querySelector('.tbc')?.innerText ?? '').replace(/\\s+/g, ' ').trim()`)
      files.push(file)
      caps.set(file, `${files.length}. итог главы${tail ? ' — ' + tail : ''}`)
      log(`итог главы: ${tail || 'есть следующая глава'}`)
    } catch (e) {
      log(`итог главы не снят: ${e?.message ?? e}`)
    }
    break
  }
  const key = `${st.scene}/${st.cam}/${st.time}`
  if (key !== lastKey || opt.every) {
    lastKey = key
    // камера доезжает и свет меняется: ждать конца переезда (под нагрузкой он дольше 1,6 с)
    await sleep(400)
    await page.waitFor(`(() => { const d = window.__dio; return !d || (d.cMix >= 1 && d.pMix >= 1) })()`, 15000, 150)
    await sleep(250)
    const file = join(dir, `${String(files.length + 1).padStart(3, '0')}-${st.scene}-${st.cam}.jpg`)
    await page.shot(file, { quality: 70 })
    files.push(file)
    caps.set(file, `${files.length}. ${st.scene}/${st.cam}${st.time ? ' · ' + st.time : ''} — ${st.last.slice(0, 90)}`)
    log(`[${((Date.now() - t0) / 1000).toFixed(0)}s] ${file.split(/[\\/]/).pop()} «${st.last.slice(0, 120)}»`)
  }
  const acted = await page.ev(`(() => {
    const g = window.__game
    const vis = [...document.querySelectorAll('.acts button')].filter((b) => b.offsetParent !== null)
    const cont = vis.find((b) => b.classList.contains('cont'))
    if (cont) { cont.click(); return 'cont' }
    const list = g?.pending ?? null
    if (list && list.length) {
      const canon = g.canonIndex()
      let c = null
      if (${JSON.stringify(pick)} === 'canon') c = canon ?? (list.find((x) => x.kind === 'hot') ?? list.find((x) => x.kind !== 'next') ?? list[0]).index
      else if (${JSON.stringify(pick)} === 'alt') c = (list.filter((x) => x.kind !== 'next' && x.index !== canon).pop() ?? list[0]).index
      else c = (list.find((x) => x.kind !== 'next') ?? list[0]).index
      g.choose(c)
      return 'choose ' + c
    }
    const opt = vis.find((b) => !b.classList.contains('next')) ?? vis[0]
    if (opt) { opt.click(); return 'click' }
    return ''
  })()`)
  if (!acted) {
    await sleep(700)
    continue
  }
  await sleep(220)
}
const problems = await page.ev('JSON.stringify(window.__game?.problems ?? [])')
const prep = await page.ev('JSON.stringify(window.__prep ?? [])')
await page.close()
if (!ended) log('ГЛАВА НЕ ДОШЛА ДО КОНЦА')
log(`ошибки страницы: ${page.errors.length ? JSON.stringify(page.errors) : 'нет'}`)
log(`проблемы движка: ${problems}`)
log(`подготовка сцен (мс): ${prep}`)
const sheets = await makeSheets(files, join(OUT, 'play', name), { cols: 4, per: 16, thumbW: opt.phone ? 220 : 440, caption: (f) => caps.get(f) ?? f })
log(`листы: ${sheets.join(', ')}`)
