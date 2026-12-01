// Баку из письма отца Федора — в объёме (глава XXXII «Нечистая пара»).
// «писанное им в Баку, из меблированных комнат «Стоимость» жене своей в уездный город N»; «Город Баку очень большой.
// Здесь, говорят, добывается керосин, но туда нужно ехать на электрическом поезде, а у меня нет денег. Живописный город
// омывается Каспийским морем»; «Жара здесь страшная. На одной руке ношу пальто, на другой пиджак, — и то жарко»;
// «То и дело балуюсь чайком»; «Инородцев здесь множество. А особенно много здесь армяшек и персиян»; «Был я и на базаре,
// и видел я много тюрецких вещей и шалей. Захотел я тебе в подарок купить мусульманское покрывало, только денег не
// было»; «1) уронил пиджак брата твоего, булочника, в Каспийское море и 2) в меня на базаре плюнул одногорбый верблюд»;
// «пощекотал хворостинкой в ноздре»; «А пиджак ловили всем обществом, еле выловили, а он возьми и окажись весь в
// керосине»; «Инженер Брунс действительно работает в Азнефти»; «Относя письмо в почтовый ящик, у меня украли в номерах
// «Стоимость» пальто брата твоего, булочника».
//
// Устройство (зритель смотрит из +Z в −Z): улица вдоль X; на её дальней стороне — дом меблированных комнат
// «Стоимость» (x ≈ 0) с почтовым ящиком у двери, правее — базар (лавки под навесами, шали, медь, ковры, покрывало;
// верблюд с погонщиком), ещё правее — дом «Азнефти». Слева улица выходит к морю: каменный парапет, мостки, Каспий до
// горизонта, за бухтой — лес нефтяных вышек. Номер отца Федора — отдельно (x ≈ 120), в разрезе: железная кровать,
// столик у окна с письмом и стаканом чаю, крюк с пальто брата-булочника, из окна — плоские крыши и море.
//
// Время: day (жара) · Флаги:
//   room = 1 — номер «Стоимость» (виды room, letter, write, tea, window, hook)
//   fyodor = write (пишет за столиком) | tea (с чайком) | grief (у пустого крюка) — в номере; post (у почтового ящика) |
//            heat (на улице с пальто и пиджаком на руках) | bazaar | veil | camel (щекочет верблюда хворостинкой) |
//            drop (у парапета, роняет пиджак) | fish (смотрит, как ловят пиджак)
//   jacket = sea (пиджак плавает в керосиновых разводах) | fish (его тянут багром) | rope (сушится в номере)
//   coat = gone — пальто брата-булочника украдено: крюк пуст
// Эффекты: spit — верблюд плюёт. Говорящий — fyodor (вид следует за ним).
// Предметы: letter, tea, shawls, camel, jacket.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Pose } from '../../../src/stage3d/doll'
import { windowUnit, type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, speckle, stains, wallpaper } from '../../../src/stage3d/textures'
import { AMBAL, ARMYANIN, CHADRA, FYODOR_KEPI, FYODOR_SHIRT, LODOCHNIK, MALCHISHKA, PERS, POGONSHCHIK } from './cast/ch32'
import { basket } from './parts/luggage'
import { bentChairTpl, officeMats, stamp } from './parts/office'
import { rod, soft } from './parts/shapes'
import { brass } from './parts/parade'
import { fitText, inHand, SERIF } from './parts/town'
import { river } from './parts/volga'

const D2R = Math.PI / 180

// ───────────── размеры ─────────────

/** Улица: середина z = 0; дома на дальней стороне — фасадом к +Z по z = FACADE. */
const FACADE = -4.2
/** Парапет набережной (z) и где кончается улица слева (x). */
const QUAY_Z = -6.2
const QUAY_X = -13
/** Номер «Стоимость» — отдельная выгородка. */
const RM = { x: 120, y: 4.2, x0: -2.2, x1: 2.2, z0: -1.6, z1: 2.0, h: 3.0 }
const room = (x: number, y: number, z: number): V3 => [RM.x + x, RM.y + y, z]
/** Верблюд и мостки. */
const CAMEL: V3 = [27.6, 0, 1.2]
const JETTY = { x: -27, z0: QUAY_Z - 6, z1: QUAY_Z }

// ───────────── фактуры ─────────────

function limestone(key: string, base: string): THREE.CanvasTexture {
  return canvasTex(`baku-stone:${key}`, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    const rows = 10
    for (let r = 0; r < rows; r++) {
      const y = (r * h) / rows
      ctx.fillStyle = 'rgba(80,60,40,0.18)'
      ctx.fillRect(0, y, w, 2)
      let x = r % 2 ? -30 : 0
      while (x < w) {
        const bw = 60 + rnd() * 50
        ctx.fillRect(x, y, 2, h / rows)
        ctx.fillStyle = `rgba(${rnd() < 0.5 ? '255,240,210' : '120,90,60'},${0.04 + rnd() * 0.06})`
        ctx.fillRect(x + 2, y + 2, bw - 3, h / rows - 3)
        ctx.fillStyle = 'rgba(80,60,40,0.18)'
        x += bw
      }
    }
    stains(ctx, w, h, rnd, 14, 0.14, 0.3)
    speckle(ctx, w, h, rnd, 3000, 0.08)
  })
}

function signTexB(key: string, text: string, w: number, h: number, bg: string, fg: string): THREE.CanvasTexture {
  return canvasTex(`baku-sign:${key}`, w, h, (ctx, cw, ch, rnd) => {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, cw, ch)
    ctx.strokeStyle = fg
    ctx.lineWidth = Math.max(3, ch * 0.05)
    ctx.strokeRect(ch * 0.08, ch * 0.08, cw - ch * 0.16, ch - ch * 0.16)
    fitText(ctx, text, cw / 2, ch / 2 + 2, ch * 0.5, cw * 0.88, { font: SERIF, weight: 700, color: fg, ls: 0.08 })
    stains(ctx, cw, ch, rnd, 5, 0.15, 0.3)
  })
}

