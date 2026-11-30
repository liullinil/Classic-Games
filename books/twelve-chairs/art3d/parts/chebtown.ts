// Чебоксары с Волги (глава XXXV «И др.»): высокий правый берег, город на холмах — деревянные домики, каменные
// присутствия Чувашской республики, «несколько весьма интересных церквей» с синими куполами; внизу — песчаный
// берег, пристань-дебаркадер «ЧЕБОКСАРЫ» и базар.
// Путеводитель: «Обращаем внимание на очень красиво расположенный г. Чебоксары… Основанный в 1555 году город
// сохранил несколько весьма интересных церквей. Помимо административных учреждений Чувашской республики, здесь
// имеются: рабочий факультет, партийная школа, педагогический техникум, две школы второй ступени, музей, научное
// общество и библиотека. На чебоксарской пристани и на базаре можно видеть чувашей и черемис»; с лодки —
// «Синие купола Чебоксар плыли словно корабли».
// Ею пользуются сцены boat (город вдали, над утренним туманом) и cheboksary (берег вблизи).
//
// Оси детали: x — вдоль берега (река течёт к +x), z — от воды в глубь берега (урез — z = 0), y — вверх.
// Фасады смотрят к реке (в −z).

import * as THREE from 'three'
import { roof, type Kit, type V3 } from '../../../../src/stage3d/kit'
import { canvasTex, planks, plaster, prng, roofTin, signTex, speckle, stains } from '../../../../src/stage3d/textures'
import { cart } from './town'
import { barkMat, crown, leafMat, slopeTex } from './summer'
import { sandTex } from './volga'

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

/** Гребень холма (z), его высота, край пляжа (z), пределы склона по x. */
export const CHEB = { crest: 46, h: 30, beach: 8, x0: -120, x1: 170 }
/** Пристань-дебаркадер: середина понтона (в воде), сходни на берег. */
export const CHEB_PIER = { x: 22, z: -8, L: 22, W: 6.4 }
/** Базар — на нижнем склоне правее пристани. */
export const CHEB_BAZAAR = { x0: 34, x1: 52, z0: 3.6, z1: 9.6 }

/** Высота берега в точке (x, z) детали: пляж у воды, склон к гребню, овраг речки Чебоксарки у x ≈ −26. */
export function chebY(x: number, z: number): number {
  if (z <= CHEB.beach) return Math.max(-0.5, Math.min(0.55, z * 0.075))
  const u = smooth(CHEB.beach, CHEB.crest, z)
  const rav = Math.exp(-((x + 26) * (x + 26)) / 180)
  const bump = Math.sin(x * 0.09 + z * 0.05) * 1.3 + Math.sin(x * 0.031 - 1.3) * 2.4
  return 0.6 + (CHEB.h + bump) * u * (1 - 0.58 * rav)
}

// ───────────── фактуры ─────────────

function pierSignTex(): THREE.CanvasTexture {
  return signTex('cheb-pier', 5.2, 0.8, [{ text: 'ЧЕБОКСАРЫ', size: 0.5, color: '#1c1915', ls: 0.24 }], { bg: '#ece4cf', border: '#1c1915', worn: 0.35, pad: 0.08 })
}

/** Вывеска присутствия: «ЦИК ЧУВАШСКОЙ АССР» — красный флаг над ним ставит сама деталь. */
function govSignTex(): THREE.CanvasTexture {
  return signTex('cheb-gov', 6, 0.7, [{ text: 'ЦИК ЧУВАШСКОЙ А.С.С.Р.', size: 0.34, color: '#efe6d0', ls: 0.12 }], { bg: '#7a2a20', border: '#efe6d0', worn: 0.3, pad: 0.06 })
}

/** Окна в ряд на тёмном фасаде дальнего дома — одной фактурой (вдали отдельные рамы не нужны). */
function rowWinTex(): THREE.CanvasTexture {
  return canvasTex('cheb-winrow', 256, 64, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    for (let i = 0; i < 4; i++) {
      const x = 14 + i * 62
      ctx.fillStyle = '#e8e2d2'
      ctx.fillRect(x - 4, 10, 40, 46)
      ctx.fillStyle = '#2a3036'
      ctx.fillRect(x, 14, 32, 38)
      ctx.fillStyle = '#e8e2d2'
      ctx.fillRect(x + 14, 14, 3, 38)
      ctx.fillRect(x, 30, 32, 3)
    }
    speckle(ctx, w, h, rnd, 200, 0.1)
  })
}

