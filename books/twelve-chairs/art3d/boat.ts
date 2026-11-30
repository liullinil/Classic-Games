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
// Время: night (по умолчанию: луна, звёзды) · для главы XXXV: dawn («На востоке распускались розовые бутоны») ·
//   blaze («Бутоны превратились в вулканы и принялись извергать лаву наилучших кондитерских красок») · sunrise
//   («Взошло солнце») · morning. Не ночью вместо высокого васюкинского берега — Чебоксары (parts/chebtown.ts) за
//   полосой утреннего тумана и низкий левый берег с семафором, ивняком и птичками.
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
// Глава XXXV (утро у Чебоксар; boat = drift — лодку несёт течением): места поменялись — Остап «дремал у руля» на
// корме (руль с румпелем), Ипполит Матвеевич в «рваном люстриновом пиджаке» на средней банке «сонно водил веслами»:
//   ostap = doze (дремлет у руля) | blind (ослеплён бликом пенсне — заслонился) | wake («раскрыл глаза и вытянулся,
//           накреня лодку») | greet («давясь зевотой») | read (путеводитель в руках) | shout («Стул!» — показывает)
//           | hail («Здорово, приятель!» — машет стулу) | talk (монолог) | proud («Обо мне написали бы совсем другое»)
//   ipp   = oars (сонно гребёт) | report («Пристань» — оглянулся через плечо) | look (смотрит на стул) | angry
//           («сердито спросил») | still (вёсла в воде, сидит)
//   cold  = 1 — «От холодной ночи обоих подирала дрожь»;  birds = 1 — птички на левом берегу учинили скандал
//   lens  = 1 — в стёклах пенсне попеременно отражаются оба берега (и семафор, изогнутый в стекле)
//   chair = ahead (стул плывёт впереди лодки) | near (подплыли к стулу) | away (уплывает вниз, в Каспийское море)
//   grave = 1 — видение: «на памятнике моем будет высечено…»
// Эффект: glint — «Золотая дужка пенсне вспыхнула и ослепила гроссмейстера».
// Говорящие: ostap, ipp, odnoglazy, vasyuk (виды следуют за куклами — liveViews).
// Предметы: oars (вёсла), bump (желвак), eye («как маяк»); глава XXXV — pince (пенсне), book (путеводитель),
//   chair (стул в воде), domes (синие купола), grave (памятник).

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { IPPOLIT_RAGGED } from './cast'
import { IPPOLIT_REGROWN, ODNOGLAZY, OSTAP_DANDY, V_KOMSOMOLETS, V_STARIK } from './cast/ch34'
import { CHEB_PIER, chebTown, chebY } from './parts/chebtown'
import { oneEye } from './parts/chess'
import { bird, birdIdle } from './parts/critters'
import { gambsChair } from './parts/gambs'
import { seatLegs } from './parts/luggage'
import { crowdMass } from './parts/parade'
import { rod, starTex } from './parts/shapes'
import { barkMat, crown, leafMat } from './parts/summer'
import { barge, lanternPost, river, row, rowboat, sandTex, shipOars, type Rowboat } from './parts/volga'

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

/** Глава XXXV: Остап — на корме у руля, лицом к носу; Ипполит Матвеевич (другая кукла — в рваном пиджаке) — на средней банке. */
const STERN35 = new Set(['doze', 'blind', 'wake', 'greet', 'read', 'shout', 'hail', 'talk', 'proud'])
const IPP35 = new Set(['oars', 'report', 'look', 'angry', 'still'])

/** Что глава XXXV берёт у лодки: лодочку, кукол и текущие значения флагов. */
interface Crew {
  B: Rowboat
  ostap: Doll
  ipp35: Doll
  st: { os: string; ip: string; osSince: number }
}

function people(k: Kit, W: World, views: Record<string, View3D>): Crew {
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
  // глава XXXV: Ипполит Матвеевич в «рваном люстриновом пиджаке» — на средней банке, лицом к корме, с вёслами
  const ipp35 = doll(k, IPPOLIT_RAGGED, 0, 0, { sit: true, seat: 0.3, armL: [66, -18, 40, 0], armR: [66, -18, 40, 0] })
  B.root.add(ipp35.root)
  ipp35.root.position.set(B.seat[0] + 0.05, 0, 0)
  ipp35.v.turn = -90
  seatLegs(ipp35, 70)
  ipp35.root.visible = false
  k.talker('ipp', ipp35)
  const st = { os: '?', ip: '?', osSince: 0 }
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
    os = st.os = v
    st.osSince = clock
    ostap.root.visible = v !== ''
    ostap.root.rotation.z = 0
    if (v === 'run') {
      // подбегает по берегу и бухается на банку
      ostap.set({ sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 14, armL: [40, 12, 70, 0], armR: [-20, 12, 70, 0] })
      seatLegs(ostap, 0)
    } else if (STERN35.has(v)) {
      // глава XXXV: на корме, лицом к носу; позу ведёт stern35()
      seatLegs(ostap, 70)
      ostap.v.turn = 90
      ostap.set(OSTAP35[v] ?? OSTAP35.doze)
    } else {
      seatLegs(ostap, 70)
      ostap.v.turn = -90
      ostap.set({ ...SEAT_ROW, head: v === 'laugh' || v === 'speech' ? [-50, -10, 0] : [0, 0, 0] })
    }
  }
  const setIpp = (v: string) => {
    if (v === ip) return
    ip = st.ip = v
    const c35 = IPP35.has(v)
    ipp35.root.visible = c35
    ipp.root.visible = v !== '' && !c35
    bump.visible = v === 'hit' || v === 'cower' || v === 'shout'
    if (c35) {
      ipp35.set(IPP35_POSE[v] ?? IPP35_POSE.still)
      return
    }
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
    } else if (IPP35.has(ip)) {
      // глава XXXV: «Ипполит Матвеевич сонно водил веслами по воде» — вяло, вполсилы; иначе вёсла лежат на воде
      if (ip === 'oars') {
        const ph = t * 2.3
        row(B, ph, 0.45)
        ipp35.v.bow = 8 + Math.cos(ph) * 9
        ipp35.v.armL0 = ipp35.v.armR0 = 64 + Math.sin(ph) * 12
        ipp35.v.armL2 = ipp35.v.armR2 = 38 + Math.max(0, -Math.cos(ph)) * 26
      } else row(B, 0, 0)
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
    } else ostap.root.position.set((STERN35.has(os) ? B.stern[0] : B.seat[0]) + 0.05, 0, 0)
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
  return { B, ostap, ipp35, st }
}

