// Городской сад ночью — в объёме (глава II).
// «Ипполит Матвеевич бродил по саду, натыкаясь на скамьи и принимая окоченевшие от ранней весенней
// любви парочки за кусты». Поперёк садовой дорожки спит в тулупе гробовых дел мастер Безенчук,
// а над аллеями, в мятном лунном тумане, клубится брильянтовый дым мечтаний — три видения (vis1…vis3).
// Зритель стоит в глубине сада и смотрит к ограде с воротами, через которые забрёл Ипполит Матвеевич.

import * as THREE from 'three'
import type { Scene3D, TimePreset } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type DollLook } from '../../../src/stage3d/doll'
import { eyeAt } from '../../../src/stage3d/doll-parts'
import { tree, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, prng, roofTin, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { BEZENCHUK_TULUP, IPPOLIT_HAT, TOWNSMAN, TOWNSWOMAN, bezenchuk, ippolit } from './cast'

const INK = '#1c1915'
const PAPER = '#efe6d0'
const OCHRE = '#d7a03a'
const D2R = Math.PI / 180
const GATE_Z = -15.8
/** Безенчук лежит поперёк дорожки (точка — под тазом, голова — к +X); Ипполит Матвеевич стоит за ним. */
const BEZ: V3 = [0.25, 0, 0.6]
const IPP: V3 = [-0.3, 0, -0.75]
/** Видения: центры облаков брильянтового дыма над аллеями. */
const VIS: Record<'vis1' | 'vis2' | 'vis3', V3> = { vis1: [-5.3, 6.7, -7.8], vis2: [0, 8.3, -9.8], vis3: [5.3, 6.7, -7.8] }

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const backOut = (x: number) => 1 + 2.70158 * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2)

// ───────────── видения: кто в них ─────────────

/** Цыганка из хора: красное платье, жёлтая шаль, платок. */
const GYPSY: DollLook = {
  id: 'gypsy',
  h: 1.62,
  female: true,
  skin: '#c99a74',
  face: { age: 0.25, cheeks: 0.3, nose: { len: 1.1 }, lips: '#a8402e' },
  hair: { color: '#1a1410', style: 'long' },
  brows: '#1a1410',
  eyes: { iris: '#2e241c' },
  outfit: { top: 'dress', coat: '#a8281c', shawl: '#d7a03a', legs: '#2a1a14', boots: '#1d1915', bootH: 0 },
  hat: { type: 'kerchief', color: '#d7a03a' },
}
/** Цыган с семиструнной гитарой: красная косоворотка, чёрный пиджак. */
const GYPSY_MAN: DollLook = {
  id: 'gypsy-m',
  h: 1.74,
  skin: '#c99a74',
  face: { age: 0.35, cheeks: -0.1, jaw: 1.05, nose: { len: 1.15 } },
  hair: { color: '#14100c', style: 'bowl' },
  brows: '#14100c',
  stache: { color: '#14100c', style: 'walrus', size: 1.0 },
  eyes: { iris: '#2e241c' },
  outfit: { top: 'jacket', coat: '#1d1a17', kosovorotka: true, shirt: '#b0281c', legs: '#1d1a17', boots: '#141210', bootH: 0.32 },
}
/** «Грудастые дамские оркестры». */
const LADY: DollLook = {
  id: 'lady',
  h: 1.64,
  female: true,
  belly: 0.5,
  build: 1.05,
  skin: '#e6c4a6',
  face: { age: 0.3, cheeks: 0.7, double: 0.3, lips: '#b0402e' },
  hair: { color: '#8a5a32', style: 'bun' },
  brows: '#6a4426',
  eyes: { iris: '#4a5a6a' },
  outfit: { top: 'dress', coat: '#ece4d4', shawl: '#c9a0a8', legs: '#3a2a26', boots: '#2a211b', bootH: 0 },
}
/** «Лакейская преданность»: фрак, белый жилет, напомаженный пробор. */
const LACKEY: DollLook = {
  id: 'lackey',
  h: 1.76,
  thin: 0.4,
  skin: '#e2c2a2',
  face: { long: 1.1, age: 0.4, cheeks: -0.2, nose: { len: 1.2 } },
  hair: { color: '#2a2018', style: 'crop' },
  brows: '#2a2018',
  eyes: { iris: '#4a4a44' },
  outfit: { top: 'jacket', coat: '#16130f', vest: '#efe9dc', shirt: '#f6f2e8', tie: '#0e0c0a', legs: '#16130f', boots: '#0e0c0a', bootH: 0 },
}

// ───────────── фактуры ─────────────

