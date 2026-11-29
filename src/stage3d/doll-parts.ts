// Лепка частей кукол: голова, корпус, полы, руки, кисти, ноги, обувь, головные уборы.
// Только числа и скульптура (без three.js) — эти функции работают и в фоновом потоке.
//
// Кукла стоит лицом к +Z; её левая сторона — +X. Единицы — метры.

import { pegArmPart, pegBasePart, pegHandPart, pegHeadPart, pegStachePart, pegTorsoPart } from './peg'
import { Clay, type P3 } from './sculpt'

// ───────────── внешность ─────────────

export interface FaceSpec {
  /** Длина лица, множитель. */
  long?: number
  /** Ширина нижней челюсти, множитель. */
  jaw?: number
  /** Подбородок, множитель. */
  chin?: number
  /** Щёки: −1 впалые … 1 полные. */
  cheeks?: number
  /** Надбровные дуги, 0…1. */
  brow?: number
  /** Нос: длина, толщина кончика (картошка), цвет. */
  nose?: { len?: number; tip?: number; width?: number; color?: string }
  /** Возраст, 0…1: морщины. */
  age?: number
  /** Мешки под глазами, 0…1. */
  bags?: number
  /** Оттопыренные уши, 0…1. */
  ears?: number
  /** Двойной подбородок, 0…1. */
  double?: number
  lips?: string
}

export interface HairSpec {
  color: string
  /** crop — коротко остриженные с плоским верхом («каре»); thin — венчик вокруг лысины; bowl — «под горшок»; bun — пучок;
   *  curls — кудри (у Остапа «иссиня-черные кудри»). */
  style: 'crop' | 'thin' | 'bowl' | 'bun' | 'long' | 'curls'
}

export interface StacheSpec {
  color: string
  /** walrus — большие, свисающие; brush — щёточкой; tufts — два пучка «кисточками»; long — «нелепо длинные». */
  style: 'walrus' | 'brush' | 'tufts' | 'long'
  size?: number
}

export interface BeardSpec {
  color: string
  /** full — окладистая; spade — лопатой; skew — «скошенная на один бок»; wild — «небольшая дикая бородка». */
  style: 'full' | 'spade' | 'skew' | 'wild'
  size?: number
}

export interface HatSpec {
  /** wide — широкополая шляпа священника; cap — картуз/фуражка; kepka — мягкая кепка; boater — канотье;
   *  panama — панама; cloche — дамская шляпка-колокол; papakha — папаха. */
  type: 'felt' | 'cap' | 'bowler' | 'bonnet' | 'kerchief' | 'helmet' | 'skufia' | 'wide' | 'kepka' | 'boater' | 'panama' | 'cloche' | 'papakha'
  color: string
  band?: string
  /** «Запятнанная» шляпа. */
  stains?: boolean
}

export interface OutfitSpec {
  /** jacket — пиджак; coat — пальто (с len — долгое); shirt — рубаха навыпуск, толстовка, гимнастёрка;
   *  poddevka — долгополая поддёвка; tulup — тулуп; dress — платье. */
  top: 'jacket' | 'coat' | 'shirt' | 'poddevka' | 'tulup' | 'dress'
  coat: string
  /** Пола: 0 — по бёдра, 1 — до пят. */
  len?: number
  /** Переливчатый люстрин. */
  shiny?: boolean
  vest?: string
  /** Жилет, усыпанный мелкой звездой. */
  vestStars?: boolean
  shirt?: string
  tie?: string
  /** Рубаха-косоворотка в вырезе. */
  kosovorotka?: boolean
  buttons?: string
  legs: string
  /** Брюки в полоску («штучные»). */
  stripes?: boolean
  /** Брюки, подвязанные у щиколоток. */
  tied?: boolean
  boots: string
  /** Высота голенища, м (при росте 1,75). 0 — ботинки. */
  bootH?: number
  /** Узкие квадратные носы. */
  squareToe?: boolean
  apron?: string
  shawl?: string
  /** Меховой воротник, кушак. */
  fur?: string
  sash?: string
  /** Наперсный крест (цвет металла). */
  cross?: string
  /** Шарф, несколько раз обёрнутый вокруг шеи (цвет). */
  scarf?: string
  /** Ремень или поясок по талии (цвет). */
  belt?: string
}

export interface DollLook {
  /** Ключ кэша: куклы с одинаковым id делят вылепленные части. */
  id: string
  /** Рост, м. */
  h: number
  /** Ширина плеч, множитель. */
  build?: number
  /** Худоба, 0…1. */
  thin?: number
  /** Полнота, 0…1. */
  belly?: number
  female?: boolean
  skin: string
  face?: FaceSpec
  hair?: HairSpec
  brows?: string
  stache?: StacheSpec
  beard?: BeardSpec
  /** Цвет щетины («шероховатый подбородок»). */
  stubble?: string
  eyes?: { iris?: string; glow?: string }
  /** Цвет оправы пенсне. */
  pince?: string
  /** Точёная куколка: насколько цвет кожи проступает на деревянной голове (0…1, обычно 0,2). */
  pegTint?: number
  outfit: OutfitSpec
  hat?: HatSpec
}

// ───────────── пропорции ─────────────

export interface Dims {
  s: number
  w: number
  limb: number
  hipY: number
  hipX: number
  thigh: number
  shin: number
  ankle: number
  waist: number
  shY: number
  shX: number
  upper: number
  fore: number
  headY: number
}

export function dims(L: DollLook, man: Manner = 'detailed'): Dims {
  const s = L.h / 1.75
  const toy = man !== 'detailed'
  const legK = toy ? 0.84 : 1
  const w = s * (L.build ?? 1) * (L.female ? 0.9 : 1) * (toy ? 1.07 : 1)
  const thigh = 0.43 * s * legK
  const shin = 0.405 * s * legK
  const ankle = 0.07 * s
  return {
    s,
    w,
    limb: s * (1 - 0.2 * (L.thin ?? 0) * (toy ? 0.5 : 1)) * (1 + 0.15 * (L.belly ?? 0)) * (toy ? 1.14 : 1),
    hipY: ankle + thigh + shin,
    hipX: 0.088 * w * (L.female ? 1.12 : 1),
    thigh,
    shin,
    ankle,
    waist: 0.1 * s,
    shY: 0.43 * s,
    shX: 0.178 * w,
    upper: 0.295 * s * (toy ? 0.9 : 1),
    fore: 0.26 * s * (toy ? 0.9 : 1),
    headY: 0.585 * s,
  }
}

/**
 * Манера кукол: detailed — подробная лепка; film — «кукольный фильм» (крупная голова и глаза, мягкие черты);
 * wood — деревянная игрушка (гладко, глаза-точки); puppet — расписная марионетка (нарисованные глаза,
 * брови, румянец); plaster — гипсовые фигурки (одноцветно); minimal — лицо без черт: его додумывает игрок,
 * героев различают силуэт, головные уборы и одна-две приметы; peg — деревянные куколки-кегли (peg.ts).
 */
export type Manner = 'detailed' | 'film' | 'wood' | 'puppet' | 'plaster' | 'minimal' | 'peg'
let manner: Manner = ((globalThis as { __dollManner?: Manner }).__dollManner as Manner) || 'peg'
export function setManner(m: Manner): void {
  manner = m
}
export function getManner(): Manner {
  return manner
}
/** Манера той части, которая лепится сейчас (задаётся в buildPart). */
let M: Manner = 'detailed'
/** Условные манеры: без мелкой лепки лица, кисти — «варежкой». */
export const isSimple = (m: Manner) => m === 'wood' || m === 'puppet' || m === 'plaster' || m === 'minimal' || m === 'peg'
const simple = () => isSimple(M)

/** Узоры, которые понимает материал куклы (номер — атрибут вершины). */
export const PAT = { cloth: 1, stars: 2, stripes: 3, shiny: 4, skin: 5, metal: 6, hair: 7, leather: 8, fur: 9 }

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const hex = (c: number[]) => '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('')
export function mix(a: string, b: string, t: number): string {
  const x = rgb(a)
  const y = rgb(b)
  return hex(x.map((v, i) => v + (y[i] - v) * t))
}
export function shade(a: string, k: number): string {
  return hex(rgb(a).map((v) => v * k))
}

export interface Part {
  clay: Clay
  lo: P3
  hi: P3
  step: number
  /** Сдвинуть сетку так, чтобы ось вращения оказалась в начале координат. */
  pivot?: P3
}

// ───────────── голова ─────────────

/** Где на голове глаза (центр глазного яблока), радиус яблока. */
export function eyeAt(s: number): { x: number; y: number; z: number; r: number } {
  return { x: 0.031 * s, y: 0.029 * s, z: 0.074 * s, r: 0.0123 * s }
}