// ───────────── церковь ─────────────

/** Луковица купола: профиль [радиус, высота] на единичную высоту. */
const ONION: [number, number][] = [
  [0.001, 0],
  [0.36, 0.0],
  [0.45, 0.12],
  [0.52, 0.3],
  [0.5, 0.46],
  [0.4, 0.62],
  [0.24, 0.78],
  [0.1, 0.9],
  [0.04, 0.97],
  [0.001, 1],
]

interface ChurchMats {
  wall: THREE.Material
  trim: THREE.Material
  dome: THREE.Material
  gold: THREE.Material
  roof: THREE.Material
  dark: THREE.Material
}

/** Барабан с луковицей и крестом: x, y, z — низ барабана; r — радиус барабана. */
function cupola(k: Kit, g: THREE.Object3D, M: ChurchMats, x: number, y: number, z: number, r: number, hDrum: number): number {
  k.cyl(r, r * 1.04, hDrum, M.wall, x, y, z, { parent: g, seg: 12 })
  k.cyl(r * 1.1, r * 1.1, 0.18 * r, M.trim, x, y + hDrum - 0.1, z, { parent: g, seg: 12 })
  const H = r * 2.5
  const prof = ONION.map(([a, b]) => [a * r * 2.6, b * H] as [number, number])
  k.lathe(prof, M.dome, x, y + hDrum + 0.05, z, { parent: g })
  const top = y + hDrum + H
  k.box(0.08 * r, 1.4 * r, 0.08 * r, M.gold, x, top - 0.05, z, { parent: g, cast: false })
  k.box(0.6 * r, 0.07 * r, 0.08 * r, M.gold, x, top + 0.85 * r, z, { parent: g, cast: false })
  k.box(0.4 * r, 0.06 * r, 0.08 * r, M.gold, x, top + 0.45 * r, z, { parent: g, cast: false, rz: -14 })
  return top
}

/** Окна-щели и аркатура на белой стене (тёмные плоскости), стена — плоскость z фасада. */
function slits(k: Kit, g: THREE.Object3D, M: ChurchMats, x0: number, x1: number, y: number, z: number, n: number, hh = 1.4): void {
  for (let i = 0; i < n; i++) {
    const x = x0 + ((i + 0.5) / n) * (x1 - x0)
    k.plane(0.55, hh, M.dark, x, y, z, { parent: g, ry: 180 })
  }
}

/**
 * Церковь: четверик под четырёхскатной кровлей, трапезная, колокольня ярусами; один или пять синих куполов.
 * x, y, z — середина низа четверика (z — середина по глубине).
 */
