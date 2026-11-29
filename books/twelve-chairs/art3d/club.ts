// Клуб коммунальников, семейный вечер — в объёме (глава XIII «Дышите глубже: вы взволнованы!»).
// В романе почти не описан: по пригласительному билету — «Доклад т. Мосина», «Вручение грамоты союзом коммунальников»
// и «Неофициальная часть: большой концерт и семейный ужин с буфетом». Скромный рабочий клуб двадцатых годов:
// дощатый зал, сцена с кумачовым занавесом и столом президиума, лозунг, стенгазета, бумажные гирлянды, электрические
// лампочки на шнурах; буфет — длинный стол под белой скатертью с водкой, рюмками, селёдкой и хлебом; гармонист на сцене.
// Справа, в стороне, — подъезд клуба ночью и извозчик: «Домой его отвезла жена на извозчике».
//
// Флаги: tr = table | drink | kiss | laugh | shake | rant | cab.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { beast, type BeastLook } from '../../../src/stage3d/beast'
import { ARMS, doll, type Pose } from '../../../src/stage3d/doll'
import { wall, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, signTex, softDisc, speckle } from '../../../src/stage3d/textures'
import { TOWNSMAN, TOWNSWOMAN } from './cast'
import { CITIZEN, CITIZENESS, GAVRILIN, IZVOZCHIK, MOSIN, TREUKHOV_HOME, TREUKHOVA, WORKER } from './cast/ch13'
import { INK, RED, texT } from './parts/parade'
import { drape } from './parts/shapes'

const H = 3.6
const X0 = -6.2
const X1 = 6.2
const ZB = -4.2
const ZF = 1.6
/** Подъезд клуба — далеко справа. */
const CX = 34

void INK

// ───────────── фактуры ─────────────

function wallNewsTex(): THREE.CanvasTexture {
  return canvasTex('cl-wallnews', 512, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8e0c8'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#c8321f'
    ctx.font = "700 44px 'Old Standard TT', Georgia, serif"
    ctx.textAlign = 'center'
    ctx.fillText('КОММУНАЛЬНИК', w / 2, 52)
    ctx.fillStyle = '#1c1915'
    ctx.font = "400 18px 'Old Standard TT', Georgia, serif"
    ctx.fillText('стенная газета клуба · 1 мая 1927 г.', w / 2, 80)
    for (let c = 0; c < 3; c++)
      for (let l = 0; l < 14; l++) {
        ctx.fillStyle = 'rgba(28,25,21,0.5)'
        ctx.fillRect(24 + c * 160, 110 + l * 18, 140 * (0.6 + rnd() * 0.4), 5)
      }
    ctx.fillStyle = '#1c1915'
    ctx.fillRect(330, 200, 150, 110)
    speckle(ctx, w, h, rnd, 900, 0.08)
  })
}