/** Шаль с турецким огурцом: пунцовое, шафранное, бирюзовое поле, кайма, бахрома. */
function shawlTex(n: number): THREE.CanvasTexture {
  const fields = ['#b8281c', '#d89a30', '#2e6a78', '#6a2a52', '#e8dcc0']
  return canvasTex(`baku-shawl:${n}`, 128, 192, (ctx, w, h, rnd) => {
    ctx.fillStyle = fields[n % fields.length]
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(250,236,200,0.8)'
    ctx.lineWidth = 4
    ctx.strokeRect(8, 8, w - 16, h - 24)
    for (let i = 0; i < 9; i++) {
      const x = 22 + (i % 3) * 42
      const y = 30 + Math.floor(i / 3) * 52
      ctx.fillStyle = i % 2 ? 'rgba(30,20,16,0.6)' : 'rgba(250,230,180,0.7)'
      ctx.beginPath()
      ctx.ellipse(x, y, 9, 16, 0.6, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(x + 6, y - 14, 5, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = 'rgba(240,226,190,0.9)'
    for (let x = 4; x < w; x += 6) ctx.fillRect(x, h - 14, 2, 14)
    stains(ctx, w, h, rnd, 3, 0.1, 0.2)
  })
}

/** Ковёр: красное поле, медальон, каймы. */
function rugTex(): THREE.CanvasTexture {
  return canvasTex('baku-rug', 192, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a2a1e'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = i % 2 ? '#e0c890' : '#2a3a5a'
      ctx.lineWidth = 6
      ctx.strokeRect(8 + i * 9, 8 + i * 9, w - 16 - i * 18, h - 16 - i * 18)
    }
    ctx.fillStyle = '#2a3a5a'
    ctx.beginPath()
    ctx.moveTo(w / 2, 60)
    ctx.lineTo(w - 50, h / 2)
    ctx.lineTo(w / 2, h - 60)
    ctx.lineTo(50, h / 2)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#e0c890'
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, 16, 0, Math.PI * 2)
    ctx.fill()
    speckle(ctx, w, h, rnd, 1500, 0.1)
  })
}

/** Керосиновая плёнка на воде: радужные разводы. */
function oilTex(): THREE.CanvasTexture {
  return canvasTex('baku-oil', 256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    const cols = ['#c8321f', '#e0b23a', '#5e9a4e', '#3e6aa8', '#8a4a92']
    for (let i = 0; i < 26; i++) {
      const r = 120 - i * 4.4
      ctx.strokeStyle = cols[i % cols.length]
      ctx.globalAlpha = 0.18 * (1 - i / 26)
      ctx.lineWidth = 5
      ctx.beginPath()
      ctx.ellipse(w / 2 + Math.sin(i) * 6, h / 2 + Math.cos(i * 1.3) * 5, r, r * 0.8, i * 0.2, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.globalAlpha = 1
  })
}

/** Почерк письма: строки на листе. */
function letterTex(): THREE.CanvasTexture {
  return canvasTex('baku-letter', 256, 360, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe8d6'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#2a2a40'
    ctx.font = "italic 600 19px 'Old Standard TT', Georgia, serif"
    ctx.fillText('Дорогая и бесценная', 26, 42)
    ctx.fillText('моя Катя!', 60, 66)
    ctx.strokeStyle = 'rgba(40,40,64,0.7)'
    ctx.lineWidth = 1.4
    for (let y = 96; y < h - 20; y += 17) {
      ctx.beginPath()
      let x = 18 + (y === 96 ? 26 : 0)
      ctx.moveTo(x, y)
      while (x < w - 18 - rnd() * 30) {
        x += 3 + rnd() * 5
        ctx.lineTo(x, y + (rnd() - 0.5) * 3)
      }
      ctx.stroke()
    }
    stains(ctx, w, h, rnd, 4, 0.1, 0.2)
  })
}

// ───────────── декорация ─────────────

/** Нефтяная вышка: деревянная пирамида с полатями — копиями вдали. */
function derrickGeo(): THREE.BufferGeometry {
  const g = new THREE.ConeGeometry(2.6, 22, 4, 1, true)
  g.rotateY(Math.PI / 4)
  g.translate(0, 11, 0)
  return g
}