function church(k: Kit, g: THREE.Object3D, M: ChurchMats, x: number, y: number, z: number, o: { five?: boolean; s?: number; tower?: 'left' | 'right' | null; tent?: boolean } = {}): V3 {
  const s = o.s ?? 1
  const W = 8 * s
  const H = 8.5 * s
  // четверик (низ уходит в склон)
  k.box(W, H + 2, W, M.wall, x, y - 2, z, { parent: g })
  k.box(W + 0.5, 0.4 * s, W + 0.5, M.trim, x, y + H - 0.2, z, { parent: g })
  // кровля — низкая пирамида
  const pyr = new THREE.Mesh(new THREE.ConeGeometry(W * 0.74, 1.8 * s, 4, 1), M.roof)
  pyr.rotation.y = Math.PI / 4
  pyr.position.set(x, y + H + 0.2 + 0.9 * s, z)
  pyr.castShadow = true
  g.add(pyr)
  slits(k, g, M, x - W / 2 + 0.6, x + W / 2 - 0.6, y + H * 0.55, z - W / 2 - 0.03, 3, 1.6 * s)
  slits(k, g, M, x - W / 2 + 0.6, x + W / 2 - 0.6, y + H * 0.2, z - W / 2 - 0.03, 3, 1.4 * s)
  // главный купол и, если пятиглавый, четыре малых
  const top = cupola(k, g, M, x, y + H + 1.0 * s, z, 1.45 * s, 2.6 * s)
  if (o.five) for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) cupola(k, g, M, x + dx * W * 0.32, y + H + 0.6 * s, z + dz * W * 0.32, 0.8 * s, 1.6 * s)
  // трапезная и колокольня
  const side = o.tower === 'right' ? 1 : -1
  if (o.tower !== null) {
    const tx = x + side * (W / 2 + 4.4 * s)
    k.box(8 * s, 5 * s + 2, 7 * s, M.wall, x + side * (W / 2 + 2.0 * s), y - 2, z + 0.5 * s, { parent: g })
    const r2 = k.box(8.4 * s, 0.3, 7.4 * s, M.roof, x + side * (W / 2 + 2.0 * s), y + 5 * s, z + 0.5 * s, { parent: g })
    r2.castShadow = true
    slits(k, g, M, x + side * (W / 2 + 0.4 * s), x + side * (W / 2 + 3.6 * s), y + 2.6 * s, z - 3.0 * s - 0.03, 2, 1.3 * s)
    // колокольня: три яруса
    const ty = y + 0
    k.box(4.4 * s, 9 * s + 2, 4.4 * s, M.wall, tx + side * 2.2 * s, ty - 2, z - 1.2 * s, { parent: g })
    k.box(3.4 * s, 4.2 * s, 3.4 * s, M.wall, tx + side * 2.2 * s, ty + 9 * s, z - 1.2 * s, { parent: g })
    slits(k, g, M, tx + side * 2.2 * s - 1.1 * s, tx + side * 2.2 * s + 1.1 * s, ty + 10.8 * s, z - 1.2 * s - 1.73 * s, 2, 2.0 * s)
    k.box(3.8 * s, 0.35 * s, 3.8 * s, M.trim, tx + side * 2.2 * s, ty + 13.2 * s, z - 1.2 * s, { parent: g })
    if (o.tent) {
      const tent = new THREE.Mesh(new THREE.ConeGeometry(2.1 * s, 5.2 * s, 8, 1), M.dome)
      tent.position.set(tx + side * 2.2 * s, ty + 13.5 * s + 2.6 * s, z - 1.2 * s)
      tent.castShadow = true
      g.add(tent)
      k.box(0.12, 1.4 * s, 0.12, M.gold, tx + side * 2.2 * s, ty + 18.6 * s, z - 1.2 * s, { parent: g, cast: false })
    } else cupola(k, g, M, tx + side * 2.2 * s, ty + 13.5 * s, z - 1.2 * s, 0.9 * s, 1.4 * s)
  }
  return [x, top + 1.2 * s, z]
}

// ───────────── дома ─────────────

interface HouseMats {
  logs: THREE.Material
  boards: THREE.Material
  plaster: THREE.Material[]
  roofs: THREE.Material[]
  dark: THREE.Material
  frame: THREE.Material
  winRow: THREE.Material
}

/**
 * Стёкла окон: тёмные днём (dark) и светящиеся вечером (lit) — две слитые сетки на одних местах; показывается одна
 * из двух, так что совпадающие плоскости не мерцают.
 */
interface Panes {
  dark: THREE.Group
  lit: THREE.Group
  darkM: THREE.Material
  litM: THREE.Material
}
function pane(k: Kit, P: Panes, w: number, h: number, x: number, y: number, z: number, canLit: boolean): void {
  k.plane(w, h, P.darkM, x, y, z, { parent: P.dark, ry: 180 })
  k.plane(w, h, canLit ? P.litM : P.darkM, x, y, z, { parent: P.lit, ry: 180 })
}

