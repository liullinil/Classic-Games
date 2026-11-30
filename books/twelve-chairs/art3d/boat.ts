// Лодка концессионеров на Волге — в объёме (глава XXXIV «Междупланетный шахматный конгресс»; рассвет у Чебоксар
// и плывущий стул дописывает глава XXXV).
// «Ипполит Матвеевич идиллически сидел в лодочке. Остап бухнулся на скамейку и яростно стал выгребать от берега.
// Через минуту в лодку полетели камни»; «погрузились в большую лодку и с криками выгребали на середину реки.
// В лодку набилось человек тридцать… Экспедицией командовал одноглазый. Единственное его око сверкало в ночи, как
// маяк»; «Обе лодки шли вниз по течению»; «Высокий ее корпус уже обходил лодочку концессионеров с левой руки, чтобы
// прижать гроссмейстера к берегу»; «все шахматисты перешли на правый борт»; «Барка неожиданно накренилась и правым
// бортом зачерпнула воду… перевернулась»; «один за другим цеплялись за перевернутую барку»; «Остап описал вокруг
// потерпевших крушение круг».
//
// Устройство. Ночная Волга, зритель — со стороны правого (высокого) берега, смотрит в −Z: на реку и на луну над
// дальним левым берегом; лунная дорожка ложится от лодок к луне. Лодки идут вниз по течению — к +X — и стоят на
// месте: бежит вода и уходит назад высокий берег (группа bank — сзади зрителя, видна разворотом камеры: пристань,
// амбар, лестница, огни Васюков). Лодочка — в начале координат, носом в +X: Остап на средней банке лицом к корме
// (гребёт), Ипполит Матвеевич — на кормовой, лицом к Остапу. Барка идёт за ней и обходит слева (со стороны −Z),
// прижимая к берегу (+Z).
//
// Время: night (по умолчанию: луна, звёзды) · dawn (рассвет — для главы XXXV).
// Флаги:
//   boat   = shore (у берега, «пониже амбара») | row (отваливают от берега) | chase (идут вниз по течению, берег
//            уходит назад) | still (весла брошены) | circle (описывают круг около перевёрнутой барки) | away (уходят)
//   ostap  = run (подбегает и бухается на банку) | row | hard (выбивается из сил) | drop («бросая весла») | laugh
//            («в восторге кричал») | speech (прощальная речь, широкие жесты)
//   ipp    = sit (идиллически сидит) | hit (подбит камнем: желвак) | cower (голову в плечи) | shout («Господа!»)
//   barge  = load (у берега, набиваются) | chase (далеко позади) | near (ближе) | beside (поравнялась слева) |
//            lean (все перешли на правый борт) | tilt (зачерпнула воду) | over (перевернулась) | wreck (цепляются)
//   bump = 1 — «темный желвак» над вулканическим прыщом;  shore = 1 — на берегу толпа с камнями
// Эффект: stones — камни летят в лодку, всплески.
// Для главы XXXV: время dawn; флаг boat = drift (лодка без хода, вода бежит медленно) и, если нужно, ostap/ipp
//   новыми значениями (Остап «дремал у руля», Ипполит Матвеевич «сонно водил веслами»): места в лодке — B.seat
//   (средняя банка), B.stern (корма); плывущий стул поставить в группу world.flow (она уплывает вниз по течению).
// Говорящие: ostap, ipp, odnoglazy, vasyuk (виды следуют за куклами — liveViews).
// Предметы: oars (вёсла), bump (желвак), eye («как маяк»).

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, softDisc, speckle } from '../../../src/stage3d/textures'
import { IPPOLIT_REGROWN, ODNOGLAZY, OSTAP_DANDY, V_KOMSOMOLETS, V_STARIK } from './cast/ch34'
import { oneEye } from './parts/chess'
import { seatLegs } from './parts/luggage'
import { crowdMass } from './parts/parade'
import { barge, lanternPost, river, row, rowboat, sandTex, shipOars } from './parts/volga'

const D2R = Math.PI / 180
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (x: number) => {
  const t = clamp01(x)
  return t * t * (3 - 2 * t)
}

// ───────────── размеры ─────────────