export function headPart(L: DollLook, D: Dims): Part {
  const s = D.s
  const F = L.face ?? {}
  const fl = F.long ?? 1
  const jw = F.jaw ?? 1
  const v = (x: number, y: number, z: number): P3 => [x * s, y * s, z * s]
  const r = (n: number) => n * s
  const skin = L.skin
  const c = new Clay(skin)
  c.k = r(0.012)
  const SK = PAT.skin
  if (simple()) return simpleHead(L, D, c)
  const film = M === 'film'
  // череп и лицевая масса
  c.ell(v(0, 0.066, -0.014), v(0.074, 0.089, 0.097), { op: 'add', pat: SK })
  c.ell(v(0, 0.035, 0.03), v(0.066, 0.086 * fl, 0.062), { k: r(0.034), pat: SK })
  // скулы
  c.sym((g) => c.ell(v(g * 0.046, 0.008, 0.06), v(0.021, 0.015, 0.018), { k: r(0.016), pat: SK }))
  const ch = F.cheeks ?? 0
  if (ch > 0) c.sym((g) => c.ell(v(g * 0.044, -0.024, 0.056), v(0.026, 0.03, 0.026).map((n) => n * (0.7 + ch * 0.5)) as P3, { k: r(0.02), pat: SK }))
  if (ch < 0) c.sym((g) => c.sphere(v(g * 0.052, -0.018, 0.074), r(0.017 * -ch), { op: 'scut', k: r(0.02) }))
  // нижняя челюсть, её углы, подбородок
  c.ell(v(0, -0.044 * fl, 0.028), v(0.055 * jw, 0.044 * fl, 0.058), { k: r(0.034), pat: SK })
  c.sym((g) => c.sphere(v(g * 0.05 * jw, -0.04 * fl, -0.004), r(0.02), { k: r(0.02), pat: SK }))
  const chin = F.chin ?? 1
  c.ell(v(0, -0.073 * fl, 0.066), v(0.021 * chin, 0.017 * chin, 0.017 * chin), { k: r(0.024), pat: SK })
  if (F.double) c.ell(v(0, -0.09 * fl, 0.04), v(0.045, 0.026 * F.double, 0.04), { k: r(0.02), pat: SK })
  // надбровье и глазницы
  const brow = F.brow ?? 0.3
  c.capsule(v(-0.04, 0.05, 0.081), v(0.04, 0.05, 0.081), r(0.011 + brow * 0.004), { k: r(0.016), pat: SK })
  if (film) c.sym((g) => c.sphere(v(g * 0.034, 0.028, 0.1), r(0.024), { op: 'scut', k: r(0.012) }))
  else c.sym((g) => c.sphere(v(g * 0.031, 0.028, 0.094), r(0.019), { op: 'scut', k: r(0.011) }))
  // веки снизу, мешки под глазами
  const bags = film ? 0 : (F.bags ?? 0)
  c.sym((g) => c.ell(v(g * (film ? 0.034 : 0.031), (film ? 0.012 : 0.0185) - bags * 0.004, film ? 0.086 : 0.0825), v(0.0135, 0.0045 + bags * 0.0024, 0.0062 + bags * 0.0012), { k: r(0.004), pat: SK }))
  // нос: спинка, кончик, крылья, ноздри
  const N = F.nose ?? {}
  const nl = N.len ?? 1
  const tip = N.tip ?? 1
  const nw = N.width ?? 1
  const noseCol = N.color ?? skin
  c.capsule(v(0, 0.036, 0.09), v(0, 0.0 - 0.006 * nl, 0.106 + 0.014 * nl), r(0.0072 * nw), { k: r(0.006), pat: SK })
  c.sphere(v(0, -0.007 - 0.004 * nl, 0.106 + 0.013 * nl), r(0.0108 * tip), { k: r(0.006), pat: SK, col: noseCol })
  c.sym((g) => c.sphere(v(g * 0.0105 * nw, -0.016, 0.104), r(0.0084 * Math.sqrt(tip)), { k: r(0.005), pat: SK }))
  c.sym((g) => c.sphere(v(g * 0.0068 * nw, -0.0215, 0.108 + 0.004 * (nl - 1)), r(0.0034), { op: 'scut', k: r(0.002) }))
  if (N.color) c.sphere(v(0, -0.007 - 0.004 * nl, 0.106 + 0.013 * nl), r(0.017 * tip), { op: 'paint', col: noseCol, pat: SK })
  // губы
  const lips = F.lips ?? mix(skin, '#a3473c', 0.42)
  c.ell(v(0, -0.0355, 0.0985), v(0.0195, 0.0055, 0.0075), { k: r(0.004), pat: SK })
  c.ell(v(0, -0.0455, 0.0945), v(0.0165, 0.0062, 0.0078), { k: r(0.004), pat: SK })
  c.capsule(v(-0.019, -0.0405, 0.104), v(0.019, -0.0405, 0.104), r(0.0017), { op: 'scut', k: r(0.0025) })
  // щетина — до губ, чтобы губы легли поверх
  if (L.stubble) {
    const stub = mix(skin, L.stubble, film ? 0.18 : 0.42)
    c.ell(v(0, -0.052, 0.05), v(0.062 * jw, 0.042, 0.062), { op: 'paint', col: stub, pat: SK })
    c.ell(v(0, -0.027, 0.1), v(0.026, 0.008, 0.02), { op: 'paint', col: stub, pat: SK })
  }
  if (film) c.sym((g) => c.ell(v(g * 0.045, -0.006, 0.07), v(0.024, 0.017, 0.03), { op: 'paint', col: mix(skin, '#d97a6a', 0.32), pat: SK }))
  c.ell(v(0, -0.0355, 0.1), v(0.019, 0.0052, 0.01), { op: 'paint', col: lips, pat: SK })
  c.ell(v(0, -0.0458, 0.097), v(0.0162, 0.0058, 0.01), { op: 'paint', col: lips, pat: SK })
  // морщины
  const age = film ? 0 : (F.age ?? 0)
  if (age > 0.2) {
    c.sym((g) => c.capsule(v(g * 0.017, -0.006, 0.106), v(g * 0.03, -0.04, 0.094), r(0.0019), { op: 'scut', k: r(0.003) }))
    c.bump(v(0, 0.085, 0.08), r(0.04), (x, y) => {
      const yy = y / s
      const xx = x / s
      const fade = Math.max(0, 1 - (xx * xx) / 0.0016)
      return age * fade * 0.0007 * s * (Math.exp(-(((yy - 0.074) / 0.0026) ** 2)) + Math.exp(-(((yy - 0.087) / 0.0026) ** 2)) + 0.7 * Math.exp(-(((yy - 0.099) / 0.0026) ** 2)))
    })
  }
  // уши
  const ears = F.ears ?? 0
  c.sym((g) => {
    const es = film ? 0.82 : 1
    c.ell(v(g * 0.077, 0.02, -0.012), v(0.0115 * es, 0.031 * es, 0.0185 * es), { rot: [0, g * (10 + ears * 26), 0], k: r(0.006), pat: SK })
    c.sphere(v(g * 0.078, -0.006, -0.008), r(0.0072), { k: r(0.004), pat: SK })
    c.ell(v(g * (0.084 + ears * 0.006), 0.019, -0.006), v(0.0062, 0.019, 0.011), { op: 'scut', k: r(0.003), rot: [0, g * (10 + ears * 26), 0] })
  })
  // шея и кадык
  c.cone(v(0, 0.0, -0.016), v(0, -0.165, -0.022), r(0.047 * (L.female ? 0.86 : 1)), r(0.055), { k: r(0.03), pat: SK })
  if (!L.female) c.sphere(v(0, -0.072, 0.03), r(0.0105), { k: r(0.012), pat: SK })
  // волосы
  if (L.hair) c.group(hairClay(L.hair, s), { op: 'smooth', k: r(0.004) })
  // борода
  if (L.beard) {
    const b = new Clay(L.beard.color)
    const bs = L.beard.size ?? 1
    b.k = r(0.014)
    b.ell(v(0, -0.06, 0.05), v(0.066 * jw, 0.05 * bs, 0.062), { pat: PAT.hair })
    b.ell(v(0, -0.098 * bs, 0.066), v(0.04, 0.045 * bs, 0.036), { pat: PAT.hair })
    if (L.beard.style === 'spade') b.ell(v(0, -0.13 * bs, 0.07), v(0.03, 0.04 * bs, 0.026), { pat: PAT.hair })
    // рот и щёки свободны
    b.ell(v(0, -0.02, 0.1), v(0.03, 0.03, 0.03), { op: 'cut' })
    b.box(v(0, 0.04, 0.03), v(0.3, 0.1, 0.3), 0, { op: 'cut' })
    b.bump(v(0, -0.08, 0.06), r(0.1), (x, y) => Math.sin((x / s) * 900 + Math.sin((y / s) * 300) * 2) * 0.0008 * s)
    c.group(b, { op: 'smooth', k: r(0.006) })
  }
  return { clay: c, lo: v(-0.108, -0.175, -0.125), hi: v(0.108, 0.19, 0.145), step: r(0.0047) }
}

