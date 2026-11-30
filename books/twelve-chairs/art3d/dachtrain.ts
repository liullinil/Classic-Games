// Дачный поезд Минеральные Воды — Пятигорск — в объёме (глава XXXV «И др.»): «Дачный поезд, бренча, как телега,
// в пятьдесят минут дотащил путешественников до Пятигорска. Мимо Змейки и Бештау концессионеры прибыли к подножью
// Машука».
//
// Поезд стоит, а мир едет: под ним бегут шпалы, земля, телеграфные столбы и тополя; дальние горы сдвигаются медленно.
// Танк-паровоз и три «новеньких дачных вагончика» (parts/dacha.ts) — с открытыми боками; концессионеры — на скамье
// среднего вагончика, лицом по ходу. Вагончики трясутся и подпрыгивают — «бренча, как телега». Зритель — сбоку (+Z).
// Горы — по ходу поезда (флаг out): Змейка — купол с осыпями и каменоломней; Бештау — пятиглавый, в лесу; Машук —
// «поросший кустами и рощицами», у его подножья — белые домики Пятигорска.
//
// Время: evening (по умолчанию: закатное солнце) · dusk.
// Флаги:
//   out  = zmeyka | beshtau | mashuk — какая гора сейчас против поезда (горы проезжают плавно)
//   stop = 1 — прибыли к подножью Машука: поезд замедляется и встаёт
//   pair = ride (сидят на скамье) | look (Ипполит Матвеевич смотрит на горы) | talk
// Эффект: rattle — вагончики подбрасывает на стыках.
// Виды: wide, car, pair, loco, wheels, zmeyka, beshtau, mashuk, arrive; говорящие ostap, ipp — за куклой.
// Предметы: beshtau (пятиглавый Бештау), mashuk (Машук), wheels («бренча, как телега»).

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit } from '../../../src/stage3d/kit'
import { canvasTex, plaster, speckle } from '../../../src/stage3d/textures'
import { IPP_RAGGED_HAT, KURORT_M, KURORT_W, OSTAP_DUSTY } from './cast/ch35'
import { DACHA, dachaCar, tankLoco, type DachaCar } from './parts/dacha'
import { crowdMass } from './parts/parade'
import { GAUGE } from './parts/rail'
import { farGround, grassTex, leafMat, poplar, puffs, roundTree, slopeTex } from './parts/summer'

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const wrap = (x: number, a: number, b: number) => a + ((((x - a) % (b - a)) + (b - a)) % (b - a))

/** Вагончики и паровоз (паровоз — головой в +X). */
const CARS_X = [3.8, -5.1, -14.0]
const LOCO_X = 12.4
const SPEED = 7.5
/** Где стоит гора, когда она «против поезда»: прогресс P пути (0…1,1) двигает горы. */
const OUT_P: Record<string, number> = { zmeyka: 0.22, beshtau: 0.62, mashuk: 1.0 }
const RUN = 640

const SIT: Pose = { sit: true, seat: DACHA.floor + DACHA.seatH, legL: [88, 6, 86, 0], legR: [88, 6, 86, 0], armL: ARMS.lap, armR: ARMS.lap, head: [0, 0, 0], bow: 0 }

// ───────────── фактуры ─────────────

function ballastTex(): THREE.CanvasTexture {
  return canvasTex('dt-ballast', 256, 64, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6e665a'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 1400; i++) {
      const v = 70 + rnd() * 90
      ctx.fillStyle = `rgb(${v},${v * 0.95},${v * 0.86})`
      const s = 1.5 + rnd() * 3.5
      ctx.fillRect(rnd() * w, rnd() * h, s, s * 0.8)
    }
    // шпалы
    for (let x = 4; x < w; x += 32) {
      ctx.fillStyle = 'rgba(40,30,22,0.92)'
      ctx.fillRect(x, 6, 12, h - 12)
    }
    speckle(ctx, w, h, rnd, 400, 0.08)
  })
}

/**
 * Горный массив: сетка, поднятая колоколами вершин (px, pz, радиус, высота) — с отрогами и промоинами по склонам.
 * Ниже нуля сетка уходит под землю.
 */
