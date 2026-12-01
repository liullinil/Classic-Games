// Праздничный тур старгородского трамвая — в объёме (глава XIII «Дышите глубже: вы взволнованы!»).
// «Освещенные вагоны казались еще ослепительнее, чем днем. Все они плыли цугом по Гусищу; пройдя под железнодорожным
// мостом, они легко поднялись в город и свернули на Большую Пушкинскую. Во втором вагоне ехал оркестр и, выставив трубы
// из окон, играл марш Буденного».
// Вагоны стоят на месте, а мимо плывёт ночной город: дома с огнями, фонари, толпа на тротуарах, мост с паровозом —
// поэтому крупные планы (Полесов на площадке последнего вагона, Гаврилин-кондуктор) не уезжают из кадра.
// Зритель — на тротуаре (+Z), вагоны идут вправо (+X).
//
// Флаги: bridge=1 — над вагонами проходит железнодорожный мост; polesov = sniff | glass | stand — Полесов на площадке.

import * as THREE from 'three'
import type { Scene3D, TimePreset } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { wall, type Kit } from '../../../src/stage3d/kit'
import { canvasTex, plaster, softDisc, speckle } from '../../../src/stage3d/textures'
import { POLESOV, TOWNSMAN, TOWNSWOMAN } from './cast'
import { CITIZEN, CITIZENESS, DRIVER, GAVRILIN_CONDUCTOR, GIRL, MOSIN, TREUKHOV, WORKER, WORKER_B } from './cast/ch13'
import { INK, RED, crowdMass, flag } from './parts/parade'
import { rod } from './parts/shapes'
import { TRAM, tramCar, type TramCar } from './parts/tramcar'

const PAPER = '#efe6d0'
/** Скорость, с которой «плывут» вагоны (м/с), и длина кольца бегущих мимо улиц. */
const V = 3.6
const LOOP = 160

/** Вагоны цугом: первый (ведёт Треухов), второй (оркестр), третий — и последний, где стоит Полесов. */
const CARS: [number, number][] = [
  [701, 11.4],
  [702, 0],
  [703, -11.4],
  [710, -27],
]

// ───────────── фактуры ─────────────

function cobbleTex(): THREE.CanvasTexture {
  return canvasTex('tr-cobble', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#3a3630'
    ctx.fillRect(0, 0, w, h)
    for (let r = 0; r < 16; r++) {
      let x = (r % 2) * 14 - 20
      while (x < w + 20) {
        const sw = 22 + rnd() * 16
        const c = Math.round(110 * (0.75 + rnd() * 0.5))
        ctx.fillStyle = `rgb(${c},${Math.round(c * 0.95)},${Math.round(c * 0.86)})`
        ctx.beginPath()
        ctx.ellipse(x + sw / 2, r * 32 + 16, sw / 2 - 1.5, 14, 0, 0, Math.PI * 2)
        ctx.fill()
        x += sw
      }
    }
    speckle(ctx, w, h, rnd, 2000, 0.1)
  })
}

/** Пригласительный билет на семейный вечер в клубе коммунальников. */
function ticketTex(): THREE.CanvasTexture {
  return canvasTex('tr-ticket', 768, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe6cf'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 4
    ctx.strokeRect(14, 14, w - 28, h - 28)
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(220, 14)
    ctx.lineTo(220, h - 14)
    ctx.stroke()
    const serif = "'Old Standard TT', Georgia, serif"
    ctx.fillStyle = INK
    ctx.textAlign = 'center'
    ctx.font = `700 46px ${serif}`
    ctx.fillText('1 мая', 117, 190)
    ctx.font = `400 34px ${serif}`
    ctx.fillText('в 9 ч.', 117, 240)
    ctx.fillText('вечера', 117, 285)
    ctx.fillStyle = RED
    // заглавие билета — как в романе (с запятой: «ТОРЖЕСТВЕННЫЙ ВЕЧЕР, имеющий быть…»)
    ctx.font = `700 34px ${serif}`
    ctx.fillText('ТОРЖЕСТВЕННЫЙ ВЕЧЕР,', 490, 80)
    ctx.fillStyle = INK
    ctx.font = `italic 400 26px ${serif}`
    ctx.fillText('имеющий быть', 490, 122)
    ctx.fillText('в клубе коммунальников', 490, 154)
    ctx.fillText('по следующей программе:', 490, 186)
    ctx.textAlign = 'left'
    ctx.font = `400 26px ${serif}`
    const lines = ['1. Доклад т. Мосина', '2. Вручение грамоты союзом', '    коммунальников', '3. Неофициальная часть:', '    большой концерт и семейный', '    ужин с буфетом.']
    lines.forEach((l, i) => ctx.fillText(l, 252, 240 + i * 36))
    speckle(ctx, w, h, rnd, 1500, 0.08)
  })
}