/** Сырая весенняя земля сада: прошлогодняя трава, палый лист. */
function turfTex(): THREE.CanvasTexture {
  return canvasTex('gd-turf', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4d4a33'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 30, 0.28, 0.4)
    for (let i = 0; i < 1400; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const l = 4 + rnd() * 11
      ctx.strokeStyle = rnd() < 0.5 ? 'rgba(138,126,74,0.5)' : 'rgba(36,34,22,0.5)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 5, y - l)
      ctx.stroke()
    }
    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = `rgba(${Math.round(90 + rnd() * 60)},${Math.round(58 + rnd() * 34)},28,${0.4 + rnd() * 0.3})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 4, 1 + rnd() * 2, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 4000, 0.15)
  })
}

/** Садовая дорожка: песок с гравием, тёмные края, следы. */
function pathTex(): THREE.CanvasTexture {
  return canvasTex('gd-path', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#b8a47c'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 26, 0.22, 0.5)
    for (let i = 0; i < 7000; i++) {
      ctx.fillStyle = rnd() < 0.5 ? `rgba(70,58,40,${rnd() * 0.35})` : `rgba(240,228,200,${rnd() * 0.3})`
      const s = 1 + rnd() * 2.6
      ctx.fillRect(rnd() * w, rnd() * h, s, s)
    }
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = 'rgba(60,48,32,0.18)'
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 9, 20, rnd() * 0.6 - 0.3, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Блёстка брильянтового дыма: четырёхлучевая звёздочка. */
function sparkTex(): THREE.CanvasTexture {
  return canvasTex('gd-spark', 64, 64, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
    g.addColorStop(0, 'rgba(255,255,255,1)')
    g.addColorStop(0.18, 'rgba(255,255,255,0.55)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(255,255,255,0.95)'
    for (const [dx, dy] of [[1, 0], [0, 1]]) {
      ctx.beginPath()
      ctx.moveTo(w / 2 - dx * 31, h / 2 - dy * 31)
      ctx.lineTo(w / 2 + dy * 2.2, h / 2 + dx * 2.2)
      ctx.lineTo(w / 2 + dx * 31, h / 2 + dy * 31)
      ctx.lineTo(w / 2 - dy * 2.2, h / 2 - dx * 2.2)
      ctx.fill()
    }
  })
}

/** Нота «танго-амапа». */
function noteTex(): THREE.CanvasTexture {
  return canvasTex('gd-note', 64, 64, (ctx) => {
    ctx.fillStyle = '#fbf6e6'
    ctx.strokeStyle = '#fbf6e6'
    ctx.save()
    ctx.translate(24, 46)
    ctx.rotate(-0.35)
    ctx.beginPath()
    ctx.ellipse(0, 0, 10, 7, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(33, 43)
    ctx.lineTo(33, 8)
    ctx.quadraticCurveTo(48, 14, 50, 28)
    ctx.stroke()
  })
}

/** «Возможная поездка в Канны»: море, низкое солнце, песок, надпись; края растворяются в дыму. */
function cannesTex(): THREE.CanvasTexture {
  return canvasTex('gd-cannes', 512, 256, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.56)
    sky.addColorStop(0, '#9fd0e8')
    sky.addColorStop(1, '#f6e2b0')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h * 0.56)
    ctx.fillStyle = '#f6cf62'
    ctx.beginPath()
    ctx.arc(w * 0.7, h * 0.44, 30, 0, Math.PI * 2)
    ctx.fill()
    const sea = ctx.createLinearGradient(0, h * 0.56, 0, h * 0.86)
    sea.addColorStop(0, '#3a8fb4')
    sea.addColorStop(1, '#276b90')
    ctx.fillStyle = sea
    ctx.fillRect(0, h * 0.56, w, h * 0.3)
    ctx.strokeStyle = 'rgba(214,238,246,0.85)'
    ctx.lineWidth = 3
    ctx.lineCap = 'round'
    for (const [x, y] of [[70, 168], [190, 176], [300, 164], [420, 180], [120, 196], [360, 200], [240, 206]]) {
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.quadraticCurveTo(x + 12, y - 7, x + 24, y)
      ctx.quadraticCurveTo(x + 36, y - 7, x + 48, y)
      ctx.stroke()
    }
    ctx.fillStyle = '#ecdcaa'
    ctx.fillRect(0, h * 0.86, w, h * 0.14)
    ctx.font = "700 44px 'Oswald Variable', 'Arial Narrow', sans-serif"
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#fbf8ec'
    ctx.fillText('C A N N E S', w * 0.5, h * 0.72)
    ctx.globalCompositeOperation = 'destination-in'
    const v = ctx.createRadialGradient(w / 2, h / 2, h * 0.32, w / 2, h / 2, w * 0.52)
    v.addColorStop(0, 'rgba(0,0,0,1)')
    v.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = v
    ctx.fillRect(0, 0, w, h)
    ctx.globalCompositeOperation = 'source-over'
  })
}

/** Ярлык с ценой на кальсонах — «упоительно дорогие». */
function tagTex(): THREE.CanvasTexture {
  return canvasTex('gd-tag', 64, 48, (ctx, w, h) => {
    ctx.fillStyle = '#fbf8ec'
    ctx.fillRect(0, 0, w, h)
    ctx.font = "700 30px 'Oswald Variable', 'Arial Narrow', sans-serif"
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#c8321f'
    ctx.fillText('!!!', w / 2, h / 2 + 2)
  })
}

// ───────────── помощники ─────────────

function board(k: Kit, tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, o: { parent?: THREE.Object3D; frame?: string; rz?: number; glow?: string } = {}): THREE.Group {
  const g = k.group(x, y, z, { parent: o.parent, rz: o.rz })
  k.box(w + 0.1, h + 0.1, 0.06, k.mat(o.frame ?? '#3a2f26'), 0, -h / 2 - 0.05, -0.04, { parent: g })
  const m = k.mat('#ffffff', { map: tex, rough: 0.85 })
  if (o.glow) {
    m.emissive.set(o.glow)
    m.emissiveMap = tex
  }
  k.plane(w, h, m, 0, 0, 0.005, { parent: g, receive: true })
  return g
}

/** Плоский многоугольник на земле; точки — [x, z]. */
function groundShape(k: Kit, pts: [number, number][], m: THREE.Material, y = 0.012): THREE.Mesh {
  const shape = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)))
  const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape, 6), m)
  mesh.rotation.x = -Math.PI / 2
  mesh.position.y = y
  mesh.receiveShadow = true
  k.root.add(mesh)
  return mesh
}

/** Мягкое пятно дыма или тумана; additive — для света и блёсток. */
function sprite(map: THREE.Texture, color: string, opacity: number, additive = false, fog = true): THREE.Sprite {
  return new THREE.Sprite(new THREE.SpriteMaterial({ map, color: new THREE.Color(color), transparent: true, opacity, depthWrite: false, fog, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending }))
}

/**
 * Дымка FogExp2 задана в метрах, а на узком экране камера отъезжает втрое-вчетверо дальше (кадр
 * обязан вместить и ширину) — и сад тонет в тумане. Пока движок этого не учитывает, сцена сама
 * ослабляет дымку пропорционально расстоянию от камеры до середины декорации.
 */
function fogByDistance(k: Kit, presets: Record<string, TimePreset>, center: V3, ref: number): void {
  let base = 0
  k.timed.push((t) => (base = presets[t]?.fog.density ?? 0))
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3))
  const probe = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }))
  probe.frustumCulled = false
  probe.renderOrder = -1e6
  const c = new THREE.Vector3(...center)
  const fwd = new THREE.Vector3()
  const to = new THREE.Vector3()
  probe.onBeforeRender = (_r, scene, camera) => {
    const fog = scene.fog
    if (!(fog instanceof THREE.FogExp2) || !base) return
    camera.getWorldDirection(fwd)
    const dist = Math.max(1, fwd.dot(to.copy(c).sub(camera.position)))
    fog.density = base * Math.min(1, ref / dist)
  }
  k.root.add(probe)
}

/** Не отбрасывать тени (видения бесплотны). */
function ghost(o: THREE.Object3D): void {
  o.traverse((m) => (m.castShadow = false))
}

/**
 * Видение светится изнутри, как картинка волшебного фонаря: каждый материал получает свечение
 * собственным цветом (uGlow) — без лишних источников света. Возвращает ручку яркости.
 */
function ghostify(root: THREE.Object3D): (v: number) => void {
  const u = { value: 0 }
  const made = new Map<THREE.Material, THREE.Material>()
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return
    o.castShadow = false
    const m = o.material
    if (!(m instanceof THREE.MeshStandardMaterial)) return
    let g = made.get(m)
    if (!g) {
      const c = m.clone()
      const key = m.customProgramCacheKey()
      c.onBeforeCompile = (sh, r) => {
        m.onBeforeCompile(sh, r)
        sh.uniforms.uGlow = u
        sh.fragmentShader = sh.fragmentShader
          .replace('#include <common>', '#include <common>\nuniform float uGlow;')
          .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n\ttotalEmissiveRadiance += diffuseColor.rgb * uGlow;')
      }
      c.customProgramCacheKey = () => key + '|ghost'
      made.set(m, c)
      g = c
    }
    o.material = g
  })
  return (v) => (u.value = v)
}

// ───────────── земля, ограда, эстрада, город за оградой ─────────────

function ground(k: Kit): void {
  // земля с запасом и к зрителю: на узком экране камера отъезжает далеко назад
  k.plane(200, 220, k.texN(turfTex(), 33, 36, { rough: 1 }), 0, 0, 0, { rx: -90, receive: true })
  const path = k.tex(pathTex(), [3.2, 3.2], { rough: 0.95 })
  // главная аллея от ворот и поперечная — к скамьям
  groundShape(k, [[-1.05, GATE_Z], [1.05, GATE_Z], [1.35, -8], [1.35, -2], [1.55, 4], [1.9, 9], [-2.2, 9], [-1.75, 4], [-1.4, -2], [-1.3, -8]], path, 0.012)
  groundShape(k, [[-13, -2.6], [13, -2.75], [13, -4.25], [-13, -4.1]], path, 0.014)
  // дорожка к эстраде
  groundShape(k, [[1.2, -9.3], [6.6, -9.8], [6.8, -8.9], [1.3, -8.3]], path, 0.013)
  // лужи: в них лунное небо
  for (const [x, z, rx, rz] of [[0.7, 3.1, 0.9, 0.32], [-3.9, 4.2, 1.2, 0.4], [2.2, -7.2, 0.7, 0.25], [6.8, 1.6, 0.9, 0.3], [-7.5, -0.4, 0.8, 0.28]]) {
    ;(k.puddle(x, z, rx, rz, 0.02).material as THREE.MeshBasicMaterial).opacity = 0.7
  }
  // клочья прошлогодней травы по краям дорожек
  const m = k.mat('#4f4c32', { rough: 1, side: THREE.DoubleSide })
  const grp = k.group()
  const rnd = prng(77)
  for (let i = 0; i < 140; i++) {
    const side = rnd() < 0.5 ? -1 : 1
    const z = -15 + rnd() * 24
    const x = side * (1.5 + rnd() * 9)
    if (Math.abs(z + 3.4) < 0.9) continue
    const hh = 0.18 + rnd() * 0.35
    const g = new THREE.ConeGeometry(0.02 + rnd() * 0.03, hh, 4)
    g.translate(0, hh / 2, 0)
    const mesh = new THREE.Mesh(g, m)
    mesh.position.set(x, 0, z)
    mesh.rotation.set((rnd() - 0.5) * 0.6, 0, (rnd() - 0.5) * 0.8)
    grp.add(mesh)
  }
  k.bake(grp)
}

/** Штакетник с острыми верхушками и ворота с вывеской «Городской сад». */
function fenceAndGate(k: Kit): void {
  const g = k.group(0, 0, GATE_Z)
  const m = k.mat('#1e2622', { rough: 0.9 })
  const picket: [number, number][] = [[-0.035, 0], [0.035, 0], [0.035, 1.42], [0, 1.56], [-0.035, 1.42]]
  for (let x = -32; x < 32; x += 0.2) {
    if (Math.abs(x) < 1.95) continue
    k.extrude(picket, 0.025, m, x, 0, 0, { parent: g, rz: (Math.sin(x * 7.3) - 0.5) * 1.6 })
  }
  for (const side of [-1, 1]) {
    k.box(30, 0.07, 0.05, m, side * 17, 0.34, -0.05, { parent: g })
    k.box(30, 0.07, 0.05, m, side * 17, 1.12, -0.05, { parent: g })
    for (let x = 2.6; x < 32; x += 2.6) k.box(0.12, 1.66, 0.12, m, side * x, 0, -0.06, { parent: g })
  }
  // ворота: беленые столбы, железная арка, распахнутые створки
  const pillar = k.texN(plaster('#c9c2ae', { worn: 0.9, key: 'gd-gate' }), 1, 2, { rough: 0.95 })
  const capM = k.mat('#7b746a', { rough: 1 })
  const iron = k.mat('#15130f', { rough: 0.6, metal: 0.4 })
  for (const sx of [-1, 1]) {
    k.box(0.56, 2.6, 0.56, pillar, sx * 1.62, 0, 0, { parent: g })
    k.box(0.68, 0.12, 0.68, capM, sx * 1.62, 2.6, 0, { parent: g })
    k.cyl(0.02, 0.32, 0.34, capM, sx * 1.62, 2.72, 0, { parent: g, seg: 4, ry: 45 })
    // створка из прутьев, распахнута внутрь сада
    const leaf = k.group(sx * 1.3, 0, 0, { parent: g, ry: sx * 72 })
    k.box(1.25, 0.05, 0.04, iron, -sx * 0.62, 0.15, 0, { parent: leaf })
    k.box(1.25, 0.05, 0.04, iron, -sx * 0.62, 1.7, 0, { parent: leaf })
    for (let i = 0; i <= 8; i++) k.box(0.025, 1.62, 0.025, iron, -sx * (0.04 + i * 0.147), 0.12, 0, { parent: leaf })
  }
  const arc: V3[] = []
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * Math.PI
    arc.push([Math.cos(a) * 1.5, 2.55 + Math.sin(a) * 0.8, 0])
  }
  k.tube(arc, 0.035, iron, { parent: g, seg: 40 })
  const arc2: V3[] = arc.map(([x, y, z]) => [x * 0.86, 2.55 + (y - 2.55) * 0.62, z])
  k.tube(arc2, 0.02, iron, { parent: g, seg: 40 })
  // вывеску освещает фонарь на левом столбе
  board(k, signTex('gd-sign', 3.0, 0.5, [{ text: 'ГОРОДСКОЙ САД', size: 0.26, color: INK, ls: 0.12 }], { bg: '#d9cfb4', border: INK, worn: 0.8 }), 2.0, 0.34, 0, 3.0, 0.06, { parent: g, glow: '#5a5040' })
  const lx = -1.62
  k.box(0.04, 0.5, 0.04, iron, lx, 3.02, 0.22, { parent: g })
  k.box(0.18, 0.05, 0.18, iron, lx, 3.5, 0.22, { parent: g })
  k.cyl(0.02, 0.14, 0.12, iron, lx, 3.78, 0.22, { parent: g, seg: 4, ry: 45 })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.016, 0.24, 0.016, iron, lx + sx * 0.08, 3.54, 0.22 + sz * 0.08, { parent: g })
  k.bake(g)
  const flame = k.ball(0.05, k.glow('#ffd98a'), lx, 3.66, GATE_Z + 0.22)
  const halo = sprite(softDisc('#ffc070'), '#ffffff', 0.45, true, false)
  halo.position.set(lx, 3.66, GATE_Z + 0.25)
  halo.scale.setScalar(0.9)
  k.root.add(halo)
  k.timed.push((t) => (flame.visible = halo.visible = t !== 'day'))
}

/** Эстрада-ротонда в глубине сада: восемь столбиков, шатёр, облупленный цоколь. */
function rotunda(k: Kit): void {
  const g = k.group(8.0, 0, -11.6)
  const base = k.texN(plaster('#b9b29e', { worn: 1, key: 'gd-rot' }), 4, 0.6, { rough: 0.95 })
  const wood = k.mat('#cfc7b2', { rough: 0.9 })
  const roofM = k.texN(roofTin('#3a403c'), 4, 1, { rough: 0.8, metal: 0.2 })
  k.cyl(2.45, 2.55, 0.62, base, 0, 0, 0, { parent: g, seg: 8, ry: 22.5 })
  k.box(1.5, 0.2, 0.6, base, 0, 0, 2.62, { parent: g })
  k.box(1.5, 0.42, 0.34, base, 0, 0, 2.38, { parent: g })
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8
    const x = Math.sin(a) * 2.12
    const z = Math.cos(a) * 2.12
    k.cyl(0.065, 0.08, 2.5, wood, x, 0.62, z, { parent: g, seg: 8 })
    // перильца между столбиками (спереди — проход)
    if (i === 7) continue
    const b = a + Math.PI / 8
    const mx = Math.sin(b) * 2.0
    const mz = Math.cos(b) * 2.0
    k.box(1.55, 0.05, 0.05, wood, mx, 1.5, mz, { parent: g, ry: b / D2R })
    for (let j = -2; j <= 2; j++) k.box(0.03, 0.85, 0.03, wood, mx + Math.cos(b) * j * 0.28, 0.62, mz - Math.sin(b) * j * 0.28, { parent: g })
  }
  k.cyl(2.42, 2.42, 0.24, wood, 0, 3.1, 0, { parent: g, seg: 8, ry: 22.5 })
  k.cyl(0.08, 2.8, 1.5, roofM, 0, 3.34, 0, { parent: g, seg: 8, ry: 22.5 })
  k.ball(0.1, wood, 0, 4.9, 0, { parent: g })
  k.cyl(0.008, 0.03, 0.5, k.mat('#15130f'), 0, 4.95, 0, { parent: g })
  k.bake(g)
}

/** Крыши города за оградой, колокольня, редкие огоньки. */
function town(k: Kit): void {
  const g = k.group()
  const rnd = prng(31)
  const cols = ['#4d4840', '#57493c', '#4a463f', '#5e5040']
  const lights: [number, number, number][] = []
  for (let i = 0; i < 26; i++) {
    const x = -46 + i * 3.7 + rnd() * 1.6
    const z = -21 - rnd() * 18
    const w = 4 + rnd() * 4
    const h = 2.6 + rnd() * 2.8
    k.box(w, h, 5, k.mat(cols[i % 4], { rough: 1 }), x, 0, z, { parent: g })
    const r = k.box(w + 0.8, 0.2, 4.2, k.mat('#2e2a26', { rough: 1 }), x, h + 0.7, z + 1.2, { parent: g })
    r.rotation.x = 0.5
    if (i % 3 === 0) k.box(0.45, 1.3, 0.45, k.mat('#3c322a'), x + 1, h + 0.6, z, { parent: g })
    if (i % 4 === 1 && Math.abs(x) > 3) lights.push([x - w * 0.2, 1.4, z + 2.52])
  }
  // колокольня за крышами
  const tw = k.mat('#6a6458', { rough: 1 })
  k.box(3.2, 9, 3.2, tw, -11, 0, -38, { parent: g })
  k.box(2.4, 3.4, 2.4, tw, -11, 9, -38, { parent: g })
  k.cyl(0.1, 1.9, 4, k.mat('#34403a', { rough: 1 }), -11, 12.4, -38, { parent: g, seg: 8 })
  k.box(0.1, 1.2, 0.1, k.mat('#8a7a50'), -11, 16.3, -38, { parent: g })
  k.box(0.6, 0.1, 0.1, k.mat('#8a7a50'), -11, 17.0, -38, { parent: g })
  k.bake(g)
  for (const [x, y, z] of lights) {
    const p = k.plane(0.8, 1.0, k.glow('#f2c261', 0.9), x, y, z, { receive: false })
    k.timed.push((t) => (p.visible = t === 'moon' || t === 'night' || t === 'dusk'))
  }
  // фонарь на улице за воротами
  const lamp = sprite(softDisc('#e8c89a'), '#ffffff', 0.4, true, true)
  lamp.position.set(2.6, 3.1, -21)
  lamp.scale.setScalar(0.8)
  k.root.add(lamp)
  k.box(0.1, 3.1, 0.1, k.mat('#15130f'), 2.6, 0, -21)
}

// ───────────── скамьи, кусты, деревья ─────────────

/** Садовая скамья: чугунные боковины, рейки сиденья и спинки. Смотрит на +Z. */
function bench(k: Kit, x: number, z: number, ry = 0): void {
  const g = k.group(x, 0, z, { ry })
  const iron = k.mat('#1d1a17', { rough: 0.6, metal: 0.4 })
  const slat = k.mat('#9c8158', { rough: 0.9 })
  const W = 1.9
  for (const sx of [-1, 1]) {
    const px = sx * (W / 2 - 0.12)
    k.tube([[px, 0, 0.24], [px, 0.2, 0.22], [px, 0.43, 0.18], [px, 0.45, 0], [px, 0.44, -0.2], [px, 0.62, -0.27], [px, 0.9, -0.33]], 0.022, iron, { parent: g, seg: 30 })
    k.tube([[px, 0, -0.24], [px, 0.24, -0.21], [px, 0.43, -0.18]], 0.022, iron, { parent: g })
    k.tube([[px, 0.45, 0.2], [px, 0.6, 0.24], [px, 0.66, 0.08], [px, 0.62, -0.1]], 0.018, iron, { parent: g })
  }
  for (let i = 0; i < 3; i++) k.box(W, 0.035, 0.11, slat, 0, 0.44, 0.15 - i * 0.13, { parent: g })
  for (let i = 0; i < 2; i++) k.box(W, 0.11, 0.035, slat, 0, 0.58 + i * 0.17, -0.26 - i * 0.04, { parent: g, rx: -12 })
  k.bake(g)
}

/** Голый апрельский куст: пучок прутьев и тёмная сердцевина — точь-в-точь парочка. */
function bush(k: Kit, x: number, z: number, s: number, seed: number): void {
  const rnd = prng(seed * 131)
  const g = k.group(x, 0, z)
  const m = k.mat('#263026', { rough: 1 })
  const twig = (parent: THREE.Object3D, len: number, r: number, depth: number) => {
    const geo = new THREE.CylinderGeometry(r * 0.6, r, len, 5)
    geo.translate(0, len / 2, 0)
    const mesh = new THREE.Mesh(geo, m)
    mesh.castShadow = true
    parent.add(mesh)
    if (depth <= 0) return
    for (let i = 0; i < 3; i++) {
      const h = new THREE.Group()
      h.position.y = len * (0.45 + rnd() * 0.5)
      h.rotation.set((rnd() - 0.5) * 1.3, rnd() * 6.28, (rnd() - 0.5) * 1.3)
      mesh.add(h)
      twig(h, len * (0.5 + rnd() * 0.25), r * 0.6, depth - 1)
    }
  }
  for (let i = 0; i < 8; i++) {
    const h = new THREE.Group()
    h.position.set((rnd() - 0.5) * 0.4 * s, 0, (rnd() - 0.5) * 0.4 * s)
    h.rotation.set((rnd() - 0.5) * 1.0, rnd() * 6.28, (rnd() - 0.5) * 1.2)
    g.add(h)
    twig(h, (0.55 + rnd() * 0.35) * s, 0.024 * s, 3)
  }
  k.ball(0.42 * s, m, 0, 0.42 * s, 0, { parent: g, scale: [1.25, 0.82, 1.0] })
  k.ball(0.3 * s, m, 0.22 * s, 0.62 * s, -0.05 * s, { parent: g })
  k.ball(0.28 * s, m, -0.24 * s, 0.58 * s, 0.04 * s, { parent: g })
  k.bake(g)
}

// ───────────── парочки на скамьях ─────────────

/**
 * «Окоченевшие от ранней весенней любви парочки»: сидят, обнявшись, не шелохнувшись, —
 * их легко принять за кусты. Только пар от дыхания выдаёт, что это люди.
 */
function couple(k: Kit, x: number, z: number): Doll[] {
  const he = doll(k, TOWNSMAN, x - 0.27, z + 0.04, { sit: true, seat: 0.46, turn: 14, armL: [6, 38, 22, 0], armR: ARMS.lap, head: [20, 8, -6] })
  const she = doll(k, TOWNSWOMAN, x + 0.25, z + 0.04, { sit: true, seat: 0.46, turn: -16, armR: [46, -32, 92, -40], armL: ARMS.lap, head: [-18, 10, 16] })
  he.v.side = -6
  she.v.side = 13
  for (const d of [he, she]) {
    d.life = 0.25
    d.v.lids = 0.55
  }
  return [he, she]
}

// ───────────── люди: Безенчук и Ипполит Матвеевич ─────────────

interface Tween {
  t0: number
  dur: number
  fn: (p: number) => void
  done: () => void
}

function people(k: Kit, breathe: (d: Doll, every: number, ph: number, big?: number, on?: () => boolean) => void): { ipp: Doll; dreaming: () => boolean } {
  // свои плавные переходы — для наклона «постели» и перемещений
  let clock = 0
  const tweens: Tween[] = []
  k.anim((t) => {
    clock = t
    for (const tw of [...tweens]) {
      const p = Math.min(1, (t - tw.t0) / tw.dur)
      tw.fn(inOut(p))
      if (p >= 1) {
        tweens.splice(tweens.indexOf(tw), 1)
        tw.done()
      }
    }
  })
  const tween = (dur: number, fn: (p: number) => void) => new Promise<void>((done) => tweens.push({ t0: clock, dur, fn, done }))

  // ── Безенчук: «спал, лежа в тулупе поперек садовой дорожки» ──
  // «Постель» повёрнута так, что голова — к +X; наклон tilt укладывает куклу на спину вокруг таза.
  // В системе «постели» кукла смотрит на −X мира: мировой поворот = локальный − 90°.
  const bed = k.group(BEZ[0], 0, BEZ[2], { ry: -90 })
  const tilt = k.group(0, 0, 0, { parent: bed })
  type L4 = [number, number, number, number]
  const SLEEP = { turn: 0, sit: true, seat: 0.051, bow: 4, legL: [4, 5, 12, 0] as L4, legR: [0, 2, 4, 0] as L4, armL: ARMS.crossed, armR: [-8, 62, 24, 0] as L4, head: [14, 4, 10] as [number, number, number] }
  const bez = bezenchuk(k, 0, 0, SLEEP, { tulup: true }, { parent: tilt })
  k.talker('bez', bez)
  // «глаза мастера были ярко-желтыми, как у кота, и горели неугасимым огнем»
  const E = eyeAt(BEZENCHUK_TULUP.h / 1.75)
  const glowMap = softDisc('#ffc23a', 'eye')
  const eyes = [1, -1].map((sx) => {
    const s = sprite(glowMap, '#ffd04a', 0.9, true, false)
    s.position.set(sx * E.x, E.y, E.z + 0.02)
    s.scale.setScalar(0.07)
    bez.head.add(s)
    return s
  })
  const layDown = () => {
    tilt.rotation.x = -88 * D2R
    tilt.position.y = 0.13
    bez.place(0, 0, 0).set(SLEEP)
    bez.v.lids = 1
    bez.v.brow = 0
    bez.v.gazeX = 0
    bez.life = 0.55
    bez.sway = 0
  }
  // стоит справа от Ипполита Матвеевича, лицом вполоборота к нему (мировой поворот −30°)
  const UP_LOCAL: [number, number] = [-0.15, -0.45]
  const STAND = { turn: 60, sit: false, bow: 0, legL: [0, 3, 0, 0] as L4, legR: [0, 3, 0, 0] as L4, armL: ARMS.down, armR: ARMS.chest, head: [-30, 2, 0] as [number, number, number] }
  const standUp = () => {
    tilt.rotation.x = 0
    tilt.position.y = 0
    bez.place(UP_LOCAL[0], UP_LOCAL[1], STAND.turn).set(STAND)
    bez.v.lids = 0
    bez.v.gazeX = -15
    bez.life = 1
    bez.sway = 1.1
  }

  // ── Ипполит Матвеевич: брёл по аллее, задрав голову к видениям ──
  const DREAM = { turn: 6, bow: -3, head: [4, -22, 4] as [number, number, number], armL: ARMS.chest, armR: [24, -16, 118, -70] as L4 }
  const ipp = ippolit(k, IPP[0], IPP[2], DREAM, { hat: true })
  k.talker('ipp', ipp)
  const IPP_TALK: [number, number] = [-0.65, 0.15]
  const TALK = { turn: 52, head: [22, 6, 0] as [number, number, number], armL: ARMS.down, armR: ARMS.down, bow: 0 }

  // чих: облачко пара вылетает изо рта
  const sneezeS = [0, 1, 2].map(() => {
    const s = sprite(softDisc('#e8f0ec', 'breath'), '#ffffff', 0)
    s.visible = false
    k.root.add(s)
    return s
  })
  let sneezeAt = -100
  const sv = new THREE.Vector3()
  k.anim((t) => {
    const p = (t - sneezeAt) / 1.1
    sneezeS.forEach((s, i) => {
      const q = clamp(p - i * 0.06, 0, 1)
      s.visible = p > 0 && p < 1.2 && q < 1
      if (!s.visible) return
      sv.set(0, -0.04, 0.16 + q * 0.75)
      bez.head.localToWorld(sv)
      s.position.set(sv.x, sv.y + q * 0.15 + i * 0.04, sv.z)
      s.scale.setScalar(0.1 + q * 0.55)
      s.material.opacity = 0.5 * Math.sin(q * Math.PI)
    })
  })

  let st = '-'
  let gen = 0
  const wake = async (g: number) => {
    // «От толчка он проснулся, чихнул и живо встал»
    await bez.to({ lids: 0, brow: 1.2, headX: -4 }, 0.25)
    if (g !== gen) return
    // садится: ноги остаются на земле, корпус поднимается
    void bez.pose({ sit: true, seat: 0.051, legL: [88, 6, 6, 0], legR: [86, 4, 10, 0], armL: [30, 10, 40, -20], armR: [30, -6, 46, -20], bow: 12, head: [0, 4, 0] }, 0.7)
    await tween(0.7, (p) => {
      tilt.rotation.x = -88 * D2R * (1 - p)
      tilt.position.y = 0.13 * (1 - p)
    })
    if (g !== gen) return
    await bez.to({ headX: -24, bow: -4 }, 0.3)
    bez.say(0.35)
    sneezeAt = clock
    await bez.to({ headX: 26, bow: 30 }, 0.13)
    await bez.to({ headX: 4, bow: 12, brow: 0 }, 0.35)
    if (g !== gen) return
    // подбирает ноги, встаёт
    await bez.pose({ squat: true, bow: 30, armL: [52, -4, 30, 0], armR: [52, 4, 30, 0] }, 0.35)
    if (g !== gen) return
    await bez.pose({ sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 4, armL: ARMS.down, armR: ARMS.down }, 0.45)
    if (g !== gen) return
    bez.sway = 1.1
    bez.life = 1
    // шаг в сторону — и вполоборота к собеседнику
    await bez.walkTo(UP_LOCAL[0], UP_LOCAL[1], 0.9)
    if (g !== gen) return
    bez.gaze(-15, 0, 0.4)
    await bez.pose(STAND, 0.6)
  }
  k.flagHooks.push((f) => {
    const s = f.bez === 'up' ? 'up' : f.bez === 'sleep' ? 'sleep' : ''
    if (s === st) return
    const was = st
    st = s
    const g = ++gen
    bez.root.visible = s !== ''
    if (s === 'sleep' || s === '') {
      layDown()
      ipp.place(IPP[0], IPP[2], DREAM.turn).set(DREAM)
    } else if (was === 'sleep') {
      void wake(g)
      // Ипполит Матвеевич отступает и поворачивается к мастеру
      void ipp.pose({ head: [0, 10, 0], armL: ARMS.down, armR: [20, -10, 40, -20], bow: 0 }, 0.5)
      void ipp.wait(1.8).then(async () => {
        if (g !== gen) return
        await ipp.walkTo(IPP_TALK[0], IPP_TALK[1], 0.7)
        if (g !== gen) return
        await ipp.pose(TALK, 0.6)
      })
    } else {
      standUp()
      ipp.place(IPP_TALK[0], IPP_TALK[1], TALK.turn).set(TALK)
    }
  })
  let calm = true
  k.anim((t, dt) => {
    const up = st === 'up' && tilt.rotation.x > -0.2
    for (const e of eyes) {
      e.visible = up && bez.v.lids < 0.5
      e.material.opacity = 0.75 + Math.sin(t * 7 + e.position.x * 40) * 0.1
    }
    if (st === 'sleep') {
      // храпит: рот приоткрывается, грудь ходит
      const q = (t % 3.4) / 3.4
      if (q < 0.03) bez.say(1.1)
      bez.v.bow = 4 + Math.sin(q * Math.PI * 2) * 3
    } else if (st === 'up' && bez.v.talk > 0.15 && tilt.rotation.x === 0) {
      // «горячо, как бы продолжая начатый давеча разговор»
      calm = false
      bez.v.armR0 = 30 + Math.sin(t * 2.6) * 18
      bez.v.armR2 = 100 + Math.sin(t * 2.1) * 26
    } else if (!calm) {
      const kk = Math.min(1, dt * 3)
      bez.v.armR0 += (ARMS.chest[0] - bez.v.armR0) * kk
      bez.v.armR2 += (ARMS.chest[2] - bez.v.armR2) * kk
      if (Math.abs(bez.v.armR2 - ARMS.chest[2]) < 0.5) calm = true
    }
  })
  // «Ипполит Матвеевич зашагал медленнее и вдруг споткнулся о тело гробовых дел мастера»
  k.fx('trip', 1.5, (p) => {
    if (st !== 'sleep' && st !== 'up') return
    const step = smooth(0.0, 0.3, p) * 0.42 - smooth(0.55, 1, p) * 0.16
    ipp.root.position.set(IPP[0], 0, IPP[2] + step)
    const trip = Math.sin(clamp((p - 0.2) / 0.55, 0, 1) * Math.PI)
    ipp.v.bow = -3 + 38 * trip
    ipp.v.headX = -22 + 14 * trip
    ipp.v.armL0 = 20 + 100 * trip
    ipp.v.armL1 = -14 + 40 * trip
    ipp.v.armL2 = 118 - 90 * trip
    ipp.v.armR0 = 24 + 110 * trip
    ipp.v.armR1 = -16 + 36 * trip
    ipp.v.armR2 = 118 - 96 * trip
    ipp.v.legL0 = 28 * trip
    ipp.v.legR0 = -22 * trip
    ipp.v.legR2 = 30 * trip
    if (p >= 1) ipp.set({ legL: [0, 0, 0, 0], legR: [0, 0, 0, 0] })
  })
  // пар от дыхания: спящий мастер, мечтатель
  breathe(ipp, 4.2, 0.6)
  breathe(bez, 3.4, 0.2, 1.3, () => st === 'sleep')
  breathe(bez, 3.9, 1.1, 1, () => st === 'up' && tilt.rotation.x === 0)
  return { ipp, dreaming: () => st !== 'up' }
}

// ───────────── видения ─────────────

/** Семиструнная гитара — на груди у цыгана. */
function guitar(k: Kit, parent: THREE.Object3D): void {
  const g = k.group(-0.03, 0.08, 0.17, { parent, rz: -55, rx: 6 })
  const wood = k.mat('#9a5a2a', { rough: 0.5 })
  const dark = k.mat('#2a1a10', { rough: 0.6 })
  k.ball(0.16, wood, 0, -0.08, 0, { parent: g, scale: [1, 0.9, 0.28] })
  k.ball(0.12, wood, 0, 0.13, 0, { parent: g, scale: [1, 0.85, 0.28] })
  k.cyl(0.042, 0.042, 0.006, dark, 0, 0.04, 0.044, { parent: g, rx: 90, seg: 14 })
  k.box(0.05, 0.5, 0.025, dark, 0, 0.2, 0.012, { parent: g })
  k.box(0.065, 0.13, 0.022, dark, 0, 0.7, 0.0, { parent: g })
  k.box(0.02, 0.8, 0.003, k.mat('#d8d0c0', { rough: 0.3, metal: 0.6 }), 0, -0.12, 0.05, { parent: g })
}

/** Скрипка у левого плеча, смычок в правой руке. */
function violin(k: Kit, d: Doll): void {
  const g = new THREE.Group()
  g.position.set(0.07, 0.42, 0.1)
  g.rotation.order = 'YXZ'
  g.rotation.set(80 * D2R, 38 * D2R, 0)
  d.torso.add(g)
  const wood = k.mat('#8a4a22', { rough: 0.45 })
  const dark = k.mat('#1a120c', { rough: 0.6 })
  k.ball(0.1, wood, 0, 0.0, 0, { parent: g, scale: [0.62, 1.0, 0.24] })
  k.ball(0.08, wood, 0, 0.14, 0, { parent: g, scale: [0.62, 0.8, 0.24] })
  k.box(0.03, 0.2, 0.02, dark, 0, 0.18, 0.02, { parent: g })
  k.ball(0.022, dark, 0, 0.4, 0.01, { parent: g })
  const bow = k.group(0, -0.08, 0.03, { parent: d.armR.c, rz: 80 })
  k.box(0.007, 0.62, 0.007, dark, 0, -0.1, 0, { parent: bow })
  k.box(0.004, 0.56, 0.012, k.mat('#efe8d8'), 0, -0.07, 0.01, { parent: bow })
}

/** Труба у губ. */
function trumpet(k: Kit, head: THREE.Object3D, s: number): void {
  const g = k.group(0, -0.042 * s, 0.11 * s, { parent: head, rx: 10 })
  const brass = k.mat('#c79a3a', { rough: 0.3, metal: 0.7 })
  k.cyl(0.009, 0.009, 0.38, brass, 0, 0, 0, { parent: g, rx: 90, seg: 8 })
  k.lathe([[0.012, 0], [0.02, 0.05], [0.04, 0.1], [0.075, 0.13]], brass, 0, 0, 0.36, { parent: g, rx: 90 })
  for (let i = 0; i < 3; i++) k.cyl(0.011, 0.011, 0.07, brass, 0, 0.0, 0.12 + i * 0.035, { parent: g, seg: 8 })
}

/** Бубен. */
function tambourine(k: Kit, parent: THREE.Object3D): void {
  const g = k.group(0, -0.12, 0.05, { parent })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.02, 6, 18), k.mat('#b9813a', { rough: 0.6 }))
  g.add(ring)
  k.cyl(0.114, 0.114, 0.006, k.mat('#efe0c0', { rough: 0.8 }), 0, 0, -0.003, { parent: g, rx: 90, seg: 18 })
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2
    k.ball(0.02, k.mat(OCHRE, { rough: 0.3, metal: 0.7 }), Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0, { parent: g })
  }
}

/** vis1: «Звучали цыганские хоры, грудастые дамские оркестры беспрерывно исполняли „танго-амапа“». */
function tango(k: Kit, g: THREE.Group): (t: number) => void {
  const dancer = doll(k, GYPSY, -0.9, 0.35, { turn: 12, armL: [150, 35, 25, 0], armR: [100, 70, 40, 0], head: [10, -6, 8] }, { parent: g })
  tambourine(k, dancer.armR.c)
  const guitarist = doll(k, GYPSY_MAN, -2.25, -0.2, { turn: 32, armL: [50, -16, 80, -50], armR: [34, -28, 98, -20], head: [-12, 8, -4] }, { parent: g })
  guitar(k, guitarist.torso)
  const violinist = doll(k, LADY, 0.9, -0.05, { turn: -16, armL: [74, 44, 120, 0], armR: [58, -30, 86, 0], head: [16, 10, 14] }, { parent: g })
  violin(k, violinist)
  const trumpeter = doll(k, LADY, 2.2, 0.25, { turn: -28, armL: [80, -12, 112, -20], armR: [80, 12, 112, 20], head: [0, -6, 0] }, { parent: g })
  trumpet(k, trumpeter.head, LADY.h / 1.75)
  // лента с названием
  const geo = new THREE.PlaneGeometry(3.8, 0.52, 28, 1)
  const base = Float32Array.from(geo.attributes.position.array as Float32Array)
  const rib = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: signTex('gd-tango', 3.8, 0.52, [{ text: '«ТАНГО-АМАПА»', size: 0.3, color: PAPER, ls: 0.14 }], { bg: '#b0281c', worn: 0.3 }), side: THREE.DoubleSide, toneMapped: false }))
  rib.position.set(0, 2.55, 0.25)
  g.add(rib)
  // ноты
  const nm = noteTex()
  const notes = Array.from({ length: 7 }, (_, i) => {
    const s = sprite(nm, i % 2 ? '#f3c964' : '#fbf6e6', 0.9, false, false)
    s.scale.setScalar(0.32)
    g.add(s)
    return { s, x: -2.6 + i * 0.85, ph: i * 0.9 }
  })
  for (const d of [dancer, guitarist, violinist, trumpeter]) ghost(d.root)
  const pos = geo.attributes.position
  return (t) => {
    dancer.v.turn = 12 + Math.sin(t * 1.5) * 32
    dancer.v.armL0 = 150 + Math.sin(t * 3) * 14
    dancer.v.armR1 = 70 + Math.sin(t * 3 + 1) * 14
    dancer.v.lean = Math.sin(t * 1.5) * 5
    guitarist.v.armR0 = 34 + Math.sin(t * 11) * 5
    guitarist.v.headX = 8 + Math.sin(t * 1.2) * 4
    violinist.v.armR1 = -30 + Math.sin(t * 2.4) * 24
    violinist.v.armR2 = 86 + Math.sin(t * 2.4) * 14
    trumpeter.v.lean = Math.sin(t * 1.3) * 4
    trumpeter.v.bow = -4 + Math.sin(t * 2.6) * 4
    // хор поёт
    if (Math.sin(t * 0.9) > -0.2) {
      dancer.say(0.2)
      guitarist.say(0.2)
    }
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3]
      pos.setXYZ(i, x, base[i * 3 + 1] + Math.sin(x * 2 + t * 2.4) * 0.07, Math.sin(x * 1.6 + t * 2) * 0.22)
    }
    pos.needsUpdate = true
    for (const n of notes) {
      const q = (t * 0.35 + n.ph) % 1
      n.s.position.set(n.x + Math.sin(q * 6 + n.ph) * 0.2, 1.4 + q * 1.6, 0.5)
      n.s.material.opacity = Math.sin(q * Math.PI) * 0.9
    }
  }
}

/** Рысак: длинный, чёрный, головой к −X; рысь — диагональными парами ног. */
function trotter(k: Kit, parent: THREE.Object3D, x: number, z: number): { legs: { hip: THREE.Group; knee: THREE.Group; ph: number }[]; head: THREE.Group; g: THREE.Group } {
  const g = k.group(x, 0, z, { parent })
  const black = k.mat('#15110e', { rough: 0.45 })
  const strap = k.mat('#2a1a10', { rough: 0.6 })
  k.ball(0.5, black, 0, 1.25, 0, { parent: g, scale: [1.9, 0.74, 0.6] })
  k.ball(0.36, black, -0.8, 1.27, 0, { parent: g, scale: [1, 1.06, 0.95] })
  k.ball(0.38, black, 0.82, 1.3, 0, { parent: g, scale: [1.05, 1.0, 0.98] })
  k.cyl(0.14, 0.24, 0.85, black, -0.95, 1.36, 0, { parent: g, rz: 40, seg: 12 })
  k.box(0.08, 0.7, 0.06, black, -1.0, 1.52, 0, { parent: g, rz: 40 })
  const head = k.group(-1.5, 2.02, 0, { parent: g, rz: 32 })
  k.ball(0.15, black, -0.12, -0.04, 0, { parent: head, scale: [1.9, 0.85, 0.75] })
  k.ball(0.1, black, -0.37, -0.11, 0, { parent: head, scale: [1, 0.9, 0.85] })
  for (const sz of [-0.055, 0.055]) {
    k.cyl(0.004, 0.035, 0.11, black, 0.04, 0.07, sz, { parent: head, rz: 12 })
    // презрительно косящий глаз
    k.ball(0.014, k.mat('#efe9dc'), -0.17, 0.02, sz * 1.8, { parent: head })
  }
  k.tube([[1.18, 1.45, 0], [1.42, 1.18, 0.05], [1.45, 0.7, 0.0]], 0.05, black, { parent: g })
  const legs: { hip: THREE.Group; knee: THREE.Group; ph: number }[] = []
  for (const [lx, lz, ph] of [[-0.78, 0.16, 0], [-0.78, -0.16, Math.PI], [0.78, 0.16, Math.PI], [0.78, -0.16, 0]] as const) {
    const hip = k.group(lx, 1.05, lz, { parent: g })
    k.cyl(0.075, 0.045, 0.52, black, 0, -0.52, 0, { parent: hip, seg: 8 })
    const knee = k.group(0, -0.52, 0, { parent: hip })
    k.cyl(0.038, 0.03, 0.46, black, 0, -0.46, 0, { parent: knee, seg: 8 })
    k.cyl(0.05, 0.056, 0.07, k.mat('#2a2622'), 0, -0.53, 0, { parent: knee, seg: 8 })
    legs.push({ hip, knee, ph })
  }
  // хомут, дуга — красная, по-русски
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 8, 18), strap)
  collar.position.set(-0.98, 1.5, 0)
  collar.rotation.set(0, Math.PI / 2, 40 * D2R)
  g.add(collar)
  const duga = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.035, 6, 20, Math.PI), k.mat('#a8281c', { rough: 0.45 }))
  duga.position.set(-0.86, 1.42, 0)
  duga.rotation.y = Math.PI / 2
  g.add(duga)
  k.box(0.9, 0.06, 1.24, strap, 0.05, 1.3, 0, { parent: g, rz: 4 })
  return { legs, head, g }
}

/** Сани с высокой спинкой, лакированные, с медными полозьями. Передом к −X. */
function sleigh(k: Kit, parent: THREE.Object3D, x: number, z: number): THREE.Group {
  const g = k.group(x, 0, z, { parent })
  const lac = k.mat('#7d2a1e', { rough: 0.4 })
  const brass = k.mat(OCHRE, { rough: 0.4, metal: 0.5 })
  const fur = k.mat('#5a4636', { rough: 1 })
  for (const sz of [-0.42, 0.42]) {
    k.tube([[1.0, 0.04, sz], [-0.6, 0.04, sz], [-0.95, 0.2, sz], [-1.05, 0.52, sz], [-0.9, 0.72, sz]], 0.025, brass, { parent: g, seg: 24 })
    for (const sx of [-0.5, 0.2, 0.8]) k.box(0.04, 0.26, 0.04, brass, sx, 0.04, sz, { parent: g })
  }
  k.box(1.7, 0.08, 0.9, lac, 0.15, 0.3, 0, { parent: g })
  for (const sz of [-0.44, 0.44]) k.box(1.6, 0.32, 0.04, lac, 0.15, 0.36, sz, { parent: g })
  k.box(0.08, 0.78, 0.92, lac, 0.96, 0.3, 0, { parent: g })
  k.box(0.08, 0.52, 0.92, lac, -0.66, 0.3, 0, { parent: g, rz: -18 })
  k.box(0.5, 0.18, 0.84, k.mat('#3a2c24', { rough: 1 }), 0.66, 0.38, 0, { parent: g })
  k.box(0.32, 0.22, 0.62, lac, -0.32, 0.38, 0, { parent: g })
  k.box(0.62, 0.08, 0.88, fur, 0.3, 0.62, 0, { parent: g, rz: -8 })
  for (const sz of [-0.46, 0.46]) k.box(1.6, 0.03, 0.02, brass, 0.15, 0.68, sz, { parent: g })
  return g
}

/** Кремлёвская башня под зелёным шатром и стена с зубцами «ласточкин хвост». */
function kremlin(k: Kit, parent: THREE.Object3D, x: number, z: number): void {
  const g = k.group(x, 0, z, { parent })
  const brick = k.mat('#a9432e', { rough: 0.9 })
  const wht = k.mat('#ece6d4', { rough: 0.9 })
  const green = k.mat('#3f6a55', { rough: 0.8 })
  const gold = k.mat(OCHRE, { rough: 0.35, metal: 0.65 })
  k.box(3.2, 1.1, 0.4, brick, -2.1, 0, 0.1, { parent: g })
  const merlon: [number, number][] = [[-0.12, 0], [0.12, 0], [0.12, 0.26], [0.16, 0.4], [0.03, 0.3], [-0.03, 0.3], [-0.16, 0.4], [-0.12, 0.26]]
  for (let i = 0; i < 8; i++) k.extrude(merlon, 0.36, brick, -3.5 + i * 0.4, 1.1, 0.28, { parent: g })
  k.box(1.0, 2.1, 1.0, brick, 0, 0, 0, { parent: g })
  k.box(1.08, 0.08, 1.08, wht, 0, 2.1, 0, { parent: g })
  k.box(0.78, 0.8, 0.78, brick, 0, 2.18, 0, { parent: g })
  k.box(0.86, 0.06, 0.86, wht, 0, 2.98, 0, { parent: g })
  k.cyl(0.2, 0.2, 0.02, wht, 0, 2.58, 0.4, { parent: g, rx: 90, seg: 16 })
  k.box(0.012, 0.13, 0.01, k.mat(INK), 0, 2.58, 0.425, { parent: g })
  k.box(0.6, 0.45, 0.6, brick, 0, 3.04, 0, { parent: g })
  k.cyl(0.02, 0.46, 1.35, green, 0, 3.49, 0, { parent: g, seg: 4, ry: 45 })
  k.cyl(0.008, 0.03, 0.4, gold, 0, 4.84, 0, { parent: g })
}

/** Белая церковка с золотой луковкой. */
function moscowChurch(k: Kit, parent: THREE.Object3D, x: number, z: number): void {
  const g = k.group(x, 0, z, { parent })
  const wht = k.mat('#ece6d4', { rough: 0.9 })
  const gold = k.mat(OCHRE, { rough: 0.35, metal: 0.65 })
  const dark = k.mat('#2a2e34', { rough: 1 })
  k.box(1.0, 1.3, 1.0, wht, 0, 0, 0, { parent: g })
  k.box(0.18, 0.4, 0.02, dark, 0, 0.6, 0.51, { parent: g })
  k.cyl(0.3, 0.3, 0.55, wht, 0, 1.3, 0, { parent: g, seg: 14 })
  k.ball(0.34, gold, 0, 2.08, 0, { parent: g, scale: [1, 1.3, 1] })
  k.cyl(0.01, 0.05, 0.25, gold, 0, 2.48, 0, { parent: g })
  k.box(0.03, 0.4, 0.03, gold, 0, 2.6, 0, { parent: g })
  k.box(0.22, 0.03, 0.03, gold, 0, 2.86, 0, { parent: g })
}

/** vis2: «московская зима и черный длинный рысак, презрительно хрюкающий на пешеходов». */
function moscow(k: Kit, g: THREE.Group): (t: number) => void {
  const snowM = k.mat('#e8eef0', { rough: 0.9 })
  const snowField = new THREE.Mesh(new THREE.CircleGeometry(1, 32), snowM)
  snowField.rotation.x = -Math.PI / 2
  snowField.scale.set(4.4, 1.7, 1)
  snowField.position.y = 0.01
  snowField.receiveShadow = true
  g.add(snowField)
  kremlin(k, g, 3.0, -1.5)
  moscowChurch(k, g, -2.9, -1.6)
  const horse = trotter(k, g, -0.75, 0.15)
  const sl = sleigh(k, g, 1.95, 0.15)
  // в санях — сам Ипполит Матвеевич, на облучке — лихач
  const rider = ippolit(k, 2.6, 0.15, { sit: true, seat: 0.58, turn: -90, armL: ARMS.crossed, armR: ARMS.crossedB, head: [-28, -10, 0] }, { hat: true }, { parent: g })
  const driver = doll(k, TOWNSMAN, 1.62, 0.15, { sit: true, seat: 0.62, turn: -90, armL: [62, -6, 38, 0], armR: [62, 6, 38, 0], head: [0, 2, 0] }, { parent: g })
  // пешеход шарахается
  const walker = doll(k, TOWNSMAN, -3.35, 0.7, { turn: 64, bow: -14, armL: [124, 40, 30, 0], armR: [112, 30, 40, 0], head: [12, -10, 0], legL: [22, 4, 12, 0], legR: [-16, 4, 6, 0] }, { parent: g })
  for (const d of [rider, driver, walker]) ghost(d.root)
  ghost(horse.g)
  ghost(sl)
  // вожжи
  const reins = k.mat('#2a1a10', { rough: 0.6 })
  for (const sz of [-0.13, 0.13]) k.tube([[1.15, 1.0, 0.15 + sz], [-0.6, 1.5, 0.15 + sz * 0.6], [-2.35, 1.8, 0.15 + sz * 0.4]], 0.008, reins, { parent: g })
  // оглобли
  for (const sz of [-0.44, 0.44]) k.tube([[1.05, 0.45, 0.15 + sz], [-0.3, 0.95, 0.15 + sz], [-1.62, 1.42, 0.15 + sz]], 0.022, k.mat('#5a3a20', { rough: 0.8 }), { parent: g })
  // снегопад — одной горстью точек
  const N = 64
  const fp = new Float32Array(N * 3)
  const seeds = Array.from({ length: N }, (_, i) => ({ x: -4.2 + ((i * 37) % 84) / 10, z: -1.2 + ((i * 13) % 26) / 10, ph: (i * 0.137) % 1 }))
  const fgeo = new THREE.BufferGeometry()
  fgeo.setAttribute('position', new THREE.BufferAttribute(fp, 3))
  const flakes = new THREE.Points(fgeo, new THREE.PointsMaterial({ color: '#ffffff', size: 0.075, map: softDisc('#ffffff', 'flake'), transparent: true, depthWrite: false, sizeAttenuation: true }))
  flakes.frustumCulled = false
  g.add(flakes)
  // «хрю»: пар из ноздрей в сторону пешехода
  const snort = [0, 1, 2].map(() => {
    const s = sprite(softDisc('#ffffff', 'snort'), '#ffffff', 0, false, false)
    g.add(s)
    return s
  })
  return (t) => {
    for (const l of horse.legs) {
      const s = Math.sin(t * 7.5 + l.ph)
      l.hip.rotation.z = s * 0.42
      l.knee.rotation.z = Math.max(0, -s) * -0.9
    }
    horse.g.position.y = Math.abs(Math.sin(t * 7.5)) * 0.04
    horse.head.rotation.z = 32 * D2R + Math.sin(t * 7.5) * 0.06
    sl.position.y = Math.abs(Math.sin(t * 7.5 + 0.6)) * 0.02
    seeds.forEach((f, i) => {
      const q = (t * 0.22 + f.ph) % 1
      fp[i * 3] = f.x + Math.sin(q * 9 + f.ph * 20) * 0.25 + q * 0.6
      fp[i * 3 + 1] = 3.9 - q * 3.9
      fp[i * 3 + 2] = f.z
    })
    fgeo.attributes.position.needsUpdate = true
    const q = (t % 2.6) / 2.6
    snort.forEach((s, i) => {
      const p = clamp((q - i * 0.05) / 0.4, 0, 1)
      s.visible = p > 0 && p < 1
      s.position.set(-2.55 - p * 0.9, 1.72 - p * 0.12 + i * 0.05, 0.15 + i * 0.08)
      s.scale.setScalar(0.15 + p * 0.55)
      s.material.opacity = Math.sin(p * Math.PI) * 0.85
    })
    walker.v.bow = -14 + Math.sin(t * 2.2) * 4
    rider.v.headY = -28 + Math.sin(t * 0.7) * 6
  }
}

/** Пальма: изогнутый ствол в кольцах, поникшие листья, кокосы. */
function palm(k: Kit, parent: THREE.Object3D, x: number, z: number, h: number): THREE.Group {
  const g = k.group(x, 0, z, { parent })
  const trunk = k.mat('#8a6a44', { rough: 1 })
  const frond = k.mat('#3f7a4c', { rough: 0.8 })
  const pts: V3[] = [[0, 0, 0], [0.12, h * 0.35, 0], [0.3, h * 0.7, 0], [0.5, h, 0]]
  k.tube(pts, 0.075, trunk, { parent: g, seg: 20 })
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)))
  for (let i = 1; i < 9; i++) {
    const p = curve.getPoint(i / 9)
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.016, 5, 12), trunk)
    r.position.copy(p)
    r.rotation.x = Math.PI / 2
    g.add(r)
  }
  const crown = k.group(0.5, h, 0, { parent: g })
  for (let i = 0; i < 9; i++) {
    const fr = k.group(0, 0, 0, { parent: crown, ry: (i / 9) * 360 + 15 })
    k.ball(0.6, frond, 0.55, -0.14, 0, { parent: fr, scale: [1.0, 0.05, 0.17], rz: -24 - (i % 3) * 8 })
  }
  for (let i = 0; i < 3; i++) k.ball(0.06, k.mat('#5a3a20'), Math.cos(i * 2.1) * 0.08, -0.06, Math.sin(i * 2.1) * 0.08, { parent: crown })
  return crown
}

/** Оранжевые кальсоны с ярлыком; у щиколоток — тесёмки. */
function longJohns(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number): THREE.Group {
  const g = k.group(x, y, z, { parent })
  const orange = k.mat('#f08a24', { rough: 0.85 })
  const cuff = k.mat('#d86f12', { rough: 0.9 })
  k.cyl(0.21, 0.21, 0.1, cuff, 0, -0.02, 0, { parent: g, seg: 18 })
  k.ball(0.22, orange, 0, -0.13, 0, { parent: g, scale: [1, 0.8, 0.64] })
  for (const sx of [-1, 1]) {
    k.cyl(0.105, 0.085, 0.92, orange, sx * 0.1, -1.08, 0, { parent: g, seg: 12, rz: sx * 3 })
    k.cyl(0.088, 0.088, 0.08, cuff, sx * 0.13, -1.14, 0, { parent: g, seg: 12 })
    k.tube([[sx * 0.13, -1.12, 0.08], [sx * 0.16, -1.24, 0.1], [sx * 0.12, -1.32, 0.09]], 0.006, k.mat('#efe6d0'), { parent: g })
  }
  for (let i = 0; i < 3; i++) k.ball(0.013, k.mat('#fbf8ec', { rough: 0.4 }), 0, -0.08 - i * 0.08, 0.14, { parent: g })
  k.tube([[0.18, 0.02, 0.06], [0.3, -0.1, 0.1], [0.34, -0.22, 0.1]], 0.004, k.mat('#efe6d0'), { parent: g })
  k.plane(0.16, 0.12, k.mat('#ffffff', { map: tagTex(), rough: 0.9, side: THREE.DoubleSide }), 0.35, -0.29, 0.1, { parent: g, rz: -12 })
  return g
}

/** vis3: «и оранжевые упоительно дорогие кальсоны, и лакейская преданность, и возможная поездка в Канны». */
function cannes(k: Kit, g: THREE.Group): (t: number) => void {
  const back = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.6), new THREE.MeshBasicMaterial({ map: cannesTex(), transparent: true, depthWrite: false, toneMapped: false, fog: false, opacity: 0.92 }))
  back.position.set(0.2, 1.55, -1.6)
  g.add(back)
  const sand = new THREE.Mesh(new THREE.CircleGeometry(1, 32), k.mat('#e2d2a0', { rough: 1 }))
  sand.rotation.x = -Math.PI / 2
  sand.scale.set(3.6, 1.5, 1)
  sand.position.y = 0.01
  g.add(sand)
  const crown = palm(k, g, -2.3, -0.7, 2.9)
  // лакей с подносом: салфетка на руке, шампанское, бокалы
  const lackey = doll(k, LACKEY, -0.3, 0.6, { turn: 26, bow: 32, armR: [66, -14, 72, 0], armL: [22, 12, 84, -40], head: [0, 12, 0] }, { parent: g })
  k.box(0.1, 0.24, 0.13, k.mat('#fbf8ec', { rough: 0.9 }), 0, -0.24, 0, { parent: lackey.armL.b })
  const tray = new THREE.Group()
  tray.position.set(0, -0.1, 0.06)
  lackey.armR.c.add(tray)
  const silver = k.mat('#d8dcd8', { rough: 0.25, metal: 0.8 })
  k.cyl(0.2, 0.2, 0.015, silver, 0, 0, 0, { parent: tray, seg: 20 })
  k.lathe([[0.04, 0], [0.042, 0.16], [0.03, 0.2], [0.014, 0.25], [0.016, 0.3], [0.0, 0.3]], k.mat('#2e4a34', { rough: 0.25 }), 0.05, 0.015, 0, { parent: tray })
  k.cyl(0.018, 0.018, 0.04, k.mat(OCHRE, { rough: 0.4, metal: 0.6 }), 0.05, 0.27, 0, { parent: tray })
  for (const gx of [-0.08, -0.02]) k.lathe([[0.02, 0], [0.004, 0.01], [0.004, 0.08], [0.03, 0.1], [0.034, 0.17], [0.0, 0.17]], k.mat('#f4f2ea', { rough: 0.1, metal: 0.2 }), gx, 0.015, 0.1, { parent: tray })
  ghost(lackey.root)
  const pants = longJohns(k, g, 1.8, 2.75, 0.4)
  pants.scale.setScalar(1.35)
  const q = new THREE.Quaternion()
  return (t) => {
    lackey.v.bow = 30 + Math.sin(t * 1.4) * 9
    lackey.v.headX = 12 + Math.sin(t * 1.4) * 5
    // поднос держится ровно, как бы ни кланялся лакей
    lackey.armR.c.getWorldQuaternion(q)
    tray.quaternion.copy(q.invert())
    pants.rotation.y = Math.sin(t * 0.6) * 0.7
    pants.rotation.z = Math.sin(t * 0.9) * 0.06
    pants.position.y = 2.75 + Math.sin(t * 1.1) * 0.08
    crown.rotation.z = Math.sin(t * 0.8) * 0.05
  }
}

interface Rig {
  id: 'vis1' | 'vis2' | 'vis3'
  show: THREE.Group
  glow: (v: number) => void
  puffs: { s: THREE.Sprite; o: number; ph: number }[]
  sparks: { s: THREE.Sprite; ph: number; rate: number }[]
  tick: (t: number) => void
  on: boolean
  t0: number
}

/** Облако брильянтового дыма с блёстками; внутри — видение, которое появляется по флагу visN. */
function visions(k: Kit): void {
  const rnd = prng(9)
  const smokeMap = softDisc('#ddd6f0', 'smoke')
  const sparkMap = sparkTex()
  const scale = 0.6
  const builders: Record<Rig['id'], (g: THREE.Group) => (t: number) => void> = {
    vis1: (g) => tango(k, g),
    vis2: (g) => moscow(k, g),
    vis3: (g) => cannes(k, g),
  }
  const rigs: Rig[] = (Object.keys(VIS) as Rig['id'][]).map((id) => {
    const [cx, cy, cz] = VIS[id]
    const root = k.group(cx, cy, cz)
    // клубы дыма: кольцом по краю, плотная сердцевина позади видения и «пол» под ногами
    const puffs: Rig['puffs'] = []
    const puff = (x: number, y: number, z: number, sx: number, sy: number, o: number) => {
      const s = sprite(smokeMap, '#ffffff', o)
      s.position.set(x, y, z)
      s.scale.set(sx, sy, 1)
      root.add(s)
      puffs.push({ s, o, ph: rnd() * 6 })
    }
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + rnd() * 0.3
      const sc = 2.0 + rnd() * 0.9
      puff(Math.cos(a) * 2.25, Math.sin(a) * 1.2, -0.7 - rnd() * 0.6, sc * 1.35, sc, 0.17 + rnd() * 0.1)
    }
    for (let i = 0; i < 3; i++) puff((i - 1) * 1.5, 0.15 + (i % 2) * 0.3, -1.5, 3.2, 2.4, 0.16)
    for (let i = 0; i < 3; i++) puff((i - 1) * 1.6, -1.05, 0.35, 2.8, 0.9, 0.24)
    const sparks: Rig['sparks'] = []
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + rnd() * 0.5
      const s = sprite(sparkMap, i % 3 ? '#fbf8ec' : '#d3f0da', 0.8, true, false)
      s.position.set(Math.cos(a) * 2.55 * (0.95 + rnd() * 0.2), Math.sin(a) * 1.4 * (0.95 + rnd() * 0.2), 0.3)
      s.scale.setScalar(0.14 + rnd() * 0.16)
      root.add(s)
      sparks.push({ s, ph: rnd() * 6, rate: 1.4 + rnd() * 1.6 })
    }
    const show = k.group(0, -1.0, 0, { parent: root })
    show.scale.setScalar(scale)
    const tick = builders[id](show)
    const glow = ghostify(show)
    show.visible = false
    return { id, show, glow, puffs, sparks, tick, on: false, t0: -100 }
  })
  let clock = 0
  let first = true
  k.flagHooks.push((f) => {
    for (const r of rigs) {
      const on = f[r.id] === '1'
      if (on === r.on && !first) continue
      r.on = on
      r.show.visible = on
      r.t0 = first ? -100 : clock
    }
    first = false
  })
  k.anim((t) => {
    clock = t
    for (const r of rigs) {
      const p = r.on ? clamp((t - r.t0) / 1.7, 0, 1) : 0
      if (r.on) {
        r.show.scale.setScalar(scale * (0.4 + 0.6 * backOut(p)))
        r.tick(t)
      }
      r.glow(r.on ? 0.55 * smooth(0, 0.6, p) : 0)
      for (const pf of r.puffs) pf.s.material.opacity = pf.o * (r.on ? 1.05 : 0.68 + 0.22 * Math.sin(t * 0.8 + pf.ph))
      for (const sp of r.sparks) sp.s.material.opacity = (r.on ? 1 : 0.6) * Math.pow(Math.max(0, Math.sin(t * sp.rate + sp.ph)), 6)
    }
  })
}

/** Брильянтовый дым струйками поднимается от головы мечтателя к облакам видений. */
function wisps(k: Kit, from: V3, on: () => boolean): void {
  const map = softDisc('#e2ecf2', 'wisp')
  const trails = Object.values(VIS).map((to, i) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(...from),
      new THREE.Vector3(from[0] + (to[0] - from[0]) * 0.2 + (i - 1) * 0.6, from[1] + 1.3, from[2] - 0.8),
      new THREE.Vector3(from[0] + (to[0] - from[0]) * 0.65, to[1] - 2.4, (from[2] + to[2]) / 2),
      new THREE.Vector3(to[0] * 0.92, to[1] - 1.15, to[2] + 0.4),
    ])
    const sprites = Array.from({ length: 12 }, () => {
      const s = sprite(map, '#ffffff', 0)
      k.root.add(s)
      return s
    })
    return { curve, sprites, ph: i * 0.37 }
  })
  const p = new THREE.Vector3()
  k.anim((t) => {
    const vis = on()
    for (const tr of trails) {
      tr.sprites.forEach((s, j) => {
        s.visible = vis
        if (!vis) return
        const u = (t * 0.05 + j / tr.sprites.length + tr.ph) % 1
        tr.curve.getPoint(u, p)
        s.position.set(p.x + Math.sin(t * 0.6 + j * 1.7) * 0.15 * u, p.y, p.z)
        s.scale.setScalar(0.12 + u * 0.8)
        s.material.opacity = 0.16 * Math.pow(Math.sin(u * Math.PI), 0.6)
      })
    }
  })
}

// ───────────── свет по времени суток ─────────────

const times: Record<string, TimePreset> = {
  // «в зеленом свете луны»; луна уже низко, справа за деревьями
  moon: {
    sky: ['#06141a', '#0f2a30', '#1d4a44'],
    sun: { dir: [0.74, 0.34, -0.58], color: '#a9e6c4', power: 1.7 },
    hemi: { sky: '#2a6058', ground: '#0e1a17', power: 1.0 },
    fog: { color: '#12302d', density: 0.02 },
    exposure: 1.38,
    sat: 0.24,
    disc: { pos: [92, 30, -210], r: 8.5, color: '#dcf6e3', glow: 0.55 },
    stars: 0.9,
    clouds: { color: '#2e5a52', opacity: 0.32 },
    lit: true,
    ink: '#05110e',
    paper: '#c6efd4',
    vignette: 0.62,
  },
  // «луна давно сгинула»
  night: {
    sky: ['#04080b', '#0a1218', '#121d25'],
    sun: { dir: [0.3, 0.8, -0.5], color: '#8fa3b8', power: 0.5 },
    hemi: { sky: '#1c2a36', ground: '#07090a', power: 0.55 },
    fog: { color: '#0b1318', density: 0.022 },
    exposure: 1.3,
    sat: 0.25,
    stars: 0.8,
    lit: true,
    ink: '#04070a',
    paper: '#c9d3da',
    vignette: 0.7,
  },
  dusk: {
    sky: ['#17232f', '#3a4756', '#d2683a'],
    sun: { dir: [-0.6, 0.14, -0.78], color: '#ff9a5a', power: 1.2 },
    hemi: { sky: '#56688a', ground: '#2a221c', power: 0.9 },
    fog: { color: '#5b4c4a', density: 0.018 },
    exposure: 1.2,
    sat: 0.4,
    stars: 0.25,
    clouds: { color: '#e0825a', opacity: 0.4 },
    lit: true,
    vignette: 0.6,
  },
}

export const garden3d: Scene3D = {
  id: 'garden',
  title: 'Городской сад',
  fov: 30,
  shadow: { center: [0, 0, -4], size: 17 },
  cast: [IPPOLIT_HAT, BEZENCHUK_TULUP, TOWNSMAN, TOWNSWOMAN, GYPSY, GYPSY_MAN, LADY, LACKEY],
  defaultTime: 'moon',
  times,
  build(k) {
    ground(k)
    town(k)
    fenceAndGate(k)
    rotunda(k)
    // аллеи старых лип; у самого края — два толстых ствола
    // (средние деревья — за облаками видений, чтобы ветви не прорезали дым)
    for (const [x, z, h, s] of [
      [-10.6, 4.4, 15, 3], [10.8, 3.8, 16, 5], [-4.4, -12.4, 12, 7], [4.2, -12.9, 11, 9], [-11.6, -10.6, 12, 11],
      [12.4, -10.4, 12.5, 13], [-1.6, -14.6, 10, 15], [8.4, -15, 10.5, 17], [-16, -19, 11, 19], [15, -20, 12, 21], [-13.5, -2.0, 11, 23],
    ] as const) tree(k, x, z, h, '#1f2622', s)
    // скамьи: две парочки — и рядом, для сравнения, кусты
    bench(k, -6.3, -3.95)
    bench(k, 5.7, -4.15)
    bench(k, -2.2, -11.2)
    bush(k, -4.15, -4.3, 1.0, 1)
    bush(k, -8.6, -4.6, 1.1, 2)
    bush(k, 3.55, -4.45, 1.05, 3)
    bush(k, 8.1, -4.7, 0.95, 4)
    bush(k, -0.4, -11.6, 0.8, 5)
    bush(k, -4.6, -11.4, 0.85, 6)
    bush(k, 4.4, -12.2, 0.9, 7)
    bush(k, 11.5, -6.5, 1.0, 8)
    bush(k, -12.2, -6.8, 1.0, 9)
    // пар от дыхания
    const breaths: { d: Doll; every: number; ph: number; big: number; on: () => boolean }[] = []
    const breathe = (d: Doll, every: number, ph: number, big = 1, on: () => boolean = () => d.root.visible) => {
      breaths.push({ d, every, ph, big, on })
    }
    const c1 = couple(k, -6.3, -3.95)
    const c2 = couple(k, 5.7, -4.15)
    breathe(c1[0], 4.6, 0.3)
    breathe(c1[1], 4.6, 2.5)
    breathe(c2[0], 5.1, 1.2)
    breathe(c2[1], 5.1, 3.6)
    const { dreaming } = people(k, breathe)
    visions(k)
    wisps(k, [IPP[0], 1.95, IPP[2]], dreaming)
    const puffMap = softDisc('#e8f0ec', 'breath')
    const pool = breaths.map(() => [0, 1].map(() => {
      const s = sprite(puffMap, '#ffffff', 0)
      k.root.add(s)
      return s
    }))
    const v = new THREE.Vector3()
    k.anim((t) => {
      breaths.forEach((b, i) => {
        const on = b.on()
        pool[i].forEach((s, j) => {
          const q = ((t + b.ph + j * b.every * 0.5) % b.every) / b.every
          const p = q / 0.42
          s.visible = on && p < 1
          if (!s.visible) return
          v.set(0, -0.045 * (b.d.h / 1.75), 0.15)
          b.d.head.localToWorld(v)
          s.position.set(v.x + p * 0.18, v.y + p * 0.3, v.z + p * 0.22)
          s.scale.setScalar((0.1 + p * 0.5) * b.big)
          s.material.opacity = 0.16 * Math.sin(p * Math.PI)
        })
      })
    })
    // низкий туман над газонами
    const mist = Array.from({ length: 5 }, (_, i) => {
      const s = sprite(softDisc('#cfe3da', 'mist'), '#ffffff', 0.1)
      s.position.set(-11 + i * 5.5, 0.45 + (i % 3) * 0.12, -12 + (i % 3) * 3.6)
      s.scale.set(9, 1.6, 1)
      k.root.add(s)
      return s
    })
    k.anim((t) => mist.forEach((s, i) => (s.position.x = -11 + i * 5.5 + Math.sin(t * 0.07 + i) * 1.5)))
    // мятный отсвет неба со стороны зрителя: луна светит в спину, а лица должны читаться
    const fill = new THREE.PointLight('#7fb8a4', 0, 60, 1.6)
    fill.position.set(0, 9, 15)
    k.root.add(fill)
    const FILL: Record<string, [string, number]> = { moon: ['#86c0aa', 72], night: ['#6d7f94', 34], dusk: ['#8394b8', 60] }
    k.timed.push((t) => {
      const [c, p] = FILL[t] ?? ['#ffffff', 0]
      fill.color.set(c)
      fill.intensity = p
    })
    fogByDistance(k, times, [0, 0, -4], 24)
  },
  views: {
    wide: { at: [0, 4.2, -5], w: 21, h: 12.6 },
    // кадр под 16:9 (лишняя высота иначе уходит в небо и сбивает видения вниз)
    dream: { at: [0, 7.5, -8.6], w: 16.2, h: 9.1 },
    vis1: { at: VIS.vis1, w: 5.4, h: 3.7 },
    vis2: { at: VIS.vis2, w: 5.4, h: 3.7 },
    vis3: { at: VIS.vis3, w: 5.4, h: 3.7 },
    bez: { at: [0.1, 0.85, 0.3], w: 4.2, h: 2.8, pitch: 12 },
    bench: { at: [-5.8, 0.95, -3.95], w: 4.4, h: 2.8, pitch: 5 },
    ipp: { at: [IPP[0] - 0.3, 1.45, 0.1], w: 1.8, h: 2.3, yaw: 16 },
  },
  hotspots: {
    vis1: VIS.vis1,
    vis2: VIS.vis2,
    vis3: VIS.vis3,
  },
}