/** Кромка высокого берега (за спиной зрителя) и его гребень. */
const SHORE_Z = 13
const BANK_TOP = 40
/** Лодочка: где она у берега и где идёт по реке. */
const AT_SHORE: V3 = [-3.0, 0, 10.6]
const AT_RIVER: V3 = [0, 0, 0]
/** Барка относительно лодочки: позади, ближе, рядом (слева — со стороны −Z). */
const BARGE_AT: Record<string, V3> = {
  load: [-7, 0, 9.2],
  chase: [-26, 0, -4.2],
  near: [-12, 0, -4.0],
  beside: [-1.5, 0, -3.6],
  lean: [0.2, 0, -3.5],
  tilt: [0.8, 0, -3.4],
  over: [1.0, 0, -3.4],
  wreck: [1.0, 0, -3.4],
}

// ───────────── декорация ─────────────

function farBankTex(): THREE.CanvasTexture {
  return canvasTex('boat-farbank', 1024, 64, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#1a1c18'
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 8) ctx.lineTo(x, h * 0.55 - (rnd() < 0.2 ? rnd() * h * 0.4 : rnd() * 6))
    ctx.lineTo(w, h)
    ctx.fill()
    speckle(ctx, w, h, rnd, 300, 0.1)
  })
}

interface World {
  water: ReturnType<typeof river>
  bank: THREE.Group
  flow: THREE.Group
  crowdShore: THREE.Mesh
}

function world(k: Kit): World {
  const water = river(k, -400, 400, -420, SHORE_Z + 2, { moonX: 34, color: '#d0d8de' })
  // дальний левый берег — низкая полоса лугов и лесов у горизонта
  const far = k.plane(900, 14, new THREE.MeshBasicMaterial({ map: farBankTex(), transparent: true, fog: true, color: 0x8a8e88 }), 0, 4, -400, {})
  far.castShadow = false
  // высокий правый берег за спиной зрителя — уходит назад, когда лодки идут вниз по течению
  const bank = k.group()
  const sand = k.tex(sandTex(), [6, 6], { rough: 1 })
  k.plane(1200, 4, sand, 0, 0.05, SHORE_Z + 2, { rx: -90, parent: bank })
  const slope = new THREE.PlaneGeometry(1200, 40, 120, 8)
  slope.rotateX(-Math.PI / 2)
  slope.translate(0, 0, SHORE_Z + 4 + 20)
  const pos = slope.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i)
    const u = clamp01((z - SHORE_Z - 4) / 34)
    pos.setY(i, BANK_TOP * u + Math.sin(pos.getX(i) * 0.07) * 2 * Math.sin(u * Math.PI))
  }
  slope.computeVertexNormals()
  const sm = new THREE.Mesh(slope, k.mat('#5a5e46', { rough: 1 }))
  sm.receiveShadow = true
  bank.add(sm)
  // Васюки на гребне: огоньки окон; внизу — амбар, лестница зигзагом, фонарь пристани
  const lit = k.glow('#f2c261', 0.9)
  for (let i = 0; i < 26; i++) k.plane(0.9, 0.9, lit, -40 + i * 3.1 + (i % 3), BANK_TOP + 1.4, SHORE_Z + 40, { parent: bank, ry: 180 })
  const dark = k.mat('#2a2420', { rough: 1 })
  k.box(7, 3.2, 4.6, dark, -10, 0.25, SHORE_Z + 5.5, { parent: bank })
  k.bake(bank)
  const lan = lanternPost(k, 12, 0.6, SHORE_Z + 2.5, 3)
  bank.add(lan.root)
  lan.light.intensity = 4
  // толпа на берегу — с камнями (флаг shore)
  const crowdShore = crowdMass(
    k,
    Array.from({ length: 16 }, (_, i) => [-12 + i * 0.9 + (i % 3) * 0.3, SHORE_Z + 1.2 + (i % 4) * 0.6, 1.6 + (i % 3) * 0.05] as [number, number, number?]),
    { coats: ['#4a4a46', '#5a5448', '#3e3a36', '#7a7268', '#e2dccb'], arms: 3, parent: bank },
  )
  crowdShore.rotation.y = Math.PI
  crowdShore.position.set(-12, 0, 2 * (SHORE_Z + 1.8))
  // всё, что плывёт по течению мимо (для главы XXXV — плывущий стул)
  const flow = k.group()
  return { water, bank, flow, crowdShore }
}

// ───────────── люди и лодки ─────────────

const SEAT_ROW: Pose = { sit: true, seat: 0.3, bow: 10, armL: [70, -20, 30, 0], armR: [70, -20, 30, 0], head: [0, 0, 0] }

