// Деревянные куколки-кегли: точёное тело, голова-шар без черт лица, ручки с шариками-кистями.
// Лицо игрок додумывает сам; героев различают силуэт, головной убор и одна-две приметы
// (пенсне и усы, картуз, чепец, борода). Тело стоит на основании, ног нет.
// Кукла смотрит в +Z, её левая сторона — +X. Части лепятся в тех же осях, что и у подробной куклы:
// основание — от таза, корпус — от талии, голова — от шеи, руки — от плеча.

import { mix, PAT, shade, type Dims, type DollLook, type Part } from './doll-parts'
import { Clay, type P3 } from './sculpt'

/** Натуральное дерево для лиц и кистей — единое для всех кукол. */
export const PEG_WOOD = '#d8b58c'
/** Радиус головы-шара и его центр над шеей (в долях роста 1,75 м). */
export const PEG_HEAD = { r: 0.112, y: 0.03 }

const long = (L: DollLook) => (L.outfit.len ?? 0) > 0.3 || L.outfit.top === 'dress'

/** Основание: брюки с носками сапог — или колокол долгополой одежды до земли. */
export function pegBasePart(L: DollLook, D: Dims): Part {
  const { s, w } = D
  const O = L.outfit
  const b = L.belly ?? 0
  const r = (n: number) => n * s
  const top = r(0.07)
  const bot = -D.hipY
  const c = new Clay(long(L) ? O.coat : O.legs)
  c.k = r(0.03)
  let rb: number
  if (long(L)) {
    const dress = O.top === 'dress'
    rb = w * (dress ? 0.29 : 0.205) + r(b * 0.05)
    const rt = w * 0.132 + r(b * 0.04)
    c.frustum([0, (top + bot) / 2, 0], rb, rt, top - bot, r(0.035), { op: 'add', pat: PAT.cloth, scale: [1, 1, 0.84] })
    if (!dress) c.sym((g) => c.ell([g * w * 0.05, bot + r(0.03), rb * 0.84 - r(0.012)], [r(0.045), r(0.03), r(0.05)], { col: O.boots, pat: PAT.leather, k: r(0.012) }))
    // подол чуть отвёрнут
    c.torus([0, bot + r(0.022), 0], rb - r(0.012), r(0.014), { scale: [1, 1, 0.84], pat: PAT.cloth, k: r(0.012) })
  } else {
    rb = w * 0.122 + r(b * 0.02)
    const rt = w * 0.132 + r(b * 0.05)
    const pat = O.stripes ? PAT.stripes : PAT.cloth
    c.frustum([0, (top + bot) / 2, 0], rb, rt, top - bot, r(0.04), { op: 'add', pat, scale: [1, 1, 0.82] })
    // сапоги — тёмной полосой понизу, носки — вперёд
    const bh = Math.max(r(0.07), (O.bootH ?? 0.1) * s)
    c.cyl([0, bot + bh / 2, 0], rb + r(0.004), bh, r(0.02), { op: 'paint', col: O.boots, pat: PAT.leather, scale: [1, 1, 0.82] })
    c.sym((g) => c.ell([g * w * 0.052, bot + r(0.026), rb * 0.82 - r(0.004)], [r(0.042), r(0.026), r(0.05)], { col: O.boots, pat: PAT.leather, k: r(0.016) }))
  }
  const R = rb + r(0.06)
  return { clay: c, lo: [-R, bot - r(0.01), -R], hi: [R, top + r(0.05), R], step: r(0.009) }
}