function herringTex(): THREE.CanvasTexture {
  return canvasTex('cl-herring', 128, 64, (ctx, w, h) => {
    ctx.fillStyle = '#efeadc'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 ? '#8a8e8a' : '#6a7070'
      ctx.beginPath()
      ctx.ellipse(16 + i * 18, h / 2, 9, 18, 0.2, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

// ───────────── зал ─────────────

interface Hall {
  glasses: THREE.Group
  bulbs: THREE.Mesh[]
}

function hall(k: Kit): Hall {
  const g = k.group()
  const wallM = texT(k, plaster('#c8bea4', { worn: 0.6, key: 'cl-wall' }), [3, 3], { rough: 1 })
  const floorTex = planks('#8a6c48', { dir: 'h', n: 10, worn: 0.7, key: 'cl-floor' })
  const fm = k.mat('#ffffff', { map: floorTex, rough: 0.85 })
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping
  floorTex.repeat.set(4, 2)
  k.box(X1 - X0, 0.1, ZF - ZB, fm, 0, -0.1, (ZB + ZF) / 2, { parent: g })
  k.box(X1 - X0 + 0.4, 0.16, ZF - ZB + 0.2, k.mat('#d8d0bc', { rough: 1 }), 0, H, (ZB + ZF) / 2, { parent: g })
  wall(k, X1 - X0, H, wallM, X0, 0, ZB, [], { parent: g, thick: 0.2 })
  k.box(0.2, H, ZF - ZB, k.mat('#c4b89c', { rough: 1 }), X0 - 0.1, 0, (ZB + ZF) / 2, { parent: g })
  k.box(0.2, H, ZF - ZB, k.mat('#c4b89c', { rough: 1 }), X1 + 0.1, 0, (ZB + ZF) / 2, { parent: g })
  // панели масляной краской
  k.box(X1 - X0, 1.1, 0.02, k.mat('#6a5a46', { rough: 0.6 }), 0, 0, ZB + 0.11, { parent: g })
  for (const sx of [X0 + 0.01, X1 - 0.01]) k.box(0.02, 1.1, ZF - ZB, k.mat('#6a5a46', { rough: 0.6 }), sx, 0, (ZB + ZF) / 2, { parent: g })
  // разрез: перекрытия
  const sec = k.mat('#4a4036', { rough: 1 })
  k.box(X1 - X0 + 0.6, 0.5, ZF - ZB + 0.3, sec, 0, H + 0.16, (ZB + ZF) / 2 - 0.05, { parent: g })
  k.box(X1 - X0 + 0.6, 2.4, 0.3, k.mat('#5c5044', { rough: 1 }), 0, H + 0.66, ZB - 0.05, { parent: g })
  k.box(X1 - X0 + 0.6, 0.5, ZF - ZB + 0.3, sec, 0, -0.6, (ZB + ZF) / 2 - 0.05, { parent: g })
  for (const sx of [X0 - 0.35, X1 + 0.35]) k.box(0.5, 7, ZF - ZB + 0.3, sec, sx, -2.4, (ZB + ZF) / 2 - 0.05, { parent: g })
  attic(k, X0 - 0.6, X1 + 0.6, H + 3.06, ZB - 0.2, ZF + 0.1)
  // сцена у задней стены: помост, кумачовый занавес, стол президиума под красным сукном
  const wood = k.mat('#7a6446', { rough: 0.8 })
  k.box(6.4, 0.6, 2.2, wood, 0.8, 0, ZB + 1.2, { parent: g })
  k.box(6.4, 0.02, 2.2, k.mat('#6a5038', { rough: 0.7 }), 0.8, 0.6, ZB + 1.2, { parent: g })
  for (let i = 0; i < 3; i++) k.box(1.0, 0.2, 0.3, wood, -2.9, i * 0.2, ZB + 2.5 - i * 0.3, { parent: g })
  k.box(2.2, 0.75, 0.8, k.mat(RED, { rough: 0.85 }), 1.6, 0.6, ZB + 1.0, { parent: g })
  k.bake(g)
  const curtain = k.mat(RED, { rough: 0.85, side: THREE.DoubleSide })
  for (const s of [-1, 1]) drape(k, 1.4, 2.9, 4, 0.08, curtain, 0.8 + s * 2.6, H - 0.05, ZB + 0.3, { gather: 0.35 })
  drape(k, 6.6, 0.5, 12, 0.05, curtain, 0.8, H - 0.02, ZB + 0.35)
  // лозунг над сценой, стенгазета, гирлянды флажков
  const slog = signTex('cl-slogan', 7, 0.7, [{ text: 'СОЮЗ КОММУНАЛЬНИКОВ — ТРУДЯЩИМСЯ!', size: 0.38, color: '#f4ecd8', ls: 0.1 }], { bg: RED, worn: 0.15 })
  k.plane(5.2, 0.5, k.mat('#ffffff', { map: slog, rough: 0.9 }), 0.8, H - 0.85, ZB + 0.14, {})
  k.plane(1.6, 1.2, k.mat('#ffffff', { map: wallNewsTex(), rough: 0.9 }), X0 + 0.13, 1.9, -1.4, { ry: 90 })
  const garland = (a: V3, b: V3) => {
    for (let i = 0; i <= 12; i++) {
      const t = i / 12
      const x = a[0] + (b[0] - a[0]) * t
      const y = a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * 0.35
      const z = a[2] + (b[2] - a[2]) * t
      const f = k.plane(0.16, 0.2, k.mat(i % 3 === 0 ? RED : i % 3 === 1 ? '#efe6d0' : '#d8b84a', { rough: 0.9, side: THREE.DoubleSide }), x, y - 0.1, z, {})
      f.rotation.z = Math.PI
    }
  }
  garland([X0, H - 0.3, -0.8], [X1, H - 0.3, -0.8])
  garland([X0, H - 0.4, -2.8], [X1, H - 0.4, -2.8])
  // лампочки на шнурах
  const bulbs: THREE.Mesh[] = []
  for (const [bx, bz] of [[-3.6, -1.2], [0.4, -1.2], [4.2, -1.2], [-1.6, -2.8], [2.6, -2.8]] as const) {
    k.box(0.006, 0.6, 0.006, k.mat('#2a2826'), bx, H - 0.6, bz, { cast: false })
    bulbs.push(k.ball(0.06, k.glow('#fff0c8'), bx, H - 0.66, bz, { cast: false }))
  }
  // буфет: длинный стол под скатертью
  const buf = k.group(-4.2, 0, -1.6)
  const cloth = k.mat('#f0ece0', { rough: 0.95 })
  k.box(1.1, 0.04, 3.4, cloth, 0, 0.76, 0, { parent: buf })
  k.box(1.14, 0.3, 3.44, cloth, 0, 0.48, 0, { parent: buf })
  for (const [lx, lz] of [[-0.45, -1.6], [0.45, -1.6], [-0.45, 1.6], [0.45, 1.6]] as const) k.box(0.05, 0.5, 0.05, wood, lx, 0, lz, { parent: buf })
  const bottle = k.mat('#6a8a70', { rough: 0.15, metal: 0.2, transparent: true, opacity: 0.8 })
  const label = k.mat('#e8dcc0', { rough: 0.8 })
  for (let i = 0; i < 5; i++) {
    const bz = -1.3 + i * 0.62
    k.lathe([[0.04, 0], [0.04, 0.18], [0.015, 0.24], [0.012, 0.3]], bottle, -0.2, 0.78, bz, { parent: buf })
    k.cyl(0.042, 0.042, 0.06, label, -0.2, 0.84, bz, { parent: buf, seg: 10, cast: false })
  }
  const glasses = k.group(0, 0, 0, { parent: buf })
  const glassM = k.mat('#e8eef0', { rough: 0.05, metal: 0.2, transparent: true, opacity: 0.55 })
  for (let i = 0; i < 12; i++) k.lathe([[0.0, 0], [0.018, 0.0], [0.006, 0.02], [0.006, 0.05], [0.022, 0.09]], glassM, 0.15 + (i % 2) * 0.12, 0.78, -1.5 + Math.floor(i / 2) * 0.55, { parent: glasses, cast: false })
  const plate = k.mat('#ffffff', { map: herringTex(), rough: 0.6 })
  for (const pz of [-0.9, 0.4]) k.cyl(0.16, 0.13, 0.02, plate, 0.25, 0.78, pz, { parent: buf, seg: 18 })
  for (const pz of [-0.3, 1.0]) k.ball(0.12, k.mat('#a87a4a', { rough: 0.9 }), 0.25, 0.86, pz, { parent: buf, scale: [1.4, 0.6, 1] })
  // самовар
  k.lathe([[0.0, 0], [0.12, 0.02], [0.16, 0.16], [0.12, 0.36], [0.06, 0.42], [0.05, 0.52]], k.mat('#c9a24a', { metal: 0.85, rough: 0.3 }), 0.1, 0.78, 1.45, { parent: buf })
  // венские стулья и скамьи вдоль стены
  const chairM = k.mat('#3a2a1e', { rough: 0.5 })
  for (const [cx, cz, ry] of [[-1.6, 0.4, 20], [2.8, 0.2, -30], [4.6, -0.6, -80], [-0.4, -0.2, 0]] as const) {
    const c = k.group(cx, 0, cz, { ry })
    k.cyl(0.2, 0.2, 0.03, chairM, 0, 0.45, 0, { parent: c, seg: 14 })
    for (let i = 0; i < 4; i++) k.cyl(0.015, 0.012, 0.45, chairM, Math.cos(i * 1.57 + 0.78) * 0.15, 0, Math.sin(i * 1.57 + 0.78) * 0.15, { parent: c, seg: 5 })
    const back = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.012, 5, 16, Math.PI), chairM)
    back.position.set(0, 0.62, -0.18)
    c.add(back)
    k.bake(c)
  }
  k.box(3.6, 0.05, 0.4, wood, 3.8, 0.45, ZB + 2.8, {})
  k.bake(buf)
  return { glasses, bulbs }
}

/** Чердак в разрезе: треугольник под двускатной крышей над верхним этажом. */
function attic(k: Kit, x0: number, x1: number, y: number, z0: number, z1: number): void {
  const g = k.group()
  const w = x1 - x0
  const rise = Math.min(3.2, w * 0.24)
  k.extrude([[x0, 0], [x1, 0], [(x0 + x1) / 2, rise]], z1 - z0, k.mat('#3e362e', { rough: 1 }), 0, y, z1, { parent: g })
  // скаты кровли — светлее, с напуском
  const len = Math.hypot(w / 2, rise) + 0.4
  const ang = (Math.atan2(rise, w / 2) * 180) / Math.PI
  for (const s of [-1, 1]) {
    const r = k.box(len, 0.16, z1 - z0 + 0.3, k.mat('#5a564e', { rough: 0.8 }), 0, 0, 0, { parent: g })
    r.geometry.translate((s * len) / 2, 0, 0)
    r.position.set(s < 0 ? x1 + 0.2 : x0 - 0.2, y - 0.1, (z0 + z1) / 2)
    r.rotation.z = (s * ang * Math.PI) / 180
  }
  // печные трубы
  for (const cx of [x0 + w * 0.3, x0 + w * 0.72]) k.box(0.5, rise * 0.9, 0.5, k.mat('#6a5446', { rough: 1 }), cx, y + rise * 0.45, (z0 + z1) / 2)
  k.bake(g)
}

// ───────────── подъезд и извозчик ─────────────

function entrance(k: Kit): THREE.Group {
  const g = k.group(CX, 0, 0)
  const pm = k.mat('#9a907e', { rough: 1 })
  wall(k, 14, 6.4, pm, -7, 0, -3, [[5.6, 0, 2.6, 3.0], [1.2, 1.2, 1.4, 1.8], [10.8, 1.2, 1.4, 1.8], [1.2, 4.0, 1.4, 1.6], [5.6, 4.0, 1.4, 1.6], [10.8, 4.0, 1.4, 1.6]], { parent: g, thick: 0.3 })
  k.box(13.6, 6, 0.1, k.mat('#2a2622', { rough: 1 }), 0, 0.1, -3.9, { parent: g })
  for (const [wx, wy] of [[-5.1, 1.2], [4.5, 1.2], [-5.1, 4.0], [-0.7, 4.0], [4.5, 4.0]] as const) {
    const p = k.plane(1.3, wy > 2 ? 1.5 : 1.7, k.glow('#f0c070', 0.9), wx, wy + (wy > 2 ? 0.8 : 0.9), -3.12, { parent: g })
    p.castShadow = false
  }
  // светлый проём двери и вывеска
  const door = k.plane(2.4, 2.9, k.glow('#e8b860', 0.95), -0.1, 1.45, -3.1, { parent: g })
  door.castShadow = false
  const sign = signTex('cl-sign', 6, 0.8, [{ text: 'КЛУБ КОММУНАЛЬНИКОВ', size: 0.46, color: '#f4ecd8', ls: 0.14 }], { bg: '#1c1915', border: '#c8b88a', worn: 0.3 })
  k.plane(4.2, 0.56, k.mat('#ffffff', { map: sign, rough: 0.8 }), -0.1, 3.4, -2.66, { parent: g })
  k.box(14, 0.15, 3.2, k.mat('#6a645a', { rough: 1 }), 0, 0, -1.4, { parent: g })
  k.plane(30, 14, k.mat('#2a2826', { rough: 1 }), 0, 0.01, 3, { parent: g, rx: -90 })
  // извозчичья пролётка: кузов на высоких колёсах, оглобли
  const cab = k.group(-1.2, 0, 1.4, { parent: g })
  const black = k.mat('#1a1816', { rough: 0.5 })
  for (const [wx, wz, r] of [[-0.9, 0.62, 0.55], [-0.9, -0.62, 0.55], [0.9, 0.62, 0.42], [0.9, -0.62, 0.42]] as const) {
    const wl = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 6, 22), black)
    wl.position.set(wx, r, wz)
    wl.castShadow = true
    cab.add(wl)
    for (let i = 0; i < 5; i++) k.box(0.025, r * 1.9, 0.025, black, wx, r, wz, { parent: cab, rz: i * 36, cast: false })
  }
  k.box(1.5, 0.35, 1.0, black, -0.3, 0.75, 0, { parent: cab })
  k.box(0.7, 0.5, 1.0, black, -0.8, 1.05, 0, { parent: cab })
  k.box(0.5, 0.08, 0.9, k.mat('#3a2a20', { rough: 0.7 }), -0.6, 1.1, 0, { parent: cab })
  k.box(0.4, 0.3, 0.6, black, 0.55, 1.0, 0, { parent: cab })
  for (const s of [-1, 1]) {
    const shaft = k.box(2.6, 0.05, 0.05, k.mat('#5a4430', { rough: 0.8 }), 1.9, 0.85, s * 0.45, { parent: cab })
    shaft.rotation.z = -0.05
  }
  k.bake(g)
  return g
}