/** Условная голова: гладкая, без мелкой лепки; глаза и брови кукле дорисовывает doll.ts. */
function simpleHead(L: DollLook, D: Dims, c: Clay): Part {
  const s = D.s
  const F = L.face ?? {}
  const fl = F.long ?? 1
  const jw = F.jaw ?? 1
  const v = (x: number, y: number, z: number): P3 => [x * s, y * s, z * s]
  const r = (n: number) => n * s
  const SK = PAT.skin
  c.k = r(0.02)
  c.ell(v(0, 0.048, 0.004), v(0.079, 0.1, 0.09), { op: 'add', pat: SK })
  c.ell(v(0, -0.02 * fl, 0.022), v(0.062 * jw, 0.066 * fl, 0.07), { k: r(0.045), pat: SK })
  if (F.double) c.ell(v(0, -0.075 * fl, 0.04), v(0.05, 0.03 * F.double, 0.045), { k: r(0.03), pat: SK })
  const ch = F.cheeks ?? 0
  if (ch > 0) c.sym((g) => c.ell(v(g * 0.045, -0.02, 0.05), v(0.03, 0.032, 0.03).map((n) => n * (0.7 + ch * 0.4)) as P3, { k: r(0.03), pat: SK }))
  // нос: у марионетки — характерный, у игрушки и гипса — пуговкой
  const N = F.nose ?? {}
  const nl = N.len ?? 1
  const tip = N.tip ?? 1
  const nw = N.width ?? 1
  const noseCol = M === 'plaster' ? L.skin : (N.color ?? L.skin)
  if (M === 'minimal') {
    // лицо без черт — игрок додумает его сам
  } else if (M === 'puppet') {
    c.cone(v(0, 0.034, 0.083), v(0, -0.004 - 0.006 * nl, 0.096 + 0.024 * nl), r(0.0095 * nw), r(0.0135 * tip), { k: r(0.012), pat: SK, col: noseCol })
  } else {
    c.sphere(v(0, 0.004 - 0.004 * (nl - 1), 0.094 + 0.008 * (nl - 1)), r(0.0115 * Math.sqrt(tip) * (0.9 + 0.1 * nl)), { k: r(0.012), pat: SK, col: noseCol })
  }
  if (M === 'plaster') {
    // глаза — неглубокие выемки, как у скульптуры
    c.sym((g) => c.ell(v(g * 0.03, 0.03, 0.09), v(0.013, 0.006, 0.006), { op: 'scut', k: r(0.005) }))
  }
  if (M !== 'minimal') c.sym((g) => c.ell(v(g * 0.079, 0.022, -0.004), v(0.011, 0.023, 0.016), { k: r(0.01), pat: SK }))
  c.cone(v(0, 0.0, -0.016), v(0, -0.165, -0.022), r(0.047 * (L.female ? 0.86 : 1)), r(0.055), { k: r(0.03), pat: SK })
  if (L.hair) c.group(hairClay(L.hair, s), { op: 'smooth', k: r(0.006) })
  if (L.beard) {
    const b = new Clay(L.beard.color)
    const bs = L.beard.size ?? 1
    b.k = r(0.02)
    b.ell(v(0, -0.055, 0.045), v(0.066 * jw, 0.055 * bs, 0.064), { pat: PAT.hair })
    b.ell(v(0, -0.1 * bs, 0.06), v(0.042, 0.048 * bs, 0.038), { pat: PAT.hair })
    if (L.beard.style === 'spade') b.ell(v(0, -0.135 * bs, 0.064), v(0.032, 0.042 * bs, 0.028), { pat: PAT.hair })
    b.ell(v(0, -0.025, 0.1), v(0.03, 0.03, 0.03), { op: 'cut' })
    b.box(v(0, 0.045, 0.03), v(0.3, 0.1, 0.3), 0, { op: 'cut' })
    c.group(b, { op: 'smooth', k: r(0.008) })
  }
  return { clay: c, lo: v(-0.108, -0.2, -0.125), hi: v(0.108, 0.19, 0.145), step: r(0.0052) }
}

function hairClay(H: HairSpec, s: number): Clay {
  const v = (x: number, y: number, z: number): P3 => [x * s, y * s, z * s]
  const r = (n: number) => n * s
  const h = new Clay(H.color)
  h.k = r(0.01)
  const P = { pat: PAT.hair }
  switch (H.style) {
    case 'curls':
    case 'crop':
      // «коротко остриженные» — сверху густо и плоско («каре»), по бокам коротко
      h.ell(v(0, 0.083, -0.03), v(0.0785, 0.094, 0.1015), P)
      h.box(v(0, 0.232, 0), v(0.3, 0.1, 0.3), 0, { op: 'scut', k: r(0.014) })
      break
    case 'thin':
      // венчик вокруг лысины
      h.ell(v(0, 0.05, -0.03), v(0.0795, 0.075, 0.083), P)
      h.ell(v(0, 0.02, 0.07), v(0.09, 0.11, 0.07), { op: 'scut', k: r(0.01) })
      break
    case 'bowl':
      h.ell(v(0, 0.07, -0.016), v(0.081, 0.1, 0.103), P)
      h.ell(v(0, 0.0, 0.085), v(0.09, 0.105, 0.07), { op: 'scut', k: r(0.01) })
      h.box(v(0, -0.045, 0.0), v(0.3, 0.1, 0.3), 0, { op: 'scut', k: r(0.01) })
      break
    case 'long':
      // длинные, до плеч (у священника)
      h.ell(v(0, 0.08, -0.03), v(0.08, 0.096, 0.102), P)
      h.ell(v(0, -0.01, -0.03), v(0.086, 0.125, 0.09), { ...P, k: r(0.03) })
      h.ell(v(0, -0.01, 0.075), v(0.086, 0.13, 0.07), { op: 'scut', k: r(0.012) })
      h.box(v(0, -0.2, 0), v(0.3, 0.16, 0.3), 0, { op: 'scut', k: r(0.02) })
      break
    case 'bun':
      h.ell(v(0, 0.08, -0.028), v(0.078, 0.092, 0.1), P)
      h.sphere(v(0, 0.085, -0.112), r(0.034), P)
      break
  }
  // пряди
  if (!simple()) h.bump(v(0, 0.08, -0.01), r(0.13), (x, y, z) => Math.sin((x / s) * 1300 + Math.sin((z / s) * 400) * 2.2) * Math.cos((y / s) * 260) * 0.0006 * s)
  return h
}

/** Брови — отдельная деталь: их можно поднять или свести. Ось — над переносицей. */
export function browsPart(L: DollLook, D: Dims): Part {
  const s = D.s
  const v = (x: number, y: number, z: number): P3 => [x * s, y * s, z * s]
  const r = (n: number) => n * s
  const brow = L.face?.brow ?? 0.3
  const c = new Clay(L.brows!)
  c.k = r(0.004)
  const P = { pat: PAT.hair }
  c.sym((g) => {
    c.cone(v(g * 0.015, 0.0455, 0.0945), v(g * 0.033, 0.0505, 0.0935), r(0.0044 + brow * 0.0016), r(0.005 + brow * 0.0018), P)
    c.cone(v(g * 0.033, 0.0505, 0.0935), v(g * 0.05, 0.0455, 0.0835), r(0.005 + brow * 0.0018), r(0.0026), P)
  })
  c.bump(v(0, 0.048, 0.09), r(0.06), (x, y) => Math.sin((x / s) * 2200 + (y / s) * 900) * 0.0004 * s)
  return { clay: c, lo: v(-0.062, 0.032, 0.072), hi: v(0.062, 0.064, 0.106), step: r(0.0021), pivot: v(0, 0.048, 0.09) }
}