// ───────────── бегущий мимо город ─────────────

/** Отрезок улицы длиной 40 м: два дома с огнями в окнах, фонари, толпа на тротуарах, дерево. */
function segment(k: Kit, i: number): THREE.Group {
  const g = k.group(i * 40 - LOOP / 2, 0, 0)
  const cols = ['#8a8070', '#7a7468', '#9a8a74', '#6a6a62']
  for (let j = 0; j < 2; j++) {
    const w = 14 + ((i + j) % 3) * 3
    const x0 = j * 20 + 1
    const pm = k.tex(plaster(cols[(i + j) % 4], { worn: 0.6, key: `tr-${(i + j) % 4}` }), [4, 4], { rough: 1 })
    const floors = 2 + ((i + j) % 2)
    const holes: [number, number, number, number][] = []
    for (let f = 0; f < floors; f++) for (let wi = 0; wi < Math.floor(w / 3); wi++) holes.push([1.2 + wi * 3, 1.0 + f * 3.2, 1.1, 1.6])
    const hg = k.group(x0, 0, -9.5, { parent: g })
    wall(k, w, floors * 3.2 + 0.6, pm, 0, 0, 0, holes, { parent: hg, thick: 0.3 })
    k.box(w - 0.2, floors * 3.2, 0.1, k.mat('#1e1c1a', { rough: 1 }), w / 2, 0.2, -0.8, { parent: hg })
    k.box(w + 0.3, 0.3, 0.5, k.mat('#c8bea8', { rough: 1 }), w / 2, floors * 3.2 + 0.5, 0.1, { parent: hg })
    k.box(w, 1.6, 6, k.mat('#3e3a36', { rough: 1 }), w / 2, floors * 3.2 + 0.8, -3.2, { parent: hg, rx: -12 })
    holes.forEach(([hx, hy, hw, hh], n) => {
      if ((n * 7 + i * 3 + j) % 5 < 2) return
      const p = k.plane(hw - 0.08, hh - 0.08, k.glow('#f0c070', 0.92), hx + hw / 2, hy + hh / 2, -0.12, { parent: hg })
      p.castShadow = false
    })
    // флаг на доме
    if ((i + j) % 2 === 0) flag(k, x0 + w / 2, floors * 3.2 - 0.6, -9.2, { parent: g, h: 1.4, w: 1.0, fh: 0.65, rz: -35, ry: 90, phase: i + j })
  }
  // фонари на обеих сторонах — горят
  const iron = k.mat('#2a2826', { rough: 0.55, metal: 0.45 })
  const glowM = k.glow('#ffe2a0')
  for (const [lx, lz] of [[8, -4.6], [28, -4.6], [18, 4.8]] as const) {
    k.cyl(0.07, 0.11, 4.2, iron, lx, 0, lz, { parent: g, seg: 8 })
    k.ball(0.14, glowM, lx, 4.2, lz, { parent: g, cast: false })
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffd890'), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    s.scale.set(2, 2, 1)
    s.position.set(lx, 4.2, lz)
    g.add(s)
  }
  // толпа на тротуарах: кричат вслед, машут
  const spots: [number, number][] = []
  for (let n = 0; n < 16; n++) spots.push([2 + n * 2.3 + Math.sin(n * 3 + i) * 0.5, -5.6 - (n % 2) * 0.7])
  for (let n = 0; n < 12; n++) spots.push([3 + n * 3.1 + Math.sin(n * 2 + i) * 0.6, 5.8 + (n % 2) * 0.8])
  crowdMass(k, spots, { coats: ['#4a4a46', '#5a5448', '#6a6458', '#3e3a36', '#7a7268', '#e2dccb'], arms: 3, flags: 1, parent: g })
  return g
}