/** Корпус: точёный цилиндр с куполом плеч; жилет, галстук, пуговицы — краской. */
export function pegTorsoPart(L: DollLook, D: Dims): Part {
  const { s, w } = D
  const O = L.outfit
  const b = L.belly ?? 0
  const r = (n: number) => n * s
  const v = (x: number, y: number, z: number): P3 => [x * w, y * s, z * s]
  const c = new Clay(O.coat)
  c.k = r(0.03)
  const bulk = O.top === 'tulup' ? 1.1 : 1
  const R = (w * 0.148 + r(b * 0.05)) * bulk
  const zs = 0.8
  const bot = long(L) ? r(-0.06) : r(-0.14)
  const top = r(0.44)
  const pat = O.shiny ? PAT.shiny : PAT.cloth
  c.cyl([0, (top + bot) / 2, 0], R, top - bot, r(0.05), { op: 'add', pat, scale: [1, 1, zs] })
  c.ell([0, top, 0], [R * 0.98, r(0.075), R * zs * 0.98], { pat, k: r(0.03) })
  if (O.top === 'dress' && L.female) c.sym((g) => c.sphere(v(g * 0.06, 0.25, 0.07), r(0.06) + r(b * 0.012), { pat, k: r(0.05) }))
  const zf = R * zs
  if (O.top === 'jacket' || O.top === 'coat' || O.top === 'tulup') {
    const inner = O.vest ?? O.shirt ?? shade(O.coat, 0.7)
    c.frustum([0, r(0.33), zf], r(0.004), w * 0.07, r(0.24), 0, { op: 'paint', col: inner, pat: O.vestStars ? PAT.stars : PAT.cloth })
    if (O.vest && O.shirt) c.frustum([0, r(0.42), zf - r(0.004)], r(0.004), w * 0.034, r(0.07), 0, { op: 'paint', col: O.shirt, pat: PAT.cloth })
    if (O.tie) c.box([0, r(0.36), zf], [r(0.016), r(0.13), r(0.08)], r(0.004), { op: 'paint', col: O.tie, pat: PAT.cloth })
    if (O.kosovorotka) c.box([w * 0.02, r(0.39), zf], [r(0.014), r(0.1), r(0.08)], r(0.004), { op: 'paint', col: shade(O.shirt ?? inner, 0.75), pat: PAT.cloth })
    if (O.top === 'jacket') {
      const btn = O.buttons ?? shade(O.coat, 0.55)
      for (const y of [0.15, 0.07]) c.sphere([0, r(y), zf + r(0.003)], r(0.009), { col: btn, pat: PAT.leather, k: r(0.004) })
    } else if (O.top === 'coat') {
      // пальто: двубортное, две строчки пуговиц
      const btn = O.buttons ?? shade(O.coat, 0.5)
      for (const y of [0.2, 0.1, 0.0]) for (const x of [-0.035, 0.035]) c.sphere([w * x, r(y), zf + r(0.003)], r(0.009), { col: btn, pat: PAT.leather, k: r(0.004) })
    }
  } else if (O.top === 'shirt') {
    // рубаха навыпуск (толстовка, гимнастёрка): стойка ворота и планка застёжки
    const col = O.shirt ?? shade(O.coat, 0.85)
    c.torus([0, top + r(0.012), 0], R * 0.46, r(0.016), { col, pat: PAT.cloth, scale: [1.1, 1, 1], k: r(0.01) })
    const px = O.kosovorotka ? w * 0.03 : 0
    c.box([px, r(0.36), zf], [r(0.018), r(0.14), r(0.06)], r(0.004), { op: 'paint', col: shade(O.coat, 0.78), pat: PAT.cloth })
    for (const y of [0.4, 0.34, 0.28]) c.sphere([px, r(y), zf + r(0.002)], r(0.0065), { col: O.buttons ?? shade(O.coat, 0.55), pat: PAT.leather, k: r(0.003) })
  } else if (O.top === 'poddevka') {
    const btn = O.buttons ?? shade(O.coat, 0.5)
    for (const t of [0, 0.33, 0.66, 1]) c.sphere([w * (0.02 + t * 0.05), r(0.4 - t * 0.3), zf - r(0.004) * t], r(0.007), { col: btn, pat: PAT.metal, k: r(0.003) })
    if (O.cross) {
      const M = { col: O.cross, pat: PAT.metal, k: r(0.004) }
      c.box([0, r(0.27), zf + r(0.004)], [r(0.014), r(0.09), r(0.012)], r(0.004), M)
      c.box([0, r(0.29), zf + r(0.005)], [r(0.054), r(0.013), r(0.012)], r(0.004), M)
    }
  } else {
    // платье: брошь, шаль на плечах
    c.sphere([0, r(0.43), zf - r(0.02)], r(0.01), { col: '#d7a03a', pat: PAT.metal, k: r(0.003) })
    if (O.shawl) {
      c.ell([0, r(0.4), 0], [R * 1.06, r(0.13), R * zs * 1.06], { op: 'paint', col: O.shawl, pat: PAT.cloth })
      c.frustum([0, r(0.36), zf], r(0.004), w * 0.06, r(0.16), 0, { op: 'paint', col: O.coat, pat: PAT.cloth })
    }
  }
  if (O.apron) c.box([0, r(0.0), zf], [w * 0.2, r(0.26), r(0.06)], r(0.01), { op: 'paint', col: O.apron, pat: PAT.cloth })
  if (O.sash) c.cyl([0, r(0.0), 0], R + r(0.008), r(0.05), r(0.012), { col: O.sash, pat: PAT.cloth, scale: [1, 1, zs], k: r(0.008) })
  if (O.belt) {
    c.cyl([0, r(0.02), 0], R + r(0.006), r(0.034), r(0.006), { col: O.belt, pat: PAT.leather, scale: [1, 1, zs], k: r(0.006) })
    c.box([0, r(0.02), zf + r(0.008)], [r(0.034), r(0.03), r(0.012)], r(0.003), { col: '#b89a5a', pat: PAT.metal, k: r(0.003) })
  }
  // меховой воротник — на любой одежде (у платья с шалью — шаль вместо него)
  if (O.fur && !(O.top === 'dress' && O.shawl)) c.torus([0, top + r(0.03), 0], R * 0.62, r(0.04), { col: O.fur, pat: PAT.fur, scale: [1.15, 1, 1], k: r(0.02) })
  // шарф, несколько раз обёрнутый вокруг шеи, и конец, свисающий на грудь
  if (O.scarf) {
    const S = { col: O.scarf, pat: PAT.cloth, k: r(0.012) }
    for (const [dy, rr] of [[0.05, 0.64], [0.088, 0.58], [0.122, 0.54]] as const) c.torus([0, top + r(dy), r(0.004)], R * rr, r(0.034), { ...S, scale: [1.08, 1, 1] })
    c.box([w * 0.05, top - r(0.06), zf + r(0.014)], [r(0.062), r(0.2), r(0.026)], r(0.01), { ...S, rot: [-10, 0, 7] })
    c.box([w * 0.05, top - r(0.155), zf + r(0.03)], [r(0.064), r(0.03), r(0.028)], r(0.006), { op: 'paint', col: shade(O.scarf, 0.7), pat: PAT.cloth })
  }
  const E = R + r(0.08)
  return { clay: c, lo: [-E, bot - r(0.03), -E], hi: [E, top + r(O.scarf ? 0.18 : 0.12), E], step: r(0.008) }
}