/** Усы — отдельная деталь: ими можно «зверски пошевелить». Ось — над верхней губой. */
export function stachePart(L: DollLook, D: Dims): Part {
  const s = D.s
  const st = L.stache!
  const z = st.size ?? 1
  const v = (x: number, y: number, zz: number): P3 => [x * s, y * s, zz * s]
  const r = (n: number) => n * s
  const c = new Clay(st.color)
  c.k = r(0.006)
  const P = { pat: PAT.hair }
  if (st.style === 'walrus') {
    c.sym((g) => {
      c.cone(v(g * 0.002, -0.0265, 0.1075), v(g * 0.024 * z, -0.031, 0.1045), r(0.0072 * z), r(0.0094 * z), P)
      c.cone(v(g * 0.024 * z, -0.031, 0.1045), v(g * 0.045 * z, -0.05 * z, 0.09), r(0.0094 * z), r(0.0042), P)
    })
  } else if (st.style === 'tufts') {
    // «каждый ус был похож на кисточку для бритья»
    c.sym((g) => {
      c.cone(v(g * 0.006, -0.0285, 0.104), v(g * 0.019 * z, -0.031, 0.108), r(0.003), r(0.0072 * z), P)
      c.sphere(v(g * 0.021 * z, -0.031, 0.108), r(0.0078 * z), P)
    })
  } else {
    c.ell(v(0, -0.029, 0.106), v(0.024 * z, 0.0065, 0.0085), P)
    c.sym((g) => c.sphere(v(g * 0.018 * z, -0.031, 0.1035), r(0.0068), P))
  }
  if (!simple()) c.bump(v(0, -0.035, 0.1), r(0.07), (x, y) => Math.sin((x / s) * 1700 + (y / s) * 400) * 0.0005 * s)
  return { clay: c, lo: v(-0.065, -0.07, 0.07), hi: v(0.065, -0.012, 0.125), step: r(0.0028), pivot: v(0, -0.027, 0.104) }
}

// ───────────── корпус ─────────────

export function torsoPart(L: DollLook, D: Dims): Part {
  const { s, w } = D
  const O = L.outfit
  const b = L.belly ?? 0
  const fem = !!L.female
  const v = (x: number, y: number, z: number): P3 => [x * w, y * s, z * s]
  const r = (n: number) => n * s
  const pat = O.shiny ? PAT.shiny : PAT.cloth
  const c = new Clay(O.coat)
  c.k = r(0.03)
  const bulk = O.top === 'tulup' ? 1.12 : 1
  const zf = (0.104 + b * 0.07) * bulk
  // живот, грудь, плечи; d — насколько «надуть» (для шали поверх)
  const upper = (cl: Clay, d: number, P: { pat: number }) => {
    cl.ell([0, r(0.27), r(-0.004)], [w * 0.168 * bulk + d, r(0.17) + d, r(0.112 * bulk) + d], { ...P, op: d ? 'add' : 'smooth' })
    if (fem) cl.sym((g) => cl.sphere(v(g * 0.068, 0.255, 0.07 + b * 0.02), r(0.07 + b * 0.012) + d, { ...P, k: r(0.04) }))
    cl.sym((g) => {
      cl.cone(v(g * 0.035, 0.458, -0.022), v(g * 0.15, 0.412, -0.014), r(0.046 * bulk) + d, r(0.048 * bulk) + d, { ...P, k: r(0.045) })
      cl.ell(v(g * 0.162, 0.39, -0.01), [w * 0.046 * bulk + d, r(0.047 * bulk) + d, r(0.048 * bulk) + d], { ...P, k: r(0.05) })
    })
  }
  c.ell([0, r(0.06), r(0.004 + b * 0.03)], [w * 0.152 * bulk + r(b * 0.04), r(0.19), r(zf)], { op: 'add', pat })
  upper(c, 0, { pat })
  // низ: полы пиджака или пояс долгополой одежды
  const longCoat = (O.len ?? 0) > 0.3 || O.top === 'dress'
  const hemY = longCoat ? -0.08 : -0.15
  c.frustum([0, r((hemY + 0.03) / 2), 0], w * 0.164 * bulk + r(b * 0.03), w * 0.152 * bulk + r(b * 0.04), r(0.03 - hemY), r(0.02), { pat, scale: [1, 1, (zf / 0.152) * 0.98] })
  // ворот сзади
  c.torus(v(0, 0.452, -0.022), r(0.058), r(0.017 * bulk), { rot: [-16, 0, 0], scale: [1.12, 1, 1], pat, k: r(0.012) })

  if (O.top === 'jacket' || O.top === 'coat' || O.top === 'tulup') {
    // вырез: жилет, рубаха, галстук
    const vTop = 0.445
    const vBot = O.top === 'tulup' ? 0.3 : 0.17
    const inner = O.vest ?? O.shirt ?? mix(O.coat, '#000000', 0.3)
    c.frustum(v(0, (vTop + vBot) / 2, 0.11), r(0.004), w * 0.078, r(vTop - vBot), 0, { op: 'paint', col: inner, pat: O.vestStars ? PAT.stars : PAT.cloth })
    if (O.vest && O.shirt) c.frustum(v(0, 0.415, 0.1), r(0.004), w * 0.036, r(0.06), 0, { op: 'paint', col: O.shirt, pat: PAT.cloth })
    if (O.kosovorotka) {
      // косой ворот: стойка и застёжка сбоку
      c.cyl(v(0, 0.462, -0.004), r(0.056), r(0.026), r(0.008), { col: O.shirt ?? inner, pat: PAT.cloth, k: r(0.006) })
      c.box(v(0.022, 0.4, 0.103), v(0.012, 0.09, 0.008), r(0.003), { col: shade(O.shirt ?? inner, 0.8), pat: PAT.cloth, k: r(0.003) })
    }
    if (O.tie) {
      c.ell(v(0, 0.428, 0.108), v(0.013, 0.012, 0.01), { col: O.tie, pat: PAT.cloth, k: r(0.004) })
      c.cone(v(0, 0.42, 0.112), v(0, 0.33, 0.12), r(0.009), r(0.012), { col: O.tie, pat: PAT.cloth, k: r(0.004) })
    }
    if (O.vest) {
      for (const y of [0.205, 0.245, 0.285]) c.sphere(v(0, y, 0.108 + (y - 0.2) * 0.04), r(0.0042), { col: '#d9d4c4', pat: PAT.metal, k: r(0.002) })
    }
    // лацканы
    if (!simple()) {
    const ang = (Math.atan2(0.062, 0.26) * 180) / Math.PI
    c.sym((g) => {
      c.box(v(g * 0.058, 0.305, 0.099), v(0.036, 0.26, 0.017), r(0.006), { rot: [-6, g * 16, -g * ang], pat, k: r(0.005) })
      c.box(v(g * 0.083, 0.43, 0.082), v(0.032, 0.042, 0.017), r(0.006), { rot: [-20, g * 26, g * 24], pat, k: r(0.005) })
    })
    }
    if (O.top === 'jacket' || O.top === 'coat') {
      // пуговицы, карманы, разрез пол
      const btn = O.buttons ?? shade(O.coat, 0.55)
      for (const y of [0.14, 0.055]) c.sphere([w * 0.012, r(y), r(zf + 0.004 - (0.14 - y) * 0.02 + 0.002)], r(0.0078), { col: btn, pat: PAT.leather, k: r(0.002) })
      if (!simple()) c.sym((g) => c.box(v(g * 0.098, -0.035, zf - 0.018), v(0.105, 0.034, 0.018), r(0.006), { rot: [0, g * 24, 0], pat, k: r(0.004) }))
      if (!simple()) c.box(v(0.09, 0.3, 0.098), v(0.07, 0.018, 0.01), r(0.003), { rot: [0, 22, 0], pat, k: r(0.004) })
      c.box(v(0, -0.15, zf + 0.004), v(0.042, 0.12, 0.05), r(0.01), { op: 'scut', k: r(0.012), rot: [0, 0, 45] })
    } else {
      // тулуп: меховой воротник и кушак
      if (O.fur) c.torus(v(0, 0.425, 0.0), r(0.085), r(0.04), { rot: [-22, 0, 0], scale: [1.25, 1, 1.05], col: O.fur, pat: PAT.fur, k: r(0.015) })
      if (O.sash) c.cyl(v(0, -0.02, 0.0), w * 0.17 + r(b * 0.04), r(0.05), r(0.012), { col: O.sash, pat: PAT.cloth, scale: [1, 1, (zf / 0.17) * 1.04], k: r(0.008) })
    }
  } else if (O.top === 'poddevka' || O.top === 'shirt') {
    // поддёвка: глухая, со стойкой, застёжка набок, сборки на талии
    c.cyl(v(0, 0.462, -0.006), r(0.058), r(0.03), r(0.01), { pat, k: r(0.008) })
    const btn = O.buttons ?? shade(O.coat, 0.5)
    for (const t of [0, 0.25, 0.5, 0.75, 1]) {
      const y = 0.42 - t * 0.34
      const x = 0.02 + t * 0.05
      c.sphere(v(x, y, 0.1 + Math.sin(t * Math.PI) * 0.01), r(0.0062), { col: btn, pat: PAT.metal, k: r(0.002) })
    }
    c.bump(v(0, -0.04, -0.1), r(0.13), (x) => Math.sin((x / w) * 140) * 0.0022 * s)
    if (O.cross) {
      const M = { col: O.cross, pat: PAT.metal, k: r(0.003) }
      c.box(v(0, 0.255, 0.112 + b * 0.04), v(0.013, 0.085, 0.009), r(0.003), M)
      c.box(v(0, 0.272, 0.113 + b * 0.04), v(0.052, 0.012, 0.009), r(0.003), M)
      c.torus(v(0, 0.395, 0.03), r(0.07), r(0.0022), { rot: [-58, 0, 0], scale: [1.1, 1, 1.15], ...M })
    }
    if (O.sash) c.cyl(v(0, -0.03, 0.0), w * 0.158 + r(b * 0.04), r(0.04), r(0.01), { col: O.sash, pat: PAT.cloth, scale: [1, 1, (zf / 0.158) * 1.03], k: r(0.008) })
  } else {
    // платье: лиф, высокий ворот, брошь, шаль
    c.cyl(v(0, 0.452, -0.008), r(0.052), r(0.03), r(0.008), { pat, k: r(0.008) })
    c.sphere(v(0, 0.43, 0.06), r(0.009), { col: '#d7a03a', pat: PAT.metal, k: r(0.002) })
    for (const y of [0.36, 0.3, 0.24, 0.18]) c.sphere(v(0, y, 0.115 + b * 0.04 - (0.36 - y) * 0.02), r(0.0055), { col: shade(O.coat, 0.6), pat: PAT.metal, k: r(0.002) })
    if (O.shawl) {
      const sh = new Clay(O.shawl)
      sh.k = r(0.02)
      const SP = { pat: PAT.cloth }
      // тот же верх корпуса, только на палец толще — шаль лежит на плечах и груди
      upper(sh, r(0.011), SP)
      // спереди — вырез углом, снизу — край
      sh.frustum(v(0, 0.34, 0.12), r(0.004), w * 0.085, r(0.26), 0, { op: 'scut', k: r(0.008) })
      sh.box(v(0, 0.06, 0), v(0.6, 0.32, 0.5), 0, { op: 'scut', k: r(0.02) })
      // концы шали
      sh.sym((g) => sh.box(v(g * 0.058, 0.215, 0.1 + b * 0.06 + (fem ? 0.03 : 0)), v(0.06, 0.2, 0.026), r(0.01), { rot: [-6, g * 12, g * 7], ...SP }))
      sh.bump(v(0, 0.3, 0), r(0.25), (x, y) => Math.sin((x / w) * 70 + (y / s) * 30) * 0.0015 * s)
      c.group(sh, { op: 'smooth', k: r(0.006) })
    }
  }
  if (O.apron) c.box(v(0, -0.02, zf + 0.004), v(0.22, 0.3, 0.012), r(0.004), { col: O.apron, pat: PAT.cloth, k: r(0.006) })
  // складки у талии
  if (!simple()) c.bump(v(0, 0.02, 0), r(0.17), (x, y) => Math.sin((x / w) * 60 + (y / s) * 24) * 0.0012 * s * Math.max(0, 1 - Math.abs(y / s - 0.02) / 0.12))
  return { clay: c, lo: [-w * 0.27 - r(b * 0.08), r(-0.2), r(-0.16)], hi: [w * 0.27 + r(b * 0.08), r(0.52), r(0.19 + b * 0.1)], step: r(0.011) }
}