/** Железнодорожный мост поперёк улицы: каменные устои позади, чугунные колонны спереди, ферма, паровоз с дымом. */
function bridge(k: Kit): THREE.Group {
  const g = k.group(-LOOP, 0, 0)
  const stone = k.tex(plaster('#6a6258', { worn: 0.8, key: 'tr-stone' }), [3, 3], { rough: 1 })
  const iron = k.mat('#3a3834', { rough: 0.6, metal: 0.4 })
  k.box(5, 6.2, 3, stone, 0, 0, -8, { parent: g })
  for (const dx of [-1.6, 1.6]) k.cyl(0.2, 0.26, 5.6, iron, dx, 0, 9.4, { parent: g, seg: 10 })
  // пролётное строение: две фермы с раскосами и настил
  for (const dx of [-1.6, 1.6]) {
    k.box(0.25, 0.35, 19, iron, dx, 5.6, 0.6, { parent: g })
    k.box(0.2, 0.25, 19, iron, dx, 7.1, 0.6, { parent: g })
    for (let z = -8.4; z < 9.6; z += 1.6) rod(k, [dx, 5.7, z], [dx, 7.1, z + 0.8], 0.05, iron, g)
  }
  k.box(3.6, 0.2, 19, k.mat('#2a2826', { rough: 0.8 }), 0, 5.95, 0.6, { parent: g })
  // паровоз на мосту — освещённая будка, дым
  const loco = k.group(0, 6.15, -2, { parent: g, ry: 90 })
  const black = k.mat('#1a1816', { rough: 0.6, metal: 0.3 })
  k.cyl(0.62, 0.62, 3.8, black, 0.3, 1.0, 0, { parent: loco, rz: 90, seg: 14 })
  k.box(1.6, 2.2, 2.2, black, -2.2, 0.4, 0, { parent: loco })
  k.cyl(0.2, 0.26, 0.9, black, 1.7, 1.55, 0, { parent: loco, seg: 10 })
  const cab = k.plane(0.6, 0.5, k.glow('#ffb860', 0.9), -2.2, 1.7, 1.11, { parent: loco })
  cab.castShadow = false
  for (let n = 0; n < 5; n++) {
    const p = k.puff('#b8b0a4', 1.2 + n * 0.5, 1.7 - n * 1.2, 2.8 + n * 0.5, 0, 0.35 - n * 0.05, loco)
    p.material.fog = true
  }
  k.bake(g)
  return g
}

// ───────────── люди в вагонах ─────────────

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0 }
const BLOW: [number, number, number, number] = [86, -6, 40, -10]