/** Голова-шар без черт лица; причёска, борода — гладкими формами, как резьба по дереву. */
export function pegHeadPart(L: DollLook, D: Dims): Part {
  const s = D.s
  const r = (n: number) => n * s
  const v = (x: number, y: number, z: number): P3 => [x * s, y * s, z * s]
  const R = PEG_HEAD.r
  const cy = PEG_HEAD.y
  const wood = mix(L.skin, PEG_WOOD, 1 - (L.pegTint ?? 0.2))
  const c = new Clay(wood)
  c.k = r(0.01)
  const SK = { pat: PAT.skin }
  const cheeks = L.face?.cheeks ?? 0
  c.ell(v(0, cy, 0.004), v(R * (1 + Math.max(0, cheeks) * 0.04), R * 1.03, R * 0.97), { op: 'add', ...SK })
  if (L.hair) {
    const h = new Clay(L.hair.color)
    h.k = r(0.012)
    const P = { pat: PAT.hair }
    const cap = (y: number, ry: number) => h.ell(v(0, cy + y, -0.006), v(R * 1.045, R * ry, R * 1.03), { op: 'add', ...P })
    switch (L.hair.style) {
      case 'crop':
        cap(0.012, 1.0)
        h.box(v(0, cy + R * 1.06 + 0.03, 0), v(0.4, 0.06, 0.4), 0, { op: 'scut', k: r(0.02) })
        h.ell(v(0, cy - 0.035, 0.085), v(0.13, 0.13, 0.085), { op: 'scut', k: r(0.014) })
        h.box(v(0, cy - 0.09, 0), v(0.4, 0.12, 0.4), 0, { op: 'scut', k: r(0.014) })
        break
      case 'thin':
        cap(0.0, 1.0)
        h.ell(v(0, cy + 0.07, 0.02), v(0.1, 0.07, 0.11), { op: 'scut', k: r(0.014) })
        h.ell(v(0, cy - 0.02, 0.085), v(0.13, 0.12, 0.08), { op: 'scut', k: r(0.014) })
        h.box(v(0, cy - 0.1, 0), v(0.4, 0.12, 0.4), 0, { op: 'scut', k: r(0.014) })
        break
      case 'bowl':
        cap(0.006, 1.0)
        h.ell(v(0, cy - 0.03, 0.09), v(0.13, 0.115, 0.08), { op: 'scut', k: r(0.014) })
        h.box(v(0, cy - 0.075, 0), v(0.4, 0.1, 0.4), 0, { op: 'scut', k: r(0.014) })
        break
      case 'bun':
        cap(0.012, 1.0)
        h.ell(v(0, cy - 0.03, 0.088), v(0.13, 0.125, 0.08), { op: 'scut', k: r(0.014) })
        h.box(v(0, cy - 0.09, 0), v(0.4, 0.12, 0.4), 0, { op: 'scut', k: r(0.014) })
        h.sphere(v(0, cy + 0.05, -R - 0.02), r(0.04), P)
        break
      case 'curls': {
        // кудри: шапка волос, по ней — завитки-шарики (лоб открыт)
        cap(0.016, 1.02)
        h.ell(v(0, cy - 0.032, 0.088), v(0.13, 0.12, 0.08), { op: 'scut', k: r(0.014) })
        h.box(v(0, cy - 0.085, 0), v(0.4, 0.12, 0.4), 0, { op: 'scut', k: r(0.014) })
        for (let i = 0; i < 26; i++) {
          // точки по верхней полусфере, кроме лба
          const a = i * 2.39996
          const t = (i + 0.5) / 26
          const el = Math.asin(0.15 + t * 0.85)
          const x = Math.cos(a) * Math.cos(el)
          const z = Math.sin(a) * Math.cos(el)
          const y = Math.sin(el)
          if (z > 0.55 && y < 0.75) continue
          // под шапкой (кепка, шляпа) — только завитки у висков и на затылке: макушку закрывает убор
          if (L.hat && y > 0.42) continue
          h.sphere(v(x * R * 1.04, cy + 0.016 + y * R * 1.02, -0.006 + z * R * 1.03), r(0.026), { ...P, k: r(0.01) })
        }
        break
      }
      case 'long':
        cap(0.01, 1.0)
        h.ell(v(0, cy - 0.06, -0.03), v(R * 1.08, R * 1.1, R * 0.95), { ...P, k: r(0.03) })
        h.ell(v(0, cy - 0.04, 0.085), v(0.13, 0.14, 0.085), { op: 'scut', k: r(0.014) })
        h.box(v(0, cy - 0.2, 0), v(0.4, 0.1, 0.4), 0, { op: 'scut', k: r(0.02) })
        break
    }
    c.group(h, { op: 'smooth', k: r(0.006) })
  }
  if (L.beard) {
    const bs = L.beard.size ?? 1
    const st = L.beard.style
    const b = new Clay(L.beard.color)
    b.k = r(0.02)
    const H = { pat: PAT.hair }
    // борода спускается на грудь: верх — у подбородка, низ лежит поверх груди (иначе её прячет корпус)
    if (st === 'wild') {
      // «небольшая дикая бородка»: короткая, клочьями
      b.ell(v(0, cy - 0.08, 0.074), v(0.068, 0.05 * bs, 0.056), { op: 'add', ...H })
      const tufts: [number, number, number, number][] = [
        [-0.036, -0.114, 0.09, 0.022],
        [0.01, -0.126, 0.096, 0.024],
        [0.044, -0.108, 0.088, 0.02],
        [-0.06, -0.09, 0.07, 0.018],
        [0.064, -0.082, 0.068, 0.017],
        [-0.014, -0.14, 0.09, 0.016],
      ]
      for (const [x, y, z, rr] of tufts) b.sphere(v(x, cy + y * bs, z), r(rr * bs), { ...H, k: r(0.008) })
    } else {
      b.ell(v(0, cy - 0.066, 0.07), v(0.078, 0.062 * bs, 0.062), { op: 'add', ...H })
      if (st === 'spade' || st === 'skew') b.ell(v(0, cy - 0.125 * bs, 0.1), v(0.054, 0.064 * bs, 0.035), H)
      else b.ell(v(0, cy - 0.105 * bs, 0.092), v(0.068, 0.046 * bs, 0.037), H)
      // «скошенной на один бок»: срез наискось — справа выстрижено почти до усов, слева осталось длинным
      if (st === 'skew') b.box(v(0.118, cy - 0.271, 0.08), v(0.3, 0.3, 0.3), 0, { op: 'scut', k: r(0.01), rot: [0, 0, 45] })
    }
    b.box(v(0, cy + 0.02, 0.05), v(0.4, 0.1, 0.4), 0, { op: 'scut', k: r(0.02) })
    c.group(b, { op: 'smooth', k: r(0.008) })
  }
  return { clay: c, lo: v(-0.15, cy - 0.24, -0.15), hi: v(0.15, cy + 0.17, 0.15), step: r(0.0052) }
}

