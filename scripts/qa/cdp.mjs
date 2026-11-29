// Общие помощники для снимков и проверок «безголовым» Chrome (DevTools Protocol).
//
// Куда смотреть:  APP=http://localhost:5173 (dev-сервер; у каждого рабочего дерева — свой порт)
// Chrome:         CDP_PORT=9354 — с видеокартой (поднимется сам); QA_GL=swiftshader — программный, 9352
// Куда класть:    QA_OUT=<корень>/.qa
//
// Сцена в режиме разработки готова, когда в window.__prep появилась запись подготовки и полосы не видно.

import { spawn } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
export const APP = (process.env.APP ?? 'http://localhost:5173').replace(/\/$/, '')
/**
 * Общий Chrome для снимков. По умолчанию — с настоящей видеокартой (ANGLE/D3D11, порт 9354): так сцены
 * рисуются как у игрока и в разы быстрее, когда проверок несколько. QA_GL=swiftshader — программная
 * отрисовка (порт 9352), если видеокарты нет.
 */
export const SOFT = process.env.QA_GL === 'swiftshader'
export const CDP = Number(process.env.CDP_PORT ?? (SOFT ? 9352 : 9354))
export const OUT = process.env.QA_OUT ?? join(ROOT, '.qa')
const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
/** Обещание с пределом ожидания: по истечении — ошибка «timeout». */
export const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms).unref())])

/** Разбор аргументов: позиционные + --ключ значение / --флаг. */
export function args(argv = process.argv.slice(2)) {
  const pos = []
  const opt = {}
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a.startsWith('--')) {
      const key = a.slice(2)
      const next = argv[i + 1]
      if (next !== undefined && !next.startsWith('--')) {
        opt[key] = next
        i++
      } else opt[key] = true
    } else pos.push(a)
  }
  return { pos, opt }
}

async function alive() {
  try {
    const r = await fetch(`http://127.0.0.1:${CDP}/json/version`)
    return r.ok
  } catch {
    return false
  }
}

export async function ensureChrome() {
  if (await alive()) return
  const dir = join(tmpdir(), `qa-chrome-${CDP}`)
  mkdirSync(dir, { recursive: true })
  spawn(
    CHROME,
    [
      '--headless=new',
      `--remote-debugging-port=${CDP}`,
      `--user-data-dir=${dir}`,
      '--no-first-run',
      '--hide-scrollbars',
      ...(SOFT ? ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] : ['--use-angle=d3d11', '--enable-gpu', '--enable-gpu-rasterization']),
      '--ignore-gpu-blocklist',
      // несколько прогонов сразу: фоновые вкладки рисуют полным ходом, а не через раз
      '--disable-renderer-backgrounding',
      '--disable-background-timer-throttling',
      '--disable-backgrounding-occluded-windows',
      'about:blank',
    ],
    { detached: true, stdio: 'ignore' },
  ).unref()
  for (let i = 0; i < 80; i++) {
    if (await alive()) return
    await sleep(250)
  }
  throw new Error('Chrome не поднялся')
}

/** Новая вкладка заданного размера. */
/**
 * Вкладки, брошенные убитыми скриптами (в адресе qa=<pid>, а процесса уже нет), — закрыть:
 * объёмная сцена в забытой вкладке продолжает грузить общую видеокарту.
 */
async function closeOrphans() {
  try {
    const list = await (await fetch(`http://127.0.0.1:${CDP}/json/list`)).json()
    for (const t of list) {
      const m = t.type === 'page' && /[?&]qa=(\d+)/.exec(t.url)
      if (!m) continue
      let alive = true
      try {
        process.kill(Number(m[1]), 0)
      } catch (e) {
        alive = e.code === 'EPERM'
      }
      if (!alive) await fetch(`http://127.0.0.1:${CDP}/json/close/${t.id}`).catch(() => {})
    }
  } catch {
    // Chrome ещё не готов — не страшно
  }
}