/** Домик на склоне: фасад к реке, задняя стена уходит в гору; окна, двускатная кровля. */
function house(k: Kit, g: THREE.Object3D, M: HouseMats, P: Panes, x: number, z: number, o: { w: number; d: number; h: number; wall: THREE.Material; roofM: THREE.Material; wins: number; far: boolean; floors?: number }): void {
  const yF = chebY(x, z - o.d / 2)
  const yB = chebY(x, z + o.d / 2)
  const y0 = Math.min(yF, yB) - 0.4
  const top = yF + o.h
  k.box(o.w, top - y0, o.d, o.wall, x, y0, z, { parent: g })
  roof(k, o.w, o.d, o.h * 0.32, o.roofM, x - o.w / 2, top, z + o.d / 2, { parent: g, over: 0.35, thick: 0.12 })
  const fz = z - o.d / 2 - 0.02
  const floors = o.floors ?? 1
  if (o.far) {
    // вдали окна — полосой одной фактуры
    for (let f = 0; f < floors; f++) k.plane(o.w * 0.8, 1.0, M.winRow, x, yF + 1.3 + f * 3, fz - 0.01, { parent: g, ry: 180 })
  } else
    for (let f = 0; f < floors; f++)
      for (let i = 0; i < o.wins; i++) {
        const wx = x - o.w / 2 + ((i + 0.5) / o.wins) * o.w
        const wy = yF + 1.05 + f * 3.0
        k.box(0.86, 1.18, 0.06, M.frame, wx, wy - 0.06, fz + 0.03, { parent: g })
        pane(k, P, 0.7, 1.0, wx, wy + 0.5, fz - 0.015, (i + f + Math.round(x)) % 3 !== 1)
      }
}

export interface ChebTown {
  root: THREE.Group
  /** Купола: вершины крестов главных глав — в осях детали. */
  domes: V3[]
  /** Флаг над присутствием (колышется). */
  flag: THREE.Object3D
}

/**
 * Город на высоком берегу. far — вид с реки издали (меньше подробностей, без базара); иначе — с пристанью вблизи,
 * базаром (лотки, телеги) и пляжем.
 */