function people(k: Kit, C: Record<number, TramCar>): { ticket: THREE.Group } {
  const fl = TRAM.floor
  // первый вагон: Треухов у контроллера на передней площадке
  const c1 = CARS[0][1]
  const tr = doll(k, TREUKHOV, c1 + TRAM.L / 2 - 0.95, 0.35, { ...STAND, turn: 70, armL: [50, -10, 50, -20], armR: [60, 10, 40, 0] })
  tr.root.position.y = fl
  k.talker('treukhov', tr)
  // пассажиры первого вагона сидят по лавкам
  const riders: Doll[] = []
  for (const [dx, look] of [[-2.2, MOSIN], [-0.6, CITIZENESS], [1.0, WORKER], [2.4, GIRL]] as const) {
    const d = doll(k, look, c1 + dx, -0.62, { sit: true, seat: fl + 0.42, turn: 0, armL: ARMS.lap, armR: ARMS.lap })
    riders.push(d)
  }
  // второй вагон: оркестр, трубы — в открытые окна
  const c2 = CARS[1][1]
  const band: Doll[] = []
  const brassM = k.mat('#d4b25a', { rough: 0.28, metal: 0.9 })
  for (let n = 0; n < 4; n++) {
    const look = n % 2 ? WORKER_B : WORKER
    const x = c2 - 2.4 + n * 1.6
    const d = doll(k, look, x, 0.68, { ...STAND, turn: 0, armL: BLOW, armR: BLOW })
    d.root.position.y = fl
    // труба лежит в открытом окне: мундштук — у губ, раструб — на улице
    const t = k.group(x, fl + 1.42 * (look.h / 1.75), 0.95)
    k.cyl(0.014, 0.014, 0.7, brassM, 0, 0, 0.1, { parent: t, rx: 90, seg: 8, cast: false })
    k.lathe([[0.014, 0], [0.035, 0.09], [0.08, 0.16], [0.13, 0.2]], brassM, 0, 0, 0.42, { parent: t, rx: 90, cast: false })
    band.push(d)
  }
  // Гаврилин-кондуктор: на задней площадке первого вагона, прыгает в следующий; в руке — пригласительный билет
  const gx = c2 + TRAM.L / 2 - 0.85
  const gav = doll(k, GAVRILIN_CONDUCTOR, gx, 0.7, { ...STAND, turn: 20, armR: [70, 10, 30, 0], armL: [30, -10, 40, 0] })
  gav.root.position.y = fl
  k.talker('gavrilin', gav)
  const s = GAVRILIN_CONDUCTOR.h / 1.75
  // сумка через плечо
  const bag = k.group(0.2 * s, 0.05 * s, 0.06 * s, { parent: gav.torso })
  k.box(0.22 * s, 0.18 * s, 0.07 * s, k.mat('#3a2a1e', { rough: 0.6 }), 0, 0, 0, { parent: bag })
  rod(k, [0.1 * s, 0.18 * s, 0], [-0.32 * s, 0.5 * s, 0.02 * s], 0.008, k.mat('#3a2a1e', { rough: 0.6 }), gav.torso)
  // билет — неподвижно перед камерой «крупно» (в руке у Гаврилина)
  const ticket = k.group(gx + 0.32, fl + 1.12, 1.24)
  k.plane(0.21, 0.14, k.mat('#ffffff', { map: ticketTex(), rough: 0.9, side: THREE.DoubleSide }), 0, 0, 0, { parent: ticket })
  // последний вагон: Полесов на площадке рядом с вагоновожатым
  const cl = CARS[3][1]
  const driver = doll(k, DRIVER, cl + TRAM.L / 2 - 0.85, -0.3, { ...STAND, turn: 90, armL: [50, -10, 50, -20], armR: [50, 10, 40, 0] })
  driver.root.position.y = fl
  k.talker('driver', driver)
  const pol = doll(k, POLESOV, cl + TRAM.L / 2 - 1.15, 0.62, { ...STAND, turn: 120, armL: ARMS.back, armR: ARMS.back })
  pol.root.position.y = fl
  k.talker('polesov', pol)
  const pass = [TOWNSMAN, TOWNSWOMAN, CITIZEN].map((look, n) => doll(k, look, cl - 1.6 + n * 1.4, -0.62, { sit: true, seat: fl + 0.42, turn: 0, armL: ARMS.lap, armR: ARMS.lap }))
  void pass
  let pst = ''
  k.flagHooks.push((f) => {
    const st = f.polesov ?? 'stand'
    if (st === pst) return
    pst = st
    if (st === 'sniff') pol.place(cl + TRAM.L / 2 - 1.05, 0.2, 80).set({ ...STAND, bow: 26, head: [0, 20, 0], armL: ARMS.back, armR: ARMS.back })
    else if (st === 'glass') pol.place(cl + TRAM.L / 2 - 1.3, 0.62, 0).set({ ...STAND, bow: 10, head: [0, 4, 0], armR: [80, 4, 60, -10], armL: ARMS.back })
    else pol.place(cl + TRAM.L / 2 - 1.15, 0.62, 120).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, bow: -6, head: [20, -10, 0] })
  })
  k.anim((t) => {
    // оркестр играет марш: раскачивается в такт
    band.forEach((d, n) => {
      d.v.bow = -6 + Math.sin(t * 5.2 + n) * 3
      d.v.headX = -10 + Math.sin(t * 5.2 + n * 0.6) * 3
    })
    // Гаврилин: «прыгая из вагона в вагон, нежно улыбался, давал некстати звонки»
    const q = (t * 0.35) % 1
    gav.root.position.y = fl + (q > 0.8 ? Math.sin(((q - 0.8) / 0.2) * Math.PI) * 0.25 : 0)
    gav.v.armL0 = 30 + (Math.sin(t * 1.3) > 0.7 ? 110 : 0)
    // Полесов нюхает мотор, поглядывает на публику
    if (pst === 'sniff') pol.v.headX = 20 + Math.sin(t * 2.6) * 6
    if (pst === 'stand') pol.v.headY = 20 + Math.sin(t * 0.6) * 30
    // вагоны чуть покачиваются на ходу
    for (const [num] of CARS) {
      const car = C[num]
      car.root.rotation.x = Math.sin(t * 2.3 + num) * 0.004
      car.root.position.y = Math.abs(Math.sin(t * 3.1 + num)) * 0.008
    }
    tr.v.headY = Math.sin(t * 0.4) * 10
  })
  return { ticket }
}

