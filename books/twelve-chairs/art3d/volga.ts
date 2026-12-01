// Волга при отплытии — в объёме (глава XXXI «Волшебная ночь на Волге»; утро на реке дописывает глава XXXII).
// «Черно-зеленая пена вырвалась из-под кормы. Пароход дрогнул, всплеснули медные тарелки, флейты, корнеты, тромбоны и
// басы затрубили чудный марш, и город, поворачиваясь и балансируя, перекочевал на левый берег. Продолжая дрожать,
// пароход стал по течению и быстро побежал в темноту. Позади качались звезды, лампы и портовые разноцветные знаки.
// Через минуту пароход отошел настолько, что городские огни стали казаться застывшим на месте ракетным порошком».
//
// Устройство. «Скрябин» (parts/skryabin.ts, без кают) — в начале координат, носом к +X (вниз по течению); бежит вода,
// мимо проходят тёмные берега. Нижний Новгород — группа city: силуэт откоса с кремлёвскими башнями, огни верхнего
// города, фонари набережной, красные и зелёные знаки пристаней. Она стоит вокруг парохода и по флагу leg
// поворачивается и уходит назад: город «перекочевал на левый берег» и стал «ракетным порошком». На корме — духовой
// оркестр (тарелки, флейта, корнеты, тромбон, бас-геликон).
//
// Время: dusk (сразу после заката, за кормой — зарево) · night · morning (для главы XXXII).
// Флаги: leg = cast (отвалили: город рядом, слева) | turn (город поворачивается, уходит за корму) | run (пароход бежит
//   в темноту, огни позади) | far (огни — «ракетный порошок»); без флага — города нет (река в пути).
//   band = play — оркестр на корме играет марш · moving = 0 — пароход стоит.
// Эффекты: shake (пароход дрогнул), gudok (пар из гудка).
// Говорящих нет.
// Глава XXXII — утро на реке (время morning, без флага leg): «Шли плоты — огромные поля бревен с избами на них.
//   Маленький злой буксир, на колесном кожухе которого дугой было выписано его имя — «Повелитель бурь», тащил за
//   собой три нефтяных баржи, связанные в ряд. Пробежал снизу быстрый почтовик «Красная Латвия». «Скрябин» обогнал
//   землечерпательный караван и, промеряя глубину полосатеньким шестом, стал описывать дугу, заворачивая против
//   течения». Утром видны берега: справа (+Z) — высокий, лесистый, с деревней; слева (−Z) — луговой, с песками.
//   traffic = 1 — на реке плоты (справа), буксир с баржами (слева, вверх по течению), землечерпательный караван
//     (справа впереди); каждый идёт мимо «Скрябина» своим ходом, виды rafts, raft, tug, tugname, dredge — за ними.
//   latvia = pass — снизу пробегает почтовик «Красная Латвия» (вид latvia — за ним) · pole = 1 — матрос на баке
//     меряет глубину полосатой наметкой (вид pole) · turn = 1 — «Скрябин» описывает дугу, разворачиваясь против
//     течения (вид turn). Общий вид утра — dawn. Предметы: raft (изба на плоту), tugname (имя на кожухе), pole.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { V3 } from '../../../src/stage3d/kit'
import { canvasTex, softDisc } from '../../../src/stage3d/textures'
import { CAPTAIN, MUSICIAN, MUSICIAN_2, VAKHTA } from './cast/ch31'
import { dredgeTick, dredger, hopper, oilBarge, poleTex, raft, raftSmoke, tug, tugTick } from './parts/rivercraft'
import { brass, helicon, trumpet } from './parts/parade'
import { churn, puffSmoke, puffSteam, SK, skryabin } from './parts/skryabin'
import { inHand } from './parts/town'
import { river, steamer } from './parts/volga'
import { grassTex, slopeTex } from './parts/summer'

const D2R = Math.PI / 180
const { DECK, UP } = SK

/** Где город при каждом шаге отплытия: угол от носа (к +Z — правый борт), расстояние, высота огней. */
const LEG: Record<string, { phi: number; r: number; s: number }> = {
  cast: { phi: -96, r: 110, s: 1 },
  turn: { phi: -150, r: 170, s: 1 },
  run: { phi: -172, r: 300, s: 0.75 },
  far: { phi: -177, r: 430, s: 0.3 },
}