// ───────────── глава XXXV: утро у Чебоксар ─────────────

/** Чебоксары: урез воды правого берега и сдвиг города по течению (в осях сцены). */
const TOWN = { x: 40, z: 62 }
/** Левый (низкий) берег: урез воды; семафор и куст с птичками на нём. */
const LEFT_Z = -70
const SEM: V3 = [26, 0, -77.5]
const BIRDS: V3 = [-4, 0, -75.6]
/** Где стоит видение-памятник (над водой, у лодки). */
const GRAVE: V3 = [5.6, 0, -9.5]
/** Куда смотрит заря: восток-северо-восток — вперёд по течению и к левому берегу. */
const EAST: [number, number] = [0.6, -0.8]

/** Позы Остапа на корме (голова: поворот влево +, кивок вниз +). */
const OSTAP35: Record<string, Pose> = {
  doze: { sit: true, seat: 0.3, bow: 16, twist: 0, head: [6, 30, 6], armL: [22, -14, 112, -70], armR: [-24, 24, 44, 0] },
  blind: { sit: true, seat: 0.3, bow: -6, twist: 0, head: [24, -10, 0], armL: ARMS.lap, armR: [128, 14, 124, 0] },
  wake: { sit: true, seat: 0.3, bow: -12, twist: 0, head: [0, -26, 0], armL: [170, 28, 24, 0], armR: [170, 28, 24, 0] },
  greet: { sit: true, seat: 0.3, bow: 4, twist: 0, head: [0, -6, 0], armL: ARMS.lap, armR: [60, 10, 70, -20] },
  read: { sit: true, seat: 0.3, bow: 16, twist: 0, head: [0, 30, 0], armL: [40, -14, 84, -36], armR: [40, -14, 84, -36] },
  shout: { sit: true, seat: 0.3, bow: 12, twist: 0, head: [18, -8, 0], armL: [98, 10, 6, 0], armR: ARMS.lap },
  hail: { sit: true, seat: 0.3, bow: 2, twist: 8, head: [20, -6, 0], armL: [150, 24, 30, 0], armR: ARMS.lap },
  talk: { sit: true, seat: 0.3, bow: 4, twist: 0, head: [0, -4, 0], armL: ARMS.lap, armR: [64, 14, 70, -20] },
  proud: { sit: true, seat: 0.3, bow: -8, twist: 0, head: [-6, -20, 0], armL: ARMS.lap, armR: ARMS.chest },
}
/** Позы Ипполита Матвеевича на средней банке (лицом к корме: его левая рука — к Чебоксарам). */
const IPP35_POSE: Record<string, Pose> = {
  oars: { sit: true, seat: 0.3, bow: 8, twist: 0, head: [0, 14, 0], armL: [64, -18, 40, 0], armR: [64, -18, 40, 0] },
  still: { sit: true, seat: 0.3, bow: 6, twist: 0, head: [0, 6, 0], armL: [60, -18, 44, 0], armR: [60, -18, 44, 0] },
  report: { sit: true, seat: 0.3, bow: 0, twist: 24, head: [72, -6, 0], armL: [60, -18, 44, 0], armR: [60, -18, 44, 0] },
  look: { sit: true, seat: 0.3, bow: 4, twist: -20, head: [-66, 6, 0], armL: [60, -18, 44, 0], armR: [60, -18, 44, 0] },
  angry: { sit: true, seat: 0.3, bow: 12, twist: 0, head: [0, -10, 5], armL: [60, -18, 44, 0], armR: [72, 8, 84, -30] },
}

/** Страницы путеводителя по Волге: слева — заголовок, справа — справка о Чебоксарах. */
function guideTex(side: 'L' | 'R'): THREE.CanvasTexture {
  return canvasTex(`boat-guide-${side}`, 256, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe6cf'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#1c1915'
    ctx.textAlign = 'center'
    const serif = "'Old Standard TT', Georgia, serif"
    if (side === 'L') {
      ctx.font = `700 30px ${serif}`
      ctx.fillText('ВОЛГА', w / 2, 70)
      ctx.font = `400 17px ${serif}`
      ctx.fillText('Путеводитель', w / 2, 102)
      ctx.fillRect(60, 120, w - 120, 2)
      ctx.font = `italic 400 15px ${serif}`
      ctx.fillText('от Нижнего', w / 2, 150)
      ctx.fillText('до Астрахани', w / 2, 172)
      // карта-схема: русло с городками
      ctx.strokeStyle = '#1c1915'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.moveTo(40, 210)
      ctx.bezierCurveTo(90, 250, 150, 220, 210, 280)
      ctx.bezierCurveTo(230, 300, 200, 340, 220, 370)
      ctx.stroke()
      for (const [x, y] of [[70, 228], [150, 238], [205, 300]]) ctx.fillRect(x - 4, y - 4, 8, 8)
    } else {
      ctx.font = `700 22px ${serif}`
      ctx.fillText('ЧЕБОКСАРЫ', w / 2, 46)
      ctx.textAlign = 'left'
      ctx.font = `400 12px ${serif}`
      for (let i = 0; i < 22; i++) {
        const len = 150 + rnd() * 40
        ctx.fillStyle = `rgba(28,25,21,${0.55 + rnd() * 0.3})`
        ctx.fillRect(24, 70 + i * 13, i % 7 === 6 ? len * 0.5 : len, 4)
      }
      ctx.fillStyle = '#1c1915'
      ctx.font = `700 15px ${serif}`
      ctx.fillText('7702 жит.', 24, 372)
    }
    stains(ctx, w, h, rnd, 4, 0.12, 0.6)
    speckle(ctx, w, h, rnd, 500, 0.05)
  })
}