/** Таз (брюки) — под полами. Начало — середина между тазобедренными суставами. */
export function pelvisPart(L: DollLook, D: Dims): Part {
  const { s, w } = D
  const b = L.belly ?? 0
  const r = (n: number) => n * s
  const c = new Clay(L.outfit.legs)
  c.k = r(0.03)
  const pat = L.outfit.stripes ? PAT.stripes : PAT.cloth
  // у условных кукол таз уже — не выглядывает из-под пиджака
  const pw = simple() ? 0.136 : 0.15
  c.ell([0, r(0.035), r(-0.012)], [w * pw * (L.female ? 1.12 : 1) + r(b * 0.03), r(0.115), r(0.104 + b * 0.04)], { op: 'add', pat })
  c.sym((g) => c.sphere([g * D.hipX, r(-0.01), 0], r(0.078), { pat }))
  return { clay: c, lo: [-w * 0.24, r(-0.12), r(-0.16)], hi: [w * 0.24, r(0.17), r(0.17)], step: r(0.011) }
}

/** Пола: половина долгополой одежды (с отворотом спереди), ходит за своей ногой. */
export function skirtPart(L: DollLook, D: Dims, g: 1 | -1): Part {
  const { s, w } = D
  const O = L.outfit
  const b = L.belly ?? 0
  const r = (n: number) => n * s
  const len = O.top === 'dress' ? 1 : (O.len ?? 0.7)
  const top = r(0.12)
  const hem = D.hipY * (1 - len) + r(0.02) - D.hipY
  const rTop = w * 0.156 + r(b * 0.04)
  const rBot = rTop + r(0.07 + len * 0.13) * (O.top === 'dress' ? 1.25 : 1)
  const zs = (0.104 + b * 0.06) / 0.152 * 1.02
  const c = new Clay(O.coat)
  c.k = r(0.02)
  const pat = O.shiny ? PAT.shiny : PAT.cloth
  c.frustum([0, (top + hem) / 2, 0], rBot, rTop, top - hem, r(0.015), { op: 'add', pat, scale: [1, 1, zs] })
  // половина с запахом
  c.box([g * (rBot + r(0.03)) * 0.5 - g * r(0.012), (top + hem) / 2, 0], [rBot + r(0.03), top - hem + r(0.1), rBot * 2.4], 0, { op: 'inter' })
  // складки по подолу
  c.bump([0, hem + r(0.1), 0], rBot + r(0.12), (x, y, z) => Math.sin(Math.atan2(z, x) * 14) * 0.004 * s * Math.max(0, 1 - (y - hem) / r(0.5)))
  const piv: P3 = [g * D.hipX, 0, 0]
  return { clay: c, lo: [-rBot - r(0.05), hem - r(0.03), -rBot * zs - r(0.05)], hi: [rBot + r(0.05), top + r(0.03), rBot * zs + r(0.05)], step: r(0.018), pivot: piv }
}

// ───────────── руки ─────────────

export function upperArmPart(L: DollLook, D: Dims): Part {
  const s = D.s
  const k = D.limb * (L.outfit.top === 'tulup' ? 1.18 : 1)
  const r = (n: number) => n * s
  const c = new Clay(L.outfit.top === 'dress' ? L.outfit.coat : L.outfit.coat)
  c.k = r(0.02)
  const pat = L.outfit.shiny ? PAT.shiny : PAT.cloth
  c.cone([0, r(0.004), r(-0.002)], [0, -D.upper, r(0.004)], 0.048 * k, 0.042 * k, { op: 'add', pat })
  // заломы у локтя
  if (!simple()) c.bump([0, -D.upper + r(0.02), r(0.03)], r(0.07), (x, y, z) => {
    const f = Math.max(0, 1 - Math.hypot(x, y + D.upper - r(0.02), z - r(0.03)) / r(0.07))
    return f * (Math.sin((y / s) * 110 + (x / s) * 70) + 0.6 * Math.sin((y / s) * 70 - (x / s) * 90)) * 0.0013 * s
  })
  return { clay: c, lo: [r(-0.075), -D.upper - r(0.06), r(-0.075)], hi: [r(0.075), r(0.08), r(0.075)], step: r(0.0085) }
}

export function forearmPart(L: DollLook, D: Dims): Part {
  const s = D.s
  const k = D.limb * (L.outfit.top === 'tulup' ? 1.18 : 1)
  const r = (n: number) => n * s
  const O = L.outfit
  const c = new Clay(O.coat)
  c.k = r(0.016)
  const pat = O.shiny ? PAT.shiny : PAT.cloth
  c.cone([0, r(0.025), 0], [0, -D.fore + r(0.03), r(0.004)], 0.043 * k, 0.037 * k, { op: 'add', pat })
  // обшлаг и манжета рубахи
  c.cyl([0, -D.fore + r(0.035), r(0.004)], 0.0395 * k, r(0.03), r(0.006), { pat, k: r(0.006) })
  if (O.shirt) c.cyl([0, -D.fore + r(0.012), r(0.004)], 0.031 * k, r(0.024), r(0.006), { col: O.shirt, pat: PAT.cloth, k: r(0.004) })
  if (O.fur) c.cyl([0, -D.fore + r(0.04), r(0.004)], 0.05 * k, r(0.05), r(0.015), { col: O.fur, pat: PAT.fur, k: r(0.006) })
  return { clay: c, lo: [r(-0.065), -D.fore - r(0.02), r(-0.065)], hi: [r(0.065), r(0.075), r(0.07)], step: r(0.0072) }
}