export function chebTown(k: Kit, o: { parent?: THREE.Object3D; x?: number; z?: number; ry?: number; far?: boolean } = {}): ChebTown {
  const root = k.group(o.x ?? 0, 0, o.z ?? 0, { parent: o.parent, ry: o.ry })
  const g = k.group(0, 0, 0, { parent: root })
  const far = !!o.far
  const rnd = prng(3557)
  // ── земля: пляж у воды и склон до гребня (общая кромка по z = CHEB.beach — без нахлёста) ──
  const ground = (z0: number, z1: number, nz: number, m: THREE.Material) => {
    const W = CHEB.x1 - CHEB.x0
    const geo = new THREE.PlaneGeometry(W, z1 - z0, Math.round(W / 2.5), nz)
    geo.rotateX(-Math.PI / 2)
    geo.translate((CHEB.x0 + CHEB.x1) / 2, 0, (z0 + z1) / 2)
    const pos = geo.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) pos.setY(i, chebY(pos.getX(i), pos.getZ(i)))
    geo.computeVertexNormals()
    const mesh = new THREE.Mesh(geo, m)
    mesh.receiveShadow = true
    g.add(mesh)
  }
  ground(-3, CHEB.beach, 4, k.tex(sandTex(), [6, 6], { rough: 1 }))
  ground(CHEB.beach, 90, 34, k.texN(slopeTex('cheb', '#6e7646'), 18, 6, { rough: 1 }))
  // ── материалы ──
  const CM: ChurchMats = {
    wall: k.tex(plaster('#ece6d8', { worn: 0.4, key: 'cheb-church' }), [3, 3], { rough: 0.9 }),
    trim: k.mat('#f4f0e6', { rough: 0.8 }),
    dome: k.mat('#3b5e9e', { rough: 0.35, metal: 0.25 }),
    gold: k.mat('#d8b04a', { rough: 0.3, metal: 0.85 }),
    roof: k.mat('#55705e', { rough: 0.6, metal: 0.2 }),
    dark: k.mat('#2a2c30', { rough: 0.6 }),
  }
  const HM: HouseMats = {
    logs: k.tex(planks('#6a5640', { dir: 'h', n: 9, worn: 0.8, key: 'cheb-logs' }), [2.4, 2.4], { rough: 1 }),
    boards: k.tex(planks('#8a7a60', { dir: 'v', n: 12, worn: 0.6, key: 'cheb-boards' }), [2.4, 2.4], { rough: 0.95 }),
    plaster: [
      k.tex(plaster('#e6dcc4', { worn: 0.6, key: 'cheb-h1' }), [3, 3], { rough: 0.95 }),
      k.tex(plaster('#d8c49a', { worn: 0.6, key: 'cheb-h2' }), [3, 3], { rough: 0.95 }),
      k.tex(plaster('#dcc8c0', { worn: 0.6, key: 'cheb-h3' }), [3, 3], { rough: 0.95 }),
    ],
    roofs: [k.tex(roofTin('#5a6e5c'), [2, 2], { rough: 0.6, metal: 0.25 }), k.tex(roofTin('#7a4a36'), [2, 2], { rough: 0.6, metal: 0.25 }), k.tex(roofTin('#6a6660'), [2, 2], { rough: 0.6, metal: 0.25 })],
    dark: k.mat('#2a3036', { rough: 0.3, metal: 0.2 }),
    frame: k.mat('#e8e2d2', { rough: 0.7 }),
    winRow: k.mat('#ffffff', { map: rowWinTex(), rough: 0.7, transparent: true }),
  }
  const P: Panes = {
    dark: k.group(0, 0, 0, { parent: root }),
    lit: k.group(0, 0, 0, { parent: root }),
    darkM: HM.dark,
    litM: k.mat('#000000', { emissive: '#f2c261', emissiveIntensity: 1.6, rough: 0.5 }),
  }
  // ── церкви («несколько весьма интересных церквей»): собор пятиглавый на склоне, приходские — по гребню ──
  const domes: V3[] = []
  const site: [number, number, number][] = []
  const placeChurch = (x: number, z: number, opt: Parameters<typeof church>[6]) => {
    domes.push(church(k, g, CM, x, chebY(x, z - 4), z, opt))
    site.push([x, z, 13 * (opt?.s ?? 1)])
  }
  placeChurch(4, 24, { five: true, s: 1.05, tower: 'left', tent: true })
  placeChurch(-58, 40, { s: 0.85, tower: 'right' })
  placeChurch(48, 30, { s: 0.9, tower: 'left', tent: true })
  placeChurch(96, 44, { five: true, s: 0.95, tower: 'right' })
  placeChurch(-12, 54, { s: 0.75, tower: null })
  // ── присутствие ЦИК (каменное, двухэтажное) с красным флагом ──
  const govX = 22
  const govZ = 15
  {
    const yF = chebY(govX, govZ - 4)
    const w = 16
    k.box(w, 8, 8, HM.plaster[1], govX, yF - 1.5, govZ, { parent: g })
    roof(k, w, 8, 1.6, HM.roofs[0], govX - w / 2, yF + 6.5, govZ + 4, { parent: g, over: 0.4 })
    for (let f = 0; f < 2; f++)
      for (let i = 0; i < 6; i++) pane(k, P, 1.0, 1.5, govX - w / 2 + 1.4 + i * 2.65, yF + 1.8 + f * 3.0, govZ - 4.03, !far && (i + f) % 2 === 0)
    k.plane(5.6, 0.66, k.mat('#ffffff', { map: govSignTex(), rough: 0.7 }), govX, yF + 3.85, govZ - 4.04, { parent: g, ry: 180 })
  }
  const flagPole = k.group(govX, chebY(govX, govZ) + 8.0, govZ - 2.0)
  k.cyl(0.05, 0.06, 4.0, k.mat('#2a2622', { rough: 0.6 }), 0, 0, 0, { parent: flagPole })
  const flag = k.group(0, 3.7, 0, { parent: flagPole })
  const flagM = k.mat('#c8321f', { rough: 0.8, side: THREE.DoubleSide })
  const fg = new THREE.PlaneGeometry(1.8, 1.1, 8, 1)
  fg.translate(0.9, -0.55, 0)
  const flagMesh = new THREE.Mesh(fg, flagM)
  flagMesh.rotation.y = Math.PI / 2
  flagMesh.castShadow = false
  flag.add(flagMesh)
  root.add(flagPole)
  // ── дома: ряды по склону; в овраге и у церквей — пусто ──
  const busy = (x: number, z: number, r: number) => site.some(([sx, sz, sr]) => Math.hypot(sx - x, sz - z) < sr + r) || Math.hypot(govX - x, govZ - z) < 11 + r
  const rows = far ? [12, 19, 27, 35, 44, 53, 62] : [12, 18, 25, 32, 40, 48, 56, 64]
  for (const [ri, rz] of rows.entries()) {
    let x = CHEB.x0 + 6 + rnd() * 6
    while (x < CHEB.x1 - 8) {
      const w = 5 + rnd() * 3.5
      const d = 4.5 + rnd() * 1.5
      const zz = rz + (rnd() - 0.5) * 2.5
      const ravine = Math.abs(x + 26) < 7 && zz < 40
      if (!ravine && !busy(x, zz, w / 2 + 1)) {
        const stone = rnd() < (ri < 3 ? 0.35 : 0.15)
        const wall = stone ? HM.plaster[Math.floor(rnd() * 3)] : rnd() < 0.55 ? HM.logs : HM.boards
        house(k, g, HM, P, x, zz, { w, d, h: stone ? 6.0 : 3.2 + rnd() * 0.6, wall, roofM: HM.roofs[Math.floor(rnd() * 3)], wins: Math.max(2, Math.round(w / 1.8)), far, floors: stone ? 2 : 1 })
      }
      x += w + 2.5 + rnd() * (far ? 9 : 7)
    }
  }
  // ── деревья: сады и рощицы по склону ──
  const leaf = leafMat(k, '#6e8a4c')
  const bark = barkMat(k, '#4a4036')
  const nTrees = far ? 34 : 48
  for (let i = 0; i < nTrees; i++) {
    const x = CHEB.x0 + 8 + rnd() * (CHEB.x1 - CHEB.x0 - 16)
    const z = 10 + rnd() * 60
    if (busy(x, z, 3)) continue
    const y = chebY(x, z)
    const h = 6 + rnd() * 5
    k.cyl(0.12, 0.18, h * 0.5, bark, x, y - 0.2, z, { parent: g, seg: 6 })
    if (far)
      // с реки — простые шары: кроны вдали не различить, а лепить их долго
      for (let j = 0; j < 3; j++) k.ball(h * (j ? 0.2 : 0.26), leaf, x + (j - 1) * h * 0.18, y + h * (0.6 + (j % 2) * 0.08), z + (j === 1 ? 0.6 : 0), { parent: g, seg: 8, scale: [1, 0.85, 1] })
    else crown(k, leaf, x, y + h * 0.62, z, h * 0.32, { parent: g, seed: 100 + i, n: 6, flat: 0.8 })
  }
  // ── пристань-дебаркадер: понтон, домик с вывеской к реке, сходни на берег ──
  const Pr = CHEB_PIER
  const pg = k.group(Pr.x, 0, Pr.z, { parent: g })
  k.box(Pr.L, 1.2, Pr.W, k.mat('#2a2622', { rough: 0.7 }), 0, -0.55, 0, { parent: pg })
  k.box(Pr.L + 0.2, 0.08, Pr.W + 0.2, k.mat('#8a7458', { rough: 0.9 }), 0, 0.65, 0, { parent: pg })
  const pierWall = k.mat('#e4dccb', { rough: 0.8 })
  k.box(Pr.L - 4, 2.6, Pr.W - 2.0, pierWall, 0, 0.73, 0.2, { parent: pg })
  k.box(Pr.L - 8, 2.2, Pr.W - 2.8, pierWall, 0, 3.33, 0.2, { parent: pg })
  for (const [y, w, d] of [
    [3.33, Pr.L - 3.4, Pr.W - 1.4],
    [5.53, Pr.L - 7.4, Pr.W - 2.2],
  ] as const) k.box(w, 0.12, d, k.mat('#5a6e64', { rough: 0.6, metal: 0.2 }), 0, y, 0.2, { parent: pg })
  k.plane(6.0, 0.92, k.mat('#ffffff', { map: pierSignTex(), rough: 0.8 }), 0, 4.6, 0.2 - (Pr.W - 2.8) / 2 - 0.02, { parent: pg, ry: 180 })
  for (let i = 0; i < 6; i++) pane(k, P, 1.0, 1.1, Pr.x - Pr.L / 2 + 3.2 + i * 2.9, 1.95, Pr.z + 0.2 - (Pr.W - 2.0) / 2 - 0.02, !far)
  const railM = k.mat('#dcd6c6', { rough: 0.7 })
  for (let x = -Pr.L / 2; x <= Pr.L / 2; x += 1.6) k.box(0.05, 0.95, 0.05, railM, x, 0.73, -Pr.W / 2 + 0.08, { parent: pg, cast: false })
  k.box(Pr.L, 0.05, 0.05, railM, 0, 1.66, -Pr.W / 2 + 0.08, { parent: pg, cast: false })
  // сходни — с понтона на пляж
  const gang = k.box(1.6, 0.08, 6.8, k.mat('#7a6448', { rough: 0.9 }), 4, 0.2, Pr.W / 2 + 3.0, { parent: pg })
  gang.rotation.x = -4 * (Math.PI / 180)
  for (const sx of [-0.8, 0.8]) k.box(0.05, 0.9, 6.8, railM, 4 + sx, 0.3, Pr.W / 2 + 3.0, { parent: pg, cast: false })
  // ── базар: лотки под навесами, бочки, мешки, телеги ──
  if (!far) {
    const B = CHEB_BAZAAR
    const canvases = [k.mat('#e8e0cc', { rough: 1, side: THREE.DoubleSide }), k.mat('#c8b896', { rough: 1, side: THREE.DoubleSide }), k.mat('#b8322a', { rough: 1, side: THREE.DoubleSide })]
    const wood = k.mat('#6a5440', { rough: 0.9 })
    const goods = [k.mat('#c8a050', { rough: 0.9 }), k.mat('#8a9a5a', { rough: 0.9 }), k.mat('#c84a2a', { rough: 0.8 }), k.mat('#e8dcc0', { rough: 0.9 })]
    for (let i = 0; i < 4; i++) {
      const x = B.x0 + 2.2 + i * 4.4
      const z = B.z0 + 1.6 + (i % 2) * 2.4
      const y = chebY(x, z)
      k.box(2.6, 0.9, 1.1, wood, x, y - 0.05, z, { parent: g })
      for (const dx of [-1.2, 1.2]) for (const dz of [-0.6, 0.6]) k.box(0.07, 2.2, 0.07, wood, x + dx, y, z + dz, { parent: g })
      const aw = k.box(3.0, 0.04, 1.7, canvases[i % 3], x, y + 2.2, z - 0.1, { parent: g })
      aw.rotation.x = -10 * (Math.PI / 180)
      for (let j = 0; j < 5; j++) k.ball(0.14 + (j % 2) * 0.04, goods[(i + j) % 4], x - 0.9 + j * 0.45, y + 0.97, z + (j % 2 ? 0.15 : -0.15), { parent: g, scale: [1.2, 0.7, 1], seg: 8 })
    }
    for (let i = 0; i < 5; i++) k.cyl(0.32, 0.36, 0.8, k.mat('#5a4430', { rough: 0.9 }), B.x0 + 1 + i * 1.1, chebY(B.x0 + 1, B.z1) - 0.05, B.z1 + (i % 2) * 0.6, { parent: g, seg: 10 })
    cart(k, B.x1 + 3, B.z0 + 2.8, { ry: 200, load: 'sacks', parent: g })
    cart(k, B.x0 - 4, B.z1 - 0.5, { ry: 160, load: 'hay', parent: g })
  }
  k.bake(g)
  // стёкла: днём тёмные, вечером — светятся (одна из двух слитых сеток)
  k.bake(P.dark)
  k.bake(P.lit)
  P.lit.visible = false
  k.timed.push((_t, on) => {
    P.lit.visible = on
    P.dark.visible = !on
  })
  // флаг полощется
  const fpos = fg.attributes.position as THREE.BufferAttribute
  const fx0 = Float32Array.from(fpos.array as Float32Array)
  k.anim((t) => {
    for (let i = 0; i < fpos.count; i++) {
      const x = fx0[i * 3]
      fpos.setZ(i, Math.sin(t * 3.2 - x * 2.4) * 0.12 * (x / 1.8))
    }
    fpos.needsUpdate = true
  })
  void stains
  return { root, domes, flag }
}
