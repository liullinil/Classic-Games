// Вершина Машука ночью — в объёме (глава XXXVI «Вид на малахитовую лужу», финал; в гл. XXXVIII стулья окажутся пусты).
// «Для большей безопасности друзья забрались почти на самую вершину Машука. Внизу прочными недвижимыми огнями
// светился Пятигорск. Пониже Пятигорска плохонькие огоньки обозначали станицу Горячеводскую. На горизонте двумя
// параллельными пунктирными линиями высовывался из-за горы Кисловодск. Остап глянул в звездное небо и вынул
// из кармана известные уже плоскогубцы».
//
// Макушка горы — пологий травяной купол с камнями и кустами (вершина — в начале координат); к зрителю (+Z) уходит
// тропа, по которой концессионеры поднимаются со стульями; впереди (−Z) гора круто обрывается вниз, к долине.
// Огни — далеко внизу: Пятигорск (густо, ровно, кварталами), ниже и левее — редкие тусклые огоньки Горячеводской,
// на горизонте справа из-за тёмной горы — две параллельные пунктирные цепочки Кисловодска. Небо — звёздное.
//
// Время: night.
// Флаги: pair = climb (поднимаются со стульями) | sit (стулья поставлены, смотрят вниз, на огни) | pliers (Остап
//   глядит в небо и вынимает плоскогубцы).
// Виды: wide, climb, chairs, pyatigorsk, goryach, kislovodsk, sky, pliers, pair; говорящие ostap, ipp — за куклой.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, prng } from '../../../src/stage3d/textures'
import { IPP_BEGGAR_HAT, OSTAP_DUSTY } from './cast/ch36'
import { gambsChair } from './parts/gambs'
import { boulder, bush, grassTex } from './parts/summer'
import { Cue, inHand } from './parts/town'

/** Высота макушки над точкой (x, z): пологий купол с бугорками. */
const groundY = (x: number, z: number) => -0.018 * (x * x + z * z) + 0.15 * Math.sin(x * 0.7) * Math.cos(z * 0.6)
/** Долина: где огни. */
const VALLEY = -112
/** Где поставлены стулья и стоят концессионеры. */
const CHAIRS: [number, number, number][] = [
  [-0.7, -2.2, 160],
  [0.6, -2.4, 200],
]
const OSTAP_AT: [number, number] = [0.9, -3.4]
const IPP_AT: [number, number] = [-0.6, -3.6]

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const HIP: Arm = [-15, 45, 100, -90]
const CARRY: Arm = [150, 18, 70, 0]

// ───────────── огни ─────────────