// ───────────── сцена ─────────────

const times: Record<string, TimePreset> = {
  night: {
    sky: ['#03060a', '#0a121a', '#18242e'],
    sun: { dir: [0.4, 0.62, 0.66], color: '#a8bed4', power: 0.7 },
    hemi: { sky: '#3a5064', ground: '#101418', power: 0.95 },
    fog: { color: '#0c141a', density: 0.012 },
    exposure: 1.6,
    sat: 0.36,
    disc: { pos: [80, 70, -220], r: 6, color: '#e6eef4', glow: 0.45 },
    stars: 0.9,
    lit: true,
    ink: '#04070a',
    paper: '#d4dadf',
    vignette: 0.66,
  },
}

const def: Scene3D = {
  id: 'tram',
  title: 'Трамвай идет по городу',
  fov: 30,
  shadow: { center: [-6, 1, 0], size: 24 },
  cast: [TREUKHOV, MOSIN, CITIZENESS, WORKER, WORKER_B, GIRL, GAVRILIN_CONDUCTOR, DRIVER, POLESOV, TOWNSMAN, TOWNSWOMAN, CITIZEN],
  defaultTime: 'night',
  times,
  build(k) {
    // мостовая с рельсами: фактура течёт назад — вагоны едут
    const road = k.texN(cobbleTex(), 240 / 3.2, 26 / 3.2, { rough: 0.9 })
    k.plane(240, 26, road, 0, 0, 0, { rx: -90, receive: true })
    const walkM = k.texN(cobbleTex(), 240 / 2, 3, { rough: 0.95 })
    for (const z of [-6.6, 6.8]) k.box(240, 0.16, 3.4, walkM, 0, 0, z, { cast: false })
    const rail = k.mat('#8a867c', { rough: 0.3, metal: 0.8 })
    for (const dz of [-TRAM.gauge, TRAM.gauge]) k.box(240, 0.06, 0.07, rail, 0, 0.01, dz, { cast: false })
    // контактный провод над путём
    k.box(240, 0.02, 0.02, k.mat('#2a2826', { metal: 0.6, rough: 0.5 }), 0, TRAM.wire, 0, { cast: false })
    const C: Record<number, TramCar> = {}
    for (const [num, x] of CARS) C[num] = tramCar(k, num, { x, route: num === 701, open: num === 702 })
    // ночью окна вагонов — тёплые, но сквозь них видно сидящих
    const warm = k.glow('#e8b862', 0.5)
    k.timed.push(() => {
      for (const car of Object.values(C))
        car.root.traverse((o) => {
          const m = o as THREE.Mesh
          if (m.isMesh && (m.material as THREE.MeshBasicMaterial).isMeshBasicMaterial && (m.material as THREE.MeshBasicMaterial).opacity === 0.9) m.material = warm
        })
    })
    // свет из вагонов на мостовую и на людей
    k.lamp(0, 2.2, 3.6, '#ffd08a', 7, 12)
    k.lamp(CARS[3][1] + 4, 2.2, 3.4, '#ffd08a', 7, 10)
    k.lamp(CARS[0][1] - 2, 2.2, 3.6, '#ffd08a', 6, 10)
    const P = people(k, C)
    // бегущий мимо город
    const segs = Array.from({ length: LOOP / 40 }, (_, i) => segment(k, i))
    const br = bridge(k)
    let bridgeX = -LOOP - 60
    let bridgeOn = false
    let roadOff = 0
    const tex = (road.map as THREE.Texture) ?? null
    const walkTex = (walkM.map as THREE.Texture) ?? null
    k.flagHooks.push((f) => {
      // «пройдя под железнодорожным мостом»: мост выплывает навстречу прямо сейчас
      if (f.bridge === '1') {
        if (!bridgeOn) bridgeX = 9
        br.position.x = bridgeX
      } else if (bridgeOn) {
        // мост остался позади
        bridgeX = -LOOP - 60
        br.position.x = bridgeX
      }
      bridgeOn = f.bridge === '1'
    })
    k.anim((_t, dt) => {
      const dx = V * dt
      for (const g of segs) {
        g.position.x -= dx
        if (g.position.x < -LOOP / 2 - 40) g.position.x += LOOP
      }
      bridgeX -= dx
      br.position.x = bridgeX
      roadOff += dx
      if (tex) tex.offset.x = (roadOff / 3.2) % 1
      if (walkTex) walkTex.offset.x = (roadOff / 2) % 1
      for (const car of Object.values(C)) for (const w of car.wheels) w.rotation.z -= dt * (V / TRAM.wheelR)
    })
    void P
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(def.hotspots)) k.ball(0.03, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views: {
    wide: { at: [0, 1.8, 0], w: 26, h: 10, pitch: 8 },
    first: { at: [CARS[0][1] + TRAM.L / 2 - 1.0, 2.0, 0.4], w: 3.6, h: 2.5, yaw: 18, pitch: 4 },
    bridge: { at: [2, 3.6, 0], w: 22, h: 9, pitch: 6 },
    band: { at: [CARS[1][1], 2.6, 0.6], w: 7.6, h: 3.6, pitch: 6 },
    gavrilin: { at: [CARS[1][1] + TRAM.L / 2 - 0.9, 2.0, 0.7], w: 3.4, h: 2.4, pitch: 4 },
    ticket: { at: [CARS[1][1] + TRAM.L / 2 - 0.53, TRAM.floor + 1.12, 1.24], w: 0.32, h: 0.22, pitch: 0 },
    polesov: { at: [CARS[3][1] + TRAM.L / 2 - 1.3, 2.0, 0.4], w: 3.4, h: 2.4, pitch: 4 },
    motor: { at: [CARS[3][1] + TRAM.L / 2 - 0.9, 1.7, 0.1], w: 2.4, h: 1.7, yaw: 30, pitch: 10 },
    glass: { at: [CARS[3][1] + TRAM.L / 2 - 2.0, 2.4, 1.1], w: 1.8, h: 1.2, yaw: 10, pitch: 2 },
    driver: { at: [CARS[3][1] + TRAM.L / 2 - 0.95, 2.0, 0.2], w: 3.0, h: 2.1, yaw: 40, pitch: 4 },
  },
  hotspots: {
    ticket: [CARS[1][1] + TRAM.L / 2 - 0.53, TRAM.floor + 1.12, 1.25],
  },
}

export const tram3d: Scene3D = def
void PAPER