function massif(_k: Kit, parent: THREE.Object3D, peaks: [number, number, number, number][], m: THREE.Material, seed: number): void {
  const R = Math.max(...peaks.map(([x, z, r]) => Math.hypot(x, z) + r)) + 4
  const N = 72
  const geo = new THREE.PlaneGeometry(2 * R, 2 * R, N, N)
  geo.rotateX(-Math.PI / 2)
  const pos = geo.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const z = pos.getZ(i)
    let y = -3
    for (const [px, pz, pr, ph] of peaks) {
      const d = Math.hypot(x - px, z - pz) / pr
      if (d >= 1) continue
      const a = Math.atan2(z - pz, x - px)
      // отроги и промоины: волна по азимуту, сильнее к подножью
      const rib = 1 + (0.1 * Math.sin(a * 7 + seed) + 0.06 * Math.sin(a * 13 + seed * 2)) * d
      y = Math.max(y, ph * Math.pow(1 - d * d, 1.35) * rib)
    }
    y += Math.sin(x * 0.07 + seed) * Math.sin(z * 0.06 - seed) * 2.2
    pos.setY(i, y)
  }
  geo.computeVertexNormals()
  const mesh = new THREE.Mesh(geo, m)
  mesh.receiveShadow = true
  parent.add(mesh)
}

// ───────────── мир за окном ─────────────

interface World {
  ground: THREE.Texture
  ballast: THREE.Texture
  movers: { o: THREE.Object3D; x0: number; span: number }[]
  zmeyka: THREE.Group
  beshtau: THREE.Group
  mashuk: THREE.Group
}