/** Силуэт нижегородского откоса: кремлёвская стена с башнями, верхний город, окна огоньками. */
function cityTex(): THREE.CanvasTexture {
  return canvasTex('vlg-city', 2048, 512, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#0c0d10'
    // откос
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 8) {
      const y = h * (0.5 - 0.18 * Math.sin((x / w) * Math.PI) + Math.sin(x * 0.01) * 0.02)
      ctx.lineTo(x, y)
    }
    ctx.lineTo(w, h)
    ctx.fill()
    // кремль: стена зубцами и башни шатрами
    const top = (x: number) => h * (0.5 - 0.18 * Math.sin((x / w) * Math.PI))
    for (let x = w * 0.3; x < w * 0.72; x += 14) ctx.fillRect(x, top(x) - 30, 9, 32)
    for (const tx of [0.3, 0.42, 0.56, 0.7]) {
      const x = w * tx
      const y = top(x)
      ctx.fillRect(x - 16, y - 74, 32, 76)
      ctx.beginPath()
      ctx.moveTo(x - 20, y - 74)
      ctx.lineTo(x, y - 118)
      ctx.lineTo(x + 20, y - 74)
      ctx.fill()
    }
    // церковь с главками справа
    const cx = w * 0.84
    ctx.fillRect(cx - 22, top(cx) - 70, 44, 72)
    for (const [dx, r] of [
      [0, 16],
      [-16, 9],
      [16, 9],
    ]) {
      ctx.beginPath()
      ctx.arc(cx + dx, top(cx) - 76 - (dx === 0 ? 18 : 0), r, 0, Math.PI * 2)
      ctx.fill()
    }
    // окна верхнего города и набережной
    for (let i = 0; i < 520; i++) {
      const x = rnd() * w
      const yTop = top(x)
      const y = yTop + 10 + rnd() * (h - yTop - 30)
      if (rnd() < 0.55) continue
      ctx.fillStyle = rnd() < 0.85 ? '#f2c261' : '#ffe8b0'
      ctx.fillRect(x, y, 3 + rnd() * 2, 3 + rnd() * 2)
    }
  })
}

const STAND: Pose = { sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 0, lean: 0, twist: 0, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] }

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «Солнце… свалилось за горизонт»: за кормой зарево, впереди — темнота
  dusk: {
    sky: ['#1a2440', '#56607e', '#d8946e'],
    sun: { dir: [-0.85, 0.12, 0.3], color: '#d09a88', power: 1.4 },
    hemi: { sky: '#8a90a8', ground: '#22222a', power: 1.1 },
    fog: { color: '#5a5664', density: 0.0022 },
    exposure: 1.75,
    sat: 0.42,
    disc: { pos: [-520, -6, 90], r: 10, color: '#ff6a3a', glow: 0.9 },
    stars: 0.45,
    lit: true,
    ink: '#06080e',
    paper: '#dcd6cc',
    vignette: 0.6,
  },
  night: {
    sky: ['#03050a', '#0a1220', '#18243a'],
    sun: { dir: [-0.4, 0.62, -0.6], color: '#b8c8e8', power: 1.3 },
    hemi: { sky: '#5a6a88', ground: '#14161c', power: 0.85 },
    fog: { color: '#0a1020', density: 0.004 },
    exposure: 1.95,
    sat: 0.32,
    stars: 1,
    lit: true,
    ink: '#05070c',
    paper: '#d8e0e8',
    vignette: 0.62,
  },
  morning: {
    sky: ['#7a96b8', '#d8c8b8', '#f0dcc0'],
    sun: { dir: [0.8, 0.35, 0.4], color: '#ffe0b8', power: 2.5 },
    hemi: { sky: '#d8d8d8', ground: '#5a5446', power: 1.25 },
    fog: { color: '#e0d8cc', density: 0.0016 },
    exposure: 1.3,
    sat: 0.42,
    clouds: { color: '#ffffff', opacity: 0.4 },
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  wide: { at: [-24, 5, -10], w: 64, h: 36, yaw: 64, pitch: 9 },
  stern: { at: [-26.5, 0.9, 0], w: 10, h: 7, yaw: -56, pitch: 18 },
  band: { at: [-23, DECK + 1.2, 0], w: 6.4, h: 5, yaw: -62, pitch: 12 },
  shake: { at: [-6, 4, 0], w: 30, h: 20, yaw: -36, pitch: 14 },
  dark: { at: [30, 6, 6], w: 34, h: 24, yaw: -80, pitch: 14 },
  // живые: город за кормой (камера — на корме верхней палубы)
  city: { at: [-60, 10, -100], w: 90, h: 50, yaw: 150, pitch: -2 },
  behind: { at: [-170, 10, -60], w: 110, h: 60, yaw: 110, pitch: -2 },
  powder: { at: [-460, 8, -20], w: 260, h: 150, yaw: 92, pitch: 0 },
  // утро главы XXXII (живые виды — за судами)
  dawn: { at: [40, 2, 46], w: 40, h: 22, yaw: 228, pitch: 9 },
  rafts: { at: [20, 2, 70], w: 30, h: 16, yaw: 190, pitch: 18 },
  raft: { at: [0, 2.5, 70], w: 8, h: 5.5, yaw: 196, pitch: 9 },
  tug: { at: [0, 3, -75], w: 34, h: 18, yaw: -40, pitch: 7 },
  tugname: { at: [0, 1.4, -72], w: 5, h: 3.4, yaw: 0, pitch: 4 },
  latvia: { at: [0, 4, -110], w: 46, h: 24, yaw: 10, pitch: 5 },
  dredge: { at: [40, 5, 60], w: 40, h: 22, yaw: 196, pitch: 7 },
  pole: { at: [24.0, DECK + 0.6, -1.2], w: 3.6, h: 3.0, yaw: 196, pitch: 4 },
  turn: { at: [0, 2, 0], w: 70, h: 42, yaw: 24, pitch: 48 },
}

