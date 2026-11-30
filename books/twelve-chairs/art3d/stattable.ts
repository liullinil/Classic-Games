// Статистическая таблица — объёмная диорама-плакат (глава XV «Среди океана стульев»). Не место действия, а авторское
// отступление: «Как много жизни, полной пыла, страстей и мысли, глядит на нас со статистических таблиц!»
//
// Всё стоит на бескрайнем листе графлёной бумаги; таблицы очерчены выпуклыми линейками-графами. Четыре «листа»
// показываются по очереди (флаг part) на одном и том же месте — монтажным стыком (# cam: … cut):
//
//  feast  — «розовощекий индивид, сидящий с салфеткой на груди за столиком и с аппетитом уничтожающий дымящуюся снедь»;
//           «Вокруг него лежат стада миниатюрных быков. Жирные свиньи сбились в угол таблицы. В специальном
//           статистическом бассейне плещутся бесчисленные осетры, налимы и рыба чехонь. На плечах, руках и голове
//           индивида сидят куры. В перистых облаках летают домашние гуси, утки и индейки. Под столом прячутся два
//           кролика». На горизонте — «пирамиды и вавилоны из печеного хлеба», «небольшая крепость из варенья»
//           с молочной рекой, «огурец, величиною в пизанскую башню», за валами «из соли и перцу» пополуротно
//           маршируют вина, водки и наливки, а «в арьергарде жалкой кучкой плетутся безалкогольные напитки:
//           нестроевые нарзаны, лимонады и сифоны в проволочных сетках».
//  census — что знает статистика: пашня «с подразделением на чернозем, суглинок и лёсс», «аккуратные толстые книги»
//           загсов, две таблицы с фигурками (охотники, балерины… швейные машинки; зубные врачи… колокола — и
//           статистики), статистик за счётами — и пустой стул под красным вопросом: «Не знает она, сколько в СССР стульев».
//  count  — подсчёт: 143 фигурки («сто сорок три миллиона человек»); девяносто крестьянских уходят к своим лавкам,
//           полатям, завалинкам и коврам; остаётся пятьдесят; «сидеть между двух стульев»; «сократив… вдвое» — двадцать
//           шесть с половиной стульев (половинка — распиленный стул); «откажемся еще от шести с половиной» — двадцать.
//  ocean  — «Среди этого океана стульев, сделанных из ореха, дуба, ясеня, палисандра, красного дерева и карельской
//           березы, среди стульев еловых и сосновых» — тысячи стульев до горизонта (копиями: три образца, у каждого
//           своя порода дерева), а среди них — «ореховый гамбсовский стул с гнутыми ножками, таящий в своем обитом
//           английским ситцем брюхе сокровища мадам Петуховой».
//
// Флаги:
//   part = feast (по умолчанию) | census | count | ocean
//   who  = garg | foss | yashka | lucull — «Гаргантюа, король дипсодов? Силач Фосс? Легендарный солдат Яшка Красная
//          Рубашка? Лукулл?»: корона и рост великана / штанга над головой / красная рубаха и фуражка / тога и лавры
//   q    = 1 — над пустым стулом вопрос (census)
//   num  = 143 | 50 | 26 | 20 — ход подсчёта (count; без флага — 143)
//   spot = 1 — луч на гамбсовский стул;  xray = 1 — ситец сиденья прозрачен: внутри сокровища (ocean)
// Время: day (по умолчанию) · ocean — низкое золотое солнце над океаном стульев.

import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, speckle, stains } from '../../../src/stage3d/textures'
import { INDIVID, MEZHDU, DED, STATISTIK } from './cast/ch15'
import { PASS_BABA, PASS_MUZHIK } from './cast/ch04'
import { TURKMEN } from './cast/ch16'
import { gambsChair } from './parts/gambs'
import { jewels, twinkle, type Jewels } from './parts/jewels'
import { stamp, type Place } from './parts/office'
import { taper } from './parts/shapes'

const D2R = Math.PI / 180
const INK = '#1c1915'
const RED = '#c8321f'
const PAPER = '#ece3cc'
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
const SERIF = "'Old Standard TT', Georgia, serif"

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

// ───────────── размеры ─────────────

/** Главная таблица (feast): рамка, графы; индивид — посредине. */
const FT = { x0: -10, x1: 10, z0: -11, z1: 5, head: -9.4, cols: [-5, 5] }
/** Столик индивида и его стул. */
const TB = { x: 0, z: -0.42, w: 0.92, d: 0.62, h: 0.74 }
const SEAT_Z = -1.0
/** Бассейн. */
const PL = { x0: 5.7, x1: 9.3, z0: 0.3, z1: 3.7, h: 0.52 }
/** Горизонт за главной таблицей: хлеб, крепость из варенья с молочной рекой, огурец, валы и бутылки. */
const HZ = {
  pyramids: [
    [-10.6, -17.6, 7],
    [-7.0, -21.2, 5],
  ] as [number, number, number][],
  babels: [
    [-3.6, -22.6],
    [-14.2, -23.4],
  ] as [number, number][],
  fort: [1.0, -16.4] as [number, number],
  rivers: [
    [
      [14, -36],
      [9.5, -27],
      [5.4, -20.5],
      [3.2, -18.2],
    ],
    [
      [-1.2, -15.0],
      [-3.6, -13.0],
      [-7.6, -12.3],
      [-12.4, -12.2],
      [-21, -13.6],
    ],
  ] as [number, number][][],
  cucumber: [8.4, -21.8] as [number, number],
  rampart: [
    [4.6, -12.7],
    [6.0, -13.6],
    [7.4, -12.7],
    [8.8, -13.6],
    [10.2, -12.7],
    [11.6, -13.6],
    [12.8, -12.9],
  ] as [number, number][],
  /** Первая шеренга бутылок и начало полурот: вина, водки, наливки. */
  march: -14.7,
  companies: [5.0, 7.2, 9.4],
  soda: [
    ['narzan', 11.6, -17.4],
    ['narzan', 12.1, -17.8],
    ['lemonade', 11.2, -18.0],
    ['siphon', 12.5, -18.4],
    ['narzan', 12.9, -17.6],
    ['siphon', 11.8, -18.7],
    ['lemonade', 13.3, -19.0],
  ] as [string, number, number][],
}
/** Таблицы census и count — поменьше. */
const ST = { x0: -7, x1: 7, z0: -6.6, z1: 3.9 }
/** Стол статистика (census и count). */
const DESK = { x: 3.4, z: 1.7, turn: -18 }
/** Пустой стул под вопросом. */
const QCHAIR = { x: -1.4, z: 1.5 }
/** Таблицы-щиты. */
const BOARDS = [{ x: -1.45, z: -4.7 }, { x: 1.45, z: -4.7 }]
/** Фигурки переписи: 13 × 11 = 143. */
const POP = { cols: 13, rows: 11, dx: 0.4, dz: 0.42, x: 0, z: -1.25 }
/** Номер на подставке. */
const CARD = { x: 5.3, z: -0.9 }
/** «Между двух стульев». */
const TWO = { x: -4.5, z: 2.2 }
/** Крестьянские «лавки, полати, завалинки» и восточный ковёр — рядом по заднему краю таблицы count. */
const VIG = { z: -5.1, lavka: -5.4, pech: -2.2, zaval: 1.2, kover: 4.6 }
/** Гамбсовский стул в океане. */
const GAMBS = { x: 1.6, z: -2.9, turn: -24 }
/** Пробы пород — передний ряд океана. */
const WOODS: { name: string; color: string }[] = [
  { name: 'ОРЕХ', color: '#6b4423' },
  { name: 'ДУБ', color: '#a07a48' },
  { name: 'ЯСЕНЬ', color: '#cdb183' },
  { name: 'ПАЛИСАНДР', color: '#4a2822' },
  { name: 'КРАСНОЕ ДЕРЕВО', color: '#6a2e20' },
  { name: 'КАРЕЛЬСКАЯ БЕРЕЗА', color: '#c99c58' },
  { name: 'ЕЛЬ', color: '#dcc796' },
  { name: 'СОСНА', color: '#c99e62' },
]

// ───────────── помощники ─────────────

/** Сетка-примитив с положением, поворотом (градусы) и масштабом — для сборки образцов в одну геометрию. */
function put(g: THREE.BufferGeometry, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, s: V3 = [1, 1, 1]): THREE.BufferGeometry {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx * D2R, ry * D2R, rz * D2R)), new THREE.Vector3(...s))
  return g.applyMatrix4(m)
}
/** Брус: y — низ. */
const bx = (w: number, h: number, d: number, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => put(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0), x, y, z, rx, ry, rz)
/** Цилиндр: y — низ. */
const cy = (r0: number, r1: number, h: number, seg: number, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, open = true) =>
  put(new THREE.CylinderGeometry(r0, r1, h, seg, 1, open).translate(0, h / 2, 0), x, y, z, rx, ry, rz)
const tor = (r: number, tube: number, rs: number, ts: number, arc: number, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => put(new THREE.TorusGeometry(r, tube, rs, ts, arc), x, y, z, rx, ry, rz)
const merge = (list: THREE.BufferGeometry[]) => {
  const g = mergeGeometries(list, false)!
  for (const x of list) x.dispose()
  g.computeBoundingSphere()
  return g
}

/** Текст на прозрачном холсте — печать по бумаге таблицы. */
function inkTex(key: string, lines: { t: string; size: number; color?: string; serif?: boolean; weight?: number }[], w = 1024, h = 256, ls = 0.12): THREE.CanvasTexture {
  return canvasTex(`st-ink:${key}`, w, h, (ctx) => {
    ctx.clearRect(0, 0, w, h)
    const total = lines.reduce((s, l) => s + l.size * 1.2, 0)
    let y = (h - total) / 2
    for (const l of lines) {
      ctx.font = `${l.weight ?? 700} ${l.size}px ${l.serif ? SERIF : SANS}`
      ctx.textBaseline = 'middle'
      ctx.fillStyle = l.color ?? INK
      const chars = [...l.t]
      const gap = l.size * ls
      const widths = chars.map((c) => ctx.measureText(c).width)
      const tw = widths.reduce((a, b) => a + b, 0) + gap * (chars.length - 1)
      const k = Math.min(1, (w * 0.94) / tw)
      let x = (w - tw * k) / 2
      for (let i = 0; i < chars.length; i++) {
        ctx.save()
        ctx.translate(x, y + l.size * 0.6)
        ctx.scale(k, 1)
        ctx.fillText(chars[i], 0, 0)
        ctx.restore()
        x += (widths[i] + gap) * k
      }
      y += l.size * 1.2
    }
  })
}

/** Надпись, отпечатанная на листе (лежит на бумаге с зазором). */
function printed(k: Kit, parent: THREE.Object3D, key: string, text: string, x: number, z: number, w: number, o: { size?: number; color?: string; rot?: number; serif?: boolean } = {}): THREE.Mesh {
  const tex = inkTex(key, [{ t: text, size: o.size ?? 150, color: o.color, serif: o.serif }], 1024, 192)
  const m = k.mat('#ffffff', { map: tex, transparent: true, rough: 0.9 })
  m.depthWrite = false
  return k.plane(w, w * (192 / 1024), m, x, 0.005, z, { parent, rx: -90, rz: o.rot ?? 0 })
}

/** Выпуклые графы таблицы: рамка и линейки. */
function frame(k: Kit, parent: THREE.Object3D, x0: number, x1: number, z0: number, z1: number, cols: number[], rows: number[]): void {
  const m = k.mat(INK, { rough: 0.5 })
  const g = k.group(0, 0, 0, { parent })
  const W = 0.13
  const H = 0.05
  k.box(x1 - x0 + W, H, W, m, (x0 + x1) / 2, 0, z0, { parent: g })
  k.box(x1 - x0 + W, H, W, m, (x0 + x1) / 2, 0, z1, { parent: g })
  k.box(W, H * 0.98, z1 - z0 - W, m, x0, 0, (z0 + z1) / 2, { parent: g })
  k.box(W, H * 0.98, z1 - z0 - W, m, x1, 0, (z0 + z1) / 2, { parent: g })
  for (const c of cols) k.box(0.05, H * 0.8, z1 - z0 - W, m, c, 0, (z0 + z1) / 2, { parent: g })
  for (const r of rows) k.box(x1 - x0 - W, H * 0.7, 0.05, m, (x0 + x1) / 2, 0, r, { parent: g })
  k.bake(g)
}

// ───────────── фактуры ─────────────

/** Графлёная бумага: клетка через метр, жирнее — через четыре; бумажное волокно. */
function paperTex(): THREE.CanvasTexture {
  return canvasTex('st-paper', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = PAPER
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 8, 0.06, 0.6)
    speckle(ctx, w, h, rnd, 2600, 0.05)
    for (let i = 0; i <= 8; i++) {
      const p = (i / 8) * w
      const bold = i % 4 === 0
      ctx.fillStyle = bold ? 'rgba(64,92,118,0.42)' : 'rgba(84,116,140,0.22)'
      const lw = bold ? 3 : 1.4
      ctx.fillRect(p - lw / 2, 0, lw, h)
      ctx.fillRect(0, p - lw / 2, w, lw)
    }
  })
}

/** Белый кафель бассейна. */
function tileTex(): THREE.CanvasTexture {
  return canvasTex('st-tile', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9aa4a4'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 32)
      for (let x = 0; x < w; x += 32) {
        const v = 226 + rnd() * 20
        ctx.fillStyle = `rgb(${v},${v + 2},${v})`
        ctx.fillRect(x + 1.5, y + 1.5, 29, 29)
      }
    stains(ctx, w, h, rnd, 4, 0.08, 0.2)
  })
}

/** Рябь воды. */
function waterTex(): THREE.CanvasTexture {
  return canvasTex('st-water', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6f8f9a'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 260; i++) {
      ctx.strokeStyle = `rgba(235,242,240,${0.08 + rnd() * 0.22})`
      ctx.lineWidth = 1 + rnd() * 1.5
      const x = rnd() * w
      const y = rnd() * h
      const r = 6 + rnd() * 18
      ctx.beginPath()
      ctx.arc(x, y, r, Math.PI * (1.1 + rnd() * 0.2), Math.PI * (1.7 + rnd() * 0.2))
      ctx.stroke()
    }
  })
}

/** Зернистая насыпь: соль (белые кристаллы) или перец (чёрные зёрна). */
function grainTex(kind: 'salt' | 'pepper'): THREE.CanvasTexture {
  return canvasTex('st-grain-' + kind, 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = kind === 'salt' ? '#e6e4dc' : '#3a3632'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 2600; i++) {
      const v = kind === 'salt' ? 200 + rnd() * 55 : 20 + rnd() * 70
      ctx.fillStyle = `rgb(${v},${v * 0.98},${v * 0.94})`
      const s = 1 + rnd() * 3
      ctx.fillRect(rnd() * w, rnd() * h, s, s)
    }
  })
}

/** Огурец: продольные светлые полосы и тёмные крапины. */
function cucumberTex(): THREE.CanvasTexture {
  return canvasTex('st-cucumber', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#3e5a26'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 10; i++) {
      const x = (i / 10) * w + rnd() * 8
      const g = ctx.createLinearGradient(x - 10, 0, x + 10, 0)
      g.addColorStop(0, 'rgba(150,170,90,0)')
      g.addColorStop(0.5, 'rgba(150,170,90,0.45)')
      g.addColorStop(1, 'rgba(150,170,90,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - 10, 0, 20, h)
    }
    for (let i = 0; i < 500; i++) {
      ctx.fillStyle = `rgba(20,34,12,${0.2 + rnd() * 0.4})`
      ctx.beginPath()
      ctx.arc(rnd() * w, rnd() * h, 1 + rnd() * 2.2, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Перистые облака: тонкие изогнутые пряди. */
function cirrusTex(i: number): THREE.CanvasTexture {
  return canvasTex('st-cirrus-' + i, 256, 128, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    for (let j = 0; j < 26; j++) {
      const y0 = h * (0.3 + rnd() * 0.4)
      const x0 = rnd() * w * 0.4
      const len = w * (0.4 + rnd() * 0.5)
      const g = ctx.createLinearGradient(x0, 0, x0 + len, 0)
      g.addColorStop(0, 'rgba(255,255,255,0)')
      g.addColorStop(0.3, `rgba(255,255,255,${0.25 + rnd() * 0.35})`)
      g.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.strokeStyle = g
      ctx.lineWidth = 1 + rnd() * 4
      ctx.beginPath()
      ctx.moveTo(x0, y0)
      ctx.bezierCurveTo(x0 + len * 0.3, y0 - 14 * rnd(), x0 + len * 0.6, y0 + 10 * rnd(), x0 + len, y0 - 20 * rnd())
      ctx.stroke()
    }
  })
}

/** Сетка из проволоки (для сифонов): ромбы на прозрачном. */
function meshTex(): THREE.CanvasTexture {
  return canvasTex('st-wiremesh', 128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(70,70,66,1)'
    ctx.lineWidth = 3
    for (let i = -w; i < w * 2; i += 21) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i + h, h)
      ctx.moveTo(i, h)
      ctx.lineTo(i + h, 0)
      ctx.stroke()
    }
  })
}