function world(k: Kit): World {
  // земля: степь в выгоревшей траве — фактура бежит под поездом
  const gTex = grassTex('dt', '#8a8650').clone()
  gTex.wrapS = gTex.wrapT = THREE.RepeatWrapping
  gTex.repeat.set(600 / 6, 380 / 6)
  gTex.needsUpdate = true
  const gm = k.mat('#ffffff', { map: gTex, rough: 1 })
  k.plane(600, 380, gm, 0, -0.02, -100, { rx: -90, receive: true })
  // дальняя земля под горами — ровной краской, чуть ниже ближней (без мерцания)
  farGround(k, 0, -650, 2400, 760, '#7a7650')
  // насыпь со шпалами и рельсы (рельсы сплошные — их движения не видно)
  const bTex = ballastTex()
  bTex.wrapS = bTex.wrapT = THREE.RepeatWrapping
  bTex.repeat.set(400 / 4, 1)
  bTex.needsUpdate = true
  k.box(400, 0.2, 3.2, k.mat('#ffffff', { map: bTex, rough: 1 }), 0, -0.2, 0)
  const rail = k.mat('#6a665e', { rough: 0.35, metal: 0.75 })
  for (const s of [-1, 1]) k.box(400, 0.12, 0.07, rail, 0, 0, s * GAUGE, { cast: false })
  // то, что проносится мимо: телеграфные столбы за путём, тополя и купы деревьев подальше
  const movers: World['movers'] = []
  const poleM = k.mat('#4a3e32', { rough: 1 })
  for (let i = 0; i < 9; i++) {
    const g = k.group(-120 + i * 30, 0, -4.6)
    k.cyl(0.09, 0.12, 6.5, poleM, 0, 0, 0, { parent: g, seg: 6 })
    k.box(1.2, 0.08, 0.08, poleM, 0, 5.9, 0, { parent: g })
    for (const dx of [-0.5, 0.5]) k.cyl(0.03, 0.04, 0.12, k.mat('#d8d2c2'), dx, 5.98, 0, { parent: g, cast: false })
    k.bake(g)
    movers.push({ o: g, x0: -120 + i * 30, span: 270 })
  }
  const leaf = leafMat(k, '#7c8a52')
  for (let i = 0; i < 10; i++) {
    const x0 = -150 + i * 31 + (i % 3) * 7
    const z = -16 - (i % 4) * 9
    const g = i % 3 === 0 ? poplar(k, x0, z, 14 + (i % 2) * 3, { seed: 60 + i }) : roundTree(k, x0, z, 8 + (i % 3), { seed: 80 + i })
    movers.push({ o: g, x0, span: 310 })
  }
  void leaf
  // горы: Змейка — с осыпями, Бештау — пятиглавый, Машук — в рощицах, у подножья — Пятигорск
  const slope = slopeTex('dt', '#465632')
  const zmeyka = k.group(0, 0, -230)
  massif(k, zmeyka, [[0, 0, 100, 58], [-40, 20, 50, 40]], k.texN(slopeTex('dt-z', '#7a7458'), 10, 10, { rough: 1 }), 31)
  const rock = k.mat('#7e7664', { rough: 1 })
  for (let i = 0; i < 5; i++) {
    const a = 0.5 + i * 0.42
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2), rock)
    m.scale.set(12 + i * 2, 14 - i, 6)
    m.position.set(-Math.cos(a) * 52, 8 + i * 5, Math.sin(a) * 46)
    m.rotation.y = a
    zmeyka.add(m)
  }
  const beshtau = k.group(0, 0, -430)
  // пять глав: средняя — выше и круче, четыре — пониже, раздельно
  massif(k, beshtau, [[0, 0, 120, 132], [-150, 50, 85, 88], [150, 40, 90, 96], [-85, -70, 75, 80], [95, -80, 80, 86]], k.texN(slope, 14, 14, { rough: 1 }), 5)
  const mashuk = k.group(0, 0, -300)
  massif(k, mashuk, [[0, 0, 210, 100], [70, -40, 120, 70]], k.texN(slope, 16, 16, { rough: 1 }), 9)
  // Пятигорск у подножья: белые домики, тополя
  const town = k.group(0, 0, 0, { parent: mashuk })
  const white = k.tex(plaster('#eee6d4', { worn: 0.4, key: 'dt-house' }), [2, 2], { rough: 0.9 })
  const roofM = k.mat('#9a5a3e', { rough: 0.7 })
  for (let i = 0; i < 26; i++) {
    const x = -150 + i * 12 + (i % 3) * 3
    const z = 214 + (i % 4) * 9 - Math.abs(x) * 0.12
    k.box(7, 4, 6, white, x, 0, z, { parent: town })
    const r = new THREE.Mesh(new THREE.ConeGeometry(5.4, 2.4, 4), roofM)
    r.rotation.y = Math.PI / 4
    r.scale.set(1, 1, 0.8)
    r.position.set(x, 5.2, z)
    town.add(r)
  }
  k.bake(town)
  return { ground: gTex, ballast: bTex, movers, zmeyka, beshtau, mashuk }
}

// ───────────── поезд и люди ─────────────