function city(k: Kit): { postbox: THREE.Group } {
  const g = k.group()
  // земля улицы и набережной, море
  const dust = k.tex(plaster('#c8b48c', { worn: 0.5, key: 'baku-dust' }), [6, 6], { rough: 1 })
  k.box(220, 0.5, 60, dust, 40, -0.5, 24, { parent: g })
  k.box(233, 0.5, 84, dust, 103.5, -0.5, QUAY_Z - 42, { parent: g })
  // набережная слева: парапет, ступени; дальше — вода
  const stone = k.tex(limestone('quay', '#c8b896'), [4, 4], { rough: 0.95 })
  k.box(-QUAY_X + 60, 1.9, 0.6, stone, QUAY_X - (-QUAY_X + 60) / 2, -1.9, QUAY_Z - 0.3, { parent: g })
  k.box(-QUAY_X + 60, 0.5, 0.5, stone, QUAY_X - (-QUAY_X + 60) / 2, 0, QUAY_Z - 0.25, { parent: g })
  // стенка города вдоль моря (справа от набережной улица продолжается кварталами)
  k.box(1.0, 1.9, 84, stone, QUAY_X + 0.5, -1.9, QUAY_Z - 42, { parent: g })
  // мостки к воде
  const jw = k.tex(planks('#8a7458', { dir: 'h', n: 6, worn: 0.9, key: 'baku-jetty' }), [2, 2], { rough: 0.9 })
  k.box(2.0, 0.1, JETTY.z1 - JETTY.z0, jw, JETTY.x, -0.7, (JETTY.z0 + JETTY.z1) / 2, { parent: g })
  for (const z of [JETTY.z0 + 0.4, (JETTY.z0 + JETTY.z1) / 2]) for (const s of [-1, 1]) k.cyl(0.08, 0.08, 2.2, k.mat('#3a2e24', { rough: 1 }), JETTY.x + s * 0.9, -2.7, z, { parent: g, seg: 6 })

  // ── дом меблированных комнат «Стоимость» ──
  const wallM = k.tex(limestone('stoim', '#d8c8a4'), [3, 3], { rough: 0.95 })
  const H = 8.4
  const hx0 = -7
  const hw = 14
  k.box(hw, H, 9, wallM, hx0 + hw / 2, 0, FACADE - 4.5, { parent: g })
  // плоская кровля с парапетом
  k.box(hw + 0.4, 0.4, 9.4, k.mat('#a89878', { rough: 1 }), hx0 + hw / 2, H, FACADE - 4.5, { parent: g })
  const frame = k.mat('#ece4d0', { rough: 0.8 })
  const glass = k.mat('#2c3a40', { rough: 0.25, metal: 0.3 })
  for (const wx of [-5.8, -3.4, 2.4, 4.8]) windowUnit(k, 1.0, 1.6, wx, 1.2, FACADE + 0.002, { parent: g, frame, glass, cols: 2, rows: 3 })
  for (const wx of [-5.8, -3.4, 2.4, 4.8]) windowUnit(k, 1.0, 1.7, wx, 5.2, FACADE + 0.002, { parent: g, frame, glass, cols: 2, rows: 3 })
  // закрытый деревянный балкон-шушабенд посредине второго этажа
  const bal = k.group(0, 4.6, FACADE + 0.6, { parent: g })
  const balW = k.tex(planks('#7a5a3a', { dir: 'v', n: 12, worn: 0.8, key: 'baku-bal' }), [2, 2], { rough: 0.8 })
  k.box(3.6, 0.9, 1.2, balW, 0, 0, 0, { parent: bal })
  k.box(3.8, 0.12, 1.4, balW, 0, 2.5, 0, { parent: bal })
  for (let i = 0; i < 5; i++) k.box(0.08, 1.6, 0.08, balW, -1.75 + i * 0.875, 0.9, 0.56, { parent: bal })
  k.plane(3.5, 1.5, k.mat('#2c3a40', { rough: 0.25, metal: 0.3, transparent: true, opacity: 0.6 }), 0, 1.7, 0.5, { parent: bal })
  for (const s of [-1, 1]) rod(k, [s * 1.6, 0, 0.5], [s * 1.6, -0.9, -0.55], 0.05, balW, bal, 5)
  // дверь и вывеска
  k.box(1.4, 2.5, 0.12, k.mat('#5a3e28', { rough: 0.7 }), 0, 0, FACADE + 0.02, { parent: g })
  k.box(1.6, 0.12, 0.16, frame, 0, 2.5, FACADE + 0.04, { parent: g })
  const sg = k.group(0, 3.45, FACADE + 0.06, { parent: g })
  k.box(5.8, 0.82, 0.06, k.mat('#2a2018', { rough: 0.85 }), 0, -0.41, -0.03, { parent: sg })
  k.plane(5.6, 0.72, k.mat('#ffffff', { map: signTexB('stoim', 'МЕБЛИРОВАННЫЕ КОМНАТЫ «СТОИМОСТЬ»', 1024, 132, '#efe6d0', '#1c1915'), rough: 0.75 }), 0, 0, 0.006, { parent: sg })
  // почтовый ящик у двери
  const postbox = k.group(1.55, 1.25, FACADE + 0.02, { parent: g })
  k.box(0.42, 0.56, 0.2, k.mat('#3a4a6a', { rough: 0.5, metal: 0.3 }), 0, 0, 0.1, { parent: postbox })
  k.box(0.46, 0.06, 0.24, k.mat('#2a3550', { rough: 0.5, metal: 0.3 }), 0, 0.56, 0.1, { parent: postbox })
  k.box(0.22, 0.025, 0.01, k.mat('#141414'), 0, 0.42, 0.205, { parent: postbox, cast: false })
  k.ball(0.04, brass(k), 0, 0.22, 0.21, { parent: postbox, seg: 8, cast: false })

  // ── базар: лавки под навесами ──
  const awnings = ['#c8321f', '#d8c8a0', '#3e5a6a', '#b8881a']
  const pole = k.mat('#5a4430', { rough: 0.9 })
  const counterM = k.mat('#6a5038', { rough: 0.85 })
  const stall = (x: number, z: number, ry: number, n: number) => {
    const s = k.group(x, 0, z, { parent: g, ry })
    k.box(3.2, 0.85, 1.0, counterM, 0, 0, 0, { parent: s })
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.08, 2.5, 0.08, pole, sx * 1.6, 0, sz * 0.9 - 0.4, { parent: s })
    const aw = k.box(3.6, 0.04, 2.4, k.mat(awnings[n % awnings.length], { rough: 0.9 }), 0, 0, 0, { parent: s })
    aw.position.set(0, 2.55, -0.3)
    aw.rotation.x = 0.16
    return s
  }
  const s1 = stall(15, -2.6, 0, 0)
  const s2 = stall(19.5, -2.6, 0, 1)
  const s3 = stall(24, -2.6, 0, 2)
  stall(17, 3.2, 180, 3)
  stall(23, 3.2, 180, 0)
  // шали на шесте над прилавком
  for (let i = 0; i < 5; i++) k.plane(0.7, 1.05, k.mat('#ffffff', { map: shawlTex(i), rough: 0.9, side: THREE.DoubleSide }), -1.3 + i * 0.65, 1.75, -0.5, { parent: s1, rz: (i - 2) * 2 })
  rod(k, [-1.6, 2.32, -0.5], [1.6, 2.32, -0.5], 0.02, pole, s1, 5)
  // медь: кувшины и подносы
  for (let i = 0; i < 6; i++) k.lathe([[0.05, 0], [0.12, 0.05], [0.13, 0.18], [0.07, 0.3], [0.05, 0.38], [0.07, 0.42]], brass(k), -1.2 + i * 0.48, 0.85, 0.1, { parent: s2 })
  for (let i = 0; i < 3; i++) k.cyl(0.3, 0.3, 0.02, brass(k), -0.9 + i * 0.9, 1.6, -0.75, { parent: s2, rx: 80, seg: 20, cast: false })
  // ковры и «мусульманское покрывало» — чёрное шёлковое, с каймой
  k.plane(1.2, 1.6, k.mat('#ffffff', { map: rugTex(), rough: 0.95, side: THREE.DoubleSide }), -0.9, 1.65, -0.72, { parent: s3 })
  const veil = k.plane(1.0, 1.9, k.mat('#1e1c26', { rough: 0.35, side: THREE.DoubleSide }), 0.75, 1.5, -0.6, { parent: s3, rz: -2 })
  veil.castShadow = true
  k.box(1.0, 0.05, 0.012, k.mat('#c9a24a', { rough: 0.3, metal: 0.7 }), 0.75, 0.6, -0.59, { parent: s3, cast: false })
  rod(k, [-1.6, 2.4, -0.62], [1.6, 2.4, -0.62], 0.02, pole, s3, 5)
  // лавки базара за улицей — фасады
  const shopM = k.tex(limestone('shops', '#cdbd98'), [3, 3], { rough: 0.95 })
  k.box(16, 5.6, 6, shopM, 19.5, 0, FACADE - 3.0, { parent: g })

  // ── «Азнефть» ──
  const az = k.group(40, 0, FACADE - 5, { parent: g })
  k.box(13, 11, 10, k.tex(limestone('azneft', '#d4c4a0'), [3, 3], { rough: 0.95 }), 0, 0, 0, { parent: az })
  for (let i = 0; i < 4; i++) k.cyl(0.32, 0.36, 7.4, k.mat('#e0d4b8', { rough: 0.9 }), -4.5 + i * 3, 0.6, 5.3, { parent: az, seg: 12 })
  k.box(13, 0.6, 1.6, k.mat('#cbbb96', { rough: 0.9 }), 0, 0, 5.4, { parent: az })
  k.box(13.4, 1.6, 1.6, k.mat('#cbbb96', { rough: 0.9 }), 0, 8.0, 5.4, { parent: az })
  k.plane(6.0, 1.1, k.mat('#ffffff', { map: signTexB('azneft', 'АЗНЕФТЬ', 768, 140, '#efe6d0', '#1c1915'), rough: 0.75 }), 0, 8.8, 6.21, { parent: az })
  for (let i = 0; i < 4; i++) windowUnit(k, 1.1, 1.9, -5.2 + i * 3, 2.0, 5.001, { parent: az, frame, glass, cols: 2, rows: 3 })

  // ── за бухтой: нефтяные вышки; по берегу — плоские крыши города, минарет ──
  const derr = new THREE.InstancedMesh(derrickGeo(), k.mat('#241c16', { rough: 1, side: THREE.DoubleSide }), 60)
  const m4 = new THREE.Matrix4()
  for (let i = 0; i < 60; i++) {
    const x = -220 + (i % 15) * 11 + Math.sin(i * 1.7) * 4
    const z = -230 - Math.floor(i / 15) * 14 + Math.cos(i * 2.3) * 4
    m4.compose(new THREE.Vector3(x, 2, z), new THREE.Quaternion(), new THREE.Vector3(1, 0.85 + ((i * 7) % 5) * 0.06, 1))
    derr.setMatrixAt(i, m4)
  }
  derr.instanceMatrix.needsUpdate = true
  derr.computeBoundingSphere()
  derr.castShadow = false
  g.add(derr)
  k.box(260, 2.2, 80, k.mat('#8a7e64', { rough: 1 }), -150, 0, -260, { parent: g })
  const roofs = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), k.mat('#cdbf9c', { rough: 1 }), 80)
  for (let i = 0; i < 80; i++) {
    const x = 70 + (i % 16) * 9 + Math.sin(i) * 2
    const z = -40 - Math.floor(i / 16) * 10
    m4.compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion(), new THREE.Vector3(7 + (i % 3), 2.6 + (i % 3) * 0.7, 7))
    roofs.setMatrixAt(i, m4)
  }
  roofs.instanceMatrix.needsUpdate = true
  roofs.computeBoundingSphere()
  g.add(roofs)
  const mina = k.group(108, 3.5, -62, { parent: g })
  k.cyl(0.9, 1.1, 14, k.mat('#d8c8a4', { rough: 0.9 }), 0, 0, 0, { parent: mina, seg: 12 })
  k.cyl(1.4, 1.4, 0.5, k.mat('#c8b894', { rough: 0.9 }), 0, 12, 0, { parent: mina, seg: 12 })
  k.cyl(0.0, 0.95, 2.2, k.mat('#7a8a8a', { rough: 0.5, metal: 0.3 }), 0, 14, 0, { parent: mina, seg: 12 })
  k.bake(g)
  return { postbox }
}