/** Ковёр «на Востоке»: красное поле, медальон, кайма — истёртый. */
function carpetTex(): THREE.CanvasTexture {
  return canvasTex('st-carpet', 256, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#a8261c'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#2a1a14'
    ctx.lineWidth = 14
    ctx.strokeRect(16, 16, w - 32, h - 32)
    ctx.strokeStyle = '#d8c08a'
    ctx.lineWidth = 4
    ctx.strokeRect(30, 30, w - 60, h - 60)
    for (const [cx, cyy] of [[w / 2, h / 2], [w / 2, h * 0.22], [w / 2, h * 0.78]] as const) {
      ctx.fillStyle = '#2a1a14'
      ctx.beginPath()
      ctx.moveTo(cx, cyy - 40)
      ctx.lineTo(cx + 46, cyy)
      ctx.lineTo(cx, cyy + 40)
      ctx.lineTo(cx - 46, cyy)
      ctx.fill()
      ctx.fillStyle = '#d8c08a'
      ctx.beginPath()
      ctx.moveTo(cx, cyy - 18)
      ctx.lineTo(cx + 20, cyy)
      ctx.lineTo(cx, cyy + 18)
      ctx.lineTo(cx - 20, cyy)
      ctx.fill()
    }
    // истёрто: светлые проплешины
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = `rgba(200,170,130,${0.08 + rnd() * 0.18})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 6 + rnd() * 26, 4 + rnd() * 14, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Корешок книги загса. */
function spineTex(i: number): THREE.CanvasTexture {
  return canvasTex('st-spine-' + i, 128, 512, (ctx, w, h, rnd) => {
    const base = ['#4a3a2c', '#3a3e34', '#5a3428', '#3a3440', '#4a4434', '#38302a'][i % 6]
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(0,0,0,0.35)'
    for (const y of [40, 60, h - 60, h - 40]) ctx.fillRect(0, y, w, 6)
    ctx.fillStyle = '#d8c48a'
    ctx.fillRect(14, 120, w - 28, 140)
    ctx.fillStyle = '#2a2018'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `700 34px ${SANS}`
    ctx.fillText('ЗАГС', w / 2, 160)
    ctx.font = `700 26px ${SERIF}`
    ctx.fillText(String(1922 + i), w / 2, 220)
    stains(ctx, w, h, rnd, 6, 0.2, 0.3)
    speckle(ctx, w, h, rnd, 600, 0.12)
  })
}

/** Разворот книги загса: графы и записи «от руки». */
function pagesTex(): THREE.CanvasTexture {
  return canvasTex('st-pages', 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(40,30,20,0.25)'
    ctx.fillRect(w / 2 - 2, 0, 4, h)
    for (const px of [0, w / 2]) {
      ctx.strokeStyle = 'rgba(160,40,30,0.55)'
      ctx.lineWidth = 1.5
      for (const cx of [40, 110, 190]) {
        ctx.beginPath()
        ctx.moveTo(px + cx, 20)
        ctx.lineTo(px + cx, h - 12)
        ctx.stroke()
      }
      ctx.strokeStyle = 'rgba(60,80,100,0.35)'
      ctx.lineWidth = 1
      for (let y = 30; y < h - 10; y += 14) {
        ctx.beginPath()
        ctx.moveTo(px + 14, y)
        ctx.lineTo(px + w / 2 - 14, y)
        ctx.stroke()
        // запись
        ctx.strokeStyle = 'rgba(30,30,60,0.7)'
        ctx.beginPath()
        let x = px + 48
        ctx.moveTo(x, y - 3)
        while (x < px + w / 2 - 30 - rnd() * 60) {
          x += 4 + rnd() * 5
          ctx.lineTo(x, y - 3 - rnd() * 6)
        }
        ctx.stroke()
        ctx.strokeStyle = 'rgba(60,80,100,0.35)'
      }
    }
  })
}

/** Надписи на пробах пород и номер подсчёта. */
function cardTex(key: string, big: string, small: string): THREE.CanvasTexture {
  return canvasTex('st-card:' + key, 512, 320, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe8d4'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = RED
    ctx.lineWidth = 10
    ctx.strokeRect(14, 14, w - 28, h - 28)
    ctx.fillStyle = INK
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    let fs = 120
    ctx.font = `700 ${fs}px ${SANS}`
    while (ctx.measureText(big).width > w - 70 && fs > 30) ctx.font = `700 ${(fs -= 4)}px ${SANS}`
    ctx.fillText(big, w / 2, h * 0.43)
    ctx.font = `600 46px ${SERIF}`
    ctx.fillText(small, w / 2, h * 0.76)
    speckle(ctx, w, h, rnd, 900, 0.06)
  })
}

// ───────────── таблицы с фигурками (census) ─────────────

type Icon = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number) => void

/** Человечек: голова, туловище; skirt — юбка; hat — 'cap' | 'hat' | 'kerchief' | 'veil'. */
function man(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, o: { skirt?: boolean; hat?: string; thin?: boolean; white?: boolean } = {}): void {
  ctx.fillStyle = INK
  ctx.beginPath()
  ctx.arc(x, y - s * 0.78, s * 0.11, 0, Math.PI * 2)
  ctx.fill()
  const bw = o.thin ? 0.12 : 0.16
  ctx.beginPath()
  if (o.skirt) {
    ctx.moveTo(x - s * 0.1, y - s * 0.64)
    ctx.lineTo(x + s * 0.1, y - s * 0.64)
    ctx.lineTo(x + s * 0.24, y - s * 0.14)
    ctx.lineTo(x - s * 0.24, y - s * 0.14)
  } else {
    ctx.moveTo(x - s * bw, y - s * 0.64)
    ctx.lineTo(x + s * bw, y - s * 0.64)
    ctx.lineTo(x + s * bw * 0.9, y - s * 0.3)
    ctx.lineTo(x - s * bw * 0.9, y - s * 0.3)
  }
  ctx.fill()
  // ноги
  ctx.fillRect(x - s * 0.09, y - s * (o.skirt ? 0.16 : 0.32), s * 0.06, s * (o.skirt ? 0.16 : 0.32))
  ctx.fillRect(x + s * 0.03, y - s * (o.skirt ? 0.16 : 0.32), s * 0.06, s * (o.skirt ? 0.16 : 0.32))
  if (o.white) {
    ctx.fillStyle = '#efe8d4'
    ctx.fillRect(x - s * 0.1, y - s * 0.6, s * 0.2, s * 0.26)
    ctx.fillStyle = INK
  }
  if (o.hat === 'cap') {
    ctx.fillRect(x - s * 0.12, y - s * 0.93, s * 0.24, s * 0.06)
    ctx.fillRect(x - s * 0.02, y - s * 0.89, s * 0.18, s * 0.03)
  } else if (o.hat === 'hat') {
    ctx.fillRect(x - s * 0.16, y - s * 0.9, s * 0.32, s * 0.03)
    ctx.fillRect(x - s * 0.1, y - s * 1.0, s * 0.2, s * 0.1)
  } else if (o.hat === 'veil') {
    ctx.beginPath()
    ctx.moveTo(x, y - s * 0.95)
    ctx.lineTo(x + s * 0.2, y - s * 0.55)
    ctx.lineTo(x - s * 0.2, y - s * 0.55)
    ctx.fill()
  } else if (o.hat === 'kerchief') {
    ctx.beginPath()
    ctx.arc(x, y - s * 0.8, s * 0.13, Math.PI, 0)
    ctx.fill()
  }
}

const line = (ctx: CanvasRenderingContext2D, pts: number[], w: number) => {
  ctx.lineWidth = w
  ctx.strokeStyle = INK
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(pts[0], pts[1])
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1])
  ctx.stroke()
}

const ICONS: Record<string, Icon> = {
  hunter: (c, x, y, s) => {
    man(c, x, y, s, { hat: 'cap' })
    line(c, [x + s * 0.12, y - s * 0.6, x + s * 0.3, y - s * 1.05], s * 0.035)
  },
  ballerina: (c, x, y, s) => {
    c.fillStyle = INK
    c.beginPath()
    c.arc(x, y - s * 0.86, s * 0.1, 0, Math.PI * 2)
    c.fill()
    c.fillRect(x - s * 0.06, y - s * 0.75, s * 0.12, s * 0.26)
    c.beginPath()
    c.ellipse(x, y - s * 0.46, s * 0.28, s * 0.07, 0, 0, Math.PI * 2)
    c.fill()
    line(c, [x - s * 0.03, y - s * 0.44, x - s * 0.04, y], s * 0.035)
    line(c, [x + s * 0.03, y - s * 0.44, x + s * 0.2, y - s * 0.2], s * 0.035)
    line(c, [x - s * 0.05, y - s * 0.72, x - s * 0.2, y - s * 1.0], s * 0.03)
    line(c, [x + s * 0.05, y - s * 0.72, x + s * 0.2, y - s * 1.0], s * 0.03)
  },
  lathe: (c, x, y, s) => {
    c.fillStyle = INK
    c.fillRect(x - s * 0.42, y - s * 0.42, s * 0.84, s * 0.1)
    c.fillRect(x - s * 0.4, y - s * 0.32, s * 0.08, s * 0.32)
    c.fillRect(x + s * 0.32, y - s * 0.32, s * 0.08, s * 0.32)
    c.fillRect(x - s * 0.42, y - s * 0.72, s * 0.22, s * 0.3)
    c.beginPath()
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      c.lineTo(x + s * 0.18 + Math.cos(a) * s * 0.13, y - s * 0.58 + Math.sin(a) * s * 0.13)
    }
    c.fill()
    c.fillRect(x - s * 0.2, y - s * 0.6, s * 0.3, s * 0.05)
  },
  dog: (c, x, y, s) => {
    c.fillStyle = INK
    c.beginPath()
    c.ellipse(x, y - s * 0.42, s * 0.3, s * 0.12, 0, 0, Math.PI * 2)
    c.fill()
    c.beginPath()
    c.ellipse(x + s * 0.32, y - s * 0.6, s * 0.11, s * 0.09, -0.3, 0, Math.PI * 2)
    c.fill()
    line(c, [x + s * 0.28, y - s * 0.68, x + s * 0.26, y - s * 0.8], s * 0.05)
    for (const dx of [-0.22, -0.12, 0.14, 0.24]) line(c, [x + s * dx, y - s * 0.36, x + s * dx, y], s * 0.05)
    line(c, [x - s * 0.28, y - s * 0.46, x - s * 0.42, y - s * 0.66], s * 0.04)
  },
  bicycle: (c, x, y, s) => {
    c.strokeStyle = INK
    c.lineWidth = s * 0.04
    for (const dx of [-0.26, 0.26]) {
      c.beginPath()
      c.arc(x + s * dx, y - s * 0.2, s * 0.2, 0, Math.PI * 2)
      c.stroke()
    }
    line(c, [x - s * 0.26, y - s * 0.2, x - s * 0.04, y - s * 0.5, x + s * 0.2, y - s * 0.5, x + s * 0.26, y - s * 0.2], s * 0.04)
    line(c, [x - s * 0.04, y - s * 0.5, x, y - s * 0.2, x + s * 0.2, y - s * 0.5], s * 0.04)
    line(c, [x + s * 0.2, y - s * 0.5, x + s * 0.18, y - s * 0.62, x + s * 0.28, y - s * 0.62], s * 0.04)
    line(c, [x - s * 0.1, y - s * 0.58, x + s * 0.02, y - s * 0.58], s * 0.05)
  },
  monument: (c, x, y, s) => {
    c.fillStyle = INK
    c.fillRect(x - s * 0.2, y - s * 0.32, s * 0.4, s * 0.32)
    c.fillRect(x - s * 0.26, y - s * 0.06, s * 0.52, s * 0.06)
    man(c, x, y - s * 0.32, s * 0.68)
    line(c, [x + s * 0.06, y - s * 0.7, x + s * 0.3, y - s * 0.86], s * 0.035)
  },
  girl: (c, x, y, s) => {
    man(c, x, y, s, { skirt: true, hat: 'kerchief' })
  },
  lighthouse: (c, x, y, s) => {
    c.fillStyle = INK
    c.beginPath()
    c.moveTo(x - s * 0.16, y)
    c.lineTo(x + s * 0.16, y)
    c.lineTo(x + s * 0.09, y - s * 0.72)
    c.lineTo(x - s * 0.09, y - s * 0.72)
    c.fill()
    c.fillStyle = RED
    for (const t of [0.15, 0.42]) c.fillRect(x - s * 0.15, y - s * (t + 0.12), s * 0.3, s * 0.1)
    c.fillStyle = INK
    c.fillRect(x - s * 0.12, y - s * 0.8, s * 0.24, s * 0.08)
    c.beginPath()
    c.moveTo(x - s * 0.12, y - s * 0.8)
    c.lineTo(x, y - s * 0.96)
    c.lineTo(x + s * 0.12, y - s * 0.8)
    c.fill()
  },
  sewing: (c, x, y, s) => {
    c.fillStyle = INK
    c.fillRect(x - s * 0.4, y - s * 0.12, s * 0.8, s * 0.12)
    c.fillRect(x + s * 0.18, y - s * 0.62, s * 0.14, s * 0.5)
    c.fillRect(x - s * 0.32, y - s * 0.62, s * 0.6, s * 0.12)
    c.fillRect(x - s * 0.32, y - s * 0.62, s * 0.09, s * 0.36)
    c.strokeStyle = INK
    c.lineWidth = s * 0.04
    c.beginPath()
    c.arc(x + s * 0.38, y - s * 0.44, s * 0.12, 0, Math.PI * 2)
    c.stroke()
  },
  dentist: (c, x, y, s) => {
    man(c, x, y, s, { white: true })
    c.strokeStyle = INK
    c.lineWidth = s * 0.03
    c.beginPath()
    c.arc(x, y - s * 0.9, s * 0.05, 0, Math.PI * 2)
    c.stroke()
    // зуб
    c.fillStyle = INK
    c.beginPath()
    c.moveTo(x + s * 0.22, y - s * 0.66)
    c.quadraticCurveTo(x + s * 0.32, y - s * 0.74, x + s * 0.42, y - s * 0.66)
    c.lineTo(x + s * 0.4, y - s * 0.44)
    c.lineTo(x + s * 0.34, y - s * 0.52)
    c.lineTo(x + s * 0.3, y - s * 0.44)
    c.lineTo(x + s * 0.24, y - s * 0.52)
    c.fill()
  },
  sausage: (c, x, y, s) => {
    c.fillStyle = INK
    c.fillRect(x - s * 0.34, y - s * 0.5, s * 0.68, s * 0.5)
    c.beginPath()
    c.moveTo(x - s * 0.4, y - s * 0.5)
    c.lineTo(x, y - s * 0.78)
    c.lineTo(x + s * 0.4, y - s * 0.5)
    c.fill()
    c.fillStyle = '#efe8d4'
    c.fillRect(x - s * 0.08, y - s * 0.3, s * 0.16, s * 0.3)
    c.fillStyle = RED
    c.beginPath()
    c.ellipse(x, y - s * 0.4, s * 0.22, s * 0.05, 0, 0, Math.PI * 2)
    c.fill()
  },
  syringe: (c, x, y, s) => {
    c.save()
    c.translate(x, y - s * 0.45)
    c.rotate(-0.7)
    c.fillStyle = INK
    c.fillRect(-s * 0.3, -s * 0.07, s * 0.44, s * 0.14)
    c.fillRect(s * 0.14, -s * 0.02, s * 0.26, s * 0.03)
    c.fillRect(-s * 0.44, -s * 0.02, s * 0.14, s * 0.04)
    c.fillRect(-s * 0.46, -s * 0.1, s * 0.03, s * 0.2)
    c.fillStyle = '#efe8d4'
    c.fillRect(-s * 0.24, -s * 0.03, s * 0.3, s * 0.06)
    c.restore()
  },
  dvornik: (c, x, y, s) => {
    man(c, x, y, s, { hat: 'cap', white: true })
    line(c, [x + s * 0.18, y - s * 0.7, x + s * 0.3, y], s * 0.03)
    c.fillStyle = INK
    c.beginPath()
    c.moveTo(x + s * 0.24, y - s * 0.1)
    c.lineTo(x + s * 0.4, y)
    c.lineTo(x + s * 0.2, y)
    c.fill()
  },
  director: (c, x, y, s) => {
    man(c, x, y, s, { hat: 'cap' })
    c.fillStyle = INK
    c.beginPath()
    c.moveTo(x + s * 0.12, y - s * 0.76)
    c.lineTo(x + s * 0.42, y - s * 0.9)
    c.lineTo(x + s * 0.42, y - s * 0.62)
    c.fill()
  },
  street: (c, x, y, s) => {
    man(c, x, y, s, { skirt: true, hat: 'hat' })
    line(c, [x - s * 0.36, y, x - s * 0.36, y - s * 0.96], s * 0.03)
    c.fillStyle = INK
    c.fillRect(x - s * 0.42, y - s * 1.02, s * 0.12, s * 0.08)
  },
  hut: (c, x, y, s) => {
    c.fillStyle = INK
    c.fillRect(x - s * 0.3, y - s * 0.38, s * 0.6, s * 0.38)
    c.fillStyle = '#8a7a4a'
    c.beginPath()
    c.moveTo(x - s * 0.44, y - s * 0.36)
    c.lineTo(x, y - s * 0.8)
    c.lineTo(x + s * 0.44, y - s * 0.36)
    c.fill()
    c.strokeStyle = INK
    c.lineWidth = 1.5
    for (let i = -4; i <= 4; i++) {
      c.beginPath()
      c.moveTo(x + i * s * 0.05, y - s * 0.8 + Math.abs(i) * s * 0.05)
      c.lineTo(x + i * s * 0.1, y - s * 0.38)
      c.stroke()
    }
    c.fillStyle = '#efe8d4'
    c.fillRect(x - s * 0.08, y - s * 0.28, s * 0.16, s * 0.14)
  },
  widow: (c, x, y, s) => {
    man(c, x, y, s, { skirt: true, hat: 'veil' })
  },
  cabby: (c, x, y, s) => {
    c.fillStyle = INK
    // лошадь
    c.beginPath()
    c.ellipse(x - s * 0.12, y - s * 0.46, s * 0.22, s * 0.1, 0, 0, Math.PI * 2)
    c.fill()
    line(c, [x - s * 0.3, y - s * 0.5, x - s * 0.4, y - s * 0.72], s * 0.07)
    c.beginPath()
    c.ellipse(x - s * 0.44, y - s * 0.74, s * 0.08, s * 0.05, -0.5, 0, Math.PI * 2)
    c.fill()
    for (const dx of [-0.28, -0.2, 0.0, 0.06]) line(c, [x + s * dx, y - s * 0.4, x + s * dx, y], s * 0.04)
    // пролётка и извозчик
    c.strokeStyle = INK
    c.lineWidth = s * 0.035
    c.beginPath()
    c.arc(x + s * 0.3, y - s * 0.16, s * 0.16, 0, Math.PI * 2)
    c.stroke()
    c.fillRect(x + s * 0.14, y - s * 0.46, s * 0.32, s * 0.12)
    man(c, x + s * 0.32, y - s * 0.44, s * 0.55, { hat: 'hat' })
  },
  bell: (c, x, y, s) => {
    c.fillStyle = INK
    c.beginPath()
    c.moveTo(x - s * 0.3, y - s * 0.1)
    c.quadraticCurveTo(x - s * 0.22, y - s * 0.3, x - s * 0.18, y - s * 0.6)
    c.quadraticCurveTo(x, y - s * 0.84, x + s * 0.18, y - s * 0.6)
    c.quadraticCurveTo(x + s * 0.22, y - s * 0.3, x + s * 0.3, y - s * 0.1)
    c.fill()
    c.beginPath()
    c.arc(x, y - s * 0.06, s * 0.06, 0, Math.PI * 2)
    c.fill()
    c.fillRect(x - s * 0.04, y - s * 0.86, s * 0.08, s * 0.06)
  },
  statistician: (c, x, y, s) => {
    man(c, x - s * 0.1, y, s)
    c.strokeStyle = INK
    c.lineWidth = s * 0.03
    c.strokeRect(x + s * 0.08, y - s * 0.64, s * 0.34, s * 0.3)
    for (let i = 0; i < 3; i++) {
      const yy = y - s * (0.56 - i * 0.08)
      line(c, [x + s * 0.08, yy, x + s * 0.42, yy], s * 0.015)
      c.fillStyle = INK
      for (let j = 0; j < 3; j++) {
        c.beginPath()
        c.arc(x + s * (0.14 + j * 0.06 + (i % 2) * 0.1), yy, s * 0.025, 0, Math.PI * 2)
        c.fill()
      }
    }
  },
}

/** Таблица с фигурками: заголовок и строки — подпись, ряд одинаковых значков. */
function chartTex(key: string, title: string, rows: { label: string; icon: string; n: number }[]): THREE.CanvasTexture {
  return canvasTex('st-chart:' + key, 1024, 768, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe8d2'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 6, 0.08, 0.5)
    ctx.fillStyle = RED
    ctx.fillRect(0, 0, w, 74)
    ctx.fillStyle = '#efe8d2'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `700 44px ${SANS}`
    ctx.fillText(title, w / 2, 39)
    const top = 92
    const rh = (h - top - 14) / rows.length
    rows.forEach((r, i) => {
      const y = top + i * rh
      if (i % 2 === 0) {
        ctx.fillStyle = 'rgba(30,26,20,0.05)'
        ctx.fillRect(10, y, w - 20, rh)
      }
      ctx.fillStyle = INK
      ctx.fillRect(10, y + rh - 1.5, w - 20, 1.5)
      ctx.textAlign = 'left'
      let fs = Math.min(30, rh * 0.42)
      ctx.font = `700 ${fs}px ${SANS}`
      while (ctx.measureText(r.label).width > 270 && fs > 12) ctx.font = `700 ${(fs -= 1)}px ${SANS}`
      ctx.fillText(r.label, 22, y + rh / 2)
      const icon = ICONS[r.icon]
      const s = rh * 0.82
      for (let j = 0; j < r.n; j++) icon(ctx, 330 + j * s * 0.62 + s * 0.3, y + rh * 0.92, s)
    })
    ctx.fillStyle = INK
    ctx.fillRect(300, top, 3, h - top - 14)
    speckle(ctx, w, h, rnd, 1600, 0.05)
  })
}

// ───────────── стулья: три образца для океана и подсчёта ─────────────

interface ChairGeo {
  wood: THREE.BufferGeometry
  /** Мягкая обивка (только у третьего образца). */
  cloth?: THREE.BufferGeometry
}

/** Венский: круглое сиденье, гнутые ножки, кольцо, спинка-дуга. */
function viennaGeo(): ChairGeo {
  const p: THREE.BufferGeometry[] = []
  p.push(cy(0.2, 0.2, 0.035, 12, 0, 0.43, 0, 0, 0, 0, false))
  for (const [x, z, a, b] of [
    [0.13, 0.11, 4, -4],
    [-0.13, 0.11, 4, 4],
  ] as const)
    p.push(cy(0.013, 0.016, 0.44, 5, x, 0, z, a, 0, b))
  for (const s of [-1, 1]) {
    p.push(cy(0.013, 0.016, 0.44, 5, s * 0.12, 0, -0.12, -6, 0, s * -3))
    p.push(cy(0.014, 0.014, 0.42, 5, s * 0.12, 0.465, -0.13, -8, 0, 0))
  }
  p.push(tor(0.155, 0.008, 3, 12, Math.PI * 2, 0, 0.18, 0, 90))
  p.push(tor(0.12, 0.014, 4, 9, Math.PI, 0, 0.87, -0.19, -8))
  return { wood: merge(p) }
}

/** Простой: квадратное сиденье, точёные ножки — брусками, три перекладины в спинке. */
function plainGeo(): ChairGeo {
  const p: THREE.BufferGeometry[] = []
  p.push(bx(0.4, 0.035, 0.38, 0, 0.43, 0))
  for (const sx of [-1, 1]) {
    p.push(bx(0.032, 0.43, 0.032, sx * 0.17, 0, 0.16))
    p.push(bx(0.032, 0.43, 0.032, sx * 0.17, 0, -0.165))
    p.push(bx(0.032, 0.5, 0.032, sx * 0.17, 0.465, -0.17, -5))
    p.push(bx(0.02, 0.025, 0.3, sx * 0.17, 0.14, 0))
  }
  for (const y of [0.62, 0.74, 0.86]) p.push(bx(0.33, 0.045, 0.018, 0, y, -0.18 - (y - 0.46) * 0.09))
  p.push(bx(0.32, 0.025, 0.02, 0, 0.14, 0.16))
  return { wood: merge(p) }
}

/** Мягкий: обитые сиденье и спинка, ножки на конус. */
function softGeo(): ChairGeo {
  const w: THREE.BufferGeometry[] = []
  w.push(bx(0.44, 0.06, 0.42, 0, 0.37, 0))
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) w.push(put(new THREE.CylinderGeometry(0.019, 0.012, 0.37, 4, 1, true).translate(0, 0.185, 0), sx * 0.19, 0, sz * 0.18, 0, 45, 0))
  for (const sx of [-1, 1]) w.push(bx(0.035, 0.58, 0.035, sx * 0.19, 0.43, -0.195, -6))
  w.push(bx(0.42, 0.06, 0.04, 0, 0.96, -0.25, -6))
  const c: THREE.BufferGeometry[] = []
  c.push(bx(0.42, 0.07, 0.4, 0, 0.43, 0.005))
  c.push(bx(0.34, 0.36, 0.045, 0, 0.55, -0.2, -6))
  return { wood: merge(w), cloth: merge(c) }
}

/** Дальний план: сиденье, спинка, ножки — тремя брусками. */
function farGeo(): THREE.BufferGeometry {
  return merge([bx(0.42, 0.06, 0.4, 0, 0.4, 0), bx(0.4, 0.46, 0.05, 0, 0.46, -0.18), bx(0.36, 0.4, 0.03, 0, 0, 0.16), bx(0.36, 0.4, 0.03, 0, 0, -0.16)])
}

/** Пол-стула — «с половиной»: распиленный вдоль простой стул. */
function halfGeo(): THREE.BufferGeometry {
  const p: THREE.BufferGeometry[] = []
  p.push(bx(0.2, 0.035, 0.38, -0.1, 0.43, 0))
  p.push(bx(0.032, 0.43, 0.032, -0.17, 0, 0.16))
  p.push(bx(0.032, 0.43, 0.032, -0.17, 0, -0.165))
  p.push(bx(0.032, 0.5, 0.032, -0.17, 0.465, -0.17, -5))
  for (const y of [0.62, 0.74, 0.86]) p.push(bx(0.17, 0.045, 0.018, -0.085, y, -0.18 - (y - 0.46) * 0.09))
  // свежий срез — светлый торец
  return merge(p)
}

const _m = new THREE.Matrix4()
const _q = new THREE.Quaternion()
const _e = new THREE.Euler()
const _p = new THREE.Vector3()
const _s = new THREE.Vector3()
const _c = new THREE.Color()

interface Spot {
  x: number
  y: number
  z: number
  ry: number
  rx?: number
  rz?: number
  color: string
  s?: number
}

function matOf(sp: Spot): THREE.Matrix4 {
  _e.set((sp.rx ?? 0) * D2R, sp.ry * D2R, (sp.rz ?? 0) * D2R, 'YXZ')
  _q.setFromEuler(_e)
  return _m.compose(_p.set(sp.x, sp.y, sp.z), _q, _s.setScalar(sp.s ?? 1))
}

/** Копии одного образца стула; цвет — порода дерева. */
function instChairs(geo: THREE.BufferGeometry, mat: THREE.Material, spots: Spot[], parent: THREE.Object3D, cast: boolean): THREE.InstancedMesh {
  const im = new THREE.InstancedMesh(geo, mat, Math.max(1, spots.length))
  spots.forEach((sp, i) => {
    im.setMatrixAt(i, matOf(sp))
    im.setColorAt(i, _c.set(sp.color))
  })
  if (!spots.length) im.count = 0
  im.instanceMatrix.needsUpdate = true
  if (im.instanceColor) im.instanceColor.needsUpdate = true
  im.castShadow = cast
  im.receiveShadow = true
  im.computeBoundingSphere()
  parent.add(im)
  return im
}

// ───────────── главный лист: индивид, звери, горизонт ─────────────

interface Feast {
  group: THREE.Group
  individ: Doll
  props: Record<string, THREE.Object3D>
  hens: { g: THREE.Group; head: THREE.Object3D; at: () => THREE.Vector3; yaw: number; ph: number }[]
  steam: { s: THREE.Sprite; x: number; y: number; z: number; ph: number }[]
  shells: Record<string, THREE.Object3D[]>
  napkin: THREE.Object3D
  fork: THREE.Object3D
  barbell: THREE.Group
  rabbits: THREE.Group[]
  birds: { g: THREE.Group; wl: THREE.Object3D; wr: THREE.Object3D; cx: number; cz: number; y: number; r: number; w: number; ph: number; flap: number }[]
  jumpers: { g: THREE.Group; x: number; z: number; ph: number; per: number; dir: number }[]
  splashes: THREE.Sprite[]
  marchers: { im: THREE.InstancedMesh[]; base: Place[]; row: number[] }[]
  stragglers: { g: THREE.Group; x: number; z: number; ph: number; tilt: number }[]
  water: THREE.Texture
}

/** Курица: тушка, хвост торчком, красный гребень и бородка. Смотрит в +Z. */
function hen(k: Kit, parent: THREE.Object3D, color: string): { g: THREE.Group; head: THREE.Object3D } {
  const g = k.group(0, 0, 0, { parent })
  const body = k.mat(color, { rough: 0.9 })
  const red = k.mat(RED, { rough: 0.6 })
  const beak = k.mat('#d8a03a', { rough: 0.5 })
  k.ball(0.07, body, 0, 0.065, 0, { parent: g, scale: [0.85, 0.85, 1.25], seg: 9, cast: false })
  k.ball(0.05, body, 0, 0.1, -0.075, { parent: g, scale: [0.5, 1.2, 0.8], seg: 7, cast: false })
  const head = k.group(0, 0.12, 0.07, { parent: g })
  k.ball(0.032, body, 0, 0.0, 0, { parent: head, seg: 8, cast: false })
  k.cyl(0.0, 0.01, 0.025, beak, 0, 0, 0.03, { parent: head, rx: 90, seg: 5, cast: false })
  for (let i = 0; i < 3; i++) k.ball(0.011, red, 0, 0.03 + (i === 1 ? 0.006 : 0), -0.012 + i * 0.012, { parent: head, seg: 5, cast: false })
  k.ball(0.009, red, 0, -0.025, 0.022, { parent: head, scale: [0.7, 1.4, 0.7], seg: 5, cast: false })
  return { g, head }
}

/** Кролик: присел, уши торчком. */
function rabbit(k: Kit, parent: THREE.Object3D, color: string, x: number, z: number, turn: number): THREE.Group {
  const g = k.group(x, 0, z, { parent, ry: turn })
  const m = k.mat(color, { rough: 0.95 })
  const pink = k.mat('#d8a0a0', { rough: 0.8 })
  k.ball(0.09, m, 0, 0.08, -0.02, { parent: g, scale: [0.9, 0.85, 1.2], seg: 10 })
  k.ball(0.055, m, 0, 0.15, 0.09, { parent: g, scale: [0.9, 0.95, 1.1], seg: 9 })
  for (const s of [-1, 1]) {
    k.ball(0.02, m, s * 0.022, 0.24, 0.07, { parent: g, scale: [0.7, 3.2, 0.5], seg: 6, rx: -12, rz: s * -10 })
    k.ball(0.012, pink, s * 0.022, 0.24, 0.078, { parent: g, scale: [0.6, 2.6, 0.3], seg: 5 })
  }
  k.ball(0.03, k.mat('#f0ece2', { rough: 1 }), 0, 0.07, -0.13, { parent: g, seg: 6 })
  k.ball(0.007, k.mat('#1a1410'), 0.03, 0.165, 0.135, { parent: g, seg: 4, cast: false })
  k.ball(0.007, k.mat('#1a1410'), -0.03, 0.165, 0.135, { parent: g, seg: 4, cast: false })
  return g
}

/** Бык лёжа (ноги подогнуты) или стоя: мощный, с холкой, рога в стороны и вверх; масть и цвет морды. Образец для копий. */
function bullBuild(body: string, face: string, standing: boolean) {
  return (g: THREE.Group, k: Kit) => {
    const hide = k.mat(body, { rough: 0.85 })
    const muzzle = k.mat(face, { rough: 0.85 })
    const dark = k.mat('#241c16', { rough: 0.8 })
    const horn = k.mat('#ece2c8', { rough: 0.4 })
    const y0 = standing ? 0.19 : 0
    k.ball(0.16, hide, 0, y0 + 0.15, -0.03, { parent: g, scale: [0.95, 0.9, 1.45], seg: 12 })
    k.ball(0.13, hide, 0, y0 + 0.235, 0.12, { parent: g, scale: [1.05, 1.0, 1.0], seg: 10 })
    k.ball(0.078, muzzle, 0, y0 + 0.21, 0.3, { parent: g, scale: [0.95, 1.0, 1.25], seg: 10 })
    k.ball(0.055, muzzle, 0, y0 + 0.165, 0.375, { parent: g, scale: [1.1, 0.85, 0.9], seg: 8 })
    for (const s of [-1, 1]) {
      taper(k, [[s * 0.05, y0 + 0.265, 0.3], [s * 0.13, y0 + 0.285, 0.29], [s * 0.19, y0 + 0.34, 0.31], [s * 0.2, y0 + 0.4, 0.33]], (t) => 0.021 * (1 - t * 0.8), horn, { parent: g, seg: 8, sides: 6 })
      k.ball(0.03, hide, s * 0.088, y0 + 0.245, 0.265, { parent: g, scale: [1.6, 0.5, 0.9], seg: 6 })
      if (standing)
        for (const z of [0.15, -0.15]) {
          k.cyl(0.03, 0.025, y0 + 0.08, hide, s * 0.085, 0.03, z, { parent: g, seg: 7 })
          k.cyl(0.027, 0.03, 0.04, dark, s * 0.085, 0, z, { parent: g, seg: 7 })
        }
      else {
        // передние ноги подогнуты — колени вперёд; задние — под брюхом
        k.ball(0.042, hide, s * 0.1, 0.045, 0.2, { parent: g, scale: [0.8, 0.75, 1.7], seg: 7 })
        k.ball(0.022, dark, s * 0.1, 0.03, 0.28, { parent: g, seg: 5 })
        k.ball(0.05, hide, s * 0.135, 0.06, -0.14, { parent: g, scale: [0.8, 0.85, 1.4], seg: 7 })
      }
    }
    taper(k, [[0, y0 + 0.2, -0.25], [0.02, y0 + 0.12, -0.31], [0.03, y0 + 0.03, -0.33]], 0.011, hide, { parent: g, seg: 6, sides: 4 })
    k.ball(0.022, dark, 0.03, y0 + 0.025, -0.335, { parent: g, scale: [1, 1.6, 1], seg: 6 })
  }
}

/** Жирная свинья. */
function pigBuild(g: THREE.Group, k: Kit): void {
  const skin = k.mat('#e2a898', { rough: 0.75 })
  const snout = k.mat('#c98278', { rough: 0.7 })
  k.ball(0.17, skin, 0, 0.2, 0, { parent: g, scale: [1.0, 0.95, 1.5], seg: 10 })
  k.ball(0.1, skin, 0, 0.22, 0.24, { parent: g, scale: [1, 0.95, 0.95], seg: 8 })
  k.cyl(0.042, 0.048, 0.06, snout, 0, 0.2, 0.31, { parent: g, rx: 90, seg: 8 })
  for (const s of [-1, 1]) {
    k.cyl(0.0, 0.03, 0.07, skin, s * 0.055, 0.29, 0.22, { parent: g, rz: s * -30, rx: 30, seg: 4 })
    for (const z of [0.14, -0.14]) k.cyl(0.03, 0.028, 0.09, skin, s * 0.09, 0, z, { parent: g, seg: 6 })
  }
  const tail = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.007, 4, 8, Math.PI * 1.6), skin)
  tail.position.set(0, 0.26, -0.26)
  tail.rotation.y = Math.PI / 2
  g.add(tail)
}

/** Рыба вдоль +Z: осётр (рыло, жучки по спине), налим (усик, пятнистый), чехонь (узкая, серебряная). */
function fishBuild(kind: 'sturgeon' | 'burbot' | 'chekhon') {
  return (g: THREE.Group, k: Kit) => fishParts(k, g, kind)
}
function fishParts(k: Kit, g: THREE.Object3D, kind: 'sturgeon' | 'burbot' | 'chekhon'): void {
  const L = kind === 'sturgeon' ? 0.62 : kind === 'burbot' ? 0.46 : 0.32
  const color = kind === 'sturgeon' ? '#5e5c52' : kind === 'burbot' ? '#5a5034' : '#c4cac6'
  const body = k.mat(color, { rough: kind === 'chekhon' ? 0.25 : 0.6, metal: kind === 'chekhon' ? 0.5 : 0 })
  const R = kind === 'sturgeon' ? 0.055 : kind === 'burbot' ? 0.045 : 0.032
  const pts: V3[] = []
  for (let i = 0; i <= 6; i++) pts.push([0, 0, L / 2 - (i / 6) * L])
  const f = (t: number) => (kind === 'sturgeon' ? (t < 0.12 ? 0.25 + t * 5 : t < 0.5 ? 1 : 1 - (t - 0.5) * 1.75) : t < 0.2 ? 0.45 + t * 2.75 : 1 - (t - 0.2) * 1.15) * R
  const m = taper(k, pts, f, body, { parent: g, seg: 10, sides: 7 })
  m.scale.set(kind === 'chekhon' ? 0.55 : 0.85, 1, 1)
  // хвост
  const tail = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(R * 1.6, kind === 'sturgeon' ? R * 2.6 : R * 1.8), new THREE.Vector2(0, R * 0.4), new THREE.Vector2(-R * 1.6, kind === 'sturgeon' ? R * 1.4 : R * 1.8)])), body)
  tail.material = k.mat(color, { rough: kind === 'chekhon' ? 0.25 : 0.6, metal: kind === 'chekhon' ? 0.5 : 0, side: THREE.DoubleSide })
  tail.rotation.set(0, Math.PI / 2, Math.PI / 2)
  tail.position.set(0, 0, -L / 2 - R * 0.2)
  g.add(tail)
  if (kind === 'sturgeon') for (let i = 0; i < 5; i++) k.box(0.014, 0.02, 0.03, body, 0, R * 0.85, L * 0.32 - i * 0.1, { parent: g, cast: false })
  if (kind === 'burbot') k.cyl(0.003, 0.003, 0.05, body, 0, -R * 0.4, L / 2 - 0.01, { parent: g, rx: 120, seg: 3, cast: false })
}

/** Бутылки: вина (тёмное стекло), водки (казёнка с красным сургучом), наливки (пузатые, тёмно-красные). */
function bottleBuild(kind: 'wine' | 'vodka' | 'liqueur' | 'narzan' | 'lemonade') {
  return (g: THREE.Group, k: Kit) => {
    const glass =
      kind === 'wine' ? k.mat('#20362a', { rough: 0.14, metal: 0.25 }) : kind === 'vodka' ? k.mat('#cfd8d4', { rough: 0.06, metal: 0.35 }) : kind === 'liqueur' ? k.mat('#5a1626', { rough: 0.1, metal: 0.25 }) : kind === 'narzan' ? k.mat('#7a9a8a', { rough: 0.1, metal: 0.3 }) : k.mat('#d8d0a0', { rough: 0.08, metal: 0.3 })
    const label = k.mat('#ebe3cc', { rough: 0.85 })
    const cap = kind === 'vodka' ? k.mat(RED, { rough: 0.5 }) : kind === 'lemonade' ? k.mat('#9a9a96', { rough: 0.3, metal: 0.7 }) : k.mat('#4a1418', { rough: 0.5 })
    if (kind === 'liqueur') {
      g.add(new THREE.Mesh(new THREE.LatheGeometry([[0.001, 0], [0.16, 0.02], [0.2, 0.18], [0.17, 0.36], [0.06, 0.46], [0.045, 0.6], [0.05, 0.62]].map(([r, h]) => new THREE.Vector2(r, h)), 12), glass))
      k.cyl(0.045, 0.045, 0.06, cap, 0, 0.6, 0, { parent: g, seg: 8 })
      k.cyl(0.191, 0.191, 0.1, label, 0, 0.14, 0, { parent: g, seg: 12 })
      return
    }
    const H = kind === 'wine' ? 1 : kind === 'vodka' ? 0.92 : 0.7
    const R = kind === 'wine' ? 0.11 : kind === 'vodka' ? 0.12 : 0.09
    const sh = kind === 'vodka' ? 0.62 : 0.56
    g.add(new THREE.Mesh(new THREE.LatheGeometry([[0.001, 0], [R, 0.01], [R, H * sh], [R * (kind === 'vodka' ? 0.9 : 0.55), H * (sh + 0.08)], [R * 0.34, H * (sh + 0.16)], [R * 0.32, H * 0.94], [R * 0.36, H * 0.96]].map(([r, h]) => new THREE.Vector2(r, h)), 12), glass))
    k.cyl(R * 0.4, R * 0.4, H * 0.08, cap, 0, H * 0.93, 0, { parent: g, seg: 8 })
    k.cyl(R + 0.003, R + 0.003, H * 0.18, label, 0, H * 0.2, 0, { parent: g, seg: 12 })
    for (const c of g.children) if (c instanceof THREE.Mesh) c.castShadow = true
  }
}

/** Сифон в проволочной сетке: стекло, хромированная головка с рычажком и носиком. */
function siphon(k: Kit, parent: THREE.Object3D, x: number, z: number): THREE.Group {
  const g = k.group(x, 0, z, { parent })
  const glass = k.mat('#b8c8c4', { rough: 0.05, metal: 0.4 })
  const chrome = k.mat('#c8c8c4', { rough: 0.2, metal: 0.9 })
  k.cyl(0.1, 0.1, 0.46, glass, 0, 0, 0, { parent: g, seg: 12 })
  k.cyl(0.05, 0.08, 0.1, chrome, 0, 0.46, 0, { parent: g, seg: 10 })
  k.cyl(0.03, 0.03, 0.12, chrome, 0, 0.55, 0, { parent: g, seg: 8 })
  k.box(0.03, 0.025, 0.16, chrome, 0, 0.6, 0.06, { parent: g, rx: -14 })
  k.cyl(0.012, 0.016, 0.14, chrome, 0, 0.56, 0.06, { parent: g, rx: 70, seg: 6 })
  const wm = new THREE.MeshStandardMaterial({ map: meshTex(), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.5, metalness: 0.6, color: 0xffffff })
  const net = new THREE.Mesh(new THREE.CylinderGeometry(0.112, 0.112, 0.44, 14, 1, true), wm)
  net.position.y = 0.23
  ;(wm.map as THREE.Texture).wrapS = (wm.map as THREE.Texture).wrapT = THREE.RepeatWrapping
  ;(wm.map as THREE.Texture).repeat.set(3, 2)
  g.add(net)
  return g
}

/** Буханка-«кирпичик» и круглый каравай — образцы для пирамид и «вавилонов». */
function loafBuild(g: THREE.Group, k: Kit): void {
  const crust = k.mat('#9c6430', { rough: 0.8 })
  const top = k.mat('#7a4a22', { rough: 0.75 })
  k.box(0.72, 0.26, 0.34, crust, 0, 0, 0, { parent: g })
  const t = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.72, 10, 1, false, 0, Math.PI), top)
  t.rotation.z = Math.PI / 2
  t.position.y = 0.26
  t.scale.set(0.8, 1, 1)
  t.castShadow = true
  g.add(t)
}
function roundBuild(g: THREE.Group, k: Kit): void {
  const crust = k.mat('#a86a30', { rough: 0.8 })
  k.ball(0.3, crust, 0, 0.14, 0, { parent: g, scale: [1, 0.55, 1], seg: 10 })
  for (const a of [-0.1, 0, 0.1]) k.box(0.42, 0.012, 0.025, k.mat('#d8a868', { rough: 0.9 }), a, 0.3, a * 2, { parent: g, ry: 30, cast: false })
}

/** Ленточка реки по точкам (плоская, лежит на бумаге). */
function ribbon(parent: THREE.Object3D, pts: [number, number][], width: number, mat: THREE.Material, y: number): THREE.Mesh {
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)))
  const n = pts.length * 12
  const pos: number[] = []
  const idx: number[] = []
  const P = new THREE.Vector3()
  const T = new THREE.Vector3()
  for (let i = 0; i <= n; i++) {
    const t = i / n
    curve.getPointAt(t, P)
    curve.getTangentAt(t, T)
    const nx = -T.z
    const nz = T.x
    const w = width * (0.75 + 0.25 * Math.sin(t * 13))
    pos.push(P.x + nx * w * 0.5, y, P.z + nz * w * 0.5, P.x - nx * w * 0.5, y, P.z - nz * w * 0.5)
    if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  // нормали — вверх
  const nor = g.attributes.normal
  for (let i = 0; i < nor.count; i++) nor.setXYZ(i, 0, 1, 0)
  const mesh = new THREE.Mesh(g, mat)
  mesh.receiveShadow = true
  parent.add(mesh)
  return mesh
}

/** Птица: гусь, утка, индейка — тело, шея, голова, крылья на шарнирах. Летит вдоль +Z. */
function bird(k: Kit, parent: THREE.Object3D, kind: 'goose' | 'duck' | 'turkey'): { g: THREE.Group; wl: THREE.Object3D; wr: THREE.Object3D } {
  const g = k.group(0, 0, 0, { parent })
  const sc = kind === 'goose' ? 1 : kind === 'duck' ? 0.7 : 1.1
  const body = k.mat(kind === 'goose' ? '#dcd8cc' : kind === 'duck' ? '#8a7a5c' : '#3a2c24', { rough: 0.9 })
  const head = k.mat(kind === 'duck' ? '#2a3a2e' : kind === 'turkey' ? RED : '#dcd8cc', { rough: 0.8 })
  const beak = k.mat(kind === 'goose' ? '#d8822a' : kind === 'duck' ? '#c8a038' : '#8a7a6a', { rough: 0.5 })
  const wingM = k.mat(kind === 'goose' ? '#d0ccc0' : kind === 'duck' ? '#7a6a4e' : '#2e241e', { rough: 0.9, side: THREE.DoubleSide })
  k.ball(0.16 * sc, body, 0, 0, 0, { parent: g, scale: [0.75, 0.7, 1.5], seg: 10, cast: false })
  if (kind === 'turkey') {
    // хвост веером
    for (let i = -3; i <= 3; i++) k.box(0.05, 0.02, 0.32, k.mat(i % 2 ? '#2a201a' : '#6a5440', { rough: 0.9 }), 0, 0.02, -0.28, { parent: k.group(0, 0, -0.1, { parent: g, ry: i * 14 }), cast: false })
    k.ball(0.05, head, 0, 0.1, 0.26, { parent: g, seg: 7, cast: false })
    k.ball(0.022, head, 0, 0.05, 0.3, { parent: g, scale: [0.8, 1.8, 0.8], seg: 5, cast: false })
  } else {
    const len = kind === 'goose' ? 0.24 : 0.12
    k.cyl(0.03 * sc, 0.045 * sc, len, body, 0, 0.04, 0.18 * sc, { parent: g, rx: 70, seg: 6, cast: false })
    k.ball(0.045 * sc, head, 0, 0.04 + Math.cos(70 * D2R) * len + 0.02, 0.18 * sc + Math.sin(70 * D2R) * len, { parent: g, seg: 7, cast: false })
    k.box(0.03 * sc, 0.016, 0.07 * sc, beak, 0, 0.04 + Math.cos(70 * D2R) * len + 0.01, 0.18 * sc + Math.sin(70 * D2R) * len + 0.05 * sc, { parent: g, cast: false })
    if (kind === 'duck') k.cyl(0.03, 0.03, 0.012, k.mat('#efe8d8'), 0, 0.06, 0.2, { parent: g, rx: 70, seg: 8, cast: false })
  }
  const wing = (s: number) => {
    const w = k.group(s * 0.08 * sc, 0.06 * sc, 0.02, { parent: g })
    const span = (kind === 'turkey' ? 0.34 : kind === 'goose' ? 0.5 : 0.32) * sc
    const shape = new THREE.Shape([new THREE.Vector2(0, 0.08), new THREE.Vector2(span, 0.04), new THREE.Vector2(span * 0.9, -0.08), new THREE.Vector2(0, -0.12)])
    const m = new THREE.Mesh(new THREE.ShapeGeometry(shape), wingM)
    m.rotation.x = -Math.PI / 2
    m.scale.x = s
    w.add(m)
    return w
  }
  return { g, wl: wing(1), wr: wing(-1) }
}

function feast(k: Kit): Feast {
  const group = k.group(0, 0, 0)
  const still = k.group(0, 0, 0, { parent: group })
  frame(k, group, FT.x0, FT.x1, FT.z0, FT.z1, FT.cols, [FT.head])
  // заголовки граф — слова романа
  printed(k, group, 'h-bulls', 'БЫКИ · СВИНЬИ', (FT.x0 + FT.cols[0]) / 2, (FT.z0 + FT.head) / 2, 4.4)
  printed(k, group, 'h-ind', 'СРЕДНИЙ ГРАЖДАНИН', 0, (FT.z0 + FT.head) / 2, 8.6)
  printed(k, group, 'h-fish', 'ОСЕТРЫ · НАЛИМЫ · ЧЕХОНЬ', (FT.cols[1] + FT.x1) / 2, (FT.z0 + FT.head) / 2, 4.6)
  printed(k, group, 'h-kur', 'КУРЫ · КРОЛИКИ', 0, FT.z1 - 0.7, 3.8, { color: '#3a3028' })
  printed(k, group, 'h-ptica', 'ГУСИ · УТКИ · ИНДЕЙКИ', (FT.cols[1] + FT.x1) / 2, FT.z1 - 0.5, 3.8, { color: '#3a3028' })

  // ── столик с белой скатертью ──
  const wood = k.mat('#5a3a22', { rough: 0.5 })
  const cloth = k.mat('#f2eee4', { rough: 0.9 })
  const red = k.mat(RED, { rough: 0.7 })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.cyl(0.022, 0.018, TB.h - 0.03, wood, TB.x + sx * (TB.w / 2 - 0.07), 0, TB.z + sz * (TB.d / 2 - 0.07), { parent: still, seg: 8 })
  k.box(TB.w, 0.03, TB.d, wood, TB.x, TB.h - 0.03, TB.z, { parent: still })
  k.box(TB.w + 0.08, 0.008, TB.d + 0.08, cloth, TB.x, TB.h, TB.z, { parent: still })
  const skirt = 0.17
  k.box(TB.w + 0.08, skirt, 0.008, cloth, TB.x, TB.h - skirt + 0.006, TB.z + TB.d / 2 + 0.04, { parent: still })
  k.box(TB.w + 0.08, skirt, 0.008, cloth, TB.x, TB.h - skirt + 0.006, TB.z - TB.d / 2 - 0.04, { parent: still })
  for (const s of [-1, 1]) k.box(0.008, skirt, TB.d + 0.06, cloth, TB.x + s * (TB.w / 2 + 0.04), TB.h - skirt + 0.006, TB.z, { parent: still })
  // красная кайма по краю скатерти
  k.box(TB.w + 0.084, 0.022, 0.006, red, TB.x, TB.h - skirt + 0.04, TB.z + TB.d / 2 + 0.045, { parent: still, cast: false })
  for (const s of [-1, 1]) k.box(0.006, 0.022, TB.d + 0.064, red, TB.x + s * (TB.w / 2 + 0.045), TB.h - skirt + 0.04, TB.z, { parent: still, cast: false })

  // ── снедь: супница, жаркое, водка с закуской, хлеб ──
  const china = k.mat('#f4f2ea', { rough: 0.25 })
  const Y = TB.h + 0.008
  // супница
  k.lathe([[0.001, 0], [0.06, 0], [0.1, 0.03], [0.115, 0.09], [0.1, 0.13], [0.105, 0.135]], china, TB.x - 0.25, Y, TB.z - 0.08, { parent: still })
  k.ball(0.1, china, TB.x - 0.25, Y + 0.13, TB.z - 0.08, { parent: still, scale: [1, 0.4, 1], seg: 12 })
  k.ball(0.018, china, TB.x - 0.25, Y + 0.175, TB.z - 0.08, { parent: still, seg: 6 })
  // блюдо с жарким: тарелка, жареная птица, картофель
  k.cyl(0.13, 0.11, 0.018, china, TB.x + 0.02, Y, TB.z + 0.06, { parent: still, seg: 18 })
  const roast = k.mat('#8a5428', { rough: 0.45 })
  k.ball(0.075, roast, TB.x + 0.02, Y + 0.06, TB.z + 0.06, { parent: still, scale: [1.2, 0.75, 0.9], seg: 12 })
  for (const s of [-1, 1]) k.ball(0.03, roast, TB.x + 0.02 + s * 0.07, Y + 0.05, TB.z + 0.1, { parent: still, scale: [1, 0.8, 1.5], seg: 7 })
  for (let i = 0; i < 6; i++) k.ball(0.022, k.mat('#d8b468', { rough: 0.6 }), TB.x + 0.02 + Math.cos(i * 1.05) * 0.1, Y + 0.03, TB.z + 0.06 + Math.sin(i * 1.05) * 0.08, { parent: still, seg: 6 })
  // водка, рюмка, закуска: огурец и селёдка с луком, чёрный хлеб
  const vodka = k.group(TB.x + 0.3, Y, TB.z - 0.14, { parent: group })
  bottleBuild('vodka')(vodka, k)
  vodka.scale.setScalar(0.3)
  const glassM = k.mat('#d8e2de', { rough: 0.04, metal: 0.4 })
  k.lathe([[0.001, 0], [0.02, 0], [0.006, 0.006], [0.005, 0.04], [0.022, 0.05], [0.026, 0.09]], glassM, TB.x + 0.22, Y, TB.z + 0.12, { parent: group, cast: false })
  k.cyl(0.08, 0.07, 0.014, china, TB.x + 0.3, Y, TB.z + 0.12, { parent: still, seg: 14 })
  const cuke = k.mat('#4a6a2c', { rough: 0.6 })
  k.ball(0.022, cuke, TB.x + 0.28, Y + 0.025, TB.z + 0.11, { parent: still, scale: [2.4, 1, 1], seg: 8 })
  const herring = k.mat('#9aa0a0', { rough: 0.3, metal: 0.4 })
  k.ball(0.018, herring, TB.x + 0.33, Y + 0.022, TB.z + 0.14, { parent: still, scale: [3, 0.7, 1], seg: 8 })
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.003, 4, 10), k.mat('#ece8dc', { rough: 0.6 }))
    ring.rotation.x = -Math.PI / 2
    ring.position.set(TB.x + 0.31 + i * 0.016, Y + 0.035, TB.z + 0.14)
    still.add(ring)
  }
  for (let i = 0; i < 3; i++) k.box(0.07, 0.014, 0.05, k.mat('#3a2a1e', { rough: 0.9 }), TB.x - 0.04 + i * 0.012, Y + i * 0.014, TB.z - 0.17, { parent: still, ry: i * 12 })
  k.box(0.035, 0.04, 0.035, china, TB.x + 0.14, Y, TB.z - 0.2, { parent: still })
  // пар над супницей и жарким
  const steam: Feast['steam'] = []
  for (let i = 0; i < 7; i++) {
    const src = i % 2 ? { x: TB.x - 0.25, z: TB.z - 0.08, y: Y + 0.2 } : { x: TB.x + 0.02, z: TB.z + 0.06, y: Y + 0.1 }
    const s = k.puff('#ffffff', 0.08, src.x, src.y, src.z, 0.2, group)
    steam.push({ s, ...src, ph: i / 7 })
  }

  // ── стул и индивид ──
  const vg = viennaGeo()
  const chairM = k.mat('#4e301a', { rough: 0.45 })
  const ch = new THREE.Mesh(vg.wood, chairM)
  ch.position.set(TB.x, 0, SEAT_Z - 0.02)
  ch.castShadow = true
  group.add(ch)
  const individ = doll(k, INDIVID, TB.x, SEAT_Z, { sit: true, seat: 0.46, armL: [36, 10, 62, 20], armR: [42, -10, 70, -20], head: [0, 8, 0] }, { parent: group })
  const s = INDIVID.h / 1.75
  // салфетка: треугольником за воротник
  const napkin = k.extrude([[-0.1, 0], [0.1, 0], [0, -0.19]], 0.004, cloth, 0, 0.43 * s, 0.168, { parent: individ.torso, cast: false })
  // вилка — в правой, нож — в левой
  const fork = k.group(0, -0.07 * s, 0.03, { parent: individ.armR.c })
  const steel = k.mat('#c8c8c4', { rough: 0.25, metal: 0.85 })
  k.box(0.008, 0.008, 0.16, steel, 0, 0, 0.06, { parent: fork, cast: false })
  for (const dx of [-0.006, 0, 0.006]) k.box(0.002, 0.002, 0.04, steel, dx, 0, 0.16, { parent: fork, cast: false })
  const knife = k.group(0, -0.07 * s, 0.03, { parent: individ.armL.c })
  k.box(0.006, 0.014, 0.18, steel, 0, 0, 0.07, { parent: knife, cast: false })

  // ── маски: «Гаргантюа, король дипсодов? Силач Фосс? Легендарный солдат Яшка Красная Рубашка? Лукулл?» ──
  const props: Record<string, THREE.Object3D> = {}
  const gold = k.mat('#d8a83a', { rough: 0.25, metal: 0.9 })
  const crown = k.group(0, 0.13 * s, 0, { parent: individ.head })
  k.cyl(0.1, 0.095, 0.07, gold, 0, 0, 0, { parent: crown, seg: 16 })
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    k.cyl(0, 0.022, 0.07, gold, Math.sin(a) * 0.095, 0.065, Math.cos(a) * 0.095, { parent: crown, seg: 4 })
    k.ball(0.011, red, Math.sin(a) * 0.1, 0.035, Math.cos(a) * 0.1, { parent: crown, seg: 5, cast: false })
  }
  k.ball(0.085, red, 0, 0.04, 0, { parent: crown, scale: [1, 0.7, 1], seg: 10 })
  props.garg = crown
  // штанга: гриф и два чугунных шара (ставится между кистей каждый кадр)
  const barbell = k.group(0, 0, 0, { parent: group })
  const iron = k.mat('#24221f', { rough: 0.4, metal: 0.6 })
  k.cyl(0.016, 0.016, 1.3, iron, 0, -0.65, 0, { parent: k.group(0, 0, 0, { parent: barbell, rz: 90 }) })
  for (const sx of [-1, 1]) k.ball(0.15, iron, sx * 0.62, 0, 0, { parent: barbell, seg: 14 })
  props.foss = barbell
  // фуражка солдата с красным околышем
  const cap = k.group(0, 0.085 * s, -0.004, { parent: individ.head })
  k.cyl(0.108, 0.104, 0.05, k.mat('#4e4e3a', { rough: 0.8 }), 0, 0, 0, { parent: cap, seg: 16 })
  k.cyl(0.11, 0.11, 0.03, red, 0, 0.005, 0, { parent: cap, seg: 16 })
  k.cyl(0.125, 0.11, 0.025, k.mat('#4e4e3a', { rough: 0.8 }), 0, 0.05, 0, { parent: cap, seg: 16 })
  k.box(0.12, 0.008, 0.07, k.mat('#1c1915', { rough: 0.4 }), 0, 0.005, 0.11, { parent: cap, rx: 12 })
  props.yashka = cap
  // лавровый венок
  const wreath = k.group(0, 0.07 * s, 0, { parent: individ.head })
  const laurel = k.mat('#4a6034', { rough: 0.7 })
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2
    if (Math.abs(Math.sin(a / 2)) < 0.12) continue
    k.ball(0.02, laurel, Math.sin(a) * 0.112, 0.01 + (i % 2) * 0.012, Math.cos(a) * 0.112, { parent: wreath, scale: [0.6, 0.45, 1.6], seg: 5, cast: false })
  }
  props.lucull = wreath
  // рубаха и тога — оболочки поверх точёного корпуса и рукавов
  const shellOf = (d: Doll, m: THREE.Material, sc: V3, arms = true): THREE.Object3D[] => {
    const out: THREE.Object3D[] = []
    const add = (holder: THREE.Object3D, s3: V3) => {
      const lod = holder.children.find((c) => c instanceof THREE.LOD) as THREE.LOD | undefined
      const src = lod?.levels[0]?.object as THREE.Mesh | undefined
      if (!src) return
      const sh = new THREE.Mesh(src.geometry, m)
      sh.scale.set(...s3)
      sh.castShadow = true
      holder.add(sh)
      out.push(sh)
    }
    add(d.torso, sc)
    if (arms) for (const a of [d.armL.a, d.armR.a, d.armL.b, d.armR.b]) add(a, [1.22, 1.0, 1.22])
    return out
  }
  const shells: Record<string, THREE.Object3D[]> = {
    yashka: shellOf(individ, k.mat(RED, { rough: 0.85 }), [1.07, 1.02, 1.1]),
    lucull: shellOf(individ, k.mat('#f0ece0', { rough: 0.9 }), [1.1, 1.03, 1.14], false),
  }
  // тога: пурпурная кайма наискось через плечо
  const sash = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.022, 5, 24), k.mat('#5a1e4a', { rough: 0.8 }))
  sash.position.set(0, 0.28 * s, 0)
  sash.rotation.set(Math.PI / 2, 0.75, 0)
  sash.scale.set(1, 0.82, 1)
  individ.torso.add(sash)
  shells.lucull.push(sash)
  for (const list of Object.values(shells)) for (const o of list) o.visible = false
  for (const p of Object.values(props)) p.visible = false

  // ── куры: на плечах, на руках и на голове ──
  const hens: Feast['hens'] = []
  const v = new THREE.Vector3()
  const L = individ
  const anchor = (bone: THREE.Object3D, local: V3, up: number) => () => {
    v.set(...local)
    bone.localToWorld(v)
    v.y += up
    return v
  }
  const henSpots: [THREE.Object3D, V3, number, string, number][] = [
    [L.torso, [0.11 * s, 0.5 * s, 0.0], 0.0, '#e8e2d4', 20],
    [L.torso, [-0.11 * s, 0.5 * s, -0.01], 0.0, '#9a6a3a', -30],
    [L.armL.b, [0, -0.12 * s, 0], 0.035, '#c08a50', 50],
    [L.armR.b, [0, -0.1 * s, 0], 0.035, '#ece6d8', -60],
    [L.head, [0, 0.135 * s, 0], 0.0, '#b8743c', 10],
  ]
  for (const [bone, local, up, color, yaw] of henSpots) {
    const h = hen(k, group, color)
    hens.push({ g: h.g, head: h.head, at: anchor(bone, local, up), yaw, ph: hens.length * 1.7 })
  }

  // ── два кролика под столом ──
  const rabbits = [rabbit(k, group, '#8a8478', TB.x - 0.2, TB.z - 0.05, 30), rabbit(k, group, '#ece8dc', TB.x + 0.2, TB.z + 0.08, -25)]

  // ── стада миниатюрных быков ──
  const bulls: [string, string, boolean, Place[]][] = [
    ['#7a4628', '#e8dcc8', false, []],
    ['#2e2620', '#3a302a', false, []],
    ['#7a4628', '#e8dcc8', true, []],
    ['#a87444', '#a87444', true, []],
  ]
  const herd = (cx: number, cz: number, n: number, r: number, seed: number) => {
    for (let i = 0; i < n; i++) {
      const a = seed + i * 2.399
      const rr = r * Math.sqrt((i + 0.5) / n)
      const kind = (i + Math.floor(seed * 3)) % 7 === 0 ? 2 : (i + Math.floor(seed * 3)) % 7 === 3 ? 3 : (i + Math.floor(seed)) % 2
      bulls[kind][3].push({ x: cx + Math.cos(a) * rr, z: cz + Math.sin(a) * rr, turn: (a * 57) % 360, s: 1.45 + ((i * 37) % 10) / 40 })
    }
  }
  herd(-7.4, -5.8, 8, 2.4, 0.3)
  herd(-7.3, 0.6, 4, 1.4, 2.1)
  herd(-2.9, 2.5, 3, 0.9, 4.4)
  herd(3.2, -6.0, 6, 1.9, 1.2)
  herd(-3.0, -4.6, 3, 1.0, 3.3)
  herd(2.8, 2.8, 2, 0.6, 5.5)
  bulls.forEach(([color, face, standing, places], i) => stamp(k, `st-bull-${i}`, bullBuild(color, face, standing), places, group))

  // ── свиньи сбились в угол таблицы ──
  const pigs: Place[] = []
  for (let i = 0; i < 10; i++) {
    const row = Math.floor(i / 4)
    const col = i % 4
    pigs.push({ x: FT.x0 + 0.38 + col * 0.36 + row * 0.12, z: FT.z1 - 0.38 - row * 0.44 - col * 0.06, turn: 200 + ((i * 47) % 70), s: 1 + (i % 3) * 0.06 })
  }
  stamp(k, 'st-pig', pigBuild, pigs, group)

  // ── статистический бассейн ──
  const pool = k.group(0, 0, 0, { parent: group })
  const tile = k.tex(tileTex(), [0.5, 0.5], { rough: 0.35 })
  const coping = k.mat('#e4dfd0', { rough: 0.6 })
  const PW = PL.x1 - PL.x0
  const PD = PL.z1 - PL.z0
  const PX = (PL.x0 + PL.x1) / 2
  const PZ = (PL.z0 + PL.z1) / 2
  k.box(PW, 0.04, PD, tile, PX, 0, PZ, { parent: pool })
  for (const s2 of [-1, 1]) {
    k.box(PW + 0.24, PL.h, 0.12, tile, PX, 0, PZ + s2 * (PD / 2 + 0.06), { parent: pool })
    k.box(0.12, PL.h, PD, tile, PX + s2 * (PW / 2 + 0.06), 0, PZ, { parent: pool })
    k.box(PW + 0.36, 0.05, 0.2, coping, PX, PL.h, PZ + s2 * (PD / 2 + 0.06), { parent: pool })
    k.box(0.2, 0.049, PD, coping, PX + s2 * (PW / 2 + 0.06), PL.h, PZ, { parent: pool })
  }
  // мерная рейка — бассейн статистический
  const gauge = canvasTex('st-gauge', 64, 512, (ctx, w, h) => {
    ctx.fillStyle = '#f0ece0'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = INK
    ctx.font = `700 22px ${SANS}`
    ctx.textAlign = 'right'
    for (let i = 0; i <= 10; i++) {
      const y = h - 20 - i * 46
      ctx.fillRect(0, y, i % 5 === 0 ? 30 : 18, 3)
      ctx.fillText(String(i * 10), w - 4, y + 8)
    }
    ctx.fillStyle = RED
    ctx.fillRect(0, h - 20 - 7.6 * 46, w, 4)
  })
  k.box(0.08, 1.3, 0.08, coping, PL.x0 + 0.1, 0, PL.z0 - 0.05, { parent: pool })
  k.plane(0.07, 1.2, k.mat('#ffffff', { map: gauge, rough: 0.6 }), PL.x0 + 0.1, 0.7, PL.z0 - 0.007, { parent: pool })
  k.bake(pool)
  // табличка на борту
  const plaque = canvasTex('st-plaque', 512, 96, (ctx, w, h) => {
    ctx.fillStyle = '#ece6d4'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 5
    ctx.strokeRect(6, 6, w - 12, h - 12)
    ctx.fillStyle = INK
    let fs = 46
    ctx.font = `700 ${fs}px ${SANS}`
    while (ctx.measureText('ОСЕТРЫ · НАЛИМЫ · ЧЕХОНЬ').width > w - 40 && fs > 16) ctx.font = `700 ${(fs -= 2)}px ${SANS}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('ОСЕТРЫ · НАЛИМЫ · ЧЕХОНЬ', w / 2, h / 2 + 2)
  })
  k.plane(1.8, 0.34, k.mat('#ffffff', { map: plaque, rough: 0.6 }), PX, PL.h * 0.52, PL.z1 + 0.125, { parent: group })
  const water = waterTex().clone()
  water.wrapS = water.wrapT = THREE.RepeatWrapping
  water.repeat.set(2, 2)
  water.needsUpdate = true
  const wm = k.mat('#ffffff', { map: water, transparent: true, opacity: 0.74, rough: 0.08, metal: 0.25 })
  k.plane(PW, PD, wm, PX, PL.h - 0.07, PZ, { parent: group, rx: -90 })
  // «бесчисленные осетры, налимы и рыба чехонь» — под водой, копиями
  const fishPlaces: Record<string, Place[]> = { sturgeon: [], burbot: [], chekhon: [] }
  let fi = 0
  for (const kind of ['sturgeon', 'burbot', 'chekhon'] as const)
    for (let i = 0; i < (kind === 'chekhon' ? 16 : 11); i++, fi++) {
      const a = fi * 2.399
      fishPlaces[kind].push({ x: PX + Math.cos(a) * (PW / 2 - 0.4) * ((fi * 0.37) % 1), z: PZ + Math.sin(a * 1.3) * (PD / 2 - 0.35), y: 0.1 + ((fi * 0.61) % 1) * 0.28, turn: (fi * 77) % 360 })
    }
  for (const kind of ['sturgeon', 'burbot', 'chekhon'] as const) stamp(k, 'st-fish-' + kind, fishBuild(kind), fishPlaces[kind], group, { cast: false })
  const jumpers: Feast['jumpers'] = []
  ;(['sturgeon', 'chekhon', 'burbot', 'sturgeon', 'chekhon'] as const).forEach((kind, i) => {
    const g = k.group(0, 0, 0, { parent: group })
    fishParts(k, g, kind)
    g.rotation.order = 'YXZ'
    jumpers.push({ g, x: PX - 1.2 + i * 0.6, z: PZ - 0.8 + ((i * 0.53) % 1) * 1.6, ph: i * 0.37, per: 2.6 + i * 0.45, dir: i % 2 ? 1 : -1 })
  })
  const splashes: THREE.Sprite[] = []
  for (let i = 0; i < jumpers.length * 2; i++) splashes.push(k.puff('#ffffff', 0.2, 0, PL.h, 0, 0, group))

  // ── в перистых облаках — гуси, утки, индейки ──
  for (let i = 0; i < 7; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cirrusTex(i % 3), transparent: true, opacity: 0.85, depthWrite: false, fog: false }))
    sp.position.set(-12 + i * 4.2, 8.5 + ((i * 1.7) % 3.4), -9 - ((i * 3.1) % 10))
    sp.scale.set(10 + (i % 3) * 3, 2.6, 1)
    group.add(sp)
  }
  const birds: Feast['birds'] = []
  ;(['goose', 'duck', 'turkey', 'goose', 'duck', 'turkey', 'goose', 'duck', 'turkey', 'goose'] as const).forEach((kind, i) => {
    const b = bird(k, group, kind)
    b.g.scale.setScalar(2.6)
    birds.push({ ...b, cx: -4.5 + (i % 4) * 3.0, cz: -7 - (i % 3) * 2.2, y: 6.2 + ((i * 0.83) % 2.4), r: 2.0 + (i % 3) * 0.9, w: (0.18 + (i % 4) * 0.03) * (i % 2 ? 1 : -1), ph: i * 0.9, flap: kind === 'turkey' ? 11 : kind === 'duck' ? 9 : 6 })
  })

  // ── горизонт: пирамиды и «вавилоны» из печеного хлеба ──
  const loaves: Place[] = []
  const pyramid = (cx: number, cz: number, n: number) => {
    for (let lv = 0; lv < n; lv++) {
      const m = n - lv
      for (let i = 0; i < m; i++)
        for (let j = 0; j < m * 2; j++) {
          const odd = lv % 2 === 1
          loaves.push({ x: cx + (odd ? (j - m + 0.5) * 0.4 : (i - (m - 1) / 2) * 0.8), z: cz + (odd ? (i - (m - 1) / 2) * 0.8 : (j - m + 0.5) * 0.4), y: lv * 0.42, turn: odd ? 90 : 0 })
        }
    }
  }
  for (const [x, z, n] of HZ.pyramids) pyramid(x, z, n)
  stamp(k, 'st-loaf', loafBuild, loaves, group)
  const rounds: Place[] = []
  const babel = (cx: number, cz: number) => {
    for (let t = 0; t < 7; t++) {
      const R = 2.0 - t * 0.28
      const n = Math.max(1, Math.floor((2 * Math.PI * R) / 0.56))
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + t * 0.4
        rounds.push({ x: cx + Math.cos(a) * R, z: cz + Math.sin(a) * R, y: t * 0.3, turn: (a * 180) / Math.PI })
      }
    }
  }
  for (const [x, z] of HZ.babels) babel(x, z)
  stamp(k, 'st-round', roundBuild, rounds, group)
  for (const [bxx, bzz] of HZ.babels) for (let t = 0; t < 7; t++) k.cyl(1.85 - t * 0.28, 1.85 - t * 0.28, 0.3, k.mat('#8a5a2a', { rough: 0.9 }), bxx, t * 0.3, bzz, { parent: still, seg: 18 })
  // на макушке «вавилона» — калач
  for (const [bxx, bzz] of HZ.babels) {
    const kalach = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.12, 8, 18), k.mat('#b07a3a', { rough: 0.7 }))
    kalach.rotation.x = -Math.PI / 2
    kalach.position.set(bxx, 2.2, bzz)
    kalach.castShadow = true
    still.add(kalach)
  }

  // ── небольшая крепость из варенья, молочная река ──
  const jam = k.mat('#9c1218', { rough: 0.1, metal: 0.05 })
  const berry = k.mat('#5a080c', { rough: 0.2 })
  const fort = k.group(HZ.fort[0], 0, HZ.fort[1], { parent: group })
  const FW = 2.8
  for (const sx of [-1, 1]) {
    k.box(FW, 0.7, 0.3, jam, 0, 0, (sx * FW) / 2, { parent: fort })
    k.box(0.3, 0.7, FW - 0.3, jam, (sx * FW) / 2, 0, 0, { parent: fort })
    for (let i = 0; i < 7; i++) {
      k.box(0.18, 0.16, 0.3, jam, -FW / 2 + 0.3 + i * 0.37, 0.7, (sx * FW) / 2, { parent: fort })
      k.box(0.3, 0.16, 0.18, jam, (sx * FW) / 2, 0.7, -FW / 2 + 0.3 + i * 0.37, { parent: fort })
    }
  }
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      k.cyl(0.42, 0.46, 1.25, jam, (sx * FW) / 2, 0, (sz * FW) / 2, { parent: fort, seg: 16 })
      k.cyl(0, 0.5, 0.6, jam, (sx * FW) / 2, 1.25, (sz * FW) / 2, { parent: fort, seg: 16 })
    }
  k.cyl(0.62, 0.66, 1.9, jam, 0, 0, 0, { parent: fort, seg: 18 })
  k.cyl(0, 0.72, 0.8, jam, 0, 1.9, 0, { parent: fort, seg: 18 })
  k.box(0.5, 0.5, 0.04, k.mat('#3a0608', { rough: 0.3 }), 0, 0, FW / 2 + 0.16, { parent: fort })
  for (let i = 0; i < 46; i++) {
    const a = i * 2.399
    const onTower = i % 3 === 0
    const x = onTower ? (Math.sign(Math.cos(a)) * FW) / 2 + Math.cos(a * 3) * 0.44 : Math.cos(a) * FW * 0.5
    const z = onTower ? (Math.sign(Math.sin(a)) * FW) / 2 + Math.sin(a * 3) * 0.44 : (i % 2 ? 1 : -1) * (FW / 2 + 0.15)
    k.ball(0.06, berry, x, 0.15 + ((i * 0.37) % 1) * 0.9, z, { parent: fort, seg: 6, cast: false })
  }
  // потёки варенья
  for (let i = 0; i < 10; i++) k.ball(0.045, jam, -FW / 2 + 0.2 + i * 0.27, 0.62 - (i % 3) * 0.12, FW / 2 + 0.15, { parent: fort, scale: [0.7, 2.2, 0.6], seg: 6, cast: false })
  k.bake(fort)
  // молоко — белое по бумаге: под ним тёмный «берег», чтобы река читалась
  const milk = k.mat('#fbf8f0', { rough: 0.16, metal: 0.04 })
  const bank = k.mat('#b4a684', { rough: 1 })
  for (const [r0, r1, m, y] of [
    [2.05, 3.2, bank, 0.008],
    [2.2, 3.02, milk, 0.014],
  ] as const) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 56), m)
    ring.rotation.x = -Math.PI / 2
    ring.position.set(HZ.fort[0], y, HZ.fort[1])
    ring.receiveShadow = true
    group.add(ring)
  }
  for (const path of HZ.rivers) {
    ribbon(group, path, 1.75, bank, 0.008)
    ribbon(group, path, 1.3, milk, 0.013)
  }

  // ── огурец, величиною в пизанскую башню ──
  const CH = 9.4
  const cuc = k.group(HZ.cucumber[0], 0, HZ.cucumber[1], { parent: group, rz: 5.5 })
  const rOf = (t: number) => Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(2 * t - 1), 5))) * (1 - 0.06 * Math.sin(t * 11))
  const t0 = 0.035
  const prof: [number, number][] = [[0.001, 0]]
  for (let i = 0; i <= 30; i++) {
    const t = t0 + (i / 30) * (1 - 2 * t0)
    prof.push([Math.max(0.001, rOf(t)), (t - t0) * CH])
  }
  prof.push([0.001, (1 - 2 * t0) * CH + 0.02])
  const cm = k.texN(cucumberTex(), 5, 3, { rough: 0.55 })
  k.lathe(prof, cm, 0, 0, 0, { parent: cuc })
  k.cyl(0.05, 0.09, 0.3, k.mat('#5a5a2a', { rough: 0.8 }), 0, (1 - 2 * t0) * CH - 0.02, 0, { parent: cuc, seg: 8 })
  const wart = k.mat('#2a4016', { rough: 0.6 })
  const warts = k.group(0, 0, 0, { parent: cuc })
  let ws = 11
  const wr = () => (ws = (ws * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 260; i++) {
    const t = t0 + 0.04 + wr() * (1 - 2 * t0 - 0.08)
    const a = wr() * Math.PI * 2
    const r = rOf(t)
    k.ball(0.07, wart, Math.cos(a) * r, (t - t0) * CH, Math.sin(a) * r, { parent: warts, scale: [1, 1.3, 1], seg: 5, cast: false })
  }
  k.bake(warts)

  // ── валы из соли и перцу; за ними пополуротно маршируют вина, водки и наливки ──
  const trace = HZ.rampart
  const salt = k.tex(grainTex('salt'), [0.8, 0.8], { rough: 0.95 })
  const pepper = k.tex(grainTex('pepper'), [0.8, 0.8], { rough: 0.9 })
  for (let i = 0; i < trace.length - 1; i++) {
    const [ax, az] = trace[i]
    const [bxx, bzz] = trace[i + 1]
    const len = Math.hypot(bxx - ax, bzz - az)
    const ang = Math.atan2(bxx - ax, bzz - az) / D2R
    k.extrude([[-0.62, 0], [0.62, 0], [0.18, 0.44], [-0.18, 0.44]], len, i % 2 ? pepper : salt, (ax + bxx) / 2, 0, (az + bzz) / 2, { parent: still, ry: ang }).geometry.translate(0, 0, len / 2)
  }
  // на стыках — курганчики-бастионы
  trace.forEach(([x, z], i) => k.cyl(0.08, 0.66, 0.5, i % 2 ? salt : pepper, x, 0, z, { parent: still, seg: 14 }))
  const marchers: Feast['marchers'] = []
  const company = (kind: 'wine' | 'vodka' | 'liqueur', x0: number, rows: number, cols: number) => {
    const base: Place[] = []
    const row: number[] = []
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        base.push({ x: x0 + c * 0.38, z: HZ.march - r * 0.42, turn: 0 })
        row.push(r)
      }
    marchers.push({ im: stamp(k, 'st-bottle-' + kind, bottleBuild(kind), base, group), base, row })
  }
  company('wine', HZ.companies[0], 4, 5)
  company('vodka', HZ.companies[1], 4, 5)
  company('liqueur', HZ.companies[2], 4, 4)
  // в арьергарде жалкой кучкой — нарзаны, лимонады, сифоны
  const stragglers: Feast['stragglers'] = []
  HZ.soda.forEach(([kind, x, z], i) => {
    let g: THREE.Group
    if (kind === 'siphon') g = siphon(k, group, x, z)
    else {
      g = k.group(x, 0, z, { parent: group })
      bottleBuild(kind as 'narzan' | 'lemonade')(g, k)
    }
    stragglers.push({ g, x, z, ph: i * 1.3, tilt: i === 6 ? 80 : (i % 3) * 5 })
  })
  k.bake(still)
  return { group, individ, props, hens, steam, shells, napkin, fork, barbell, rabbits, birds, jumpers, splashes, marchers, stragglers, water }
}