function dotTex(): THREE.CanvasTexture {
  return canvasTex('mash-dot', 64, 64, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
    g.addColorStop(0, 'rgba(255,240,200,1)')
    g.addColorStop(0.25, 'rgba(255,214,150,0.65)')
    g.addColorStop(1, 'rgba(255,200,130,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

/** Россыпь огней одной сеткой точек. size — видимый размер огня (м). */
function lights(k: Kit, pts: V3[], size: number, color: string, opacity = 1): THREE.Points {
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flat(), 3))
  const m = new THREE.PointsMaterial({ map: dotTex(), color: new THREE.Color(color), size, sizeAttenuation: true, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })
  const p = new THREE.Points(g, m)
  p.frustumCulled = false
  k.root.add(p)
  return p
}

function townLights(k: Kit): void {
  const rnd = prng(3631)
  // Пятигорск: кварталы вдоль улиц, огни — ровные, «прочные»
  const town: V3[] = []
  for (let s = 0; s < 18; s++) {
    const z0 = -110 - s * 12
    const tilt = (rnd() - 0.5) * 0.25
    for (let x = -110; x < 150; x += 3 + rnd() * 4) {
      if (rnd() < 0.25) continue
      const dz = x * tilt + (rnd() - 0.5) * 2
      town.push([x + (rnd() - 0.5), VALLEY + rnd() * 1.5, z0 + dz])
    }
  }
  for (let i = 0; i < 60; i++) {
    const x = -70 + rnd() * 180
    town.push([x, VALLEY, -150 - ((x + 70) * 0.4 + rnd() * 160)])
  }
  lights(k, town, 3.4, '#ffd896')
  // зарево над городом
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex(), color: new THREE.Color('#d8a060'), transparent: true, opacity: 0.18, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  glow.scale.set(260, 60, 1)
  glow.position.set(20, VALLEY + 8, -230)
  k.root.add(glow)
  // Горячеводская — пониже и левее, «плохонькие огоньки»
  const st: V3[] = []
  for (let i = 0; i < 40; i++) st.push([-190 + rnd() * 100, VALLEY - 12 + rnd() * 2, -250 - rnd() * 80])
  lights(k, st, 3.2, '#d8a868', 0.6)
  // Кисловодск — на горизонте, двумя параллельными пунктирными линиями, из-за горы
  const kis: V3[] = []
  for (const dy of [0, 7]) for (let x = 90; x < 230; x += 4.5) kis.push([x, -46 + dy + (x - 90) * 0.02, -500 - (x - 90) * 0.12])
  lights(k, kis, 4.2, '#ffe2a8', 1)
}

// ───────────── гора и долина ─────────────

function terrain(k: Kit): void {
  const grass = k.texN(grassTex('mash', '#5e6a3e'), 12, 12, { rough: 1 })
  // макушка: купол из сетки с бугорками
  const g = new THREE.PlaneGeometry(64, 64, 48, 48)
  g.rotateX(-Math.PI / 2)
  const pos = g.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < pos.count; i++) pos.setY(i, groundY(pos.getX(i), pos.getZ(i)))
  g.computeVertexNormals()
  const top = new THREE.Mesh(g, grass)
  top.receiveShadow = true
  k.root.add(top)
  // тело горы — до долины
  const body = new THREE.Mesh(new THREE.CylinderGeometry(30, 330, -VALLEY - 18, 40, 1, true), k.mat('#2e3424', { rough: 1, side: THREE.DoubleSide }))
  body.position.set(0, (VALLEY - 18) / 2 - 18 + 0.5, 0)
  k.root.add(body)
  // долина и дальние горы
  const valley = k.mat('#1a1e16', { rough: 1 })
  k.plane(1400, 900, valley, 0, VALLEY - 1, -300, { rx: -90, receive: false })
  const ridge = k.mat('#0e120e', { rough: 1 })
  // гора, из-за которой «высовывается» Кисловодск
  const hill = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2), ridge)
  hill.scale.set(110, 70, 60)
  hill.position.set(110, VALLEY, -460)
  k.root.add(hill)
  const hill2 = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2), ridge)
  hill2.scale.set(160, 55, 70)
  hill2.position.set(-150, VALLEY, -470)
  k.root.add(hill2)
  // камни и кусты на макушке
  const rock = k.mat('#8a8274', { rough: 0.95 })
  const rocks: [number, number, number][] = [[-4.5, -1, 0.9], [3.8, -4.2, 0.7], [5.5, 1.5, 1.1], [-6, 3.5, 1.3], [-2.4, -5.6, 0.5], [2.2, 4.6, 0.6], [7.5, -1.5, 0.8]]
  rocks.forEach(([x, z, r], i) => boulder(k, rock, x, groundY(x, z) + r * 0.25, z, r, { seed: i + 3, scale: [1.3, 0.7, 1] }))
  const bushes: [number, number, number][] = [[-7.5, -3, 1.1], [6.8, -5.5, 1.0], [-9, 1.5, 1.3], [8.6, 3.8, 1.2], [-5.5, 6.5, 1.0], [10, -0.5, 1.3]]
  bushes.forEach(([x, z, r], i) => {
    const b = bush(k, x, z, r, { seed: 60 + i, noBake: true, leaf: '#4e6236' })
    b.position.y += groundY(x, z)
    k.bake(b)
  })
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>): void {
  let clock = 0
  k.anim((t) => (clock = t))
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = groundY(x, z)
    d.update(clock, 0)
  }
  const ostap = doll(k, OSTAP_DUSTY, OSTAP_AT[0], OSTAP_AT[1], STAND)
  const ipp = doll(k, IPP_BEGGAR_HAT, IPP_AT[0], IPP_AT[1], STAND)
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  const sO = OSTAP_DUSTY.h / 1.75
  // стулья: на земле — и на спинах, когда их несут вверх
  const placed = CHAIRS.map(([x, z, r]) => {
    const c = gambsChair(k, x, z, r).group
    c.position.y = groundY(x, z)
    return c
  })
  const carried = [ostap, ipp].map((d) => {
    const s = d.h / 1.75
    const hold = k.group(0, 0.42 * s, -0.12 * s, { parent: d.torso, rx: 180 })
    gambsChair(k, 0, 0, 0, { parent: hold })
    hold.scale.setScalar(0.92)
    return hold
  })
  // «известные уже плоскогубцы»
  const pliers = inHand(k, ostap, 'R', 0, -0.06, 0.05, [70, 0, 0])
  {
    const steel = k.mat('#8a8c90', { rough: 0.3, metal: 0.85 })
    const grip = k.mat('#7a2a22', { rough: 0.6 })
    for (const s of [-1, 1]) {
      k.box(0.018 * sO, 0.16 * sO, 0.018 * sO, grip, s * 0.016 * sO, -0.03 * sO, 0, { parent: pliers, rz: s * 8 })
      k.box(0.015 * sO, 0.09 * sO, 0.016 * sO, steel, s * 0.006 * sO, 0.09 * sO, 0, { parent: pliers, rz: -s * 4 })
    }
  }

  const cue = new Cue()
  let st = '-'
  const setPair = (s: string) => {
    if (s === st) return
    st = s
    const id = cue.next()
    ostap.root.visible = ipp.root.visible = s !== ''
    for (const c of carried) c.visible = s === 'climb'
    for (const c of placed) c.visible = s === 'sit' || s === 'pliers'
    pliers.visible = s === 'pliers'
    if (s === 'climb') {
      // поднимаются по тропе со стульями на спинах
      at(ostap, 2.4, 13, 190, { bow: 18, armL: CARRY, armR: CARRY, head: [0, -6, 0] })
      at(ipp, 3.4, 15.5, 190, { bow: 26, armL: CARRY, armR: CARRY, head: [0, 4, 0] })
      const climb = async (d: Doll, x: number, z: number, speed: number) => {
        await d.walkTo(x, z, speed)
        if (cue.live(id)) d.pose({ bow: 6 }, 0.6)
      }
      void climb(ostap, 0.9, -1.2, 0.7)
      void climb(ipp, -0.4, -1.0, 0.55)
    } else if (s === 'sit') {
      // стоят у края, смотрят вниз, на огни
      at(ostap, OSTAP_AT[0], OSTAP_AT[1], 180, { armL: HIP, armR: HIP, head: [0, 14, 0] })
      at(ipp, IPP_AT[0], IPP_AT[1], 176, { bow: 8, armL: ARMS.back, armR: ARMS.back, head: [0, 18, 0] })
    } else if (s === 'pliers') {
      // «глянул в звездное небо и вынул из кармана… плоскогубцы»
      at(ostap, OSTAP_AT[0] + 0.3, OSTAP_AT[1] + 1.6, 20, { armL: HIP, armR: [70, -10, 40, -20], bow: -10, head: [0, -36, 0] })
      at(ipp, IPP_AT[0] - 0.2, IPP_AT[1] + 1.4, 60, { bow: 10, armL: ARMS.back, armR: ARMS.back, head: [-20, 10, 0] })
    }
  }
  k.flagHooks.push((f: Flags) => setPair(f.pair ?? ''))

  const hp = new THREE.Vector3()
  const follow = (view: View3D, d: Doll, w = 1.6, h = 1.2) => {
    d.head.getWorldPosition(hp)
    view.at = [hp.x, hp.y - 0.12, hp.z]
    view.w = w
    view.h = h
    let a = d.v.turn ?? 0
    while (a > 180) a -= 360
    while (a < -180) a += 360
    view.yaw = Math.max(-45, Math.min(45, a * 0.6))
    view.pitch = 6
  }
  k.anim(() => {
    // по склону — вслед за рельефом
    for (const d of [ostap, ipp]) d.root.position.y = groundY(d.root.position.x, d.root.position.z)
    if (ostap.root.visible) follow(views.ostap, ostap)
    if (ipp.root.visible) follow(views.ipp, ipp)
    if (st === 'climb') {
      ostap.head.getWorldPosition(hp)
      views.climb.at = [hp.x + 0.5, hp.y - 0.6, hp.z]
    }
    if (pliers.visible) {
      pliers.getWorldPosition(hp)
      views.pliers.at = [hp.x, hp.y, hp.z]
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  night: {
    sky: ['#02050a', '#08101a', '#141e2a'],
    sun: { dir: [-0.5, 0.55, 0.65], color: '#b0c4dc', power: 1.3 },
    hemi: { sky: '#46587a', ground: '#14161a', power: 1.6 },
    fog: { color: '#0a1018', density: 0.0009 },
    exposure: 2.2,
    sat: 0.38,
    disc: { pos: [-160, 120, -300], r: 7, color: '#e8eef4', glow: 0.5 },
    stars: 1,
    lit: true,
    ink: '#04070a',
    paper: '#d8dee2',
    vignette: 0.6,
  },
}

/** Вид с макушки на дальнюю точку: камера — у вершины (cam), цель — target. */
function lookFrom(cam: V3, target: V3, aspect = 1.1): View3D {
  const dx = cam[0] - target[0]
  const dy = cam[1] - target[1]
  const dz = cam[2] - target[2]
  const d = Math.hypot(dx, dy, dz)
  const yaw = (Math.atan2(dx, dz) * 180) / Math.PI
  const pitch = (Math.asin(dy / d) * 180) / Math.PI
  const h = 2 * d * Math.tan((15 * Math.PI) / 180)
  return { at: target, w: h * aspect, h, yaw, pitch }
}

const views: Record<string, View3D> = {
  wide: { at: [0, 0.2, -5], w: 16, h: 11, pitch: 16 },
  climb: { at: [2, 0, 9], w: 6, h: 4.6, yaw: -20, pitch: 8 },
  chairs: { at: [0, 0.6, -2.3], w: 3.6, h: 2.6, pitch: 16 },
  pair: { at: [0.1, 1.0, -3.5], w: 4.2, h: 3, pitch: 8 },
  pyatigorsk: lookFrom([0, 3.5, 6], [20, VALLEY, -200]),
  goryach: lookFrom([0, 3, 4], [-140, VALLEY - 12, -290]),
  kislovodsk: lookFrom([0, 3, 4], [155, -40, -500], 0.8),
  sky: { at: [0.9, 3.4, -2.6], w: 7, h: 7, pitch: -16 },
  pliers: { at: [1.2, 1.1, -1.8], w: 0.8, h: 0.6, pitch: 6 },
  ostap: { at: [OSTAP_AT[0], 1.5, OSTAP_AT[1]], w: 1.6, h: 1.2 },
  ipp: { at: [IPP_AT[0], 1.5, IPP_AT[1]], w: 1.6, h: 1.2 },
}

export const mashuk3d: Scene3D = {
  id: 'mashuk',
  title: 'Машук',
  fov: 30,
  shadow: { center: [0, 0, -1], size: 12 },
  cast: [OSTAP_DUSTY, IPP_BEGGAR_HAT],
  defaultTime: 'night',
  times,
  liveViews: true,
  build(k) {
    terrain(k)
    townLights(k)
    people(k, mashuk3d.views)
    const fill = new THREE.PointLight(new THREE.Color('#9ab0d0'), 2.4, 30, 1.1)
    fill.position.set(2, 5, 8)
    k.root.add(fill)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(mashuk3d.hotspots)) k.ball(0.06, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    lights: [20, VALLEY, -240],
    chairs: [CHAIRS[0][0], 0.7, CHAIRS[0][1]],
    pliers: [1.2, 1.1, -1.8],
  },
}