/** Кисть: ладонь к телу, большой палец вперёд, пальцы чуть согнуты. g — сторона (+1 левая). */
export function handPart(L: DollLook, D: Dims, g: 1 | -1): Part {
  const s = D.s * (L.female ? 0.9 : 1)
  const v = (x: number, y: number, z: number): P3 => [g * x * s, y * s, z * s]
  const r = (n: number) => n * s
  const c = new Clay(L.skin)
  c.k = r(0.006)
  const SK = { pat: PAT.skin }
  if (simple()) {
    c.k = r(0.014)
    c.capsule(v(0, 0.012, 0.002), v(0, -0.02, 0.003), r(0.022), { op: 'add', ...SK })
    c.ell(v(-0.002, -0.06, 0.004), v(0.016, 0.05, 0.037), SK)
    c.cone(v(-0.004, -0.03, 0.03), v(-0.014, -0.068, 0.046), r(0.012), r(0.0095), SK)
    return { clay: c, lo: [r(-0.05), r(-0.14), r(-0.05)], hi: [r(0.05), r(0.04), r(0.075)], step: r(0.005) }
  }
  c.capsule(v(0, 0.012, 0.002), v(0, -0.018, 0.003), r(0.0215), { op: 'add', ...SK })
  c.box(v(0, -0.046, 0.004), v(0.025, 0.07, 0.072), r(0.011), { k: r(0.012), ...SK })
  // пальцы: указательный — впереди, мизинец — сзади
  const fingers: [number, number][] = [
    [0.025, 0.074],
    [0.0085, 0.08],
    [-0.0085, 0.076],
    [-0.024, 0.062],
  ]
  for (const [z, len] of fingers) {
    const a = v(0, -0.078, z)
    const m = v(-0.006, -0.078 - len * 0.52, z * 1.03)
    const e = v(-0.017, -0.078 - len * 0.92, z * 1.05)
    c.cone(a, m, r(0.0086), r(0.0078), { k: r(0.004), ...SK })
    c.cone(m, e, r(0.0078), r(0.0068), { k: r(0.003), ...SK })
  }
  // большой палец
  c.cone(v(-0.004, -0.024, 0.03), v(-0.011, -0.055, 0.049), r(0.0115), r(0.0094), { k: r(0.006), ...SK })
  c.cone(v(-0.011, -0.055, 0.049), v(-0.019, -0.079, 0.047), r(0.0094), r(0.0078), { k: r(0.004), ...SK })
  // костяшки
  c.capsule(v(0.004, -0.076, 0.026), v(0.004, -0.076, -0.025), r(0.0085), { k: r(0.006), ...SK })
  return { clay: c, lo: [r(-0.05), r(-0.17), r(-0.05)], hi: [r(0.05), r(0.04), r(0.075)], step: r(0.004) }
}

// ───────────── ноги ─────────────

export function thighPart(L: DollLook, D: Dims): Part {
  const s = D.s
  const k = D.limb
  const r = (n: number) => n * s
  const pat = L.outfit.stripes ? PAT.stripes : PAT.cloth
  const c = new Clay(L.outfit.legs)
  c.k = r(0.02)
  c.cone([0, r(0.03), r(-0.004)], [0, -D.thigh, r(0.004)], 0.077 * k, 0.056 * k, { op: 'add', pat })
  // стрелка спереди
  c.capsule([0, r(-0.02), r(0.06) * k], [0, -D.thigh + r(0.03), r(0.054) * k], r(0.006), { pat, k: r(0.012) })
  return { clay: c, lo: [r(-0.1), -D.thigh - r(0.07), r(-0.1)], hi: [r(0.1), r(0.11), r(0.1)], step: r(0.011) }
}

export function shinPart(L: DollLook, D: Dims): Part {
  const s = D.s
  const k = D.limb
  const r = (n: number) => n * s
  const O = L.outfit
  const pat = O.stripes ? PAT.stripes : PAT.cloth
  const c = new Clay(O.legs)
  c.k = r(0.02)
  const ankleR = O.tied ? 0.037 : 0.046
  c.cone([0, r(0.03), 0], [0, -D.shin + r(0.045), r(-0.006)], 0.056 * k, ankleR * k, { op: 'add', pat })
  if (O.tied && !simple()) {
    // брюки, подвязанные у щиколоток тесёмками, — сборки над сапогом
    c.bump([0, -D.shin + r(0.09), 0], r(0.075), (x, y, z) => Math.sin(Math.atan2(z, x) * 9 + (y / s) * 60) * 0.0028 * s * Math.max(0, 1 - Math.abs(y + D.shin - r(0.09)) / r(0.06)))
  }
  return { clay: c, lo: [r(-0.085), -D.shin - r(0.02), r(-0.085)], hi: [r(0.085), r(0.1), r(0.085)], step: r(0.01) }
}

/** Сапог или ботинок. Начало — голеностоп; носок смотрит вперёд (+Z). */
export function footPart(L: DollLook, D: Dims): Part {
  const s = D.s
  const r = (n: number) => n * s
  const O = L.outfit
  const c = new Clay(O.boots)
  c.k = r(0.012)
  const LE = { pat: PAT.leather }
  const shaft = (O.bootH ?? 0.12) * s
  const k = D.limb
  if (shaft > r(0.02)) c.frustum([0, shaft / 2 - r(0.02), r(-0.004)], 0.047 * k, (0.05 + (shaft > r(0.2) ? 0.006 : 0)) * k, shaft + r(0.04), r(0.008), { op: 'add', ...LE })
  // стопа: пятка — подъём — носок
  c.ell([0, r(-0.036), r(-0.012)], [r(0.041), r(0.04), r(0.055)], { ...LE, op: shaft > r(0.02) ? 'smooth' : 'add' })
  const toe = r(0.168)
  if (O.squareToe) {
    c.box([0, r(-0.05), r(0.098)], [r(0.07), r(0.044), r(0.14)], r(0.015), { k: r(0.02), ...LE })
    c.box([0, r(-0.054), toe - r(0.015)], [r(0.06), r(0.034), r(0.04)], r(0.012), { k: r(0.012), ...LE })
  } else {
    c.ell([0, r(-0.048), r(0.09)], [r(0.039), r(0.026), r(0.085)], { k: r(0.02), ...LE })
  }
  // подошва и каблук
  const sole = shade(O.boots, 0.55)
  c.box([0, r(-0.066), r(0.07)], [r(0.072), r(0.012), toe + r(0.02)], r(0.005), { col: sole, ...LE, k: r(0.006) })
  c.box([0, r(-0.058), r(-0.04)], [r(0.06), r(0.026), r(0.05)], r(0.006), { col: sole, ...LE, k: r(0.004) })
  return { clay: c, lo: [r(-0.06), r(-0.08), r(-0.08)], hi: [r(0.06), shaft + r(0.05), toe + r(0.02)], step: r(0.007) }
}

// ───────────── головные уборы ─────────────