/** Номер «Стоимость»: выгородка в разрезе (передней стены нет), окно на море. */
function roomStudio(k: Kit): { coat: THREE.Group; jacketRope: THREE.Group; letter: THREE.Mesh } {
  const g = k.group(RM.x, RM.y, 0)
  const wp = k.tex(wallpaper('#c8b48c', '#b8a278', '#8a6a4a'), [1.2, 1.2], { rough: 0.95 })
  const floor = k.tex(planks('#7a6048', { dir: 'h', n: 8, worn: 0.9, key: 'baku-floor' }), [2, 2], { rough: 0.9 })
  const t = 0.12
  // пол, стены, потолок
  k.box(RM.x1 - RM.x0, t, RM.z1 - RM.z0, floor, 0, -t, (RM.z0 + RM.z1) / 2, { parent: g })
  // задняя стена с окном (проём 1,2 × 1,5 посередине)
  const back = new THREE.Shape([new THREE.Vector2(RM.x0, 0), new THREE.Vector2(RM.x1, 0), new THREE.Vector2(RM.x1, RM.h), new THREE.Vector2(RM.x0, RM.h)])
  back.holes.push(new THREE.Path([new THREE.Vector2(-0.6, 0.85), new THREE.Vector2(0.6, 0.85), new THREE.Vector2(0.6, 2.35), new THREE.Vector2(-0.6, 2.35)]))
  const bg = new THREE.ExtrudeGeometry(back, { depth: t, bevelEnabled: false })
  bg.translate(0, 0, -t)
  const bm = new THREE.Mesh(bg, wp)
  bm.position.z = RM.z0
  bm.castShadow = bm.receiveShadow = true
  g.add(bm)
  k.box(t, RM.h, RM.z1 - RM.z0, wp, RM.x0 - t / 2, 0, (RM.z0 + RM.z1) / 2, { parent: g })
  k.box(t, RM.h, RM.z1 - RM.z0, wp, RM.x1 + t / 2, 0, (RM.z0 + RM.z1) / 2, { parent: g })
  k.box(RM.x1 - RM.x0 + 0.2, t, RM.z1 - RM.z0, k.mat('#e8e0cc', { rough: 0.9 }), 0, RM.h, (RM.z0 + RM.z1) / 2, { parent: g })
  // наружная стена дома вокруг выгородки (снаружи из окна не провал)
  // окно: рама с переплётом, подоконник
  windowUnit(k, 1.2, 1.5, -0.6, 0.85, RM.z0 + 0.01, { parent: g, frame: k.mat('#ece4d0', { rough: 0.8 }), glass: null, cols: 2, rows: 2 })
  // железная кровать у левой стены
  const iron = k.mat('#2a2a2c', { rough: 0.5, metal: 0.5 })
  const bed = k.group(RM.x0 + 0.5, 0, 0.3, { parent: g })
  k.box(0.9, 0.06, 1.9, iron, 0, 0.42, 0, { parent: bed })
  soft(k, 0.86, 0.12, 1.86, 0.04, k.mat('#c8c0aa', { rough: 0.95 }), 0, 0.48, 0, bed)
  soft(k, 0.6, 0.12, 0.35, 0.05, k.mat('#efe8d8', { rough: 0.95 }), 0, 0.6, -0.72, bed)
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) rod(k, [sx * 0.43, 0, sz * 0.93], [sx * 0.43, sz < 0 ? 1.0 : 0.75, sz * 0.93], 0.02, iron, bed, 5)
    rod(k, [-0.43, sz < 0 ? 1.0 : 0.75, sz * 0.93], [0.43, sz < 0 ? 1.0 : 0.75, sz * 0.93], 0.02, iron, bed, 5)
  }
  basket(k, bed, 1, false).position.set(0.05, 0.0, 0.3)
  // столик у правой стены (окно — по левую руку), венский стул, письмо, чернильница, стакан чаю с чайником
  const tbl = k.mat('#6a4a30', { rough: 0.7 })
  const TX = RM.x1 - 0.36
  const TZ = -0.5
  k.box(0.6, 0.04, 1.0, tbl, TX, 0.72, TZ, { parent: g })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.04, 0.72, 0.04, tbl, TX + sx * 0.26, 0, TZ + sz * 0.45, { parent: g })
  stamp(k, 'baku-bent', bentChairTpl(officeMats(k)), [{ x: RM.x + TX - 0.62, z: TZ, y: RM.y, turn: 90 }], k.root)
  const letter = k.plane(0.21, 0.3, k.mat('#ffffff', { map: letterTex(), rough: 0.9 }), TX - 0.06, 0.761, TZ, { parent: g, rx: -90, rz: 96 })
  k.cyl(0.03, 0.035, 0.05, k.mat('#1c1a20', { rough: 0.2, metal: 0.3 }), TX + 0.16, 0.76, TZ - 0.36, { parent: g, seg: 10 })
  rod(k, [TX + 0.16, 0.8, TZ - 0.36], [TX + 0.1, 0.95, TZ - 0.3], 0.004, k.mat('#2a2018'), g, 4)
  k.cyl(0.032, 0.028, 0.1, k.mat('#c8a878', { rough: 0.05, transparent: true, opacity: 0.75 }), TX + 0.12, 0.76, TZ + 0.36, { parent: g, seg: 10, cast: false })
  k.cyl(0.036, 0.032, 0.06, k.mat('#b8b0a0', { rough: 0.3, metal: 0.8 }), TX + 0.12, 0.76, TZ + 0.36, { parent: g, seg: 10, cast: false })
  k.lathe([[0.001, 0], [0.07, 0], [0.09, 0.05], [0.08, 0.1], [0.04, 0.13], [0.001, 0.14]], k.mat('#efe8dc', { rough: 0.3 }), TX + 0.1, 0.76, TZ + 0.2, { parent: g })
  k.box(0.12, 0.01, 0.12, k.mat('#efe8dc', { rough: 0.3 }), TX - 0.1, 0.76, TZ + 0.34, { parent: g, cast: false })
  // рукомойник
  k.box(0.5, 0.8, 0.4, tbl, RM.x1 - 0.3, 0, 1.45, { parent: g })
  k.cyl(0.16, 0.12, 0.1, k.mat('#f0ece2', { rough: 0.3 }), RM.x1 - 0.3, 0.8, 1.45, { parent: g, seg: 14 })
  // крюк на задней стене с пальто брата-булочника («с барашковым воротником»)
  k.box(0.04, 0.04, 0.1, iron, -1.55, 1.95, RM.z0 + 0.05, { parent: g })
  const coat = k.group(-1.55, 1.95, RM.z0 + 0.12, { parent: g })
  soft(k, 0.55, 1.05, 0.14, 0.05, k.mat('#4b4036', { rough: 0.9 }), 0, -1.08, 0.02, coat)
  soft(k, 0.4, 0.14, 0.16, 0.05, k.mat('#2a2420', { rough: 1 }), 0, -0.16, 0.03, coat)
  // верёвка у окна — сушится пиджак в керосиновых разводах
  const jacketRope = k.group(0, 0, 0, { parent: g })
  rod(k, [-1.9, 2.45, RM.z0 + 0.25], [-0.75, 2.5, RM.z0 + 0.25], 0.006, k.mat('#d8ccb0', { rough: 0.9 }), jacketRope, 4)
  const jk = k.group(-1.3, 2.47, RM.z0 + 0.25, { parent: jacketRope })
  soft(k, 0.62, 0.8, 0.06, 0.04, k.mat('#6a6a6e', { rough: 0.5 }), 0, -0.82, 0, jk)
  k.plane(0.5, 0.6, k.mat('#ffffff', { map: oilTex(), transparent: true, rough: 0.3, metal: 0.4 }), 0, -0.45, 0.035, { parent: jk })
  k.bake(bed)
  return { coat, jacketRope, letter }
}