// ───────────── что знает статистика (census) ─────────────

interface Census {
  group: THREE.Group
  quest: THREE.Group
}

function census(k: Kit): Census {
  const group = k.group(0, 0, 0)
  const still = k.group(0, 0, 0, { parent: group })
  frame(k, group, ST.x0, ST.x1, ST.z0, ST.z1, [], [])
  // ── пашня: чернозем, суглинок, лёсс — монолит в разрезе ──
  const soil = k.group(-5.2, 0, -2.2, { parent: still })
  const layers: [string, number][] = [
    ['#c8b07c', 0.42],
    ['#8a5a34', 0.46],
    ['#2c221a', 0.5],
  ]
  let y = 0
  for (const [c, h] of layers) {
    k.box(1.5, h, 0.9, k.mat(c, { rough: 1 }), 0, y, 0, { parent: soil })
    y += h
  }
  // борозды и всходы
  for (let i = 0; i < 6; i++) k.box(1.46, 0.06, 0.07, k.mat('#2a2018', { rough: 1 }), 0, y, -0.38 + i * 0.15, { parent: soil })
  for (let i = 0; i < 40; i++) k.cyl(0, 0.008, 0.09 + (i % 3) * 0.02, k.mat('#5a7a34', { rough: 0.8 }), -0.66 + (i % 10) * 0.146, y + 0.05, -0.38 + Math.floor(i / 10) * 0.3, { parent: soil, seg: 3, cast: false })
  const labels = ['ЛЁСС', 'СУГЛИНОК', 'ЧЕРНОЗЕМ']
  let ly = 0
  layers.forEach(([, h], i) => {
    const t = canvasTex('st-soil-' + i, 256, 64, (ctx, w, hh) => {
      ctx.fillStyle = '#efe8d4'
      ctx.fillRect(0, 0, w, hh)
      ctx.fillStyle = INK
      ctx.font = `700 34px ${SANS}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(labels[i], w / 2, hh / 2 + 2)
    })
    k.plane(0.5, 0.125, k.mat('#ffffff', { map: t, rough: 0.7 }), -5.2 + 0.36, ly + h / 2, -2.2 + 0.456, { parent: group })
    ly += h
  })
  // ── аккуратные толстые книги загсов ──
  const books = k.group(5.0, 0, -2.6, { parent: group })
  const cover = k.mat('#3a2e24', { rough: 0.7 })
  const pagesM = k.mat('#e8dfc4', { rough: 0.9 })
  for (let i = 0; i < 6; i++) {
    const bxx = -1.2 + i * 0.36
    k.box(0.3, 1.25, 0.86, cover, bxx, 0, 0, { parent: books })
    // обрез — сзади, корешок — к зрителю
    k.box(0.26, 1.21, 0.02, pagesM, bxx, 0.02, -0.43, { parent: books, cast: false })
    k.plane(0.29, 1.16, k.mat('#ffffff', { map: spineTex(i), rough: 0.7 }), bxx, 0.625, 0.436, { parent: books })
  }
  // раскрытая книга на пюпитре
  const lect = k.group(1.0, 0, 0.5, { parent: books, ry: -20 })
  k.box(0.08, 0.8, 0.08, k.mat('#4a3424', { rough: 0.6 }), 0, 0, 0, { parent: lect })
  const top = k.group(0, 0.84, 0, { parent: lect, rx: 28 })
  k.box(0.9, 0.04, 0.6, k.mat('#4a3424', { rough: 0.6 }), 0, -0.04, 0, { parent: top })
  k.box(0.86, 0.04, 0.56, cover, 0, 0, 0, { parent: top })
  k.plane(0.84, 0.52, k.mat('#ffffff', { map: pagesTex(), rough: 0.85 }), 0, 0.045, 0, { parent: top, rx: -90 })
  k.cyl(0.005, 0.004, 0.2, k.mat('#2a2018'), 0.3, 0.05, 0.1, { parent: top, rz: 80, seg: 4, cast: false })
  // ── две таблицы с фигурками ──
  const charts = [
    chartTex('a', 'ИЗВЕСТНО, СКОЛЬКО В СТРАНЕ', [
      { label: 'ОХОТНИКОВ', icon: 'hunter', n: 7 },
      { label: 'БАЛЕРИН', icon: 'ballerina', n: 3 },
      { label: 'РЕВОЛЬВЕРНЫХ СТАНКОВ', icon: 'lathe', n: 5 },
      { label: 'СОБАК ВСЕХ ПОРОД', icon: 'dog', n: 10 },
      { label: 'ВЕЛОСИПЕДОВ', icon: 'bicycle', n: 6 },
      { label: 'ПАМЯТНИКОВ', icon: 'monument', n: 4 },
      { label: 'ДЕВУШЕК', icon: 'girl', n: 12 },
      { label: 'МАЯКОВ', icon: 'lighthouse', n: 2 },
      { label: 'ШВЕЙНЫХ МАШИНОК', icon: 'sewing', n: 8 },
    ]),
    chartTex('b', 'ОНА ИМЕЕТ ТОЧНЫЕ СВЕДЕНИЯ', [
      { label: 'ЗУБНЫЕ ВРАЧИ', icon: 'dentist', n: 3 },
      { label: 'КОЛБАСНЫЕ', icon: 'sausage', n: 6 },
      { label: 'ШПРИЦЫ', icon: 'syringe', n: 8 },
      { label: 'ДВОРНИКИ', icon: 'dvornik', n: 7 },
      { label: 'КИНОРЕЖИССЕРЫ', icon: 'director', n: 2 },
      { label: 'ПРОСТИТУТКИ', icon: 'street', n: 3 },
      { label: 'СОЛОМЕННЫЕ КРЫШИ', icon: 'hut', n: 11 },
      { label: 'ВДОВЫ', icon: 'widow', n: 6 },
      { label: 'ИЗВОЗЧИКИ', icon: 'cabby', n: 5 },
      { label: 'КОЛОКОЛА', icon: 'bell', n: 7 },
      { label: 'СТАТИСТИКИ', icon: 'statistician', n: 1 },
    ]),
  ]
  const frameM = k.mat('#3a2a1c', { rough: 0.6 })
  BOARDS.forEach((b, i) => {
    const g = k.group(b.x, 0, b.z, { parent: still })
    const W = 2.62
    const H = 1.96
    for (const sx of [-1, 1]) k.box(0.07, 2.62, 0.07, frameM, sx * (W / 2 - 0.1), 0, -0.05, { parent: g, rx: -4 })
    k.box(0.06, 2.3, 0.06, frameM, 0, 0, -0.62, { parent: g, rx: 13 })
    k.box(W + 0.08, H + 0.08, 0.04, frameM, 0, 0.56, 0, { parent: g })
    k.box(W + 0.1, 0.06, 0.12, frameM, 0, 0.5, 0.04, { parent: g })
    k.plane(W, H, k.mat('#ffffff', { map: charts[i], rough: 0.8 }), b.x, 0.56 + 0.04 + H / 2, b.z + 0.026, { parent: group })
  })
  // ── пустой стул — и над ним красный вопрос ──
  const pg = plainGeo()
  const chair = new THREE.Mesh(pg.wood, k.mat('#7a5634', { rough: 0.5 }))
  chair.position.set(QCHAIR.x, 0, QCHAIR.z)
  chair.rotation.y = 20 * D2R
  chair.castShadow = true
  group.add(chair)
  const quest = k.group(QCHAIR.x, 1.55, QCHAIR.z, { parent: group })
  const qm = k.mat(RED, { rough: 0.4, emissive: '#5a0c06', emissiveIntensity: 0.6 })
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.055, 10, 28, Math.PI * 1.35), qm)
  arc.rotation.z = -Math.PI * 0.35
  arc.position.y = 0.26
  arc.castShadow = true
  quest.add(arc)
  k.cyl(0.055, 0.055, 0.2, qm, 0, -0.05, 0, { parent: quest, seg: 12 })
  k.ball(0.07, qm, 0, -0.24, 0, { parent: quest, seg: 12 })
  k.bake(still)
  return { group, quest }
}

// ───────────── стол статистика: счёты, гроссбух ─────────────

interface Desk {
  group: THREE.Group
  stat: Doll
  /** Костяшки счётов по рядам: сетка и исходное x. */
  beads: { m: THREE.Mesh; x: number; row: number; i: number }[]
}

function desk(k: Kit): Desk {
  const group = k.group(DESK.x, 0, DESK.z, { ry: DESK.turn })
  const wood = k.mat('#5a3e26', { rough: 0.55 })
  const baize = k.mat('#3e5a3e', { rough: 0.95 })
  const still = k.group(0, 0, 0, { parent: group })
  k.box(1.2, 0.04, 0.66, wood, 0, 0.72, 0.42, { parent: still })
  k.box(1.14, 0.006, 0.6, baize, 0, 0.76, 0.42, { parent: still, cast: false })
  for (const sx of [-1, 1]) k.box(0.36, 0.72, 0.6, wood, sx * 0.4, 0, 0.42, { parent: still })
  // гроссбух и чернильница
  k.box(0.36, 0.05, 0.26, k.mat('#3a2e24', { rough: 0.7 }), -0.34, 0.766, 0.44, { parent: still, ry: 8 })
  k.box(0.33, 0.006, 0.23, k.mat('#ece4cc', { rough: 0.9 }), -0.34, 0.817, 0.44, { parent: still, ry: 8, cast: false })
  k.cyl(0.035, 0.04, 0.05, k.mat('#2a2a30', { rough: 0.2, metal: 0.4 }), 0.44, 0.766, 0.3, { parent: still, seg: 10 })
  // счёты
  const ab = k.group(0.16, 0.766, 0.46, { parent: group, ry: -10 })
  const af = k.mat('#6a4a2a', { rough: 0.5 })
  k.box(0.42, 0.025, 0.03, af, 0, 0, 0.13, { parent: ab })
  k.box(0.42, 0.025, 0.03, af, 0, 0, -0.13, { parent: ab })
  for (const sx of [-1, 1]) k.box(0.03, 0.025, 0.29, af, sx * 0.2, 0, 0, { parent: ab })
  const beadM = k.mat('#2a1e16', { rough: 0.4 })
  const beadW = k.mat('#e8dcc0', { rough: 0.4 })
  const beads: Desk['beads'] = []
  for (let r = 0; r < 8; r++) {
    const z = -0.105 + r * 0.03
    k.cyl(0.002, 0.002, 0.38, k.mat('#8a8680', { metal: 0.7, rough: 0.3 }), -0.19, 0.012, z, { parent: ab, rz: -90, seg: 3, cast: false })
    for (let i = 0; i < 10; i++) {
      const bx0 = -0.15 + i * 0.024 + (i > (r % 4) + 3 ? 0.06 : 0)
      const m = k.ball(0.012, i === 4 || i === 5 ? beadW : beadM, bx0, 0.012, z, { parent: ab, scale: [0.7, 1, 1], seg: 6, cast: false })
      beads.push({ m, x: bx0, row: r, i })
    }
  }
  // стул
  const pg = plainGeo()
  const ch = new THREE.Mesh(pg.wood, k.mat('#5a3e26', { rough: 0.5 }))
  ch.position.set(0, 0, -0.06)
  ch.castShadow = true
  group.add(ch)
  k.bake(still)
  const stat = doll(k, STATISTIK, 0, 0, { sit: true, seat: 0.46, armL: [40, 4, 70, 10], armR: [46, -6, 76, -20], head: [-24, 18, 0] }, { parent: group })
  return { group, stat, beads }
}

// ───────────── подсчёт (count) ─────────────

interface Count {
  group: THREE.Group
  body: THREE.InstancedMesh
  heads: THREE.InstancedMesh
  home: { x: number; z: number; peasant: boolean }[]
  chairs: THREE.InstancedMesh
  half: THREE.Object3D
  cards: Record<string, THREE.Texture>
  cardMat: THREE.MeshStandardMaterial
  dolls: Doll[]
}

function count(k: Kit): Count {
  const group = k.group(0, 0, 0)
  const still = k.group(0, 0, 0, { parent: group })
  frame(k, group, ST.x0, ST.x1, ST.z0, ST.z1, [], [VIG.z + 1.4])
  // ── 143 фигурки ──
  const bodyG = merge([cy(0.06, 0.085, 0.2, 8, 0, 0, 0, 0, 0, 0, false), cy(0.03, 0.03, 0.02, 6, 0, 0.2, 0)])
  const headG = merge([put(new THREE.SphereGeometry(0.052, 10, 8), 0, 0.27, 0), cy(0.06, 0.06, 0.02, 10, 0, 0.3, 0, 0, 0, 0, false)])
  const n = POP.cols * POP.rows
  const body = new THREE.InstancedMesh(bodyG, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 }), n)
  const heads = new THREE.InstancedMesh(headG, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 }), n)
  const home: Count['home'] = []
  for (let r = 0; r < POP.rows; r++)
    for (let c = 0; c < POP.cols; c++) {
      const i = r * POP.cols + c
      // девяносто крестьянских — левые восемь столбцов и два с краю девятого
      const peasant = c < 8 || (c === 8 && r < 2)
      const x = POP.x + (c - (POP.cols - 1) / 2) * POP.dx
      const z = POP.z + (r - (POP.rows - 1) / 2) * POP.dz
      home.push({ x, z, peasant })
      body.setColorAt(i, _c.set(peasant ? '#9a8458' : '#3e4048'))
      heads.setColorAt(i, _c.set(peasant ? '#c8b48a' : '#d8c0a4'))
    }
  for (const im of [body, heads]) {
    im.castShadow = true
    im.receiveShadow = true
    group.add(im)
  }
  // ── стулья подсчёта: 26 целых и половинка ──
  const pg = plainGeo()
  const spots: Spot[] = []
  for (let i = 0; i < 26; i++) {
    const r = Math.floor(i / 7)
    const c = i % 7
    spots.push({ x: POP.x + (c - 3) * 0.62, y: 0, z: POP.z - 1.0 + r * 0.7, ry: 0, color: WOODS[(i * 3) % WOODS.length].color })
  }
  const chairsIM = instChairs(pg.wood, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 }), spots, group, true)
  // «с половиной»: распиленный стул — светлый свежий срез, рядом пила
  const half = k.group(POP.x + (5 - 3) * 0.62, 0, POP.z - 1.0 + 3 * 0.7, { parent: group, ry: -20 })
  const hm = new THREE.Mesh(halfGeo(), k.mat('#a07a48', { rough: 0.5 }))
  hm.castShadow = true
  half.add(hm)
  const cut = k.mat('#ecd6a8', { rough: 0.8 })
  k.box(0.006, 0.035, 0.38, cut, 0.001, 0.43, 0, { parent: half, cast: false })
  for (const y of [0.62, 0.74, 0.86]) k.box(0.006, 0.045, 0.018, cut, 0.001, y, -0.18 - (y - 0.46) * 0.09, { parent: half, cast: false })
  const saw = k.group(0.42, 0.004, 0.3, { parent: half, ry: 35 })
  k.box(0.5, 0.003, 0.11, k.mat('#a8aaa8', { rough: 0.3, metal: 0.8 }), 0, 0, 0, { parent: saw, cast: false })
  k.box(0.13, 0.03, 0.09, k.mat('#6a4a2a', { rough: 0.6 }), 0.3, 0, 0, { parent: saw })
  // ── номер на подставке ──
  const cards = {
    '143': cardTex('143', '143 000 000', 'человек'),
    '50': cardTex('50', '50 000 000', 'человек'),
    '26': cardTex('26', '26 500 000', 'стульев'),
    '20': cardTex('20', '20 000 000', 'стульев'),
  }
  const cardMat = k.mat('#ffffff', { map: cards['143'], rough: 0.7 })
  const easel = k.group(CARD.x, 0, CARD.z, { parent: still, ry: -16 })
  const em = k.mat('#4a3424', { rough: 0.6 })
  for (const sx of [-1, 1]) k.box(0.06, 2.2, 0.06, em, sx * 0.62, 0, 0, { parent: easel, rx: -6, rz: sx * 3 })
  k.box(0.06, 2.1, 0.06, em, 0, 0, -0.5, { parent: easel, rx: 14 })
  k.box(1.5, 0.05, 0.12, em, 0, 1.02, 0.08, { parent: easel })
  k.box(1.46, 0.94, 0.03, em, 0, 1.06, 0.06, { parent: easel })
  const cardMesh = k.plane(1.4, 0.875, cardMat, 0, 1.06 + 0.47, 0.08, { parent: k.group(CARD.x, 0, CARD.z, { parent: group, ry: -16 }) })
  void cardMesh
  // ── «лавки, полати, завалинки», «а на Востоке — истертые ковры и паласы» ──
  const plank = k.texN(planks('#8a6a46', { dir: 'h', n: 4, worn: 0.8, key: 'st-lavka' }), 1, 1, { rough: 0.8 })
  // лавка
  k.box(1.5, 0.05, 0.34, plank, VIG.lavka, 0.42, VIG.z, { parent: still })
  for (const sx of [-1, 1]) k.box(0.06, 0.42, 0.28, plank, VIG.lavka + sx * 0.62, 0, VIG.z, { parent: still })
  // печь и полати
  const wash = k.mat('#e6e0d2', { rough: 0.95 })
  k.box(1.1, 1.5, 1.2, wash, VIG.pech + 0.5, 0, VIG.z - 0.2, { parent: still })
  k.box(0.5, 1.0, 0.5, wash, VIG.pech + 0.75, 1.5, VIG.z - 0.5, { parent: still })
  k.box(0.32, 0.26, 0.04, k.mat('#2a2018', { rough: 0.9 }), VIG.pech + 0.5, 0.42, VIG.z + 0.41, { parent: still })
  k.box(1.75, 0.06, 1.2, plank, VIG.pech - 0.875, 1.62, VIG.z - 0.2, { parent: still })
  for (const sz of [-1, 1]) k.box(0.07, 1.62, 0.07, plank, VIG.pech - 1.7, 0, VIG.z - 0.2 + sz * 0.55, { parent: still })
  // изба с завалинкой
  const logM = k.mat('#7a5a3a', { rough: 0.9 })
  for (let i = 0; i < 7; i++) {
    const m = k.cyl(0.11, 0.11, 2.0, logM, VIG.zaval - 1.0, 0.11 + i * 0.21, VIG.z - 0.55, { parent: still, rz: -90, seg: 8 })
    void m
  }
  k.box(0.5, 0.42, 0.06, k.mat('#2a2a30', { rough: 0.2, metal: 0.3 }), VIG.zaval + 0.3, 0.7, VIG.z - 0.43, { parent: still })
  k.box(0.6, 0.06, 0.1, k.mat('#c8bca0', { rough: 0.8 }), VIG.zaval + 0.3, 0.66, VIG.z - 0.4, { parent: still })
  k.extrude([[-1.0, 0], [1.0, 0], [1.0, 0.42], [-1.0, 0.42]], 0.32, k.mat('#6a5a3e', { rough: 1 }), VIG.zaval, 0, VIG.z - 0.1, { parent: still })
  // ковёр и скатанный палас
  const carpet = k.mat('#ffffff', { map: carpetTex(), rough: 1 })
  k.box(1.3, 0.012, 1.8, carpet, VIG.kover, 0, VIG.z + 0.2, { parent: still })
  k.cyl(0.09, 0.09, 1.2, k.mat('#8a6a4a', { rough: 1 }), VIG.kover + 0.85, 0.09, VIG.z + 0.2, { parent: still, rx: 90, seg: 10 })
  // ── «между двух стульев» ──
  for (const sx of [-1, 1]) {
    const c = new THREE.Mesh(pg.wood, k.mat('#6b4423', { rough: 0.5 }))
    c.position.set(TWO.x + sx * 0.44, 0, TWO.z)
    c.rotation.y = sx * 12 * D2R
    c.castShadow = true
    group.add(c)
  }
  k.bake(still)
  const dolls: Doll[] = []
  // мужик на лавке, баба на полатях, дед на завалинке, туркмен на ковре
  dolls.push(doll(k, PASS_MUZHIK, VIG.lavka - 0.2, VIG.z - 0.02, { sit: true, seat: 0.47, armL: ARMS.lap, armR: ARMS.lap, head: [10, 6, 0] }, { parent: group }))
  // на полатях: лежит вдоль печи, головой к трубе
  const baba = doll(k, PASS_BABA, VIG.pech - 1.66, VIG.z - 0.12, { turn: -90, armL: [20, 10, 80, 0], armR: [160, 20, 120, 0], head: [0, -10, 20] }, { parent: group })
  baba.root.rotation.x = -Math.PI / 2
  baba.root.position.y = 1.68 + 0.17
  baba.life = 0.3
  dolls.push(baba)
  dolls.push(doll(k, DED, VIG.zaval - 0.4, VIG.z - 0.24, { sit: true, seat: 0.43, armL: ARMS.lap, armR: [40, -6, 90, -30], head: [-14, 4, 0] }, { parent: group }))
  dolls.push(doll(k, TURKMEN, VIG.kover, VIG.z + 0.25, { sit: true, seat: 0.12, armL: ARMS.lap, armR: ARMS.lap, head: [0, 10, 0] }, { parent: group }))
  // между двух стульев: провалился, руки врозь
  dolls.push(doll(k, MEZHDU, TWO.x, TWO.z + 0.02, { sit: true, seat: 0.14, bow: -24, lean: 6, armL: [110, 60, 20, 0], armR: [95, 70, 30, 0], head: [10, -22, 0] }, { parent: group }))
  return { group, body, heads, home, chairs: chairsIM, half, cards, cardMat, dolls }
}

// ───────────── океан стульев (ocean) ─────────────

interface Ocean {
  group: THREE.Group
  cushion: THREE.Mesh
  clothM: THREE.Material
  xrayM: THREE.Material
  gems: Jewels
  beam: THREE.Mesh
  spot: THREE.SpotLight
}

function ocean(k: Kit): Ocean {
  const group = k.group(0, 0, 0)
  const V = viennaGeo()
  const P = plainGeo()
  const S = softGeo()
  const F = farGeo()
  const woodM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.48 })
  const clothM2 = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 })
  const fabrics = ['#64362e', '#3e5240', '#5a4434', '#8a7a5a', '#4a4a5e', '#5e4034']
  const near: Spot[][] = [[], [], []]
  const cloth: Spot[] = []
  const far: Spot[] = []
  let seed = 7
  const rnd = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const wood = () => {
    const w = WOODS[Math.floor(rnd() * WOODS.length)].color
    return '#' + _c.set(w).multiplyScalar(0.86 + rnd() * 0.28).getHexString()
  }
  const crest = (x: number, z: number) => Math.sin(x * 0.21 + z * 0.17) * 0.6 + Math.sin(x * 0.05 - z * 0.33 + 1.7) * 0.5 + Math.sin(z * 0.11 + 0.4) * 0.3
  const addNear = (sp: Spot) => {
    const r = rnd()
    const m = r < 0.36 ? 0 : r < 0.76 ? 1 : 2
    near[m].push(sp)
    if (m === 2) cloth.push({ ...sp, color: fabrics[Math.floor(rnd() * fabrics.length)] })
  }
  for (let z = 3.0; z > -118; ) {
    const nearBand = z > -26
    const step = nearBand ? 0.86 : 1.25
    const half = 15 + (3 - z) * 0.42
    for (let x = -half; x < half; x += step) {
      const jx = x + (rnd() - 0.5) * step * 0.5
      const jz = z + (rnd() - 0.5) * step * 0.5
      // вокруг гамбсовского стула и перед пробами пород — просвет
      if (Math.hypot(jx - GAMBS.x, jz - GAMBS.z) < 1.05) continue
      if (jz > 2.6 && Math.abs(jx) < 5.4) continue
      const sp: Spot = { x: jx, y: 0, z: jz, ry: rnd() * 360, color: wood() }
      const c = crest(jx, jz)
      if (nearBand && Math.abs(jx) < 26) {
        addNear(sp)
        if (c > 0.5) addNear({ x: jx + (rnd() - 0.5) * 0.3, y: 0.42 + rnd() * 0.1, z: jz + (rnd() - 0.5) * 0.3, ry: rnd() * 360, rx: 60 + rnd() * 50, rz: (rnd() - 0.5) * 60, color: wood() })
        if (c > 0.95) addNear({ x: jx + (rnd() - 0.5) * 0.3, y: 0.85 + rnd() * 0.15, z: jz + (rnd() - 0.5) * 0.3, ry: rnd() * 360, rx: (rnd() - 0.5) * 30, rz: 180 + (rnd() - 0.5) * 40, color: wood() })
      } else {
        far.push(sp)
        if (c > 0.6) far.push({ ...sp, y: 0.55, rx: 80 + rnd() * 30, rz: (rnd() - 0.5) * 60, ry: rnd() * 360, color: wood() })
      }
    }
    z -= step
  }
  instChairs(V.wood, woodM, near[0], group, true)
  instChairs(P.wood, woodM, near[1], group, true)
  instChairs(S.wood, woodM, near[2], group, true)
  instChairs(S.cloth!, clothM2, cloth, group, true)
  instChairs(F, woodM, far, group, false)
  // ── пробы пород: передний ряд с ярлыками ──
  WOODS.forEach((w, i) => {
    const x = -4.55 + i * 1.3
    const geo = i % 3 === 0 ? V.wood : i % 3 === 1 ? P.wood : S.wood
    const m = new THREE.Mesh(geo, k.mat(w.color, { rough: 0.45 }))
    m.position.set(x, 0, 3.55)
    m.rotation.y = (i % 2 ? -14 : 12) * D2R
    m.castShadow = true
    group.add(m)
    if (i % 3 === 2) {
      const c = new THREE.Mesh(S.cloth!, k.mat(fabrics[i % fabrics.length], { rough: 0.9 }))
      c.position.copy(m.position)
      c.rotation.copy(m.rotation)
      c.castShadow = true
      group.add(c)
    }
    const t = canvasTex('st-wood-' + i, 512, 128, (ctx, cw, ch) => {
      ctx.fillStyle = '#efe8d4'
      ctx.fillRect(0, 0, cw, ch)
      ctx.strokeStyle = INK
      ctx.lineWidth = 6
      ctx.strokeRect(4, 4, cw - 8, ch - 8)
      ctx.fillStyle = INK
      let fs = 64
      ctx.font = `700 ${fs}px ${SANS}`
      while (ctx.measureText(w.name).width > cw - 40 && fs > 20) ctx.font = `700 ${(fs -= 2)}px ${SANS}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(w.name, cw / 2, ch / 2 + 3)
    })
    const lab = k.group(x, 0, 4.3, { parent: group })
    k.box(0.025, 0.42, 0.025, k.mat('#3a2a1c', { rough: 0.6 }), 0, 0, -0.03, { parent: lab })
    k.plane(1.2, 0.3, k.mat('#ffffff', { map: t, rough: 0.7 }), 0, 0.5, 0.0, { parent: lab, rx: -24 })
  })
  // ── ореховый гамбсовский стул ──
  const gc = gambsChair(k, GAMBS.x, GAMBS.z, GAMBS.turn, { parent: group })
  const clothM = gc.cushion.material as THREE.Material
  const xrayM = (clothM as THREE.MeshStandardMaterial).clone()
  xrayM.transparent = true
  xrayM.opacity = 0.28
  xrayM.depthWrite = false
  const gems = jewels(k, 0, 0, 0)
  gems.group.removeFromParent()
  gc.group.add(gems.group)
  gems.group.position.set(0, 0.452, 0.01)
  gems.group.scale.setScalar(0.3)
  gems.group.rotation.x = -Math.PI / 2 + 0.25
  gems.group.visible = false
  // луч сверху: конус света и прожектор
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.75, 7, 24, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xfff2d0, transparent: true, opacity: 0.0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }),
  )
  beam.position.set(GAMBS.x, 3.5, GAMBS.z)
  group.add(beam)
  // прожектор — в корне сцены: свет не должен пропадать и появляться (иначе пересборка шейдеров)
  const spot = new THREE.SpotLight(0xfff0d0, 0, 12, 0.32, 0.55, 1.2)
  spot.position.set(GAMBS.x, 8, GAMBS.z + 0.4)
  spot.target.position.set(GAMBS.x, 0.4, GAMBS.z)
  k.root.add(spot, spot.target)
  return { group, cushion: gc.cushion, clothM, xrayM, gems, beam, spot }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // ясный «плакатный» день: мягкое солнце слева спереди, перистые облака
  day: {
    sky: ['#7c93a4', '#b9c4c6', '#e6dfcc'],
    sun: { dir: [-0.5, 0.78, 0.38], color: '#fff2dc', power: 2.6 },
    hemi: { sky: '#e6e8e2', ground: '#9a8a6e', power: 1.45 },
    fog: { color: '#e6dfcc', density: 0.0085 },
    exposure: 1.2,
    sat: 0.42,
    clouds: { color: '#fffaf0', opacity: 0.5 },
    vignette: 0.42,
  },
  // над океаном стульев — низкое золотое солнце сзади слева, длинные тени к зрителю
  ocean: {
    sky: ['#8494a0', '#cfc6b0', '#efd6a6'],
    sun: { dir: [-0.5, 0.36, -0.79], color: '#ffd8a0', power: 2.9 },
    hemi: { sky: '#d8d2c2', ground: '#6a5a46', power: 1.25 },
    fog: { color: '#e8d4b0', density: 0.0085 },
    exposure: 1.28,
    sat: 0.4,
    disc: { pos: [-120, 34, -230], r: 6, color: '#fff0d0', glow: 0.6 },
    clouds: { color: '#fff4e0', opacity: 0.4 },
    vignette: 0.5,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  // feast
  wide: { at: [0, 1.2, -5.5], w: 21, h: 13, pitch: 15 },
  individ: { at: [0, 1.0, -0.75], w: 2.1, h: 1.9, pitch: 8 },
  giant: { at: [0, 1.35, -0.8], w: 3.2, h: 2.9, pitch: 8 },
  snack: { at: [0, 0.84, -0.38], w: 1.05, h: 0.85, pitch: 36 },
  vodka: { at: [0.28, 0.86, -0.4], w: 0.6, h: 0.5, pitch: 24, yaw: -12 },
  hens: { at: [0, 1.3, -1.0], w: 1.3, h: 1.2, pitch: 10, yaw: 14 },
  rabbits: { at: [0, 0.16, -0.38], w: 1.15, h: 0.8, pitch: 4 },
  bulls: { at: [-5.2, 0.35, -2.4], w: 7.4, h: 4.4, pitch: 16 },
  pigs: { at: [-9.1, 0.25, 4.1], w: 2.4, h: 1.8, pitch: 26, yaw: 12 },
  pool: { at: [7.5, 0.45, 2.0], w: 4.6, h: 3.2, pitch: 34 },
  birds: { at: [0, 7.4, -8.4], w: 12.5, h: 8, pitch: -10 },
  bread: { at: [-9.0, 1.8, -20.0], w: 12, h: 6.8, pitch: 7 },
  jam: { at: [1.0, 0.9, -16.4], w: 7.4, h: 4.6, pitch: 17 },
  cucumber: { at: [8.0, 4.4, -21.8], w: 8.5, h: 11, pitch: 4 },
  bottles: { at: [8.2, 0.6, -14.9], w: 8.6, h: 4.6, pitch: 14 },
  soda: { at: [12.2, 0.45, -18.2], w: 3.4, h: 2.2, pitch: 12 },
  horizon: { at: [0, 2.2, -18.5], w: 27, h: 11, pitch: 7 },
  // census
  census: { at: [0, 1.1, -1.3], w: 12.4, h: 8, pitch: 15 },
  soil: { at: [-5.2, 0.85, -2.2], w: 2.6, h: 2.3, pitch: 12, yaw: 10 },
  books: { at: [5.1, 0.8, -2.5], w: 3.8, h: 2.6, pitch: 12, yaw: -10 },
  chart1: { at: [BOARDS[0].x, 1.58, BOARDS[0].z], w: 2.8, h: 2.2, pitch: 2 },
  chart2: { at: [BOARDS[1].x, 1.58, BOARDS[1].z], w: 2.8, h: 2.2, pitch: 2 },
  stat: { at: [DESK.x, 1.0, DESK.z + 0.1], w: 2.0, h: 1.7, pitch: 10, yaw: -12 },
  chair: { at: [QCHAIR.x, 1.0, QCHAIR.z], w: 2.2, h: 2.5, pitch: 6 },
  // count
  count: { at: [0, 0.9, -1.5], w: 12.6, h: 8, pitch: 20 },
  pop: { at: [0, 0.3, -1.25], w: 6.4, h: 4.4, pitch: 34 },
  peasants: { at: [(VIG.lavka + VIG.zaval) / 2, 0.95, VIG.z], w: 9.2, h: 3.9, pitch: 12 },
  east: { at: [VIG.kover, 0.55, VIG.z + 0.2], w: 2.6, h: 1.9, pitch: 16 },
  between: { at: [TWO.x, 0.55, TWO.z], w: 2.3, h: 1.7, pitch: 12, yaw: 32 },
  num: { at: [CARD.x, 1.5, CARD.z], w: 2.4, h: 1.8, pitch: 2, yaw: -16 },
  chairs: { at: [0, 0.35, -0.2], w: 5.6, h: 3.8, pitch: 32 },
  // ocean
  ocean: { at: [0, 1.4, -14], w: 26, h: 15, pitch: 10 },
  woods: { at: [0, 0.55, 3.9], w: 9.6, h: 3.6, pitch: 14 },
  gambs: { at: [GAMBS.x, 0.6, GAMBS.z], w: 2.0, h: 1.6, pitch: 16 },
  belly: { at: [GAMBS.x, 0.48, GAMBS.z], w: 0.84, h: 0.64, pitch: 44, yaw: GAMBS.turn },
  swell: { at: [-4, 1.0, -20], w: 18, h: 7, pitch: 3 },
}