/** Усы на шаре — гладкой формой; ось — под «носом». */
export function pegStachePart(L: DollLook, D: Dims): Part {
  const s = D.s
  const st = L.stache!
  const z = st.size ?? 1
  const v = (x: number, y: number, zz: number): P3 => [x * s, y * s, zz * s]
  const r = (n: number) => n * s
  const c = new Clay(st.color)
  c.k = r(0.008)
  const P = { pat: PAT.hair }
  if (st.style === 'walrus') {
    c.sym((g) => {
      c.ell(v(g * 0.02 * z, -0.024, 0.104), v(0.024 * z, 0.01, 0.014), { rot: [0, g * -18, g * -18], ...P, op: 'add' })
      c.ell(v(g * 0.04 * z, -0.04, 0.094), v(0.012, 0.018 * z, 0.012), { rot: [0, 0, g * 20], ...P })
    })
  } else if (st.style === 'tufts') {
    c.sym((g) => c.sphere(v(g * 0.018 * z, -0.024, 0.104), r(0.012 * z), { ...P, op: 'add' }))
  } else if (st.style === 'long') {
    // «нелепо длинные усы»: торчат далеко за щёки
    c.sym((g) => {
      c.cone(v(g * 0.006, -0.024, 0.108), v(g * 0.075 * z, -0.03, 0.09), r(0.011), r(0.007), { ...P, op: 'add' })
      c.cone(v(g * 0.075 * z, -0.03, 0.09), v(g * 0.15 * z, -0.04, 0.05), r(0.007), r(0.0035), P)
    })
  } else {
    c.ell(v(0, -0.024, 0.106), v(0.026 * z, 0.009, 0.012), { ...P, op: 'add' })
  }
  const X = st.style === 'long' ? 0.17 * z : 0.07
  return { clay: c, lo: v(-X, -0.07, st.style === 'long' ? 0.03 : 0.07), hi: v(X, 0.0, 0.13), step: r(0.0032), pivot: v(0, -0.022, 0.104) }
}