export const volga3d: Scene3D = {
  id: 'volga',
  title: 'Волга',
  fov: 30,
  shadow: { center: [-10, DECK, 0], size: 18 },
  cast: [MUSICIAN, MUSICIAN_2, CAPTAIN, VAKHTA],
  defaultTime: 'dusk',
  times,
  liveViews: true,
  build(k) {
    const S = skryabin(k, { interiors: false })
    // «Черно-зеленая пена»
    for (const fm of S.foam) fm.material.color.set('#7e9488')
    const water = river(k, -460, 460, -460, 460, { color: '#b0bcc2' })
    // берега — далёкие тёмные полосы (вечер, ночь)
    const darkBanks = [-220, 200].map((z) => k.plane(1200, 40, k.mat('#121414', { rough: 1 }), 0, 0.2, z, { rx: -90 }))
    // утром — видны: справа высокий лесистый берег с деревней, слева луговой с песками
    const dayBanks = k.group()
    {
      const hi = new THREE.PlaneGeometry(1400, 90, 70, 9)
      hi.rotateX(-Math.PI / 2)
      const hp = hi.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < hp.count; i++) {
        const x = hp.getX(i)
        const u = (hp.getZ(i) + 45) / 90
        hp.setY(i, Math.max(0, u * u * (3 - 2 * u)) * (30 + Math.sin(x * 0.012) * 8 + Math.sin(x * 0.041) * 3) - 0.5)
      }
      hi.computeVertexNormals()
      const hm = new THREE.Mesh(hi, k.tex(slopeTex('vlg-hi', '#5e6a3e'), [40, 40], { rough: 1 }))
      hm.position.z = 205
      hm.receiveShadow = true
      dayBanks.add(hm)
      const lo = k.plane(1400, 160, k.tex(grassTex('vlg-meadow', '#7a8250'), [30, 30], { rough: 1 }), 0, 0.5, -300, { rx: -90, parent: dayBanks })
      lo.receiveShadow = true
      k.plane(1400, 22, k.mat('#c8b890', { rough: 1 }), 0, 0.35, -212, { rx: -90, parent: dayBanks })
      // ивняк по лугу и деревенька на горе
      const bushG = new THREE.IcosahedronGeometry(1, 1)
      const bushes = new THREE.InstancedMesh(bushG, k.mat('#56663a', { rough: 1 }), 120)
      const hutG = new THREE.BoxGeometry(5, 4, 5)
      hutG.translate(0, 2, 0)
      const huts = new THREE.InstancedMesh(hutG, k.mat('#6a5a46', { rough: 1 }), 30)
      const m4 = new THREE.Matrix4()
      for (let i = 0; i < 120; i++) {
        const x = -650 + ((i * 97) % 1300)
        const z = -228 - ((i * 37) % 60)
        const sc = 2 + ((i * 13) % 5)
        bushes.setMatrixAt(i, m4.compose(new THREE.Vector3(x, 0.5, z), new THREE.Quaternion(), new THREE.Vector3(sc * 1.4, sc, sc * 1.2)))
      }
      for (let i = 0; i < 30; i++) {
        const x = -120 + i * 9 + Math.sin(i) * 3
        huts.setMatrixAt(i, m4.makeTranslation(x, 28 + Math.sin(x * 0.012) * 8 + Math.sin(x * 0.041) * 3 - 1.5, 238 + (i % 3) * 6))
      }
      for (const im of [bushes, huts]) {
        im.instanceMatrix.needsUpdate = true
        im.computeBoundingSphere()
        dayBanks.add(im)
      }
    }
    // всё, что плывёт назад (для главы XXXII — плоты, буксир)
    const flow = k.group()
    flow.name = 'flow'
    // ── город ──
    const city = k.group()
    const cityPlane = k.plane(420, 70, new THREE.MeshBasicMaterial({ map: cityTex(), transparent: true, depthWrite: false, fog: false }), 0, 22, 0, { parent: city })
    cityPlane.castShadow = false
    // фонари набережной и знаки пристаней — светящиеся точки, качаются
    const lampMap = softDisc('#ffd890', 'vlg-lamp')
    const sprites: THREE.Sprite[] = []
    const addLight = (x: number, y: number, z: number, color: string, s: number) => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: color === '#ffd890' ? lampMap : softDisc(color, 'vlg-sign'), color: color === '#ffd890' ? 0xffffff : new THREE.Color(color), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
      sp.position.set(x, y, z)
      sp.scale.setScalar(s)
      city.add(sp)
      sprites.push(sp)
    }
    for (let i = 0; i < 46; i++) addLight(-190 + i * 8.4, 6 + (i % 3) * 0.8, 4, '#ffd890', 3.2)
    for (let i = 0; i < 26; i++) addLight(-150 + ((i * 53) % 300), 22 + ((i * 7) % 18), 2, '#ffd890', 2.6)
    for (const [x, c] of [
      [-120, '#ff3a2a'],
      [-60, '#4aff7a'],
      [-10, '#ff3a2a'],
      [40, '#ffffff'],
      [90, '#4aff7a'],
      [140, '#ff3a2a'],
    ] as [number, string][])
      addLight(x, 3, 8, c, 5)
    // ── пароход, оркестр, капитан ──
    const band: Doll[] = []
    const spots: [number, number][] = [
      [-24.6, -1.6],
      [-24.9, -0.2],
      [-24.6, 1.2],
      [-23.6, -2.2],
      [-23.6, 2.0],
    ]
    const looks = [MUSICIAN, MUSICIAN_2, MUSICIAN, MUSICIAN_2, MUSICIAN]
    spots.forEach(([x, z], i) => {
      const d = doll(k, looks[i], x, z, { ...STAND, turn: -90 + (z > 0 ? -12 : 12) })
      d.root.position.y = DECK
      band.push(d)
    })
    helicon(k, band[0].torso, 1.03)
    trumpet(k, band[1].armR.c, 1.0)
    trumpet(k, band[2].armR.c, 1.4)
    // флейта
    k.cyl(0.008, 0.008, 0.5, k.mat('#d8d4c8', { rough: 0.25, metal: 0.8 }), 0, -0.04, 0.02, { parent: band[3].armR.c, rz: 90, seg: 6, cast: false })
    // медные тарелки — в обеих руках
    const plates = [inHand(k, band[4], 'L', 0, -0.06, 0.06), inHand(k, band[4], 'R', 0, -0.06, 0.06)]
    for (const p of plates) k.cyl(0.16, 0.16, 0.01, brass(k), 0, 0, 0, { parent: p, rz: 90, seg: 18, cast: false })
    const cap = doll(k, CAPTAIN, 15.8, -5.2, { ...STAND, turn: 180, armL: ARMS.back, armR: ARMS.back }, { parent: S.root })
    cap.root.position.y = UP
    // ── состояние ──
    let leg = ''
    let play = false
    let moving = true
    let phi = LEG.cast.phi
    let r = LEG.cast.r
    let sc = 1
    let shake = 0
    k.flagHooks.push((f) => {
      leg = f.leg ?? ''
      play = f.band === 'play'
      moving = f.moving !== '0'
      city.visible = leg !== ''
      band.forEach((d) => (d.root.visible = leg !== '' || play))
      if (leg && LEG[leg] && city.userData.init !== true) {
        phi = LEG[leg].phi
        r = LEG[leg].r
        sc = LEG[leg].s
        city.userData.init = true
      }
    })
    k.fx('shake', 1.6, (p) => (shake = p < 1 ? 1 - p : 0))
    k.fx('gudok', 6, (p) => puffSteam(S, p))
    k.timed.push((time, lit) => {
      S.lights.visible = lit
      water.path.visible = false
      const day = time === 'morning' || time === 'day'
      dayBanks.visible = day
      for (const b of darkBanks) b.visible = !day
    })
    // ── утро главы XXXII: суда на реке ──
    const traffic = k.group()
    traffic.visible = false
    const rafts = [raft(k, { parent: traffic, huts: 2 }), raft(k, { parent: traffic, len: 37, huts: 1 })]
    const tg = tug(k, 'ПОВЕЛИТЕЛЬ БУРЬ', { parent: traffic })
    tg.root.rotation.y = Math.PI
    const barges = [0, 1, 2].map(() => oilBarge(k, { parent: traffic }))
    const tow = new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 6 }, () => new THREE.Vector3())), new THREE.LineBasicMaterial({ color: 0x2a2622 }))
    traffic.add(tow)
    const latvia = steamer(k, 'КРАСНАЯ ЛАТВИЯ', { parent: traffic })
    latvia.root.rotation.y = Math.PI
    const dr = dredger(k, { parent: traffic })
    const hops = [hopper(k, { parent: traffic }), hopper(k, { parent: traffic })]
    const smallTug = tug(k, '', { parent: traffic, s: 0.8 })
    // наметчик на баке
    const sailor = doll(k, VAKHTA, 24.0, -0.55, { ...STAND, turn: 180 }, { parent: S.root })
    sailor.root.position.y = DECK
    const poleG = k.group(0, 0, 0, { parent: sailor.armR.c })
    const pm = k.tex(poleTex(), null, { rough: 0.6 })
    k.cyl(0.022, 0.022, 3.6, pm, 0, -1.8, 0.04, { parent: poleG, seg: 8 })
    let traf = false
    let lat = -1e9
    let turnT = -1
    let clockV = 0
    k.flagHooks.push((f) => {
      traf = f.traffic === '1'
      traffic.visible = traf
      if (f.latvia === 'pass' && lat < -1e8) lat = clockV
      if (f.latvia !== 'pass') lat = -1e9
      if (f.turn === '1' && turnT < 0) turnT = clockV
      if (f.turn !== '1') turnT = -1
      sailor.root.visible = f.pole === '1'
    })
    /** Где судно при относительном ходе v (м/с) из x0, с разворотом в окне [−L, L]. */
    const along = (x0: number, v: number, t: number, L: number) => {
      const x = x0 - v * t
      return ((((x + L) % (2 * L)) + 2 * L) % (2 * L)) - L
    }
    const vw = (id: string, at: [number, number, number]) => {
      const v = volga3d.views[id]
      v.at = at
    }
    const camAt: V3 = [-21.5, UP + 2.4, 0]
    k.anim((t, dt) => {
      clockV = t
      if (traf) {
        // плоты — справа, медленно назад (по течению, но тише парохода)
        const rx = along(80, 1.4, t, 260)
        rafts[0].root.position.set(rx, 0, 70)
        rafts[1].root.position.set(rx + 52, 0, 72)
        raftSmoke(rafts[0], t, rx - 23 + 8.1, 70 - 1.5)
        vw('rafts', [rx + 22, 2, 70])
        vw('raft', [rx - 14, 2.4, 68.8])
        const hr = volga3d.hotspots.raft
        hr[0] = rx - 14
        hr[2] = 68.8
        // буксир с баржами — слева, вверх по течению (навстречу)
        const tx = along(60, 3.2, t, 320)
        tg.root.position.set(tx, 0, -75)
        tugTick(tg, t)
        barges.forEach((b, i) => b.position.set(tx + 32 + i * 40, 0, -75))
        const tp = tow.geometry.attributes.position as THREE.BufferAttribute
        for (let i = 0; i < 6; i++) tp.setXYZ(i, tx + 11 + (i / 5) * 3, 1.2 - Math.sin((i / 5) * Math.PI) * 0.4, -75)
        tp.needsUpdate = true
        tow.geometry.computeBoundingSphere()
        vw('tug', [tx + 10, 3, -75])
        vw('tugname', [tx, 1.3, -72.1])
        volga3d.hotspots.tugname[0] = tx
        // землечерпательный караван — справа впереди, стоит; «Скрябин» его обгоняет
        const dx = along(260, 4.2, t, 300)
        dr.root.position.set(dx, 0, 58)
        hops[0].position.set(dx + 2, 0, 67)
        hops[1].position.set(dx - 26, 0, 60)
        smallTug.root.position.set(dx - 44, 0, 62)
        dredgeTick(dr, t)
        vw('dredge', [dx - 6, 5, 60])
      }
      // почтовик пробегает снизу
      if (lat > -1e8) {
        const lx = 260 - (t - lat) * 9
        latvia.root.position.set(lx, 0, -110)
        latvia.root.visible = lx > -400
        vw('latvia', [lx, 4, -110])
      } else latvia.root.position.set(9999, 0, -110)
      // наметчик: шест уходит в воду и выходит
      if (sailor.root.visible) {
        const q = (t * 0.32) % 1
        const dip = q < 0.5 ? Math.sin(q * 2 * Math.PI) : 0
        sailor.v.armR0 = 40 + dip * 50
        sailor.v.bow = 10 + dip * 18
        poleG.rotation.x = -0.4 - dip * 0.4
      }
      // «стал описывать дугу, заворачивая против течения»
      if (turnT >= 0) {
        const q = Math.min(1, (t - turnT) / 16)
        const e = q * q * (3 - 2 * q)
        S.root.rotation.y = e * Math.PI
        S.root.position.x = Math.sin(e * Math.PI) * 14
        S.root.position.z = -(1 - Math.cos(e * Math.PI)) * 9
      } else if (leg === '') {
        S.root.rotation.y = 0
        S.root.position.set(0, 0, 0)
      }
      const sp = moving ? 1 : 0
      water.tex.offset.x = t * 0.07 * sp
      flow.position.x = -((t * 4.5 * sp) % 800)
      puffSmoke(S, t, 1)
      churn(S, t, moving ? (leg === 'cast' ? 1 : 0.8) : 0)
      // пароход дрожит
      S.root.rotation.z = Math.sin(t * 23) * 0.004 * shake + Math.sin(t * 0.8) * 0.004
      S.root.rotation.x = Math.sin(t * 0.7) * 0.005
      // город поворачивается и уходит назад
      const L = LEG[leg]
      if (L) {
        const k2 = Math.min(1, dt * (leg === 'far' ? 0.35 : 0.5))
        phi += (L.phi - phi) * k2
        r += (L.r - r) * k2
        sc += (L.s - sc) * k2
      }
      const a = phi * D2R
      const cx = Math.cos(a) * r
      const cz = Math.sin(a) * r
      city.position.set(cx, 0, cz)
      city.rotation.y = Math.atan2(-cx, -cz)
      city.scale.setScalar(sc)
      // «позади качались звезды, лампы…» — огни покачиваются вместе с кормой
      city.rotation.z = Math.sin(t * 0.6) * 0.012
      sprites.forEach((s, i) => (s.material.opacity = 0.75 + Math.sin(t * 2 + i * 1.7) * 0.2))
      // оркестр играет
      if (play || leg === 'cast' || leg === 'turn')
        band.forEach((d, i) => {
          d.v.armR0 = 80 + Math.sin(t * 4 + i) * 10
          d.v.bow = Math.sin(t * 4 + i) * 3
          if (i === 4) {
            d.v.armL0 = d.v.armR0 = 60 + Math.max(0, Math.sin(t * 4)) * 40
            d.v.armL1 = -30 + Math.sin(t * 4) * 10
            d.v.armR1 = 30 - Math.sin(t * 4) * 10
          }
        })
      // кадры, следующие за городом: камера — на корме, смотрит в его сторону; уходя, город мельчает в кадре
      const dist = Math.max(1, Math.hypot(cx - camAt[0], cz - camAt[2]))
      const ux = (cx - camAt[0]) / dist
      const uz = (cz - camAt[2]) / dist
      const yaw = (Math.atan2(-ux, -uz) * 180) / Math.PI
      for (const [id, D] of [
        ['city', 80],
        ['behind', 110],
        ['powder', 150],
      ] as const) {
        const v = volga3d.views[id]
        v.at = [camAt[0] + ux * D, 3 + D * 0.14, camAt[2] + uz * D]
        v.w = D * 0.6
        v.h = v.w * 0.6
        v.yaw = yaw
        v.pitch = -2
      }
    })
  },
  views,
  hotspots: {
    raft: [0, 2.6, 68.8],
    tugname: [0, 1.4, -72.4],
    pole: [24.2, DECK + 0.9, -1.4],
  },
}