/** Головной убор; начало — там, где он садится на голову. */
export function hatPart(H: HatSpec, D: Dims): Part {
  const s = D.s
  const v = (x: number, y: number, z: number): P3 => [x * s, y * s, z * s]
  const r = (n: number) => n * s
  const c = new Clay(H.color)
  c.k = r(0.01)
  const P = { pat: PAT.cloth }
  const band = H.band ?? shade(H.color, 0.55)
  let lo = v(-0.17, -0.06, -0.17)
  let hi = v(0.17, 0.16, 0.19)
  switch (H.type) {
    case 'felt': {
      // касторовая (фетровая) шляпа с проминкой и лентой
      c.frustum(v(0, 0.052, -0.004), r(0.084), r(0.074), r(0.105), r(0.016), { op: 'add', scale: [1, 1, 1.1], ...P })
      c.ell(v(0, 0.118, 0.0), v(0.046, 0.022, 0.07), { op: 'scut', k: r(0.012) })
      c.sym((g) => c.sphere(v(g * 0.058, 0.088, 0.07), r(0.022), { op: 'scut', k: r(0.01) }))
      c.cyl(v(0, 0.002, 0), r(0.152), r(0.009), r(0.0035), { scale: [1, 1, 1.1], ...P, k: r(0.008) })
      c.bump(v(0, 0.0, 0), r(0.17), (x, _y, z) => -Math.max(0, (Math.abs(x) - 0.1 * s) / s) * 0.12 * s * (1 - Math.abs(z) / (0.17 * s)))
      c.cyl(v(0, 0.016, -0.004), r(0.088), r(0.024), 0, { op: 'paint', col: band, scale: [1, 1, 1.1], pat: PAT.cloth })
      if (H.stains) {
        const spots: [number, number, number, number][] = [
          [0.05, 0.06, 0.06, 0.016],
          [-0.06, 0.082, -0.03, 0.012],
          [0.02, 0.1, -0.07, 0.014],
          [-0.11, 0.004, 0.06, 0.02],
        ]
        for (const [x, y, z, rr] of spots) c.sphere(v(x, y, z), r(rr), { op: 'paint', col: shade(H.color, 0.72), pat: PAT.cloth })
      }
      break
    }
    case 'wide': {
      // широкополая шляпа священника: низкая круглая тулья, широкие плоские поля
      c.ell(v(0, 0.046, -0.004), v(0.086, 0.074, 0.094), { op: 'add', ...P })
      c.box(v(0, -0.05, 0), v(0.3, 0.1, 0.3), 0, { op: 'cut' })
      c.cyl(v(0, 0.004, -0.004), r(0.19), r(0.009), r(0.0035), { ...P, k: r(0.012) })
      c.bump(v(0, 0.0, 0), r(0.2), (x, _y, z) => (Math.hypot(x, z) > 0.15 * s ? -(Math.hypot(x, z) - 0.15 * s) * 0.18 : 0))
      c.cyl(v(0, 0.016, -0.004), r(0.089), r(0.022), 0, { op: 'paint', col: band, pat: PAT.cloth })
      lo = v(-0.21, -0.04, -0.21)
      hi = v(0.21, 0.14, 0.21)
      break
    }
    case 'cap': {
      // картуз: околыш, тулья шире кверху, лакированный козырёк, пуговка
      c.cyl(v(0, 0.016, -0.008), r(0.091), r(0.034), r(0.006), { op: 'add', scale: [1, 1, 1.13], ...P })
      c.frustum(v(0, 0.05, -0.014), r(0.092), r(0.108), r(0.05), r(0.012), { scale: [1, 1, 1.12], ...P, k: r(0.01) })
      c.ell(v(0, 0.074, -0.018), v(0.104, 0.013, 0.118), { k: r(0.008), ...P })
      c.cyl(v(0, 0.016, -0.008), r(0.0925), r(0.03), 0, { op: 'paint', col: band, pat: PAT.cloth, scale: [1, 1, 1.13] })
      {
        const visor = new Clay('#16120f')
        visor.cyl(v(0, 0.0, 0.05), r(0.082), r(0.0065), r(0.003), { op: 'add', pat: PAT.leather, rot: [15, 0, 0], scale: [1, 1, 0.9] })
        visor.box(v(0, 0.0, -0.01), v(0.3, 0.1, 0.12), 0, { op: 'cut' })
        c.group(visor, { op: 'smooth', k: r(0.004) })
      }
      c.sphere(v(0, 0.082, -0.014), r(0.007), { ...P, k: r(0.003) })
      lo = v(-0.13, -0.04, -0.14)
      hi = v(0.13, 0.11, 0.16)
      break
    }
    case 'bowler':
      c.sphere(v(0, 0.045, -0.004), r(0.088), { op: 'add', scale: [1, 0.86, 1.08], ...P })
      c.box(v(0, -0.06, 0), v(0.3, 0.12, 0.3), 0, { op: 'cut' })
      c.torus(v(0, 0.004, -0.004), r(0.118), r(0.008), { scale: [1, 1, 1.12], ...P, k: r(0.012) })
      c.cyl(v(0, 0.0, -0.004), r(0.12), r(0.006), r(0.003), { scale: [1, 1, 1.12], ...P, k: r(0.006) })
      c.cyl(v(0, 0.012, -0.004), r(0.09), r(0.018), 0, { op: 'paint', col: band, pat: PAT.cloth, scale: [1, 1, 1.08] })
      break
    case 'bonnet':
      // чепец: мягкий, на затылке, с оборкой вокруг лица и завязками
      c.ell(v(0, 0.07, -0.03), v(0.09, 0.105, 0.105), { op: 'add', ...P })
      c.ell(v(0, 0.0, 0.075), v(0.078, 0.112, 0.072), { op: 'cut' })
      c.box(v(0, -0.07, 0), v(0.3, 0.1, 0.3), 0, { op: 'scut', k: r(0.01) })
      c.torus(v(0, 0.04, 0.03), r(0.083), r(0.013), { rot: [66, 0, 0], ...P, k: r(0.01) })
      c.bump(v(0, 0.04, 0.03), r(0.11), (x, y) => Math.sin(Math.atan2(y - 0.04 * s, x) * 26) * 0.0035 * s)
      c.sym((g) => c.cone(v(g * 0.066, -0.01, 0.0), v(g * 0.03, -0.1, 0.05), r(0.008), r(0.005), { ...P, k: r(0.006) }))
      lo = v(-0.13, -0.13, -0.16)
      hi = v(0.13, 0.2, 0.14)
      break
    case 'kerchief':
      // платок: голова и шея, лицо открыто, узел под подбородком
      c.ell(v(0, 0.068, -0.016), v(0.088, 0.104, 0.108), { op: 'add', ...P })
      c.cone(v(0, 0.0, -0.03), v(0, -0.07, -0.025), r(0.075), r(0.06), { ...P, k: r(0.03) })
      c.ell(v(0, 0.0, 0.075), v(0.072, 0.115, 0.068), { op: 'cut' })
      c.ell(v(0, -0.105, 0.045), v(0.026, 0.02, 0.02), { ...P, k: r(0.01) })
      c.sym((g) => c.cone(v(g * 0.01, -0.11, 0.05), v(g * 0.03, -0.16, 0.06), r(0.012), r(0.005), { ...P, k: r(0.006) }))
      lo = v(-0.13, -0.19, -0.16)
      hi = v(0.13, 0.2, 0.14)
      break
    case 'skufia':
      c.cyl(v(0, 0.03, -0.006), r(0.084), r(0.065), r(0.018), { op: 'add', scale: [1, 1, 1.1], pat: PAT.cloth })
      c.ell(v(0, 0.062, -0.006), v(0.08, 0.026, 0.088), { pat: PAT.cloth, k: r(0.012) })
      c.bump(v(0, 0.04, 0), r(0.12), (x, y, z) => Math.sin(Math.atan2(z, x) * 8) * 0.0015 * s * Math.max(0, (y / s - 0.03) / 0.06))
      lo = v(-0.12, -0.03, -0.13)
      hi = v(0.12, 0.11, 0.13)
      break
    case 'kepka': {
      // кепка: мягкая плоская тулья, напущенная вперёд на короткий козырёк, пуговка на макушке
      c.cyl(v(0, 0.014, -0.006), r(0.09), r(0.028), r(0.006), { op: 'add', scale: [1, 1, 1.12], ...P })
      c.ell(v(0, 0.045, 0.014), v(0.114, 0.03, 0.134), { k: r(0.014), ...P })
      c.sphere(v(0, 0.073, 0.002), r(0.008), { ...P, k: r(0.003) })
      {
        const visor = new Clay(shade(H.color, 0.8))
        visor.cyl(v(0, 0.012, 0.07), r(0.074), r(0.0075), r(0.003), { op: 'add', pat: PAT.cloth, rot: [18, 0, 0], scale: [1, 1, 0.8] })
        visor.box(v(0, 0.0, 0.0), v(0.3, 0.1, 0.12), 0, { op: 'cut' })
        c.group(visor, { op: 'smooth', k: r(0.004) })
      }
      lo = v(-0.14, -0.04, -0.15)
      hi = v(0.14, 0.1, 0.19)
      break
    }
    case 'boater':
      // канотье: плоская соломенная тулья-цилиндр, ровные поля, тёмная лента
      c.cyl(v(0, 0.042, -0.004), r(0.088), r(0.076), r(0.005), { op: 'add', scale: [1, 1, 1.08], ...P })
      c.cyl(v(0, 0.004, -0.004), r(0.168), r(0.008), r(0.003), { scale: [1, 1, 1.08], ...P, k: r(0.006) })
      c.cyl(v(0, 0.022, -0.004), r(0.0895), r(0.024), 0, { op: 'paint', col: band, pat: PAT.cloth, scale: [1, 1, 1.08] })
      lo = v(-0.19, -0.04, -0.2)
      hi = v(0.19, 0.11, 0.2)
      break
    case 'panama':
      // панама: мягкая тулья с заломом, опущенные поля
      c.frustum(v(0, 0.05, -0.004), r(0.086), r(0.07), r(0.096), r(0.022), { op: 'add', scale: [1, 1, 1.08], ...P })
      c.ell(v(0, 0.112, 0.0), v(0.04, 0.02, 0.064), { op: 'scut', k: r(0.012) })
      c.cyl(v(0, 0.004, -0.004), r(0.158), r(0.008), r(0.0035), { scale: [1, 1, 1.08], ...P, k: r(0.008) })
      c.bump(v(0, 0.0, 0), r(0.17), (x, _y, z) => -Math.max(0, Math.hypot(x, z) - 0.1 * s) * 0.3)
      c.cyl(v(0, 0.018, -0.004), r(0.088), r(0.02), 0, { op: 'paint', col: band, pat: PAT.cloth, scale: [1, 1, 1.08] })
      lo = v(-0.18, -0.06, -0.19)
      hi = v(0.18, 0.13, 0.19)
      break
    case 'cloche':
      // дамская шляпка-колокол: глубокая, до бровей, узкие отвёрнутые поля, лента
      c.ell(v(0, 0.0, -0.008), v(0.095, 0.1, 0.104), { op: 'add', ...P })
      c.box(v(0, -0.09, 0), v(0.3, 0.12, 0.3), 0, { op: 'cut' })
      c.torus(v(0, -0.028, -0.008), r(0.098), r(0.011), { scale: [1, 1, 1.06], ...P, k: r(0.01) })
      c.cyl(v(0, 0.012, -0.008), r(0.097), r(0.018), 0, { op: 'paint', col: band, pat: PAT.cloth, scale: [1, 1, 1.07] })
      lo = v(-0.13, -0.06, -0.14)
      hi = v(0.13, 0.12, 0.14)
      break
    case 'papakha':
      // папаха: высокая, из курчавого меха
      c.cyl(v(0, 0.07, -0.004), r(0.094), r(0.14), r(0.022), { op: 'add', scale: [1, 1, 1.06], pat: PAT.fur })
      c.bump(v(0, 0.07, 0), r(0.13), (x, y, z) => (Math.sin(x * 900) * Math.sin(y * 850) * Math.sin(z * 950) + 1) * 0.0018 * s)
      lo = v(-0.13, -0.04, -0.13)
      hi = v(0.13, 0.17, 0.13)
      break
    case 'helmet':
      // пожарная каска: медь, гребень
      c.sphere(v(0, 0.03, -0.004), r(0.096), { op: 'add', scale: [1, 0.95, 1.1], pat: PAT.metal })
      c.box(v(0, -0.07, 0), v(0.3, 0.14, 0.3), 0, { op: 'cut' })
      c.cyl(v(0, 0.0, -0.03), r(0.13), r(0.008), r(0.003), { scale: [1, 1, 1.2], pat: PAT.metal, k: r(0.01) })
      c.box(v(0, 0.12, -0.004), v(0.014, 0.05, 0.2), r(0.006), { pat: PAT.metal, k: r(0.01) })
      lo = v(-0.15, -0.04, -0.19)
      hi = v(0.15, 0.17, 0.17)
      break
  }
  return { clay: c, lo, hi, step: r(0.0065) }
}