/** Отражения в стёклах пенсне: левый берег с семафором, изогнутым в стекле, и правый — с куполами. */
function lensTex(): THREE.CanvasTexture {
  return canvasTex('boat-lens', 256, 128, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h)
    sky.addColorStop(0, '#5a6888')
    sky.addColorStop(0.55, '#f0b8b0')
    sky.addColorStop(0.62, '#3a3030')
    sky.addColorStop(1, '#8a7070')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h)
    // левая половина: ивняк и семафор, выгнутый дугой
    ctx.fillStyle = '#2a2424'
    ctx.beginPath()
    ctx.moveTo(0, 82)
    for (let x = 0; x <= 128; x += 8) ctx.lineTo(x, 70 - Math.abs(Math.sin(x * 0.11)) * 9)
    ctx.lineTo(128, 82)
    ctx.fill()
    ctx.strokeStyle = '#f4ece0'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(78, 76)
    ctx.quadraticCurveTo(58, 44, 72, 14)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(52, 26)
    ctx.quadraticCurveTo(70, 16, 92, 24)
    ctx.stroke()
    // правая половина: холм, белые церкви и синие купола
    ctx.fillStyle = '#4a4a3a'
    ctx.beginPath()
    ctx.moveTo(128, 80)
    ctx.quadraticCurveTo(190, 40, 256, 58)
    ctx.lineTo(256, 82)
    ctx.fill()
    for (const [x, y] of [[160, 58], [196, 50], [228, 54]]) {
      ctx.fillStyle = '#ece4d8'
      ctx.fillRect(x - 6, y - 4, 12, 14)
      ctx.fillStyle = '#3b5e9e'
      ctx.beginPath()
      ctx.ellipse(x, y - 8, 6, 7, 0, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Надпись на памятнике — золотом по тёмному граниту. */
function epitaphTex(): THREE.CanvasTexture {
  return canvasTex('boat-epitaph', 512, 480, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2a2828'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 10, 0.16, 0.5)
    ctx.strokeStyle = '#c9a24a'
    ctx.lineWidth = 4
    ctx.strokeRect(16, 16, w - 32, h - 32)
    ctx.fillStyle = '#d8b45a'
    ctx.textAlign = 'center'
    const serif = "'Old Standard TT', Georgia, serif"
    const lines: [string, number][] = [
      ['ЗДЕСЬ ЛЕЖИТ', 34],
      ['известный теплотехник', 26],
      ['и истребитель', 26],
      ['ОСТАП-СУЛЕЙМАН-', 30],
      ['БЕРТА-МАРИЯ', 30],
      ['БЕНДЕР-БЕЙ', 38],
      ['отец которого был', 22],
      ['турецко-подданным', 22],
    ]
    let y = 66
    for (const [t, px] of lines) {
      ctx.font = `${px > 28 ? 700 : 400} ${px}px ${serif}`
      ctx.fillText(t, w / 2, y)
      y += px * 1.45
    }
  })
}

function dawn35(k: Kit, W: World, C: Crew, views: Record<string, View3D>, hots: Record<string, V3>): void {
  const { B, ostap, ipp35, st } = C
  const sI = IPPOLIT_RAGGED.h / 1.75
  const sO = OSTAP_DANDY.h / 1.75
  let clock = 0
  const tmp = new THREE.Vector3()

  // ── правый берег: вода до Чебоксар, город, полоса утреннего тумана ──
  const ext = river(k, -400, 400, SHORE_Z + 2, TOWN.z + 4, { color: '#d0d8de' })
  const town = chebTown(k, { far: true, x: TOWN.x, z: TOWN.z })
  const mistMap = softDisc('#f6ece8', 'boat-mist')
  const mist: THREE.Sprite[] = []
  for (let i = 0; i < 15; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: mistMap, transparent: true, opacity: 0.5, depthWrite: false, fog: true }))
    s.position.set(-70 + i * 20 + (i % 3) * 5, 2.6 + (i % 4) * 1.1, TOWN.z + 3 + (i % 3) * 3.5)
    s.scale.set(46, 10, 1)
    k.root.add(s)
    mist.push(s)
  }
  // низкие клочья тумана над водой, подальше от лодки
  for (let i = 0; i < 8; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: mistMap, transparent: true, opacity: 0.3, depthWrite: false, fog: true }))
    const a = (i / 8) * Math.PI * 2
    s.position.set(Math.cos(a) * 24 + 10, 0.6, Math.sin(a) * 16 - 14)
    s.scale.set(16, 1.6, 1)
    k.root.add(s)
    mist.push(s)
  }

  // ── левый берег: луг, ивняк, деревья, семафор, будка, куст с птичками ──
  const left = k.group()
  {
    const geo = new THREE.PlaneGeometry(800, 90, 160, 18)
    geo.rotateX(-Math.PI / 2)
    geo.translate(0, 0, LEFT_Z - 43)
    const pos = geo.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const z = pos.getZ(i)
      const u = clamp01((LEFT_Z + 1 - z) / 13)
      pos.setY(i, -0.5 + u * u * (3 - 2 * u) * 2.9 + Math.sin(x * 0.05) * 0.4 * u + Math.sin(x * 0.013 + 1) * 0.8 * u)
    }
    geo.computeVertexNormals()
    const meadow = new THREE.Mesh(geo, k.texN(sandTex(), 100, 11, { rough: 1 }))
    meadow.receiveShadow = true
    left.add(meadow)
    const grass = k.mat('#5c6440', { rough: 1 })
    const geo2 = geo.clone()
    const p2 = geo2.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < p2.count; i++) if (p2.getZ(i) > LEFT_Z - 6) p2.setY(i, p2.getY(i) - 1.2)
    p2.needsUpdate = true
    // трава — чуть выше песка и только дальше от воды (там, где песок ушёл под неё)
    for (let i = 0; i < p2.count; i++) p2.setY(i, p2.getY(i) + (p2.getZ(i) < LEFT_Z - 7 ? 0.06 : 0))
    geo2.computeVertexNormals()
    const turf = new THREE.Mesh(geo2, grass)
    turf.receiveShadow = true
    left.add(turf)
    // ивняк вдоль воды и деревья подальше
    const leaf = leafMat(k, '#8a9c62')
    const bark = barkMat(k, '#5a5044')
    const rnd = (n: number) => ((Math.sin(n * 12.9898) * 43758.5453) % 1 + 1) % 1
    // вдали (за 70 м) кроны — несколькими простыми шарами: так куда легче, а на таком расстоянии не отличить
    const blob = (x: number, y: number, z: number, r: number, n: number, seed: number) => {
      for (let j = 0; j < n; j++) {
        const a = j * 2.4 + seed
        const d = j === 0 ? 0 : r * 0.5
        k.ball(r * (j === 0 ? 0.75 : 0.55), leaf, x + Math.cos(a) * d * 1.3, y + (j % 2 ? 0.25 : -0.1) * r, z + Math.sin(a) * d * 0.6, { parent: left, seg: 8, scale: [1.25, 0.8, 1], cast: false })
      }
    }
    for (let i = 0; i < 30; i++) {
      const x = -150 + i * 10.5 + rnd(i) * 6
      if (Math.abs(x - BIRDS[0]) < 4 || Math.abs(x - SEM[0]) < 5) continue
      const z = LEFT_Z - 8 - rnd(i + 50) * 5
      blob(x, 2.2 + rnd(i + 7) * 0.8, z, 1.8 + rnd(i + 9) * 1.4, 4, i)
    }
    for (let i = 0; i < 16; i++) {
      const x = -140 + i * 19 + rnd(i + 90) * 8
      const z = LEFT_Z - 20 - rnd(i + 70) * 18
      const h = 8 + rnd(i + 30) * 5
      k.cyl(0.2, 0.3, h * 0.5, bark, x, 2.4, z, { parent: left, seg: 6, cast: false })
      blob(x, 2.4 + h * 0.66, z, h * 0.3, 5, i + 40)
    }
    // семафор: бело-красная мачта с реем, на рее — чёрные шары; будка бакенщика
    const [sx, , sz] = SEM
    const y0 = 2.1
    const white = k.mat('#ece8e0', { rough: 0.7 })
    const red = k.mat('#c8321f', { rough: 0.7 })
    const black = k.mat('#1c1a18', { rough: 0.6 })
    k.cyl(0.09, 0.15, 11.5, white, sx, y0 - 0.5, sz, { parent: left, seg: 10 })
    for (const y of [3.2, 6.2, 9.2]) k.cyl(0.13, 0.14, 0.9, red, sx, y0 + y - 0.5, sz, { parent: left, seg: 10 })
    k.box(4.6, 0.14, 0.14, white, sx, y0 + 8.6, sz, { parent: left })
    for (const s of [-1, 1]) {
      rod(k, [sx + s * 1.9, y0 + 8.6, sz], [sx + s * 1.9, y0 + 7.6, sz], 0.012, black, left, 5)
      k.ball(0.34, black, sx + s * 1.9, y0 + 7.3, sz, { parent: left, seg: 10 })
    }
    for (const s of [-1, 1]) rod(k, [sx, y0 + 10.6, sz], [sx + s * 2.2, y0 + 8.7, sz], 0.02, black, left, 5)
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.7, 10), red)
    cone.position.set(sx, y0 + 11.3, sz)
    left.add(cone)
    k.box(2.4, 2.1, 2.0, white, sx + 3.4, y0 - 0.3, sz - 1.5, { parent: left })
    const hutRoof = new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.1, 4), red)
    hutRoof.rotation.y = Math.PI / 4
    hutRoof.position.set(sx + 3.4, y0 + 1.8 + 0.55, sz - 1.5)
    left.add(hutRoof)
    k.plane(0.6, 0.9, k.mat('#2a2622', { rough: 0.8 }), sx + 3.4, y0 + 0.75, sz - 0.48, { parent: left })
    // куст, где «учинили большой и громкий скандал»
    crown(k, leaf, BIRDS[0], 1.7, BIRDS[2], 1.3, { parent: left, seed: 777, n: 9, flat: 0.6, stretch: [1.5, 0.8, 1] })
    k.bake(left)
  }
  // птички: на кусту и над ним
  const perched = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2
    return bird(k, BIRDS[0] + Math.cos(a) * 0.9, 2.55 + (i % 3) * 0.12, BIRDS[2] + Math.sin(a) * 0.5 + 0.3, { turn: (i * 67) % 360, s: 1.6, color: i % 2 ? '#6a5040' : '#4a3a30' })
  })
  const flyM = k.mat('#3a3028', { rough: 0.9, side: THREE.DoubleSide })
  const flyers = Array.from({ length: 12 }, (_, i) => {
    const f = k.group(BIRDS[0], 3, BIRDS[2])
    const wing = (s: number) => {
      const g = k.group(0, 0, 0, { parent: f })
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.07), flyM)
      m.position.x = s * 0.08
      g.add(m)
      return g
    }
    k.ball(0.04, flyM, 0, 0, 0, { parent: f, scale: [0.8, 0.8, 1.5], seg: 6, cast: false })
    f.scale.setScalar(1.7)
    return { f, L: wing(1), R: wing(-1), ph: i * 1.7, r: 1.4 + (i % 4) * 0.5, h: 2.9 + (i % 3) * 0.7 }
  })

  // ── заря: «розовые бутоны» на востоке — облачка у горизонта, потом «вулканы» ──
  const budMap = softDisc('#ffffff', 'boat-bud')
  const buds = Array.from({ length: 11 }, (_, i) => {
    const a = Math.atan2(EAST[1], EAST[0]) + ((i - 5) / 5) * 0.32
    const R = 230 + (i % 3) * 15
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: budMap, transparent: true, opacity: 0.8, depthWrite: false, fog: false, color: new THREE.Color('#e0607a') }))
    s.position.set(Math.cos(a) * R, 14 + (i % 4) * 7 + Math.abs(i - 5) * 1.5, Math.sin(a) * R)
    const sz = 22 + (i % 3) * 9
    s.scale.set(sz * 1.3, sz, 1)
    s.userData.base = sz
    k.root.add(s)
    return s
  })
  const budTo = { color: new THREE.Color('#e0607a'), scale: 1, opacity: 0.8 }

  // ── руль с румпелем на корме ──
  const rudder = k.group(0, 0, 0, { parent: B.root })
  {
    const wood = k.mat('#6a5238', { rough: 0.85 })
    k.box(0.05, 0.9, 0.34, wood, -2.17, -0.5, 0, { parent: rudder })
    k.box(0.06, 0.3, 0.06, wood, -2.15, 0.36, 0, { parent: rudder })
    rod(k, [-2.14, 0.62, 0], [-1.78, 0.56, 0.26], 0.022, wood, rudder, 6)
    k.bake(rudder)
  }

  // ── путеводитель: раскрытая книжка на коленях у Остапа ──
  const book = k.group(0, 0.74 * sO, 0.34 * sO, { parent: ostap.root, rx: -22 })
  {
    const cover = k.mat('#7a2a22', { rough: 0.8 })
    for (const side of [-1, 1]) {
      const half = k.group(0, 0, 0, { parent: book, rz: side * 10 })
      k.box(0.13 * sO, 0.008, 0.19 * sO, cover, side * 0.067 * sO, -0.008, 0, { parent: half, cast: false })
      k.plane(0.122 * sO, 0.18 * sO, k.mat('#ffffff', { map: guideTex(side < 0 ? 'L' : 'R'), rough: 0.9 }), side * 0.064 * sO, 0.0025, 0, { parent: half, rx: -90 })
    }
  }
  book.visible = false

  // ── стул, вскрытый на «Скрябине», — в воде ──
  // стул лежит на воде, откинувшись на спинку: распоротое сиденье — у самой воды, передние ножки торчат
  const chairG = k.group(24, 0, -2.4)
  const tilt = k.group(0, 0, 0, { parent: chairG })
  const CH = gambsChair(k, 0, 0, 0, { ripped: true, parent: tilt })
  CH.group.position.set(0, -0.46, 0)
  CH.cushion.visible = false
  chairG.visible = false
  const foamMap = softDisc('#f2f6f6', 'boat-foam')
  const foam = Array.from({ length: 7 }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: foamMap, transparent: true, opacity: 0, depthWrite: false }))
    s.scale.set(0.3, 0.09, 1)
    k.root.add(s)
    return s
  })
  // «Вода свободно вливалась в его распоротое брюхо» — струйки через край сиденья
  const pour = Array.from({ length: 5 }, (_, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: foamMap, transparent: true, opacity: 0, depthWrite: false }))
    s.scale.set(0.12, 0.08, 1)
    s.position.set(Math.cos(i * 1.3) * 0.17, 0.47, Math.sin(i * 1.3) * 0.15)
    CH.group.add(s)
    return s
  })
  const chairPos = new THREE.Vector3(24, 0, -2.4)
  const chairTo = new THREE.Vector3(24, 0, -2.4)
  let chairSt = ''
  let chairSince = 0

  // ── пенсне: отражения берегов и блик золотой дужки ──
  const lt = lensTex()
  lt.repeat.set(0.5, 1)
  const lensM = new THREE.MeshBasicMaterial({ map: lt, transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })
  for (const side of [1, -1]) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.0122 * sI, 24), lensM)
    m.position.set(side * 0.034 * sI, 0.042 * sI, 0.117 * sI + 0.0018)
    ipp35.head.add(m)
  }
  let lensOn = false
  const glint = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTex(), transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))
  glint.position.set(0, 0.05 * sI, 0.128 * sI)
  glint.scale.setScalar(0.01)
  ipp35.head.add(glint)
  k.fx('glint', 1.8, (p) => {
    const q = Math.pow(Math.sin(Math.PI * p), 0.7)
    glint.material.opacity = q
    glint.scale.setScalar(0.04 + 0.5 * q)
    glint.material.rotation = p * 0.9
  })

  // ── видение: памятник над водой ──
  const grave = k.group(GRAVE[0], -7, GRAVE[2])
  {
    const granite = k.mat('#4a4646', { rough: 0.45 })
    const marble = k.mat('#ece8e0', { rough: 0.35 })
    const gold = k.mat('#d8b04a', { rough: 0.3, metal: 0.85 })
    k.box(2.8, 0.32, 2.0, granite, 0, 0, 0, { parent: grave })
    k.box(2.2, 0.32, 1.5, granite, 0, 0.32, 0, { parent: grave })
    k.box(1.6, 1.7, 1.0, marble, 0, 0.64, 0, { parent: grave })
    k.box(1.8, 0.16, 1.2, marble, 0, 2.34, 0, { parent: grave })
    k.plane(1.36, 1.27, k.mat('#ffffff', { map: epitaphTex(), rough: 0.4 }), 0, 1.49, 0.506, { parent: grave })
    const ob = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.42, 3.0, 4, 1), marble)
    ob.rotation.y = Math.PI / 4
    ob.position.set(0, 2.5 + 1.5, 0)
    ob.castShadow = true
    grave.add(ob)
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.4, 4), marble)
    tip.rotation.y = Math.PI / 4
    tip.position.set(0, 4.0 + 0.2, 0)
    grave.add(tip)
    // лавровый венок и золотая лира на обелиске
    const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 6, 24), k.mat('#4a6034', { rough: 0.7 }))
    wreath.position.set(0, 3.3, 0.3)
    grave.add(wreath)
    const lyre = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.012, 5, 16, Math.PI * 1.2), gold)
    lyre.rotation.z = Math.PI * 1.4
    lyre.position.set(0, 2.85, 0.33)
    grave.add(lyre)
    for (let i = 0; i < 4; i++) k.box(0.006, 0.18, 0.006, gold, -0.045 + i * 0.03, 2.76, 0.33, { parent: grave, cast: false })
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#fff4dc', 'boat-grave-halo'), transparent: true, opacity: 0.55, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))
    halo.position.set(0, 2.4, -0.8)
    halo.scale.set(7, 8, 1)
    grave.add(halo)
  }
  grave.visible = false
  let graveOn = false

  // ── подсветка лиц в лодке (утром солнце — за спиной Ипполита Матвеевича и сбоку от Остапа) ──
  const fills = [
    [3.4, 2.4, 2.6],
    [-4.4, 2.4, 2.2],
  ].map(([x, y, z]) => {
    const l = new THREE.PointLight(new THREE.Color('#ffe6d4'), 0, 9, 1.5)
    l.position.set(x, y, z)
    k.root.add(l)
    return l
  })

  // куст с птичками — против света; подсветить, чтобы птахи читались
  const birdLight = new THREE.PointLight(new THREE.Color('#ffe8d8'), 0, 14, 1.4)
  birdLight.position.set(BIRDS[0] + 1, 4, BIRDS[2] + 5)
  k.root.add(birdLight)
  fills.push(birdLight)

  // ── время суток: днём — Чебоксары и левый берег, ночью — васюкинский берег главы XXXIV ──
  const WATER: Record<string, string> = { dawn: '#4a3238', blaze: '#5a3024', sunrise: '#4a3a2c', morning: '#1e2428' }
  const BUD: Record<string, [string, number, number]> = {
    dawn: ['#e0607a', 1, 0.8],
    blaze: ['#f2401c', 1.6, 0.92],
    sunrise: ['#f4b070', 1.2, 0.55],
    morning: ['#ffffff', 1, 0.16],
  }
  k.timed.push((time) => {
    const day = time !== 'night'
    ext.mesh.visible = day
    town.root.visible = day
    left.visible = day
    rudder.visible = day
    for (const s of mist) s.visible = day
    for (const s of buds) s.visible = day
    for (const b of perched) b.root.visible = day
    for (const f of flyers) f.f.visible = day
    W.bank.visible = !day
    for (const l of fills) l.intensity = day ? 5 : 0
    for (const m of [W.water.mat, ext.mat]) {
      m.emissive.set(WATER[time] ?? '#000000')
      m.emissiveIntensity = 1
    }
    const b = BUD[time]
    if (b) {
      budTo.color.set(b[0])
      budTo.scale = b[1]
      budTo.opacity = b[2]
    }
    const mo = time === 'morning' ? 0.16 : time === 'sunrise' ? 0.32 : 0.5
    for (const s of mist) s.material.opacity = s.position.y < 1 ? mo * 0.6 : mo
  })

  let cold = false
  let scandal = false
  k.flagHooks.push((f: Flags) => {
    cold = f.cold === '1'
    scandal = f.birds === '1'
    lensOn = f.lens === '1'
    book.visible = f.ostap === 'read'
    const c = f.chair ?? ''
    if (c !== chairSt) {
      chairSt = c
      chairSince = clock
      chairG.visible = c !== ''
      if (c === 'ahead') {
        chairTo.set(9.5, 0, -2.0)
        chairPos.copy(chairTo)
      } else if (c === 'near') chairTo.set(3.5, 0, -1.9)
    }
    const g = f.grave === '1'
    if (g !== graveOn) {
      graveOn = g
      grave.visible = g
      if (g) grave.position.y = -7
    }
  })

  k.anim((t, dt) => {
    clock = t
    ext.tex.offset.x = W.water.tex.offset.x
    // облачка зари: цвет и размер — к нынешнему часу
    for (const s of buds) {
      s.material.color.lerp(budTo.color, Math.min(1, dt * 0.8))
      s.material.opacity += (budTo.opacity - s.material.opacity) * Math.min(1, dt * 0.8)
      const base = s.userData.base as number
      const sc = s.scale.y + (base * budTo.scale - s.scale.y) * Math.min(1, dt * 0.6)
      s.scale.set(sc * 1.3, sc, 1)
    }
    // туман чуть дышит
    mist.forEach((s, i) => (s.position.x += Math.sin(t * 0.1 + i) * 0.004))
    // птички: на кусту прыгают и «несут вздор»; в скандал — всё быстрее, взлетают
    perched.forEach((b, i) => birdIdle(b, t * (scandal ? 2.6 : 1), i * 1.3, scandal || i % 3 === 0))
    flyers.forEach((f, i) => {
      const sp = scandal ? 2.2 : 0.9
      const a = t * sp * (i % 2 ? 1 : -1) + f.ph
      const r = f.r * (scandal ? 1.3 : 0.8)
      f.f.position.set(BIRDS[0] + Math.cos(a) * r, f.h + Math.sin(t * 3 + i) * 0.3 * (scandal ? 1.6 : 0.6), BIRDS[2] + Math.sin(a) * r * 0.6)
      f.f.rotation.y = -a + (i % 2 ? Math.PI : 0)
      const flap = Math.sin(t * (scandal ? 30 : 18) + i) * 0.9
      f.L.rotation.z = flap
      f.R.rotation.z = -flap
      f.f.visible = (scandal || i % 3 === 0) && left.visible
    })
    // дрожь «от холодной ночи»
    if (cold) {
      ostap.v.lean = Math.sin(t * 47) * 0.9
      ipp35.v.lean = Math.sin(t * 43 + 1) * 1.1
    } else if (STERN35.has(st.os) || IPP35.has(st.ip)) ostap.v.lean = ipp35.v.lean = 0
    // Остап на корме: дремлет, тянется, говорит
    const since = t - st.osSince
    if (STERN35.has(st.os)) {
      ostap.life = st.os === 'doze' ? 0.35 : 1
      if (st.os === 'doze') ostap.v.headX = 30 + Math.sin(t * 0.6) * 4
      if (st.os === 'wake') {
        // «вытянулся, накреня лодку»: руки вверх, лодка кренится и выпрямляется
        const q = clamp01(since / 2.4)
        const roll = Math.sin(Math.PI * q) * 0.14
        B.root.rotation.x += roll
        ostap.v.armL0 = ostap.v.armR0 = 120 + 50 * Math.sin(Math.PI * Math.min(1, q * 1.2))
        if (q >= 1) ostap.v.armL0 = ostap.v.armR0 = 30
      }
      if (st.os === 'greet') {
        // зевает и декламирует
        ostap.v.headX = since < 1.6 ? -30 * Math.sin((Math.PI * since) / 1.6) : -6
        ostap.v.armR0 = 60 + Math.sin(t * 2.2) * 20
      }
      if (st.os === 'talk') {
        ostap.v.armR0 = 66 + Math.sin(t * 2.1) * 26
        ostap.v.armR2 = 64 + Math.sin(t * 1.6) * 22
        ostap.v.headY = Math.sin(t * 0.55) * 22
      }
      if (st.os === 'hail') ostap.v.armL1 = 24 + Math.sin(t * 7) * 14
    }
    // стул в воде: покачивается, вращается, погружается и выплывает
    if (chairG.visible) {
      if (chairSt === 'away') {
        const q = t - chairSince
        chairTo.set(3.5 + q * 0.24, 0, -1.9 - q * 0.03)
      } else if (chairSt === 'ahead') {
        // течение подносит лодку к стулу
        chairTo.x = Math.max(6.5, chairTo.x - dt * 0.1)
      }
      chairPos.lerp(chairTo, Math.min(1, dt * 0.55))
      // «погружался в воду, снова выплывал»: уходит под воду по сиденье, но не целиком
      const sink = Math.pow(Math.max(0, Math.sin(t * 0.42 + 1)), 4) * 0.11
      chairG.position.set(chairPos.x, 0.09 + Math.sin(t * 0.9) * 0.035 - sink, chairPos.z)
      chairG.rotation.y += dt * 0.24
      tilt.rotation.set(-0.85 + Math.sin(t * 0.7) * 0.1, 0, Math.cos(t * 0.55) * 0.12)
      foam.forEach((s, i) => {
        const a = (i / foam.length) * Math.PI * 2 + t * 0.3
        s.position.set(chairPos.x + Math.cos(a) * 0.36, 0.04, chairPos.z + Math.sin(a) * 0.3)
        s.material.opacity = 0.22 + Math.sin(t * 3 + i) * 0.1
      })
      const wet = clamp01((0.05 - chairG.position.y) / 0.12) * 0.6 + 0.3
      pour.forEach((s, i) => (s.material.opacity = wet * (0.45 + Math.sin(t * 9 + i * 2) * 0.25)))
    } else foam.forEach((s) => (s.material.opacity = 0))
    // пенсне: в стёклах попеременно — то один берег, то другой
    lensM.opacity += ((lensOn ? 0.9 : 0) - lensM.opacity) * Math.min(1, dt * 2)
    lt.offset.x = 0.25 + 0.25 * Math.sin(t * 0.9)
    // памятник поднимается из воды
    if (grave.visible) grave.position.y += (-0.05 - grave.position.y) * Math.min(1, dt * 0.9)

    // ── живые виды ──
    const head = (d: Doll, v: View3D, o: { w: number; h: number; yaw: number; pitch?: number; dy?: number }) => {
      d.head.getWorldPosition(tmp)
      v.at = [tmp.x, tmp.y - (o.dy ?? 0.25), tmp.z]
      v.w = o.w
      v.h = o.h
      v.yaw = o.yaw
      v.pitch = o.pitch ?? 8
    }
    if (STERN35.has(st.os)) head(ostap, views.ostap, { w: 1.9, h: 1.6, yaw: 62 })
    if (ipp35.root.visible) {
      head(ipp35, views.ipp, { w: 1.9, h: 1.6, yaw: -58 })
      head(ipp35, views.pince, { w: 0.5, h: 0.42, yaw: -82, pitch: 3, dy: 0.02 })
      head(ipp35, views.lens, { w: 0.3, h: 0.26, yaw: -86, pitch: 2, dy: -0.04 })
      head(ipp35, views.glint, { w: 1.8, h: 1.5, yaw: -122, pitch: 8, dy: 0.18 })
    }
    if (STERN35.has(st.os) || ipp35.root.visible) {
      ostap.head.getWorldPosition(tmp)
      const ox = tmp.x
      ipp35.head.getWorldPosition(tmp)
      views.pair35.at = [(ox + tmp.x) / 2, tmp.y - 0.35, tmp.z]
    }
    book.getWorldPosition(tmp)
    views.book.at = [tmp.x, tmp.y + 0.1, tmp.z]
    // метки предметов — на самих предметах (кукла качается вместе с лодкой)
    const put = (id: string, p: THREE.Vector3) => {
      const h = hots[id]
      if (h) h.splice(0, 3, p.x, p.y, p.z)
    }
    if (book.visible) put('book', tmp)
    if (ipp35.root.visible) put('pince', ipp35.head.localToWorld(tmp.set(0, 0.048 * sI, 0.13 * sI)))
    if (chairG.visible) put('chair', tmp.set(chairPos.x, chairG.position.y + 0.1, chairPos.z))
    if (chairG.visible) {
      const cx = chairPos.x
      const cz = chairPos.z
      views.chair.at = [cx, 0.35, cz]
      views.belly.at = [cx, chairG.position.y + 0.5, cz]
      views.chairboat.at = [(cx - 0.6) / 2, 0.7, (cz + 0) / 2]
      views.chairboat.w = Math.max(7, Math.abs(cx) + 4.5)
      views.chairboat.h = views.chairboat.w * 0.7
      views.chairfar.at = [(cx + 1.5) / 2, 0.6, cz / 2]
      views.chairfar.w = Math.max(7, cx + 3.5)
      views.chairfar.h = views.chairfar.w * 0.62
      views.caspian.at = [cx * 0.6, 0.8, cz * 0.6]
    }
  })
  void town
  void chebY
  void planks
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
  // глава XXXV, рассвет: «На востоке распускались розовые бутоны» — солнце ещё за горизонтом
  dawn: {
    sky: ['#56688c', '#d6a6ac', '#f6d4b6'],
    sun: { dir: [0.56, 0.16, -0.81], color: '#ffc4b4', power: 1.7 },
    hemi: { sky: '#e2ccd4', ground: '#4a4040', power: 1.35 },
    fog: { color: '#e6cec8', density: 0.0032 },
    exposure: 1.32,
    sat: 0.5,
    clouds: { color: '#ffccd4', opacity: 0.4 },
    ink: '#1a1412',
    paper: '#f4e2d0',
    vignette: 0.42,
  },
  // «Бутоны превратились в вулканы и принялись извергать лаву наилучших кондитерских красок»
  blaze: {
    sky: ['#5a5a80', '#e6889a', '#ffb27c'],
    sun: { dir: [0.56, 0.14, -0.81], color: '#ffa078', power: 2.0 },
    hemi: { sky: '#f0c4bc', ground: '#4a3a34', power: 1.35 },
    fog: { color: '#f0c4b0', density: 0.0032 },
    exposure: 1.3,
    sat: 0.62,
    clouds: { color: '#ff9a7a', opacity: 0.6 },
    ink: '#1c120e',
    paper: '#f6e0c8',
    vignette: 0.42,
  },
  // «Взошло солнце»: диск над левым берегом, золотой свет вдоль реки
  sunrise: {
    sky: ['#56709a', '#d4a28e', '#e2a882'],
    sun: { dir: [0.56, 0.2, -0.81], color: '#ffd6a8', power: 2.7 },
    hemi: { sky: '#ead8cc', ground: '#544a40', power: 1.3 },
    fog: { color: '#f2dcc6', density: 0.0028 },
    exposure: 1.24,
    sat: 0.5,
    disc: { pos: [138, 30, -196], r: 7.5, color: '#fff4d0', glow: 0.32 },
    clouds: { color: '#ffe8cc', opacity: 0.45 },
    ink: '#1a140e',
    paper: '#f4e4cc',
    vignette: 0.42,
  },
  // утро: солнце поднялось, река блестит
  morning: {
    sky: ['#86a2c0', '#d2d8d4', '#f2e6cc'],
    sun: { dir: [0.5, 0.42, -0.75], color: '#fff0d6', power: 3.0 },
    hemi: { sky: '#e4e4dc', ground: '#5a5042', power: 1.3 },
    fog: { color: '#e8e2d0', density: 0.0026 },
    exposure: 1.14,
    sat: 0.46,
    disc: { pos: [150, 90, -210], r: 6, color: '#fff6e0', glow: 0.5 },
    clouds: { color: '#ffffff', opacity: 0.4 },
    ink: '#1c160e',
    paper: '#f2e4c8',
    vignette: 0.4,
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
  // ── глава XXXV: утро у Чебоксар ──
  // лодка на виду Чебоксар; заря на востоке («бутоны», «сад», «вулканы»); солнце
  dawn: { at: [10, 5, 22], w: 40, h: 26, yaw: 212, pitch: 2 },
  east: { at: [12, 3.2, -14], w: 18, h: 14, yaw: -37, pitch: -3 },
  garden: { at: [70, 26, -100], w: 120, h: 72, yaw: -34, pitch: -4 },
  volcano: { at: [110, 28, -150], w: 120, h: 70, yaw: -36, pitch: -3 },
  sun: { at: [6, 3, -8], w: 20, h: 16, yaw: -36, pitch: 0 },
  // лодка: двое в ней; Остап тянется, «накреня лодку»
  pair35: { at: [-0.8, 0.95, 0], w: 3.0, h: 2.2, yaw: 14, pitch: 9 },
  stretch: { at: [-0.6, 0.9, 0], w: 4.8, h: 3.6, yaw: 16, pitch: 10 },
  // пенсне: лицо, стёкла, блик дужки (за плечом Остапа)
  pince: { at: [-0.35, 1.2, 0], w: 0.5, h: 0.42, yaw: -82, pitch: 3 },
  lens: { at: [-0.35, 1.24, 0], w: 0.3, h: 0.26, yaw: -86, pitch: 2 },
  glint: { at: [-0.3, 1.05, 0], w: 1.7, h: 1.4, yaw: -122, pitch: 7 },
  // берега: семафор, птички на левом; Чебоксары, купола, церкви, присутствие, пристань — на правом
  semaphore: { at: [SEM[0] + 1, 7, SEM[2]], w: 14, h: 14, yaw: -8, pitch: 2 },
  birds: { at: [BIRDS[0], 2.9, BIRDS[2]], w: 7, h: 5.2, yaw: 6, pitch: 3 },
  domes: { at: [46, 16, TOWN.z + 26], w: 56, h: 34, yaw: 192, pitch: -3 },
  town: { at: [60, 12, TOWN.z + 20], w: 90, h: 50, yaw: 196, pitch: 0 },
  churches: { at: [TOWN.x + 4, 16, TOWN.z + 24], w: 28, h: 22, yaw: 188, pitch: 2 },
  gov: { at: [TOWN.x + 22, 7, TOWN.z + 15], w: 22, h: 15, yaw: 206, pitch: 14 },
  pier: { at: [TOWN.x + CHEB_PIER.x, 3, TOWN.z + CHEB_PIER.z + 2], w: 30, h: 18, yaw: 198, pitch: 4 },
  // путеводитель, стул в воде, Каспийское море; видение-памятник
  book: { at: [-1.1, 0.95, 0], w: 0.9, h: 0.75, yaw: 70, pitch: 36 },
  chairfar: { at: [5, 0.6, -1.0], w: 11, h: 7, yaw: -104, pitch: 6 },
  chair: { at: [3.5, 0.3, -1.9], w: 2.6, h: 2.1, yaw: 28, pitch: 16 },
  chairboat: { at: [1.5, 0.7, -0.9], w: 8, h: 5.6, yaw: 32, pitch: 12 },
  belly: { at: [3.5, 0.2, -1.9], w: 1.0, h: 0.85, yaw: 24, pitch: 46 },
  caspian: { at: [6, 0.8, -1.2], w: 14, h: 9, yaw: -96, pitch: 4 },
  grave: { at: [GRAVE[0], 2.3, GRAVE[2]], w: 5.4, h: 5.6, yaw: 14, pitch: 3 },
}

export const boat3d: Scene3D = {
  id: 'boat',
  title: 'На Волге',
  fov: 30,
  shadow: { center: [-2, 0, -2], size: 16 },
  cast: [OSTAP_DANDY, IPPOLIT_REGROWN, IPPOLIT_RAGGED, ODNOGLAZY, V_STARIK, V_KOMSOMOLETS],
  defaultTime: 'night',
  times,
  liveViews: true,
  build(k) {
    const W = world(k)
    const crew = people(k, W, boat3d.views)
    dawn35(k, W, crew, boat3d.views, boat3d.hotspots)
    k.timed.push((time) => (W.water.path.visible = time === 'night'))
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(boat3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    oars: [0.2, 0.5, 1.8],
    bump: [-1.46, 1.3, -0.02],
    eye: [-22, 2.3, -4.2],
    // глава XXXV
    pince: [-0.33, 1.22, 0.0],
    book: [-1.1, 0.95, 0],
    chair: [3.5, 0.25, -1.9],
    domes: [TOWN.x + 4, 22, TOWN.z + 24],
    semaphore: [SEM[0], 9.5, SEM[2]],
    grave: [GRAVE[0], 1.5, GRAVE[2] + 0.52],
  },
}