export async function openPage({ width = 1200, height = 675, scale = 1, mobile = false } = {}) {
  await ensureChrome()
  await closeOrphans()
  const t = await (await fetch(`http://127.0.0.1:${CDP}/json/new?about:blank`, { method: 'PUT' })).json()
  const errors = []
  const ws = new WebSocket(t.webSocketDebuggerUrl)
  let id = 0
  const pending = new Map()
  await new Promise((res, rej) => {
    ws.onopen = res
    ws.onerror = () => rej(new Error('ws'))
  })
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data)
    if (m.method === 'Runtime.exceptionThrown') errors.push((m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text || '').slice(0, 400))
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push('console.error: ' + m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 400))
    const p = pending.get(m.id)
    if (!p) return
    pending.delete(m.id)
    m.error ? p.rej(new Error(m.error.message)) : p.res(m.result)
  }
  const send = (method, params = {}) => {
    const my = ++id
    ws.send(JSON.stringify({ id: my, method, params }))
    return new Promise((res, rej) => pending.set(my, { res, rej }))
  }
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile })
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setFocusEmulationEnabled', { enabled: true }).catch(() => {})
  const page = {
    errors,
    send,
    async go(query) {
      // qa=<pid>: по нему следующий скрипт узнает вкладку, брошенную этим, если его убьют
      const q = String(query).replace(/^\?/, '')
      await send('Page.navigate', { url: `${APP}/?${q}${q ? '&' : ''}qa=${process.pid}` })
    },
    async ev(expr) {
      const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text)
      return r.result.value
    },
    async waitFor(expr, timeout = 120000, every = 300) {
      const t0 = Date.now()
      while (Date.now() - t0 < timeout) {
        try {
          if (await page.ev(expr)) return true
        } catch {
          /* страница ещё грузится */
        }
        await sleep(every)
      }
      return false
    },
    async shot(file, { quality = 82, clip } = {}) {
      const s = await send('Page.captureScreenshot', { format: 'jpeg', quality, ...(clip ? { clip } : {}) })
      mkdirSync(dirname(file), { recursive: true })
      writeFileSync(file, Buffer.from(s.data, 'base64'))
      return file
    },
    async close() {
      // Page.close иногда не отвечает — не ждать его дольше трёх секунд
      await Promise.race([send('Page.close').catch(() => {}), sleep(3000)])
      await sleep(150)
      ws.close()
    },
  }
  return page
}

export function saveDataUrl(file, dataUrl) {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, Buffer.from(dataUrl.split(',')[1], 'base64'))
  return file
}

/** Сцена готова (подготовка закончилась, полосы не видно). */
export const READY = `(() => { const l = document.querySelector('.stage-load'); return !!(window.__prep && window.__prep.length) && !!window.__dio && (!l || l.hidden) })()`

/** Флаги «k=v,k2=v2» → «k:v,k2:v2» (так их понимает режим художника ?s3d=). */
export const flagsQuery = (f) => String(f ?? '').replace(/=/g, ':')

/**
 * Склеить кадры в листы с подписями: files — пути к JPEG/PNG, подписи — caption(file, i).
 * Листы: <prefix>-1.jpg, <prefix>-2.jpg… Возвращает пути листов.
 */
export async function makeSheets(files, prefix, { cols = 4, per = 16, thumbW = 480, caption = (f) => f.split(/[\\/]/).pop() } = {}) {
  const out = []
  const page = await openPage({ width: 400, height: 300 })
  try {
    for (let s = 0; s * per < files.length; s++) {
      const chunk = files.slice(s * per, s * per + per)
      const items = chunk.map((f, i) => ({
        src: `data:image/${f.endsWith('.png') ? 'png' : 'jpeg'};base64,${readFileSync(f).toString('base64')}`,
        cap: caption(f, s * per + i),
      }))
      // под нагрузкой склейка иногда не отвечает — не держать скрипт дольше полутора минут на лист
      const url = await withTimeout(page.ev(`(async () => {
        const items = ${JSON.stringify(items)}
        const imgs = await Promise.all(items.map((it) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = it.src })))
        const cols = Math.min(${cols}, items.length)
        const tw = ${thumbW}
        const ratio = imgs.reduce((m, im) => (im ? Math.max(m, im.height / im.width) : m), 0.5625)
        const th = Math.round(tw * ratio)
        const capH = 34
        const rows = Math.ceil(items.length / cols)
        const c = document.createElement('canvas')
        c.width = cols * tw + (cols + 1) * 8
        c.height = rows * (th + capH) + (rows + 1) * 8
        const g = c.getContext('2d')
        g.fillStyle = '#efe6d0'
        g.fillRect(0, 0, c.width, c.height)
        items.forEach((it, i) => {
          const x = 8 + (i % cols) * (tw + 8)
          const y = 8 + Math.floor(i / cols) * (th + capH + 8)
          const im = imgs[i]
          if (im) {
            const h = Math.round((im.height / im.width) * tw)
            g.drawImage(im, x, y, tw, h)
          }
          g.fillStyle = '#1c1915'
          g.font = '600 15px sans-serif'
          const words = String(it.cap)
          g.fillText(words.slice(0, Math.floor(tw / 8)), x + 2, y + th + 15)
          if (words.length > Math.floor(tw / 8)) g.fillText(words.slice(Math.floor(tw / 8), Math.floor(tw / 4)), x + 2, y + th + 31)
        })
        return c.toDataURL('image/jpeg', 0.8)
      })()`), 90000)
      const file = `${prefix}-${s + 1}.jpg`
      saveDataUrl(file, url)
      out.push(file)
    }
  } finally {
    await page.close()
  }
  return out
}