// ───────────── сцена ─────────────

export const stattable3d: Scene3D = {
  id: 'stattable',
  title: 'Статистическая таблица',
  fov: 30,
  shadow: { center: [0, 0, -7], size: 20 },
  cast: [INDIVID, STATISTIK, PASS_MUZHIK, PASS_BABA, DED, TURKMEN, MEZHDU],
  defaultTime: 'day',
  times,
  build(k) {
    // бескрайний графлёный лист
    k.plane(720, 720, k.texN(paperTex(), 90, 90, { rough: 0.95 }), 0, 0, -220, { rx: -90, receive: true })
    const F = feast(k)
    const C = census(k)
    const D = desk(k)
    const N = count(k)
    const O = ocean(k)

    // ── флаги ──
    let who = ''
    let num = '143'
    let numAt = -10
    let clock = 0
    let xray = false
    let spot = 0
    const EAT: Pose = { sit: true, seat: 0.46, bow: 4, head: [0, 8, 0] }
    k.flagHooks.push((f) => {
      const part = ['census', 'count', 'ocean'].includes(f.part) ? f.part : 'feast'
      F.group.visible = part === 'feast'
      C.group.visible = part === 'census'
      N.group.visible = part === 'count'
      O.group.visible = part === 'ocean'
      D.group.visible = part === 'census' || part === 'count'
      C.quest.visible = f.q === '1'
      // кто он, розовощекий индивид?
      const w = ['garg', 'foss', 'yashka', 'lucull'].includes(f.who) ? f.who : ''
      if (w !== who) {
        who = w
        for (const [id, p] of Object.entries(F.props)) p.visible = id === who
        for (const [id, list] of Object.entries(F.shells)) for (const o of list) o.visible = id === who
        F.individ.root.scale.setScalar(who === 'garg' ? 1.55 : 1)
        F.individ.set({ ...EAT, seat: who === 'garg' ? 0.3 : 0.46 })
        F.napkin.position.z = who === 'yashka' || who === 'lucull' ? 0.19 : 0.168
        F.fork.visible = who !== 'foss'
      }
      // подсчёт
      const n2 = ['50', '26', '20'].includes(f.num) ? f.num : '143'
      if (n2 !== num) {
        num = n2
        numAt = clock
      }
      N.cardMat.map = N.cards[num]
      N.cardMat.needsUpdate = true
      // океан
      xray = f.xray === '1'
      O.gems.group.visible = xray
      O.cushion.material = xray ? O.xrayM : O.clothM
      spot = f.spot === '1' || xray ? 1 : 0
    })

    // ── живая игра ──
    const tmp = new THREE.Vector3()
    const tmp2 = new THREE.Vector3()
    k.anim((t, dt) => {
      clock = t
      if (F.group.visible) {
        const d = F.individ
        // «с аппетитом уничтожающий дымящуюся снедь»: вилка — от блюда ко рту
        if (who !== 'foss') {
          const q = (t * 0.42) % 1
          const lift = smooth(0.12, 0.3, q) * (1 - smooth(0.5, 0.68, q))
          d.v.armR0 = 42 + lift * 34
          d.v.armR1 = -10 - lift * 10
          d.v.armR2 = 70 + lift * 62
          d.v.armR3 = -20 - lift * 40
          d.v.armL0 = 36 + Math.sin(t * 2.1) * 4
          d.v.armL2 = 62 + Math.sin(t * 2.1) * 6
          d.v.headX = 8 - lift * 10 + (q > 0.55 && q < 0.8 ? Math.sin(t * 18) * 3 : 0)
          d.v.bow = 4 + lift * 6
          if (q > 0.5 && q < 0.75) d.say(0.2)
        } else {
          // силач Фосс: штанга над головой
          d.v.armL0 = d.v.armR0 = 168 + Math.sin(t * 2.2) * 4
          d.v.armL1 = d.v.armR1 = 18
          d.v.armL2 = d.v.armR2 = 18
          d.v.armL3 = d.v.armR3 = 0
          d.v.headX = -10
          d.v.bow = -4
        }
        d.root.updateMatrixWorld(true)
        if (who === 'foss') {
          d.armL.c.getWorldPosition(tmp)
          d.armR.c.getWorldPosition(tmp2)
          F.barbell.position.copy(tmp).add(tmp2).multiplyScalar(0.5)
          F.barbell.position.y += 0.03
          F.barbell.rotation.y = -Math.atan2(tmp.z - tmp2.z, tmp.x - tmp2.x)
        }
        // куры: сидят, клюют, переминаются
        for (const h of F.hens) {
          const p = h.at()
          h.g.position.copy(p)
          h.g.rotation.set(0, (h.yaw + Math.sin(t * 0.7 + h.ph) * 15) * D2R, 0)
          h.g.scale.setScalar(who === 'garg' ? 1.25 : 1)
          const peck = Math.max(0, Math.sin(t * 2.6 + h.ph * 3)) ** 4
          h.head.rotation.x = peck * 0.9
        }
        // пар
        for (const s of F.steam) {
          const q = (t * 0.32 + s.ph) % 1
          s.s.position.set(s.x + Math.sin(q * 6 + s.ph * 9) * 0.04, s.y + q * 0.42, s.z)
          s.s.scale.setScalar(0.05 + q * 0.13)
          s.s.material.opacity = 0.22 * Math.sin(q * Math.PI)
        }
        // кролики: уши и носы
        F.rabbits.forEach((r, i) => (r.rotation.x = Math.sin(t * 7 + i) > 0.95 ? 0.04 : 0))
        // гуси, утки, индейки — кругами в облаках, машут крыльями
        for (const b of F.birds) {
          const a = t * b.w + b.ph
          b.g.position.set(b.cx + Math.cos(a) * b.r, b.y + Math.sin(t * 0.9 + b.ph) * 0.25, b.cz + Math.sin(a) * b.r * 0.5)
          b.g.rotation.y = Math.atan2(-Math.sin(a) * b.w, Math.cos(a) * b.w * 0.5) + 0
          const fl = Math.sin(t * b.flap + b.ph) * 0.7
          b.wl.rotation.z = fl
          b.wr.rotation.z = -fl
        }
        // рыба выпрыгивает и плещет
        F.water.offset.set(t * 0.02, t * 0.013)
        F.jumpers.forEach((j, i) => {
          const q = ((t + j.ph * j.per) % j.per) / j.per
          const jump = q < 0.3 ? q / 0.3 : -1
          const sA = F.splashes[i * 2]
          const sB = F.splashes[i * 2 + 1]
          if (jump >= 0) {
            j.g.visible = true
            const x = j.x + (jump - 0.5) * 0.7 * j.dir
            j.g.position.set(x, PL.h - 0.07 + Math.sin(jump * Math.PI) * 0.42 - 0.06, j.z)
            j.g.rotation.set(-Math.cos(jump * Math.PI) * 0.9, (j.dir * Math.PI) / 2, 0)
            const sp = jump < 0.2 ? jump / 0.2 : jump > 0.8 ? (jump - 0.8) / 0.2 : 0
            sA.position.set(j.x - 0.35 * j.dir, PL.h - 0.04, j.z)
            sB.position.set(j.x + 0.35 * j.dir, PL.h - 0.04, j.z)
            sA.material.opacity = jump < 0.25 ? 0.6 * (1 - jump / 0.25) : 0
            sB.material.opacity = jump > 0.75 ? 0.6 * ((jump - 0.75) / 0.25) : 0
            sA.scale.setScalar(0.15 + sp * 0.2)
            sB.scale.setScalar(0.15 + sp * 0.2)
          } else {
            j.g.visible = false
            sA.material.opacity = sB.material.opacity = 0
          }
        })
        // пополуротно маршируют
        for (const m of F.marchers) {
          m.base.forEach((p, i) => {
            const ph = t * 5.2 + m.row[i] * Math.PI
            const bob = Math.abs(Math.sin(ph)) * 0.07
            _e.set(0, 0, Math.sin(ph) * 0.07)
            _q.setFromEuler(_e)
            _m.compose(_p.set(p.x, bob, p.z), _q, _s.setScalar(1))
            for (const im of m.im) im.setMatrixAt(i, _m)
          })
          for (const im of m.im) im.instanceMatrix.needsUpdate = true
        }
        // а нарзаны плетутся
        for (const s of F.stragglers) {
          const w = Math.sin(t * 1.6 + s.ph)
          s.g.rotation.set(0, 0, (s.tilt + w * 6) * D2R)
          s.g.position.set(s.x + Math.sin(t * 0.3 + s.ph) * 0.04, s.tilt > 40 ? 0.09 : Math.abs(w) * 0.025, s.z)
        }
      }
      // счёты статистика
      if (D.group.visible) {
        const st = D.stat
        st.v.armR0 = 46 + Math.max(0, Math.sin(t * 6)) * 6
        st.v.armR2 = 76 + Math.max(0, Math.sin(t * 6)) * 10
        st.v.headY = -24 + Math.sin(t * 0.4) * 8
        // щёлк-щёлк: в одном ряду костяшки перебегают туда и обратно
        const row = Math.floor(t / 1.6) % 8
        const q = smooth(0.1, 0.35, (t / 1.6) % 1)
        for (const b of D.beads) b.m.position.x = b.row === row && b.i < 4 ? b.x + 0.06 * (Math.floor(t / 1.6 / 8) % 2 ? 1 - q : q) : b.x
      }
      // подсчёт: крестьянские фигурки уходят к своим лавкам; люди — в стулья
      if (N.group.visible) {
        const p = smooth(0, 1.6, t - numAt)
        const showPeople = num === '143' || num === '50'
        N.body.visible = N.heads.visible = showPeople
        N.chairs.visible = N.half.visible = !showPeople
        if (showPeople) {
          N.home.forEach((h, i) => {
            let x = h.x
            let z = h.z
            let sc = 1
            if (h.peasant && num === '50') {
              const k2 = p
              const tx = VIG.lavka + ((i * 0.37) % 1) * (VIG.kover - VIG.lavka)
              x = h.x + (tx - h.x) * k2
              z = h.z + (VIG.z + 0.9 - h.z) * k2
              sc = 1 - smooth(0.6, 1, k2)
            }
            _m.compose(_p.set(x, 0, z), _q.identity(), _s.setScalar(Math.max(0.001, sc)))
            N.body.setMatrixAt(i, _m)
            N.heads.setMatrixAt(i, _m)
          })
          N.body.instanceMatrix.needsUpdate = N.heads.instanceMatrix.needsUpdate = true
          N.body.computeBoundingSphere()
          N.heads.computeBoundingSphere()
        } else {
          // двадцать шесть с половиной → двадцать: шесть стульев и половинка проваливаются
          const gone = num === '20' ? p : 0
          for (let i = 0; i < 26; i++) {
            const out = i >= 20
            const r = Math.floor(i / 7)
            const c = i % 7
            const sc = out ? 1 - gone : 1
            _m.compose(_p.set(POP.x + (c - 3) * 0.62, out ? -gone * 0.3 : 0, POP.z - 1.0 + r * 0.7), _q.identity(), _s.setScalar(Math.max(0.001, sc)))
            N.chairs.setMatrixAt(i, _m)
          }
          N.chairs.instanceMatrix.needsUpdate = true
          N.half.scale.setScalar(Math.max(0.001, 1 - gone))
        }
      }
      if (C.group.visible && C.quest.visible) {
        C.quest.rotation.y = Math.sin(t * 0.8) * 0.5
        C.quest.position.y = 1.55 + Math.sin(t * 1.3) * 0.05
      }
      // океан: луч, сокровища
      O.spot.intensity += ((O.group.visible ? spot : 0) * 24 - O.spot.intensity) * Math.min(1, dt * 2)
      if (O.group.visible) {
        const bm = O.beam.material as THREE.MeshBasicMaterial
        bm.opacity += (spot * 0.05 - bm.opacity) * Math.min(1, dt * 2)
        if (xray) twinkle(O.gems, t, 7, 1)
      }
    })
  },
  views,
  hotspots: {
    // feast
    individ: [0, 1.25, SEAT_Z + 0.1],
    snack: [TB.x + 0.02, TB.h + 0.08, TB.z + 0.06],
    vodka: [TB.x + 0.3, TB.h + 0.2, TB.z - 0.14],
    hens: [0.11, 1.5, SEAT_Z],
    rabbits: [TB.x, 0.15, TB.z],
    bulls: [-7.5, 0.3, -5.5],
    pigs: [FT.x0 + 0.8, 0.3, FT.z1 - 0.6],
    pool: [(PL.x0 + PL.x1) / 2, PL.h, (PL.z0 + PL.z1) / 2],
    birds: [0, 7.6, -8.5],
    bread: [HZ.pyramids[0][0], 2.4, HZ.pyramids[0][1]],
    jam: [HZ.fort[0], 1.4, HZ.fort[1]],
    cucumber: [HZ.cucumber[0], 4.5, HZ.cucumber[1]],
    bottles: [HZ.companies[1] + 0.8, 0.8, HZ.march - 0.6],
    soda: [12.2, 0.5, -18.2],
    // census
    soil: [-5.2, 1.4, -1.75],
    books: [5.0, 1.0, -2.2],
    chart1: [BOARDS[0].x, 1.6, BOARDS[0].z + 0.03],
    chart2: [BOARDS[1].x, 1.6, BOARDS[1].z + 0.03],
    stat: [DESK.x, 1.2, DESK.z],
    chair: [QCHAIR.x, 0.6, QCHAIR.z],
    // count
    pop: [0, 0.35, -1.25],
    peasants: [VIG.lavka, 0.9, VIG.z],
    east: [VIG.kover, 0.5, VIG.z + 0.2],
    between: [TWO.x, 0.6, TWO.z],
    num: [CARD.x, 1.5, CARD.z],
    // ocean
    woods: [0, 0.6, 3.6],
    gambs: [GAMBS.x, 0.55, GAMBS.z],
  },
}