/** Одногорбый верблюд — из простых тел, как деревянная игрушка: туловище, горб, шея, голова, ноги, хвост. */
function camel(k: Kit): { root: THREE.Group; neck: THREE.Group; head: THREE.Group; jaw: THREE.Mesh; mouth: THREE.Object3D } {
  const root = k.group(CAMEL[0], 0, CAMEL[2], { ry: -90 })
  const fur = k.mat('#b8925e', { rough: 0.95 })
  const dark = k.mat('#7a5a3a', { rough: 0.95 })
  // туловище и горб
  k.ball(1, fur, 0, 1.62, 0, { parent: root, scale: [0.36, 0.42, 0.95], seg: 18 })
  k.ball(1, fur, 0, 2.0, -0.1, { parent: root, scale: [0.3, 0.44, 0.46], seg: 16 })
  // ноги — тонкие, с мозолистыми коленями
  for (const [x, z] of [
    [-0.2, 0.6],
    [0.2, 0.6],
    [-0.2, -0.66],
    [0.2, -0.66],
  ]) {
    rod(k, [x, 1.4, z], [x, 0.74, z + 0.04], 0.07, fur, root, 7)
    k.ball(0.085, dark, x, 0.74, z + 0.04, { parent: root, seg: 8 })
    rod(k, [x, 0.74, z + 0.04], [x, 0.05, z], 0.05, fur, root, 7)
    k.ball(1, dark, x, 0.04, z + 0.05, { parent: root, scale: [0.11, 0.045, 0.14], seg: 8 })
  }
  // хвост
  rod(k, [0, 1.75, -0.92], [0, 1.15, -1.02], 0.025, dark, root, 5)
  // шея: дугой вперёд-вниз и вверх (группа — чтобы кивать)
  const neck = k.group(0, 1.72, 0.78, { parent: root })
  rod(k, [0, 0, 0], [0, -0.24, 0.46], 0.15, fur, neck, 8)
  rod(k, [0, -0.24, 0.46], [0, 0.36, 0.78], 0.12, fur, neck, 8)
  const head = k.group(0, 0.4, 0.82, { parent: neck })
  k.ball(1, fur, 0, 0.06, 0.16, { parent: head, scale: [0.12, 0.13, 0.28], seg: 12 })
  const jaw = k.ball(1, dark, 0, -0.04, 0.32, { parent: head, scale: [0.1, 0.06, 0.18], seg: 10 })
  for (const s of [-1, 1]) {
    k.ball(0.04, dark, s * 0.07, 0.24, 0.02, { parent: head, seg: 6 })
    k.ball(0.022, k.mat('#1a1410', { rough: 0.3 }), s * 0.11, 0.14, 0.2, { parent: head, seg: 6, cast: false })
  }
  // недоуздок с медными бляшками и красной кистью
  const halter = k.mat('#5a2a1e', { rough: 0.8 })
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.012, 5, 16), halter)
  band.position.set(0, 0.06, 0.32)
  band.rotation.y = Math.PI / 2
  head.add(band)
  for (let i = 0; i < 3; i++) k.ball(0.018, brass(k), 0.14, 0.02 + i * 0.05, 0.3, { parent: head, seg: 6, cast: false })
  k.cyl(0.0, 0.05, 0.14, k.mat('#c8321f', { rough: 0.8 }), 0, -0.25, 0.2, { parent: head, seg: 8 })
  const mouth = k.group(0, -0.02, 0.48, { parent: head })
  return { root, neck, head, jaw, mouth }
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 0, lean: 0, twist: 0, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] }