/** Ручка: плечо или предплечье — гладкий валик в цвет одежды. */
export function pegArmPart(L: DollLook, D: Dims, seg: 'upper' | 'fore'): Part {
  const s = D.s
  const r = (n: number) => n * s
  const k = D.limb * (L.outfit.top === 'tulup' ? 1.12 : 1)
  const len = seg === 'upper' ? D.upper : D.fore - r(0.02)
  const rad = (seg === 'upper' ? 0.046 : 0.041) * k
  const c = new Clay(L.outfit.coat)
  c.capsule([0, 0, 0], [0, -len, r(0.003)], rad, { op: 'add', pat: L.outfit.shiny ? PAT.shiny : PAT.cloth })
  if (seg === 'fore' && L.outfit.fur) c.cyl([0, -len + r(0.01), r(0.003)], rad * 1.25, r(0.04), r(0.012), { col: L.outfit.fur, pat: PAT.fur, k: r(0.008) })
  return { clay: c, lo: [-rad - r(0.03), -len - rad - r(0.02), -rad - r(0.03)], hi: [rad + r(0.03), rad + r(0.02), rad + r(0.03)], step: r(0.0075) }
}

/** Кисть — деревянный шарик. */
export function pegHandPart(L: DollLook, D: Dims): Part {
  const s = D.s
  const r = (n: number) => n * s
  const c = new Clay(mix(L.skin, PEG_WOOD, 0.8))
  c.sphere([0, r(-0.034), r(0.006)], r(0.043), { op: 'add', pat: PAT.skin })
  return { clay: c, lo: [r(-0.07), r(-0.1), r(-0.07)], hi: [r(0.07), r(0.03), r(0.07)], step: r(0.0045) }
}