// ───────────── люди ─────────────

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0 }
const HORSE: BeastLook = { kind: 'horse', coat: '#4a3a2c', ribs: 0.6, mane: '#1e1610' }
const TOAST: [number, number, number, number] = [70, -16, 110, -40]

function people(k: Kit, Hl: Hall, def: Scene3D): void {
  const tr = doll(k, TREUKHOV_HOME, -3.4, -1.0, STAND)
  const wife = doll(k, TREUKHOVA, -2.5, -0.4, STAND)
  const gav = doll(k, GAVRILIN, -2.2, -1.6, STAND)
  k.talker('treukhov', tr)
  k.talker('gavrilin', gav)
  // рюмка в руке у Треухова
  const glass = k.group(0, -0.04, 0.03, { parent: tr.armR.c })
  k.lathe([[0.0, 0], [0.018, 0.0], [0.006, 0.02], [0.006, 0.05], [0.022, 0.09]], k.mat('#e8eef0', { rough: 0.05, transparent: true, opacity: 0.6 }), 0, 0, 0, { parent: glass, cast: false })
  // гости: пары, т. Мосин, гармонист на сцене
  const guests = [
    doll(k, MOSIN, -0.6, -1.0, { ...STAND, turn: -60, armR: TOAST }),
    doll(k, CITIZENESS, 0.1, -0.7, { ...STAND, turn: -100 }),
    doll(k, TOWNSMAN, 1.4, -0.2, { ...STAND, turn: 160, armL: ARMS.front, armR: ARMS.front }),
    doll(k, TOWNSWOMAN, 2.0, 0.1, { ...STAND, turn: -150 }),
    doll(k, CITIZEN, 3.4, -0.9, { ...STAND, turn: -120, armR: TOAST }),
  ]
  const accordion = doll(k, WORKER, 2.6, ZB + 1.4, { sit: true, seat: 1.05, turn: 0, armL: [60, -30, 80, -40], armR: [60, -30, 80, -40] })
  const box = k.group(0, 0.15, 0.22, { parent: accordion.torso })
  k.box(0.3, 0.26, 0.18, k.mat('#2a1a14', { rough: 0.5 }), 0, 0, 0, { parent: box })
  const bellows = k.box(0.22, 0.26, 0.16, k.mat(RED, { rough: 0.7 }), 0, 0, 0.0, { parent: box })
  // у подъезда: извозчик и лошадь; Треухов с женой садятся в пролётку
  const horse = beast(k, HORSE, CX + 1.95, 1.4)
  horse.root.rotation.y = Math.PI
  const izv = doll(k, IZVOZCHIK, CX - 0.7, 1.4, { sit: true, seat: 1.25, turn: 90, armL: [50, -10, 40, -20], armR: [50, -10, 40, -20] })
  izv.root.visible = horse.root.visible = true
  let st = ''
  const TV: Record<string, View3D> = {
    table: { at: [-3.5, 1.25, -1.0], w: 2.8, h: 1.8, pitch: 4 },
    drink: { at: [-3.5, 1.3, -1.0], w: 2.4, h: 1.6, pitch: 4 },
    kiss: { at: [-1.2, 1.2, -0.8], w: 3.2, h: 2.0, pitch: 4 },
    laugh: { at: [-2.4, 1.2, -0.6], w: 2.8, h: 1.8, pitch: 4 },
    shake: { at: [-2.4, 1.25, -1.2], w: 2.8, h: 1.8, pitch: 4 },
    rant: { at: [-1.2, 1.5, -0.8], w: 3.4, h: 2.4, pitch: 4 },
    cab: { at: [CX - 1.2, 1.6, 1.4], w: 4.6, h: 3.0, pitch: 4 },
    '': { at: [-3.5, 1.25, -1.0], w: 2.8, h: 1.8, pitch: 4 },
  }
  k.flagHooks.push((f) => {
    const ns = f.tr ?? ''
    const v = TV[ns] ?? TV['']
    const tv = def.views.treukhov
    tv.at = [...v.at] as V3
    tv.w = v.w
    tv.h = v.h
    tv.pitch = v.pitch ?? 4
    glass.visible = ns === 'table' || ns === 'drink' || ns === 'rant'
    const out = ns === 'cab'
    for (const d of [gav, ...guests, accordion]) d.root.visible = !out
    if (ns === st) return
    st = ns
    switch (ns) {
      case 'table':
        tr.place(-3.45, -1.0, -90).set({ ...STAND, armR: [40, -10, 60, -20], armL: ARMS.down })
        wife.place(-2.6, -0.3, -110).set({ ...STAND, armL: ARMS.front, armR: ARMS.front })
        gav.place(-2.3, -1.7, -60).set({ ...STAND, armR: TOAST })
        break
      case 'drink':
        tr.place(-3.45, -1.0, 60).set({ ...STAND, armR: TOAST, armL: ARMS.down, head: [0, -16, 0] })
        break
      case 'kiss':
        tr.place(-1.2, -0.9, 80).set({ ...STAND, bow: 18, armL: [60, 30, 60, 0], armR: [60, 30, 60, 0], head: [0, 10, 0] })
        break
      case 'laugh':
        tr.place(-3.0, -0.6, 70).set({ ...STAND, bow: -6, armL: ARMS.down, armR: ARMS.down, head: [0, -14, 0] })
        wife.place(-2.2, -0.4, -100).set({ ...STAND, armL: ARMS.front, armR: ARMS.front, head: [0, 4, 0] })
        break
      case 'shake':
        tr.place(-2.9, -1.2, 70).set({ ...STAND, armR: [60, 0, 20, 0], armL: [40, 10, 40, 0] })
        gav.place(-1.9, -1.2, -100).set({ ...STAND, armR: [60, 0, 20, 0], armL: ARMS.down })
        break
      case 'rant':
        tr.place(-1.2, -0.8, 20).set({ ...STAND, armR: [150, 10, 40, 0], armL: [40, 10, 40, 0], head: [0, -10, 0] })
        break
      case 'cab':
        // в пролётке, рядом с женой
        tr.place(CX - 1.95, 1.62, 90).set({ sit: true, seat: 1.15, armL: [40, 30, 30, 0], armR: [80, 20, 40, 0], head: [-10, -6, 8] })
        wife.place(CX - 1.95, 1.12, 90).set({ sit: true, seat: 1.15, armL: ARMS.lap, armR: ARMS.lap, head: [-20, 0, 0] })
        break
    }
  })
  k.anim((t) => {
    if (st === 'drink') {
      const q = (t * 0.6) % 1
      tr.v.armR2 = q < 0.4 ? 140 : 110
      tr.v.headX = q < 0.4 ? -20 : -6
    } else if (st === 'kiss') {
      tr.v.bow = 18 + Math.sin(t * 2) * 6
      tr.root.position.x = -1.2 + Math.sin(t * 0.5) * 0.4
    } else if (st === 'laugh') {
      tr.v.bow = -6 + Math.abs(Math.sin(t * 8)) * 8
      tr.v.headX = -14 + Math.sin(t * 8) * 4
      tr.sway = 1.2
    } else if (st === 'shake') {
      tr.v.armR0 = 60 + Math.sin(t * 6) * 14
      gav.v.armR0 = 60 + Math.sin(t * 6) * 14
      if (Math.sin(t * 2.2) > 0) tr.say(0.4)
    } else if (st === 'rant') {
      tr.v.armR0 = 150 + Math.sin(t * 5) * 20
      tr.sway = 1.4
    } else tr.sway = st === 'table' ? 0.4 : 0
    // гармонист играет: меха ходят
    bellows.scale.x = 1 + Math.sin(t * 3) * 0.35
    accordion.v.headZ = Math.sin(t * 1.5) * 8
    guests.forEach((d, i) => {
      d.v.headY = Math.sin(t * 0.6 + i) * 20
      if (Math.sin(t * 1.3 + i * 2) > 0.6) d.say(0.4)
    })
    for (const b of Hl.bulbs) b.scale.setScalar(1 + Math.sin(t * 13 + b.position.x) * 0.02)
  })
}