function people(k: Kit, views: Record<string, View3D>, C: ReturnType<typeof camel>, R: ReturnType<typeof roomStudio>): void {
  const fyIn = doll(k, FYODOR_SHIRT, 0, 0, STAND)
  const fyOut = doll(k, FYODOR_KEPI, 0, 0, STAND)
  k.talker('fyodor', fyIn)
  k.talker('fyodor', fyOut)
  fyIn.root.visible = fyOut.root.visible = false
  // пальто и пиджак брата-булочника — на руках
  const coatArm = k.group(0.2, 0, 0.26, { parent: fyOut.torso })
  soft(k, 0.24, 0.78, 0.1, 0.04, k.mat('#4b4036', { rough: 0.9 }), 0, -0.82, 0, coatArm)
  soft(k, 0.26, 0.09, 0.14, 0.04, k.mat('#2a2420', { rough: 1 }), 0, -0.08, 0.0, coatArm)
  const jacketArm = k.group(-0.2, 0, 0.26, { parent: fyOut.torso })
  soft(k, 0.22, 0.66, 0.08, 0.04, k.mat('#6a6a6e', { rough: 0.6 }), 0, -0.7, 0, jacketArm)
  // хворостинка
  const twig = inHand(k, fyOut, 'R', 0, -0.04, 0.05, [-50, 0, 0])
  rod(k, [0, 0, 0], [0, -0.05, 0.6], 0.006, k.mat('#5a4a32', { rough: 0.9 }), twig, 4)
  // перо в руке у пишущего, стакан у пьющего чай
  const pen = inHand(k, fyIn, 'R', 0, -0.04, 0.04, [-40, 0, 0])
  rod(k, [0, 0, 0], [0, 0.02, 0.13], 0.004, k.mat('#2a2018'), pen, 4)
  const cup = inHand(k, fyIn, 'R', 0, -0.06, 0.05)
  k.cyl(0.032, 0.028, 0.1, k.mat('#c8a878', { rough: 0.05, transparent: true, opacity: 0.75 }), 0, -0.05, 0, { parent: cup, seg: 10, cast: false })
  k.cyl(0.036, 0.032, 0.06, k.mat('#b8b0a0', { rough: 0.3, metal: 0.8 }), 0, -0.05, 0, { parent: cup, seg: 10, cast: false })
  // письмо в руке у почтового ящика
  const env = inHand(k, fyOut, 'R', 0, -0.05, 0.06, [-70, 0, 0])
  k.box(0.18, 0.004, 0.11, k.mat('#efe6d0', { rough: 0.9 }), 0, 0, 0.05, { parent: env, cast: false })

  // бакинцы
  const pers = doll(k, PERS, 15.0, -1.85, { ...STAND, turn: 10, armL: ARMS.front, armR: ARMS.front })
  const arm = doll(k, ARMYANIN, 19.6, -1.85, { ...STAND, turn: -10, armR: [50, -10, 60, -20], armL: ARMS.back })
  const chadra = doll(k, CHADRA, 22.2, 1.0, { ...STAND, turn: -100 })
  const pog = doll(k, POGONSHCHIK, CAMEL[0] + 1.6, CAMEL[2] + 0.8, { ...STAND, turn: -110, armR: [40, -10, 40, 0] })
  const ambal = doll(k, AMBAL, 8, 1.2, { ...STAND, turn: 90, bow: 24, armL: [60, 20, 80, -20], armR: [60, -20, 80, -20] })
  k.box(0.5, 0.42, 0.34, k.mat('#5a4030', { rough: 0.7 }), 0, 0.1, -0.2, { parent: ambal.torso })
  const boy = doll(k, MALCHISHKA, 11, 2.2, { ...STAND, turn: -40 })
  const boat = doll(k, LODOCHNIK, JETTY.x + 0.4, JETTY.z0 + 0.8, { ...STAND, turn: 180 })
  boat.root.position.y = -0.65
  // багор — от груди вперёд и вниз, к воде (уровень моря на 1,6 м ниже улицы)
  const hook = k.group(0, 0, 0, { parent: boat.torso })
  rod(k, [0.12, 0.2, 0.2], [0.3, -1.75, 3.0], 0.025, k.mat('#8a7458', { rough: 0.8 }), hook, 5)
  rod(k, [0.3, -1.75, 3.0], [0.3, -1.6, 3.15], 0.015, k.mat('#2a2826', { metal: 0.6 }), hook, 4)
  for (const d of [boat]) d.root.visible = false

  // пиджак в воде и керосиновые разводы
  const seaJ = k.group(JETTY.x + 0.2, -1.6 + 0.25 + 0.02, JETTY.z0 - 3.6)
  k.plane(0.7, 0.85, k.mat('#5a5a5e', { rough: 0.4 }), 0, -0.25, 0, { parent: seaJ, rx: -90, rz: 30 })
  const oil = k.plane(5, 5, k.mat('#ffffff', { map: oilTex(), transparent: true, rough: 0.2, metal: 0.3, side: THREE.DoubleSide }), 0, -0.24, 0, { parent: seaJ, rx: -90 })
  oil.renderOrder = 2
  seaJ.visible = false
  // пиджак на багре
  const hookJ = k.group(0, 0, 0, { parent: hook })
  soft(k, 0.5, 0.62, 0.05, 0.03, k.mat('#4a4a4e', { rough: 0.3 }), 0.3, -2.05, 3.05, hookJ)
  hookJ.visible = false
  // плевок
  const spit = k.ball(0.06, k.mat('#efece4', { rough: 0.2, transparent: true, opacity: 0.85 }), 0, -10, 0, { seg: 8, cast: false })

  let f: Flags = {}
  const FY_IN = ['write', 'tea', 'grief']
  const apply = () => {
    const st = f.fyodor ?? ''
    const inside = FY_IN.includes(st)
    fyIn.root.visible = inside
    fyOut.root.visible = !!st && !inside
    pen.visible = st === 'write'
    cup.visible = st === 'tea'
    twig.visible = st === 'camel'
    env.visible = st === 'post'
    coatArm.visible = st === 'heat'
    jacketArm.visible = st === 'heat' || st === 'drop'
    if (inside) {
      if (st === 'grief') {
        fyIn.root.position.set(...room(-1.2, 0, RM.z0 + 0.9))
        fyIn.set({ ...STAND, turn: 160, bow: 10, armL: [150, 30, 120, 0], armR: [150, -30, 120, 0], head: [0, 14, 0] })
      } else {
        fyIn.root.position.set(...room(RM.x1 - 0.36 - 0.6, 0, -0.5))
        fyIn.set(st === 'tea' ? { sit: true, seat: 0.46, turn: 90, bow: 4, armL: ARMS.lap, armR: [80, -10, 120, -40], head: [0, -8, 0] } : { sit: true, seat: 0.46, turn: 90, bow: 22, armL: [40, 10, 60, -30], armR: [52, -6, 70, -30], head: [0, 22, 0] })
      }
    } else if (st) {
      const P: Record<string, [V3, Pose]> = {
        post: [[1.4, 0, FACADE + 0.75], { ...STAND, turn: 180, armR: [100, -10, 30, 0], head: [0, -4, 0] }],
        heat: [[-2, 0, 0.6], { ...STAND, turn: 30, armL: [30, 8, 96, -10], armR: [30, -8, 96, -10], head: [0, -10, 0] }],
        bazaar: [[15.2, 0, -0.3], { ...STAND, turn: 180, armL: ARMS.back, armR: ARMS.back, head: [0, -6, 0] }],
        veil: [[24.6, 0, -0.4], { ...STAND, turn: 190, armL: [-8, 14, 40, 40], armR: [30, -10, 60, -20], head: [0, -8, 0] }],
        camel: [[CAMEL[0] - 2.3, 0, CAMEL[2] + 0.1], { ...STAND, turn: 90, bow: 6, armR: [80, -10, 30, 0], armL: ARMS.down, head: [0, -16, 0] }],
        drop: [[JETTY.x + 2.4, 0, QUAY_Z + 0.6], { ...STAND, turn: 200, bow: 30, armR: [90, -20, 20, 0], armL: [30, 10, 40, 0], head: [0, 30, 0] }],
        fish: [[JETTY.x + 1.6, 0, QUAY_Z + 0.7], { ...STAND, turn: 190, bow: 12, armL: ARMS.chest, armR: [70, -10, 40, 0], head: [0, 16, 0] }],
      }
      const [p, pose] = P[st] ?? P.heat
      fyOut.root.position.set(p[0], p[1], p[2])
      fyOut.set(pose)
    }
    const j = f.jacket ?? ''
    seaJ.visible = j === 'sea' || j === 'fish'
    boat.root.visible = j === 'fish' || j === 'sea'
    hookJ.visible = j === 'fish'
    boat.set(j === 'fish' ? { ...STAND, turn: 190, bow: 30, armR: [70, -10, 30, 0], armL: [60, 10, 40, 0] } : { ...STAND, turn: 190, armR: [20, -10, 30, 0] })
    R.jacketRope.visible = j === 'rope' || (f.coat === 'gone' && j !== 'sea' && j !== 'fish')
    R.coat.visible = f.coat !== 'gone'
    ambal.root.visible = boy.root.visible = j !== 'fish'
    void chadra
    void pers
    void arm
    void pog
  }
  k.flagHooks.push((fl) => {
    f = fl
    apply()
  })
  k.fx('spit', 1.6, (p) => {
    const a = new THREE.Vector3()
    C.mouth.getWorldPosition(a)
    const b = new THREE.Vector3()
    fyOut.head.getWorldPosition(b)
    const q = Math.min(1, p * 2.2)
    spit.position.lerpVectors(a, b, q)
    spit.position.y += Math.sin(q * Math.PI) * 0.4
    spit.visible = p < 0.6
    C.neck.rotation.x = -Math.sin(Math.min(1, p * 3) * Math.PI) * 0.25
  })
  // кадр говорящего — за отцом Федором
  const hp = new THREE.Vector3()
  k.anim((t) => {
    // верблюд жуёт и косит глазом
    C.jaw.position.x = Math.sin(t * 3.1) * 0.03
    C.head.rotation.y = Math.sin(t * 0.4) * 0.25 + (f.fyodor === 'camel' ? -0.3 : 0)
    if (f.fyodor === 'camel') fyOut.v.armR1 = -10 + Math.sin(t * 7) * 8
    if (f.fyodor === 'write') fyIn.v.armR1 = -6 + Math.sin(t * 6) * 5
    if (f.fyodor === 'heat') fyOut.v.headZ = Math.sin(t * 1.3) * 6
    const d = fyIn.root.visible ? fyIn : fyOut.root.visible ? fyOut : null
    if (d) {
      d.head.getWorldPosition(hp)
      const v = views.fyodor
      v.at = [hp.x, hp.y - 0.35, hp.z]
      v.w = 2.6
      v.h = 2.2
      v.yaw = d === fyIn ? -8 : f.fyodor === 'post' ? 210 : 20
      v.pitch = 8
    }
    if (f.jacket === 'sea') {
      oil.rotation.z = t * 0.05
      oil.scale.setScalar(1 + Math.sin(t * 0.6) * 0.05)
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «Жара здесь страшная»: белое солнце высоко, выцветшее небо
  day: {
    sky: ['#7a9ab8', '#c8ccc4', '#ece4d0'],
    sun: { dir: [0.35, 0.86, 0.38], color: '#fff4dc', power: 2.9 },
    hemi: { sky: '#e8e4dc', ground: '#8a7656', power: 1.2 },
    fog: { color: '#e4dccc', density: 0.0013 },
    exposure: 1.12,
    sat: 0.42,
    clouds: { color: '#ffffff', opacity: 0.2 },
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  wide: { at: [6, 3.2, -3], w: 30, h: 17, yaw: 16, pitch: 10 },
  facade: { at: [0, 4.2, FACADE], w: 9, h: 6, yaw: 6, pitch: 4 },
  postbox: { at: [1.45, 1.6, FACADE + 0.4], w: 2.6, h: 2.2, yaw: 30, pitch: 6 },
  room: { at: room(0, 1.45, 0.2), w: 4.6, h: 3.2, yaw: 6, pitch: 8 },
  letter: { at: room(RM.x1 - 0.42, 0.78, -0.5), w: 0.5, h: 0.42, yaw: 0, pitch: 80 },
  write: { at: room(RM.x1 - 0.8, 1.05, -0.45), w: 2.4, h: 1.9, yaw: -14, pitch: 10 },
  tea: { at: room(RM.x1 - 0.25, 0.86, -0.14), w: 0.8, h: 0.62, yaw: -10, pitch: 30 },
  window: { at: room(0, 1.3, RM.z0 - 4), w: 5, h: 3.6, yaw: 0, pitch: 4 },
  hook: { at: room(-1.3, 1.3, RM.z0 + 0.6), w: 2.6, h: 2.3, yaw: 18, pitch: 6 },
  derricks: { at: [-140, 8, -240], w: 120, h: 56, yaw: 8, pitch: 1, near: 40 },
  sea: { at: [-30, 2.5, -70], w: 46, h: 24, yaw: 10, pitch: 3 },
  street: { at: [-2, 1.4, 0.6], w: 4, h: 3, yaw: 30, pitch: 6 },
  heat: { at: [-2, 1.3, 0.6], w: 3.2, h: 2.8, yaw: 26, pitch: 6 },
  bazaar: { at: [19.5, 2.2, -0.5], w: 16, h: 9, yaw: 8, pitch: 8 },
  merchants: { at: [17.3, 1.4, -1.9], w: 6.4, h: 4, yaw: 8, pitch: 6 },
  shawls: { at: [15, 1.75, -3.1], w: 3.6, h: 2.4, yaw: 4, pitch: 4 },
  veil: { at: [24.5, 1.6, -3.0], w: 3.2, h: 2.6, yaw: 6, pitch: 4 },
  camel: { at: [CAMEL[0] - 1.0, 1.7, CAMEL[2]], w: 5.4, h: 3.6, yaw: 12, pitch: 6 },
  spit: { at: [CAMEL[0] - 1.3, 1.95, CAMEL[2]], w: 3.4, h: 2.4, yaw: 16, pitch: 4 },
  jacket: { at: [JETTY.x + 0.3, -1.2, JETTY.z0 - 2.6], w: 9, h: 6, yaw: 20, pitch: 26 },
  fishing: { at: [JETTY.x + 0.6, 0.8, JETTY.z0 + 0.4], w: 8, h: 5.4, yaw: 32, pitch: 14 },
  catch: { at: [JETTY.x + 0.4, -0.6, JETTY.z0 - 2.2], w: 3.4, h: 2.6, yaw: 24, pitch: 16 },
  azneft: { at: [40, 7.6, FACADE + 0.2], w: 14, h: 10, yaw: 8, pitch: 6 },
  fyodor: { at: [0, 1.4, 0], w: 2.6, h: 2.2, yaw: 20, pitch: 8 },
}

export const baku3d: Scene3D = {
  id: 'baku',
  title: 'Баку',
  fov: 30,
  shadow: { center: [0, 0, 0], size: 22 },
  shadowFollow: true,
  cast: [FYODOR_SHIRT, FYODOR_KEPI, PERS, ARMYANIN, CHADRA, POGONSHCHIK, AMBAL, MALCHISHKA, LODOCHNIK],
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    const water = river(k, -400, 500, -700, QUAY_Z, { color: '#8aa2a8' })
    water.path.visible = false
    water.mesh.position.y = -1.6
    city(k)
    const R = roomStudio(k)
    const C = camel(k)
    people(k, baku3d.views, C, R)
    k.anim((t) => {
      water.tex.offset.x = t * 0.01
      water.tex.offset.y = t * 0.006
    })
    void D2R
  },
  views,
  hotspots: {
    letter: room(RM.x1 - 0.42, 0.77, -0.5),
    tea: room(RM.x1 - 0.24, 0.86, -0.14),
    shawls: [15, 1.9, -3.1],
    camel: [CAMEL[0], 2.3, CAMEL[2]],
    jacket: [JETTY.x + 0.2, -1.3, JETTY.z0 - 3.6],
  },
}