function train(k: Kit, W: World, views: Record<string, View3D>, hots: Record<string, [number, number, number]>): void {
  const loco = tankLoco(k)
  loco.root.position.x = LOCO_X
  const cars: DachaCar[] = CARS_X.map((x, i) => {
    const c = dachaCar(k, { color: i === 1 ? '#6a8aa0' : '#5e8a5a', key: 'dt' + i })
    c.root.position.x = x
    return c
  })
  const mid = cars[0]
  // концессионеры — на скамье среднего вагончика, лицом по ходу; Остап — у открытого борта
  const ostap = doll(k, OSTAP_DUSTY, 0, 0, SIT)
  const ipp = doll(k, IPP_RAGGED_HAT, 0, 0, SIT)
  mid.body.add(ostap.root)
  mid.body.add(ipp.root)
  const bx = DACHA.benches[2]
  ostap.root.position.set(bx, 0, 0.55)
  ipp.root.position.set(bx, 0, -0.45)
  ostap.v.turn = ipp.v.turn = 90
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  // попутчики: курортники — в соседних вагончиках, и слитые фигурки
  const kurM = doll(k, KURORT_M[1], 0, 0, SIT)
  const kurW = doll(k, KURORT_W[1], 0, 0, SIT)
  cars[1].body.add(kurM.root)
  cars[1].body.add(kurW.root)
  kurM.root.position.set(DACHA.benches[1], 0, 0.5)
  kurW.root.position.set(DACHA.benches[1], 0, -0.4)
  kurM.v.turn = kurW.v.turn = 90
  for (const c of [cars[0], cars[2]])
    crowdMass(
      k,
      Array.from({ length: 4 }, (_, i) => [DACHA.benches[i % 2 ? 0 : 1] + 0.05, i < 2 ? 0.5 : -0.5, 1.15] as [number, number, number?]),
      { coats: ['#e6e0d0', '#8eaac6', '#d2c6a8', '#d98a86'], parent: k.group(0, DACHA.floor + 0.1, 0, { parent: c.body }), hats: ['#efe6cc', null, '#e2cf96', null] },
    )
  // дым из трубы
  const smoke = puffs(k, 10, '#e8e4dc', 1.6, loco.root, 0.5)

  let P = 0
  let pTo = 0
  let stop = false
  let speed = SPEED
  let dist = 0
  let pairSt = '?'
  let kick = 0
  k.flagHooks.push((f: Flags) => {
    const o = f.out ?? ''
    if (o in OUT_P) pTo = OUT_P[o]
    if (o && P === 0 && pTo > 0.3) P = pTo - 0.2
    stop = f.stop === '1'
    const ps = f.pair ?? 'ride'
    if (ps !== pairSt) {
      pairSt = ps
      ostap.set({ ...SIT, head: ps === 'talk' ? [-40, -4, 0] : [-70, -6, 0], armR: ps === 'talk' ? [60, 10, 70, -20] : ARMS.lap })
      ipp.set({ ...SIT, bow: ps === 'look' ? 4 : 10, head: ps === 'look' ? [-80, -10, 0] : ps === 'talk' ? [50, 6, 0] : [0, 10, 0] })
    }
  })
  k.fx('rattle', 1.2, (p) => {
    kick = Math.sin(p * Math.PI * 6) * (1 - p)
  })
  const tmp = new THREE.Vector3()
  k.anim((t, dt) => {
    // скорость: у подножья Машука — встаём
    const target = stop ? 0 : SPEED
    speed += (target - speed) * Math.min(1, dt * 0.5)
    dist += speed * dt
    // горы проезжают по прогрессу P
    P += (pTo - P) * Math.min(1, dt * 0.18)
    W.zmeyka.position.x = 120 - (P - 0.22) * RUN * 0.9 - 120
    W.beshtau.position.x = -(P - 0.62) * RUN * 0.7
    W.mashuk.position.x = -(P - 1.0) * RUN * 0.85
    // земля, шпалы, столбы и деревья бегут назад
    W.ground.offset.x = (dist / 6) % 1
    W.ballast.offset.x = (dist / 4) % 1
    for (const m of W.movers) m.o.position.x = wrap(m.x0 - dist, -150, -150 + m.span)
    // «бренча, как телега»: вагончики трясёт и покачивает
    const shake = speed / SPEED
    cars.forEach((c, i) => {
      const j = t * 17 + i * 1.7
      c.body.position.y = (Math.abs(Math.sin(j)) * 0.025 + Math.max(0, Math.sin(t * 2.3 + i)) * 0.01) * shake + Math.abs(kick) * 0.04
      c.body.rotation.x = (Math.sin(t * 9 + i * 2) * 0.012 + Math.sin(t * 1.3 + i) * 0.006) * shake
      for (const w of c.wheels) w.rotation.z = -dist / 0.42
    })
    for (const w of loco.wheels) w.rotation.z = -dist / 0.5
    loco.root.position.y = Math.abs(Math.sin(t * 15)) * 0.012 * shake
    // дым: клубы уносит назад
    smoke.forEach((s, i) => {
      const q = (t * 0.7 + i / smoke.length) % 1
      s.visible = speed > 0.3 || q < 0.5
      s.position.set(loco.stack[0] - q * 9 * (0.3 + shake), loco.stack[1] + q * 3, Math.sin(i * 3.1) * q * 0.8)
      s.scale.setScalar(0.8 + q * 2.6)
      s.material.opacity = 0.55 * (1 - q)
    })
    // живые виды
    ostap.head.getWorldPosition(tmp)
    views.ostap.at = [tmp.x, tmp.y - 0.2, tmp.z]
    ipp.head.getWorldPosition(tmp)
    views.ipp.at = [tmp.x, tmp.y - 0.2, tmp.z]
    // горы — за поездом: камера сзади, поезд — внизу кадра
    // кадр — между горой и поездом: гора в глубине, поезд у нижнего края
    views.zmeyka.at = [W.zmeyka.position.x * 0.4, 16, -80]
    views.beshtau.at = [W.beshtau.position.x * 0.4, 22, -100]
    views.mashuk.at = [W.mashuk.position.x * 0.4, 22, -90]
    hots.beshtau[0] = W.beshtau.position.x
    hots.mashuk[0] = W.mashuk.position.x
    void clamp01
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // закатный вечер: солнце сзади-слева, длинные тени
  evening: {
    sky: ['#4e6284', '#c6a68c', '#f2c690'],
    sun: { dir: [-0.7, 0.32, 0.62], color: '#ffc488', power: 2.7 },
    hemi: { sky: '#d6c0aa', ground: '#4e4030', power: 1.2 },
    fog: { color: '#dcc0a2', density: 0.0009 },
    exposure: 1.22,
    sat: 0.5,
    disc: { pos: [-320, 60, 120], r: 8, color: '#ffdca8', glow: 0.6 },
    vignette: 0.45,
  },
  dusk: {
    sky: ['#26304a', '#8a7484', '#dc9e78'],
    sun: { dir: [-0.6, 0.18, 0.6], color: '#e8a078', power: 1.7 },
    hemi: { sky: '#9a94a2', ground: '#2a2420', power: 1.2 },
    fog: { color: '#9a8480', density: 0.001 },
    exposure: 1.42,
    sat: 0.46,
    stars: 0.15,
    lit: true,
    vignette: 0.52,
  },
}

const MID = CARS_X[0]
const views: Record<string, View3D> = {
  wide: { at: [0, 3.2, -2], w: 34, h: 18, pitch: 6 },
  car: { at: [MID + 0.4, 2.0, 0], w: 7.4, h: 4.4, yaw: 8, pitch: 6 },
  pair: { at: [MID + DACHA.benches[2], 2.0, 0], w: 2.6, h: 2.0, yaw: 48, pitch: 6 },
  loco: { at: [LOCO_X, 2.4, 0], w: 9.5, h: 6, yaw: -16, pitch: 6 },
  wheels: { at: [MID + 2.6, 0.9, 0.9], w: 3.6, h: 2.6, yaw: 12, pitch: 8 },
  zmeyka: { at: [0, 16, -80], w: 100, h: 84, pitch: 2 },
  beshtau: { at: [0, 22, -100], w: 130, h: 108, pitch: 2 },
  mashuk: { at: [0, 22, -90], w: 120, h: 100, pitch: 2 },
  arrive: { at: [6, 24, -60], w: 110, h: 92, pitch: 4 },
  ostap: { at: [MID + DACHA.benches[2], 2.4, 0.55], w: 1.6, h: 1.3, yaw: 60, pitch: 4 },
  ipp: { at: [MID + DACHA.benches[2], 2.4, -0.45], w: 1.6, h: 1.3, yaw: 60, pitch: 4 },
}

export const dachtrain3d: Scene3D = {
  id: 'dachtrain',
  title: 'Дачный поезд',
  fov: 30,
  shadow: { center: [0, 1, 0], size: 22 },
  cast: [OSTAP_DUSTY, IPP_RAGGED_HAT, KURORT_M[1], KURORT_W[1]],
  defaultTime: 'evening',
  times,
  liveViews: true,
  build(k) {
    const W = world(k)
    train(k, W, dachtrain3d.views, dachtrain3d.hotspots)
    const fill = new THREE.PointLight(new THREE.Color('#fff0dc'), 2.4, 30, 1.1)
    fill.position.set(4, 5, 9)
    k.root.add(fill)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(dachtrain3d.hotspots)) k.ball(0.3, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    wheels: [MID + 2.6, 0.45, 1.25],
    beshtau: [0, 120, -430],
    mashuk: [0, 90, -300],
  },
}