/** Красные платочки дальней толпы — в приглушённый цвет (цвета в вершинах линейные). */
function mute(m: THREE.Mesh): void {
  const col = m.geometry.attributes.color as THREE.BufferAttribute | undefined
  if (!col) return
  for (let i = 0; i < col.count; i++) if (col.getX(i) > 0.35 && col.getY(i) < 0.12 && col.getZ(i) < 0.08) col.setXYZ(i, 0.16, 0.12, 0.09)
}

function people(k: Kit, W: World, views: Record<string, View3D>): void {
  const B = rowboat(k, { x: AT_RIVER[0], z: AT_RIVER[2] })
  const G = barge(k)
  const ostap = doll(k, OSTAP_DANDY, 0, 0, { ...SEAT_ROW })
  const ipp = doll(k, IPPOLIT_REGROWN, 0, 0, { sit: true, seat: 0.3, armL: ARMS.lap, armR: ARMS.lap })
  B.root.add(ostap.root)
  B.root.add(ipp.root)
  ostap.root.position.set(B.seat[0] + 0.05, 0, 0)
  ostap.v.turn = -90
  ipp.root.position.set(B.stern[0] + 0.05, 0, 0)
  ipp.v.turn = 90
  seatLegs(ostap, 70)
  seatLegs(ipp, 70)
  // одноглазый капитан — на носу барки, глаз сияет
  const odno = doll(k, ODNOGLAZY, 3.4, 0, { sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], armR: [110, 10, 30, 0] }, { parent: G.body })
  odno.root.position.y = G.deck
  odno.v.turn = 90
  const eye = oneEye(k, odno)
  // двое крикунов на корме — куклы, остальные — слитая толпа
  const loud = [V_STARIK, V_KOMSOMOLETS].map((l, i) => {
    const d = doll(k, l, -3.6 + i * 0.6, i ? 0.6 : -0.5, { sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], armR: [130, 10, 30, 0] }, { parent: G.body })
    d.root.position.y = G.deck
    d.v.turn = 60 + i * 30
    return d
  })
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  k.talker('odnoglazy', odno)
  for (const d of loud) k.talker('vasyuk', d)
  // «В лодку набилось человек тридцать»
  const massGroup = k.group(0, G.deck, 0, { parent: G.body })
  const spots: [number, number, number?][] = []
  for (let i = 0; i < 27; i++) spots.push([-3.0 + (i % 9) * 0.72, -0.85 + Math.floor(i / 9) * 0.85, 1.55 + (i % 4) * 0.05])
  const mass = crowdMass(k, spots, { coats: ['#4a4a46', '#5a5448', '#6a6458', '#3e3a36', '#7a7268', '#e2dccb'], arms: 4, parent: massGroup, hats: ['#2a2622', null, '#3a3630', '#d8cfb6', null] })
  mute(mass)
  // перевёрнутая барка: пловцы — головы и плечи над водой, вокруг корпуса
  const swim = k.group(0, -1.25, 0)
  crowdMass(
    k,
    Array.from({ length: 28 }, (_, i) => {
      const a = (i / 28) * Math.PI * 2
      return [Math.cos(a) * (5.4 + (i % 3) * 0.5), Math.sin(a) * (2.2 + (i % 2) * 0.5), 1.6] as [number, number, number?]
    }),
    { coats: ['#3e3a36', '#4a4a46', '#5a5448'], parent: swim, hats: ['#2a2622', null, '#3a3630'] },
  )
  swim.children.forEach((m) => mute(m as THREE.Mesh))
  // камни (эффект stones) и желвак
  const stoneM = k.mat('#6a6458', { rough: 1 })
  const stones = Array.from({ length: 6 }, () => {
    const st = k.ball(0.08, stoneM, 0, -5, 0, { scale: [1.2, 0.9, 1], seg: 6 })
    st.visible = false
    return st
  })
  const splashMap = softDisc('#eef4f6', 'boat-splash')
  const splashes = stones.map(() => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: splashMap, transparent: true, opacity: 0, depthWrite: false }))
    s.scale.set(0.6, 0.9, 1)
    k.root.add(s)
    return s
  })
  const s = IPPOLIT_REGROWN.h / 1.75
  const bump = k.ball(0.022 * s, k.mat('#5a3a3a', { rough: 0.6 }), 0.02 * s, 0.11 * s, 0.075 * s, { parent: ipp.head, cast: false })
  bump.visible = false

  // ── состояние ──
  let bt = '?'
  let os = '?'
  let ip = '?'
  let bg = '?'
  let since = 0
  let clock = 0
  let speed = 0
  let flowX = 0
  const bargePos = new THREE.Vector3(...BARGE_AT.chase)
  const bargeTo = new THREE.Vector3(...BARGE_AT.chase)
  let roll = 0
  let rollTo = 0
  let lean = 0
  let circleT = 0

  const setBoat = (v: string) => {
    if (v === bt) return
    bt = v
    since = clock
  }
  const setOstap = (v: string) => {
    if (v === os) return
    os = v
    ostap.root.visible = v !== ''
    ostap.root.rotation.z = 0
    if (v === 'run') {
      // подбегает по берегу и бухается на банку
      ostap.set({ sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 14, armL: [40, 12, 70, 0], armR: [-20, 12, 70, 0] })
      seatLegs(ostap, 0)
    } else {
      seatLegs(ostap, 70)
      ostap.set({ ...SEAT_ROW, head: v === 'laugh' || v === 'speech' ? [-50, -10, 0] : [0, 0, 0] })
    }
  }
  const setIpp = (v: string) => {
    if (v === ip) return
    ip = v
    ipp.root.visible = v !== ''
    bump.visible = v === 'hit' || v === 'cower' || v === 'shout'
    switch (v) {
      case 'hit':
        // подбит: отшатнулся, лоб с желваком открыт
        ipp.set({ sit: true, seat: 0.3, bow: -8, armL: [40, 16, 60, 0], armR: [70, 10, 100, -20], head: [0, -12, 0] })
        break
      case 'cower':
        ipp.set({ sit: true, seat: 0.3, bow: 22, armL: [120, -10, 140, -30], armR: [120, -10, 140, -30], head: [0, 28, 0] })
        break
      case 'shout':
        ipp.set({ sit: true, seat: 0.3, bow: -4, armL: [80, 20, 40, 0], armR: [100, 10, 30, 0], head: [-40, -12, 0] })
        break
      default:
        ipp.set({ sit: true, seat: 0.3, bow: 4, armL: ARMS.lap, armR: ARMS.lap, head: [0, -8, 0] })
    }
  }
  const setBarge = (v: string) => {
    if (v === bg) return
    bg = v
    G.root.visible = v !== ''
    const at = BARGE_AT[v] ?? BARGE_AT.chase
    bargeTo.set(...at)
    if (v === 'load') bargePos.set(...at)
    rollTo = v === 'tilt' ? 0.55 : v === 'over' || v === 'wreck' ? Math.PI * 0.97 : 0
    lean = v === 'lean' || v === 'tilt' ? 1 : 0
    swim.visible = v === 'over' || v === 'wreck'
    for (const d of loud) d.root.visible = !(v === 'over' || v === 'wreck')
    // одноглазый: на носу; после крушения — «последним причалил», держится за барку
    if (v === 'over' || v === 'wreck') {
      k.root.attach(odno.root)
      odno.root.position.set(bargeTo.x + 2.6, -1.15, bargeTo.z + 1.5)
      odno.set({ armL: [150, 20, 40, 0], armR: [150, -20, 40, 0], head: [0, -10, 0] })
      odno.v.turn = 200
    } else if (odno.root.parent !== G.body) {
      G.body.attach(odno.root)
      odno.root.position.set(3.4, G.deck, 0)
      odno.root.rotation.set(0, 0, 0)
      odno.v.turn = 90
    }
  }

  k.flagHooks.push((f: Flags) => {
    setBoat(f.boat ?? '')
    setOstap(f.ostap ?? '')
    setIpp(f.ipp ?? '')
    setBarge(f.barge ?? '')
    W.crowdShore.visible = f.shore === '1'
    if (f.bump === '1') bump.visible = true
  })

  // камни с берега
  k.fx('stones', 2.2, (p) => {
    stones.forEach((st, i) => {
      const t = clamp01(p * 1.6 - i * 0.12)
      const from = new THREE.Vector3(-8 + i * 2.2, 1.6, SHORE_Z + 1)
      const to = new THREE.Vector3(B.root.position.x + (i - 2.5) * 0.7, 0, B.root.position.z + ((i * 7) % 3) - 1)
      st.visible = t > 0 && t < 1
      st.position.lerpVectors(from, to, t)
      st.position.y += Math.sin(t * Math.PI) * 4
      const sp = splashes[i]
      sp.position.copy(to).setY(0.3)
      sp.material.opacity = t >= 1 && p < 0.95 ? 0.7 * (1 - (p * 1.6 - i * 0.12 - 1) * 2) : 0
    })
  })

  // кадры
  const hp = new THREE.Vector3()
  const frame = (d: Doll, id: string, o: { w?: number; h?: number; yaw?: number; dy?: number; pitch?: number } = {}) => {
    if (!d.root.visible) return
    d.head.getWorldPosition(hp)
    const v = views[id]
    v.at = [hp.x, Math.max(0.6, hp.y - (o.dy ?? 0.3)), hp.z]
    v.w = o.w ?? 2.6
    v.h = o.h ?? 2.2
    v.yaw = o.yaw ?? 0
    v.pitch = o.pitch ?? 8
  }

  k.anim((t, dt) => {
    clock = t
    // ход: вода бежит назад, берег уходит
    const target = bt === 'chase' ? 2.6 : bt === 'row' || bt === 'away' ? 1.6 : bt === 'circle' ? 0.6 : bt === 'drift' ? 0.4 : 0
    speed += (target - speed) * Math.min(1, dt * 0.8)
    flowX -= speed * dt
    W.water.tex.offset.x = -flowX / 8 - t * 0.01
    W.bank.position.x = Math.max(-500, bt === 'shore' || bt === '' ? 0 : W.bank.position.x - speed * dt)
    if (bt === 'shore' || bt === '') W.bank.position.x = 0
    W.flow.position.x = flowX
    // лодочка: у берега — у кромки; дальше — отваливает к середине (быстро: крупный план желвака должен застать
    // лодку уже на месте); круг — около барки
    const q = smooth((t - since) / 3.5)
    let bx = AT_RIVER[0]
    let bz = AT_RIVER[2]
    let heading = 0
    if (bt === 'shore' || bt === '') {
      bx = AT_SHORE[0]
      bz = AT_SHORE[2]
      heading = 10
    } else if (bt === 'row') {
      bx = AT_SHORE[0] + (AT_RIVER[0] - AT_SHORE[0]) * q
      bz = AT_SHORE[2] + (AT_RIVER[2] - AT_SHORE[2]) * q
      heading = -40 * (1 - q)
    } else if (bt === 'circle') {
      circleT += dt * 0.32
      const cx = bargeTo.x
      const cz = bargeTo.z
      const a = circleT
      bx = cx + Math.cos(a) * 7 - 7 * (1 - Math.min(1, circleT * 3))
      bz = cz + Math.sin(a) * 5
      heading = (-a * 180) / Math.PI - 90
    }
    if (bt !== 'circle') circleT = 0
    B.root.position.set(bx, Math.sin(t * 1.3) * 0.03, bz)
    B.root.rotation.set(Math.sin(t * 1.1) * 0.02, heading * D2R, Math.sin(t * 0.9) * 0.025)
    // гребля
    const rowing = os === 'row' || os === 'hard' || (os === 'speech' && bt === 'circle') || os === 'laugh'
    if (rowing && bt !== 'shore') {
      const pace = os === 'hard' ? 9 : 5.5
      const ph = t * pace
      row(B, ph, os === 'hard' ? 1.2 : 0.9)
      ostap.v.bow = 10 + Math.cos(ph) * (os === 'hard' ? 28 : 18)
      ostap.v.armL0 = ostap.v.armR0 = 70 + Math.sin(ph) * 22
      ostap.v.armL2 = ostap.v.armR2 = 30 + Math.max(0, -Math.cos(ph)) * 50
    } else {
      shipOars(B)
      if (os === 'drop') {
        ostap.v.armL0 = ostap.v.armR0 = 100 + Math.sin(t * 2) * 10
        ostap.v.armL1 = ostap.v.armR1 = 30
      }
    }
    if (os === 'speech' || os === 'laugh') {
      ostap.v.armR0 = 120 + Math.sin(t * 2.5) * 35
      ostap.v.armR1 = 30
      ostap.v.headY = -50 + Math.sin(t * 0.7) * 20
    }
    // подбегает: из-за амбара по песку — к лодке
    if (os === 'run') {
      const r = clamp01((t - since) / 2.5)
      ostap.root.position.set(B.seat[0] + 0.05 + (1 - r) * 6, (1 - r) * 0.1, (1 - r) * 3)
      ostap.v.turn = r < 1 ? 160 : -90
    } else ostap.root.position.set(B.seat[0] + 0.05, 0, 0)
    // Ипполит Матвеевич: сидит идиллически, хнычет, кричит
    if (ip === 'cower') ipp.v.headZ = Math.sin(t * 6) * 6
    if (ip === 'shout' && Math.sin(t * 3) > 0) ipp.say(0.3)
    // барка: подходит, кренится, переворачивается
    bargePos.lerp(bargeTo, Math.min(1, dt * (bg === 'chase' ? 0.6 : 0.9)))
    if (bg === 'chase' || bg === 'near' || bg === 'beside') bargePos.x += Math.sin(t * 0.7) * 0.01
    roll += (rollTo - roll) * Math.min(1, dt * (bg === 'over' ? 1.6 : 2.2))
    G.root.position.set(bargePos.x, Math.sin(t * 1.0 + 1) * 0.04 + (bg === 'over' || bg === 'wreck' ? 0.55 * smooth(roll / Math.PI) : 0), bargePos.z)
    G.body.rotation.x = roll + (bg === 'lean' ? 0.12 + Math.sin(t * 2) * 0.03 : 0)
    G.root.rotation.y = 0
    massGroup.position.z += ((lean ? 0.75 : 0) - massGroup.position.z) * Math.min(1, dt * 2)
    massGroup.visible = !(bg === 'over' || bg === 'wreck')
    // вёсла барки
    const bph = t * 6
    G.oars.forEach((o, i) => {
      const side = i % 2 ? 1 : -1
      const working = bg === 'load' ? 0 : bg === 'over' || bg === 'wreck' ? 0 : 1
      o.rotation.y = side * Math.sin(bph + i * 0.2) * 0.5 * working
      o.rotation.x = side * (Math.cos(bph) * 0.12 * working)
      o.visible = !(bg === 'over' || bg === 'wreck')
    })
    // пловцы вокруг перевёрнутой барки
    swim.position.set(bargePos.x, -1.25 + Math.sin(t * 2) * 0.05, bargePos.z)
    swim.rotation.y = Math.sin(t * 0.3) * 0.05
    if (bg === 'wreck' || bg === 'over') {
      odno.root.position.set(bargePos.x + 2.6, -1.15 + Math.sin(t * 2.2) * 0.05, bargePos.z + 1.5)
      if (Math.sin(t * 2.6) > 0.5) odno.say(0.3)
    } else {
      odno.v.armR0 = 110 + Math.sin(t * 5) * 30
      loud.forEach((d, i) => (d.v.armR0 = 130 + Math.sin(t * 6 + i) * 30))
    }
    // «Единственное его око сверкало в ночи, как маяк»
    eye.shine(0.85 + Math.sin(t * 3) * 0.15)
    eye.glow.scale.setScalar(0.5 + Math.max(0, Math.sin(t * 1.4)) * 0.35)
    // кадры
    frame(ostap, 'ostap', { w: 2.8, h: 2.4, yaw: bt === 'circle' ? 0 : 20, pitch: 10 })
    frame(ipp, 'ipp', { w: 2.4, h: 2.0, yaw: 24, pitch: 8 })
    frame(odno, 'odnoglazy', bg === 'over' || bg === 'wreck' ? { w: 3.4, h: 2.6, yaw: 10, dy: 0.1 } : { w: 3.6, h: 3.0, yaw: 12 })
    frame(loud[0].root.visible ? loud[0] : odno, 'vasyuk', { w: 6, h: 4.4, yaw: 10 })
    const gv = views.barge
    gv.at = [bargePos.x, 1.6, bargePos.z]
    const bv = views.boat
    bv.at = [B.root.position.x, 0.9, B.root.position.z]
    const wv = views.both
    wv.at = [(B.root.position.x + bargePos.x) / 2, 1.0, (B.root.position.z + bargePos.z) / 2]
    // обе лодки целиком: кадр шире, пока барка далеко
    wv.w = Math.max(14, Math.abs(B.root.position.x - bargePos.x) + 11)
    wv.h = wv.w * 0.64
    const bpv = views.bump
    const bp = new THREE.Vector3()
    bump.getWorldPosition(bp)
    bpv.at = [bp.x, bp.y - 0.05, bp.z]
    const ev = views.eye
    const ep = new THREE.Vector3()
    eye.eye.getWorldPosition(ep)
    ev.at = [ep.x, ep.y, ep.z]
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // лунная ночь на Волге: луна над дальним берегом, серебряная дорожка
  night: {
    sky: ['#060a14', '#14223a', '#34486a'],
    sun: { dir: [-0.45, 0.62, 0.55], color: '#c8d6ee', power: 2.7 },
    hemi: { sky: '#7e8eac', ground: '#262a34', power: 1.25 },
    fog: { color: '#18243a', density: 0.003 },
    exposure: 1.9,
    sat: 0.32,
    disc: { pos: [60, 42, -230], r: 4, color: '#f4f4e8', glow: 0.32 },
    stars: 0.85,
    lit: true,
    ink: '#05070c',
    paper: '#d8e0e8',
    vignette: 0.6,
  },
  // рассвет (для главы XXXV): «На востоке распускались розовые бутоны»
  dawn: {
    sky: ['#5a6a8a', '#d8a8a0', '#f4d0a8'],
    sun: { dir: [0.6, 0.18, -0.78], color: '#ffc8a0', power: 2.2 },
    hemi: { sky: '#e0c8c0', ground: '#4a4038', power: 1.1 },
    fog: { color: '#e0c4b0', density: 0.004 },
    exposure: 1.25,
    sat: 0.46,
    disc: { pos: [140, 12, -230], r: 6, color: '#ffd8a8', glow: 0.7 },
    clouds: { color: '#ffd8c8', opacity: 0.5 },
    ink: '#1a1410',
    paper: '#f4e2cc',
    vignette: 0.45,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  wide: { at: [-4, 1.6, -2], w: 24, h: 15, pitch: 9 },
  moon: { at: [20, 6, -60], w: 40, h: 26, pitch: 2 },
  shore: { at: [-4, 2.2, 10], w: 18, h: 12, yaw: 172, pitch: 8 },
  bank: { at: [-4, 18, 30], w: 34, h: 44, yaw: 180, pitch: -2 },
  stones: { at: [-2, 1.2, 8], w: 12, h: 8, yaw: 160, pitch: 12 },
  oars: { at: [0, 0.6, 0], w: 4.4, h: 3.2, yaw: 10, pitch: 24 },
  bump: { at: [-1.4, 1.1, 0], w: 1.1, h: 0.95, yaw: 48, pitch: 14 },
  both: { at: [-1, 1.0, -2], w: 14, h: 9, yaw: 10, pitch: 22 },
  capsize: { at: [1, 1.0, -3.4], w: 13, h: 8.4, yaw: 12, pitch: 10 },
  wreck: { at: [1, 0.6, -3.4], w: 16, h: 10, yaw: 8, pitch: 26 },
  circle: { at: [1, 0.6, -3.4], w: 24, h: 16, yaw: 4, pitch: 42 },
  // живые: лодочка, барка, говорящие, глаз одноглазого
  boat: { at: [0, 0.9, 0], w: 6, h: 4.4, yaw: 12, pitch: 14 },
  barge: { at: [-26, 1.6, -4.2], w: 13, h: 8, yaw: 10, pitch: 10 },
  ostap: { at: [-0.2, 1.1, 0], w: 2.8, h: 2.4, yaw: 20, pitch: 10 },
  ipp: { at: [-1.45, 1.1, 0], w: 2.4, h: 2.0, yaw: 24, pitch: 8 },
  odnoglazy: { at: [-22, 2.0, -4.2], w: 3.6, h: 3.0, yaw: 12, pitch: 8 },
  vasyuk: { at: [-26, 2.0, -4.2], w: 6, h: 4.4, yaw: 10, pitch: 8 },
  eye: { at: [-22, 2.4, -4.2], w: 1.6, h: 1.3, yaw: 20, pitch: 4 },
}

export const boat3d: Scene3D = {
  id: 'boat',
  title: 'На Волге',
  fov: 30,
  shadow: { center: [-2, 0, -2], size: 16 },
  cast: [OSTAP_DANDY, IPPOLIT_REGROWN, ODNOGLAZY, V_STARIK, V_KOMSOMOLETS],
  defaultTime: 'night',
  times,
  liveViews: true,
  build(k) {
    const W = world(k)
    people(k, W, boat3d.views)
    k.timed.push((time) => (W.water.path.visible = time === 'night'))
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(boat3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    oars: [0.2, 0.5, 1.8],
    bump: [-1.46, 1.3, -0.02],
    eye: [-22, 2.3, -4.2],
  },
}