// ───────────── перечень частей ─────────────

export type PartKind = 'pelvis' | 'thigh' | 'shin' | 'foot' | 'skirt' | 'torso' | 'upper' | 'fore' | 'hand' | 'head' | 'brows' | 'stache' | 'hat'
export interface PartSpec {
  key: string
  kind: PartKind
  g?: 1 | -1
  /** Во сколько раз крупнее сетка (облегчённая копия для общих планов). */
  coarse?: number
  /** Манера кукол. */
  manner?: Manner
}

/** Облегчённая копия части — для дальних планов. */
export function coarseSpec(spec: PartSpec): PartSpec {
  return { ...spec, key: spec.key + ':lo', coarse: 2.3 }
}

/** Все части куклы в двух подробностях: сперва лёгкие, потом подробные. */
export function allSpecs(L: DollLook): PartSpec[] {
  const specs = partSpecs(L)
  return [...specs.map(coarseSpec), ...specs]
}

const K = (part: string, ...xs: unknown[]) => manner + '|' + part + ':' + JSON.stringify(xs)

export function hasSkirt(L: DollLook): boolean {
  return (L.outfit.len ?? 0) > 0.3 || L.outfit.top === 'dress'
}

/** Какие части нужны кукле. Ключ — по тому, что влияет на деталь: одинаковые части лепятся один раз. */
export function partSpecs(L: DollLook): PartSpec[] {
  const O = L.outfit
  const body = [L.h, L.build, L.thin, L.belly, L.female]
  if (manner === 'peg') {
    const pegs: PartSpec[] = [
      { kind: 'pelvis', key: K('pelvis', body, O) },
      { kind: 'torso', key: K('torso', body, O) },
      { kind: 'upper', key: K('upper', body, O.coat, O.shiny, O.top) },
      { kind: 'fore', key: K('fore', body, O.coat, O.shiny, O.top, O.fur) },
      { kind: 'hand', g: 1, key: K('hand', L.h, L.skin) },
      { kind: 'hand', g: -1, key: K('hand', L.h, L.skin) },
      { kind: 'head', key: K('head', L.h, L.skin, L.face?.cheeks, L.hair, L.beard, L.pegTint) },
    ]
    if (L.stache) pegs.push({ kind: 'stache', key: K('stache', L.h, L.stache) })
    if (L.hat) pegs.push({ kind: 'hat', key: K('hat', L.h, L.hat) })
    for (const o of pegs) o.manner = manner
    return pegs
  }
  // под платьем ноги не видны — их не лепим (кроме обуви)
  const legs = O.top !== 'dress'
  const out: PartSpec[] = [
    ...(legs
      ? ([
          { kind: 'pelvis', key: K('pelvis', body, O.legs, O.stripes) },
          { kind: 'thigh', key: K('thigh', body, O.legs, O.stripes) },
          { kind: 'shin', key: K('shin', body, O.legs, O.stripes, O.tied) },
        ] as PartSpec[])
      : []),
    { kind: 'foot', key: K('foot', body, O.boots, O.bootH, O.squareToe) },
    { kind: 'torso', key: K('torso', body, O) },
    { kind: 'upper', key: K('upper', body, O.coat, O.shiny, O.top) },
    { kind: 'fore', key: K('fore', body, O.coat, O.shiny, O.top, O.shirt, O.fur) },
    { kind: 'hand', g: 1, key: K('hand', 1, L.h, L.female, L.skin) },
    { kind: 'hand', g: -1, key: K('hand', -1, L.h, L.female, L.skin) },
    { kind: 'head', key: K('head', L.h, L.female, L.skin, L.face, L.hair, L.beard, L.stubble) },
  ]
  if (L.brows && !isSimple(manner)) out.push({ kind: 'brows', key: K('brows', L.h, L.brows, L.face?.brow) })
  if (hasSkirt(L)) for (const g of [1, -1] as const) out.push({ kind: 'skirt', g, key: K('skirt', g, body, O) })
  if (L.stache) out.push({ kind: 'stache', key: K('stache', L.h, L.stache) })
  if (L.hat) out.push({ kind: 'hat', key: K('hat', L.h, L.hat) })
  for (const o of out) o.manner = manner
  return out
}

export function buildPart(L: DollLook, spec: PartSpec): Part {
  M = spec.manner ?? 'detailed'
  const part = sculptPart(L, spec)
  if (spec.coarse) part.step *= spec.coarse
  return part
}

function sculptPart(L: DollLook, spec: PartSpec): Part {
  const D = dims(L, M)
  if (M === 'peg') {
    switch (spec.kind) {
      case 'pelvis':
        return pegBasePart(L, D)
      case 'torso':
        return pegTorsoPart(L, D)
      case 'upper':
        return pegArmPart(L, D, 'upper')
      case 'fore':
        return pegArmPart(L, D, 'fore')
      case 'hand':
        return pegHandPart(L, D)
      case 'head':
        return pegHeadPart(L, D)
      case 'stache':
        return pegStachePart(L, D)
      default:
        break
    }
  }
  switch (spec.kind) {
    case 'pelvis':
      return pelvisPart(L, D)
    case 'thigh':
      return thighPart(L, D)
    case 'shin':
      return shinPart(L, D)
    case 'foot':
      return footPart(L, D)
    case 'skirt':
      return skirtPart(L, D, spec.g ?? 1)
    case 'torso':
      return torsoPart(L, D)
    case 'upper':
      return upperArmPart(L, D)
    case 'fore':
      return forearmPart(L, D)
    case 'hand':
      return handPart(L, D, spec.g ?? 1)
    case 'head':
      return headPart(L, D)
    case 'brows':
      return browsPart(L, D)
    case 'stache':
      return stachePart(L, D)
    default:
      return hatPart(L.hat!, D)
  }
}