const times: Record<string, TimePreset> = {
  night: {
    sky: ['#03060a', '#0a121a', '#18242e'],
    sun: { dir: [0.3, 0.5, 0.8], color: '#7a90b0', power: 0.5 },
    hemi: { sky: '#6a6a70', ground: '#2a2018', power: 0.7 },
    fog: { color: '#0c141a', density: 0.004 },
    exposure: 1.5,
    sat: 0.44,
    stars: 0.8,
    lit: true,
    ink: '#08070a',
    paper: '#ecdcc2',
    vignette: 0.6,
  },
}

const def: Scene3D = {
  id: 'club',
  title: 'Клуб коммунальников',
  fov: 30,
  shadow: { center: [0, 1.4, -1.2], size: 7.4 },
  cast: [TREUKHOV_HOME, TREUKHOVA, GAVRILIN, MOSIN, CITIZEN, CITIZENESS, TOWNSMAN, TOWNSWOMAN, WORKER, IZVOZCHIK],
  beasts: [HORSE],
  defaultTime: 'night',
  times,
  build(k) {
    const Hl = hall(k)
    entrance(k)
    people(k, Hl, def)
    // зал освещён лампочками; подъезд — фонарём
    k.lamp(-2.0, H - 0.8, -0.8, '#ffe0b0', 7, 9)
    k.lamp(3.0, H - 0.8, -1.6, '#ffe0b0', 6, 9)
    k.lamp(0, 2.0, 2.6, '#ffd8a8', 3, 10)
    k.lamp(CX - 0.1, 3.2, -1.6, '#ffd08a', 14, 12)
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffd890'), transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    halo.scale.set(3, 3, 1)
    halo.position.set(CX - 0.1, 1.5, -2.9)
    k.root.add(halo)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(def.hotspots)) k.ball(0.02, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views: {
    wide: { at: [0, 1.7, -1.3], w: 13.2, h: 4.4, pitch: 4 },
    treukhov: { at: [-3.5, 1.25, -1.0], w: 2.8, h: 1.8, pitch: 4 },
    wife: { at: [-2.4, 1.15, -0.4], w: 2.4, h: 1.6, pitch: 4 },
    gavrilin: { at: [-2.3, 1.25, -1.5], w: 2.8, h: 1.8, pitch: 4 },
    buffet: { at: [-4.1, 1.0, -1.6], w: 2.6, h: 1.7, yaw: 40, pitch: 16 },
    stage: { at: [0.8, 1.8, ZB + 1.0], w: 7.4, h: 3.4, pitch: 4 },
    cab: { at: [CX - 0.3, 1.6, 1.2], w: 6.4, h: 3.4, pitch: 4 },
  },
  hotspots: {
    buffet: [-4.0, 0.95, -1.6],
  },
}

export const club3d: Scene3D = def
