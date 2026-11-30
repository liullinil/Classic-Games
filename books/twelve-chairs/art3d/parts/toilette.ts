// Мелочи туалета и одежды концессионеров (гл. VI–VII): жилет поверх рубашки, пятнистая касторовая шляпа, гребешок,
// маленький блокнотик, полотенце, карманное зеркальце, флаконы «Титаника» и «Наяды», ножницы, бритва «Жиллет»,
// простыня цирюльника. Предметы — в масштабе куклы; «в руке» — через inHand (parts/town.ts) или attach().

import * as THREE from 'three'
import type { Doll, DollLook } from '../../../../src/stage3d/doll'
import { dims, getManner } from '../../../../src/stage3d/doll-parts'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, stains } from '../../../../src/stage3d/textures'
import { fitText, SERIF } from './town'

const D2R = Math.PI / 180

/** Переложить предмет в руку куклы (side: 'L' | 'R'), со сдвигом и поворотом в осях кисти. */
export function attach(obj: THREE.Object3D, d: Doll, side: 'L' | 'R', p: V3 = [0, -0.06, 0.03], r: V3 = [0, 0, 0]): void {
  ;(side === 'L' ? d.armL.c : d.armR.c).add(obj)
  obj.position.set(...p)
  obj.rotation.set(r[0] * D2R, r[1] * D2R, r[2] * D2R)
  obj.visible = true
}

// ───────────── жилет поверх рубашки ─────────────

/**
 * Жилет поверх рубашки точёной куколки: открытая спереди «скорлупа» вокруг корпуса, вырез мыском к пуговицам,
 * две бретельки через плечи. Корпус куколки — эллиптический цилиндр (поперёк — R, вглубь — R·0,8) от талии.
 */
function vestGeometry(R: number, zs: number, y0: number, y1: number): THREE.BufferGeometry {
  const NI = 30
  const NJ = 8
  const pos: number[] = []
  const nor: number[] = []
  const uv: number[] = []
  const idx: number[] = []
  for (let j = 0; j <= NJ; j++) {
    const t = j / NJ
    const y = y0 + (y1 - y0) * t
    // вырез: внизу пола почти сходится, кверху — мыс до плеч
    const gap = 0.16 + 0.62 * Math.pow(t, 1.6)
    const r = R * (1.06 + 0.012 * t)
    for (let i = 0; i <= NI; i++) {
      const a = gap + (Math.PI * 2 - gap * 2) * (i / NI)
      pos.push(Math.sin(a) * r, y, Math.cos(a) * r * zs)
      const n = new THREE.Vector3(Math.sin(a), 0, Math.cos(a) / zs).normalize()
      nor.push(n.x, n.y, n.z)
      uv.push(i / NI, t)
    }
  }
  for (let j = 0; j < NJ; j++)
    for (let i = 0; i < NI; i++) {
      const a = j * (NI + 1) + i
      const b = a + NI + 1
      idx.push(a, a + 1, b, b, a + 1, b + 1)
    }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  return g
}

/** Надеть жилет на куклу (накладкой на корпус). Возвращает группу — её можно прятать. */
export function vestOn(_k: Kit, d: Doll, look: DollLook, m: THREE.Material, buttons?: THREE.Material): THREE.Group {
  const D = dims(look, getManner())
  const s = D.s
  const R = D.w * 0.148 + s * (look.belly ?? 0) * 0.05
  const zs = 0.8
  const g = new THREE.Group()
  d.torso.add(g)
  const y0 = -0.1 * s
  const y1 = 0.41 * s
  const shell = new THREE.Mesh(vestGeometry(R, zs, y0, y1), m)
  shell.castShadow = true
  shell.receiveShadow = true
  g.add(shell)
  // бретельки через плечи
  for (const sx of [-1, 1]) {
    const pts: THREE.Vector3[] = []
    for (let i = 0; i <= 6; i++) {
      const a = (i / 6) * Math.PI
      pts.push(new THREE.Vector3(sx * R * 0.52, y1 + Math.sin(a) * 0.07 * s, Math.cos(a) * R * zs * 0.98))
    }
    const strap = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.011 * s, 5, false), m)
    strap.castShadow = false
    g.add(strap)
  }
  // пуговицы по краю выреза
  if (buttons) {
    const bg = new THREE.SphereGeometry(0.008 * s, 6, 5)
    for (const y of [0.0, 0.08, 0.16]) {
      const b = new THREE.Mesh(bg, buttons)
      const a = 0.16 + 0.62 * Math.pow((y * s - y0) / (y1 - y0), 1.6)
      b.position.set(Math.sin(a) * R * 1.09, y * s, Math.cos(a) * R * zs * 1.09)
      g.add(b)
    }
  }
  return g
}

/** Лунный жилет — «усыпанный мелкой серебряной звездой». */
export function lunarTex(): THREE.CanvasTexture {
  return canvasTex('tl-lunar', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#cdd8e2'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 70; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const r = 1.6 + rnd() * 1.4
      ctx.fillStyle = 'rgba(250,252,255,0.95)'
      ctx.beginPath()
      for (let j = 0; j < 10; j++) {
        const a = (j / 10) * Math.PI * 2 - Math.PI / 2
        const rr = j % 2 ? r * 0.45 : r
        ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr)
      }
      ctx.fill()
    }
  })
}

/** Голубой гарусный жилет в руке — сложенный вдвое. */
export function vestFolded(k: Kit, m: THREE.Material): THREE.Group {
  const g = new THREE.Group()
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.26, 0.025), m)
  body.position.y = -0.12
  g.add(body)
  // вырез мыском и пройма
  const notch = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.03), k.mat('#2a5ea8', { rough: 1 }))
  notch.position.set(0, -0.01, 0.002)
  notch.rotation.z = 0.785
  g.add(notch)
  g.visible = false
  return g
}

// ───────────── шляпа, гребешок, блокнотик ─────────────

/** «Пятнистая касторовая шляпа»: тулья, поля, лента; пятна — фактурой. */
export function feltHat(k: Kit): THREE.Group {
  const g = new THREE.Group()
  const felt = k.tex(
    canvasTex('tl-felt', 128, 64, (ctx, w, h, rnd) => {
      ctx.fillStyle = '#5b4c3e'
      ctx.fillRect(0, 0, w, h)
      stains(ctx, w, h, rnd, 14, 0.45, 0.35)
    }),
    null,
    { rough: 1 },
  )
  const crown = new THREE.Mesh(
    new THREE.LatheGeometry([[0.001, 0.12], [0.07, 0.118], [0.085, 0.1], [0.09, 0.02], [0.092, 0]].map(([r, y]) => new THREE.Vector2(r, y)), 18),
    felt,
  )
  g.add(crown)
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.008, 22), felt)
  brim.position.y = 0.004
  g.add(brim)
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.093, 0.094, 0.024, 18, 1, true), k.mat('#2c241e', { rough: 0.9 }))
  band.position.y = 0.022
  g.add(band)
  for (const m of [crown, brim]) m.castShadow = true
  return g
}

/** Гребешок. */
export function comb(k: Kit): THREE.Group {
  const g = new THREE.Group()
  const m = k.mat('#2a2018', { rough: 0.4 })
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.014, 0.006), m)
  g.add(back)
  const teeth = new THREE.InstancedMesh(new THREE.BoxGeometry(0.0025, 0.02, 0.004), m, 16)
  const mx = new THREE.Matrix4()
  for (let i = 0; i < 16; i++) {
    mx.makeTranslation(-0.045 + i * 0.006, -0.016, 0)
    teeth.setMatrixAt(i, mx)
  }
  g.add(teeth)
  g.visible = false
  return g
}

/** Страница блокнотика: «25/IV-27 г. Выдано т. Бендеру Р.— 8» каллиграфическим почерком. */
export function notebookTex(): THREE.CanvasTexture {
  return canvasTex('tl-notebook', 256, 320, (ctx, w, h) => {
    ctx.fillStyle = '#f1ead6'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(80,110,150,0.35)'
    ctx.lineWidth = 1
    for (let y = 40; y < h; y += 28) {
      ctx.beginPath()
      ctx.moveTo(10, y)
      ctx.lineTo(w - 10, y)
      ctx.stroke()
    }
    ctx.strokeStyle = 'rgba(170,60,50,0.5)'
    ctx.beginPath()
    ctx.moveTo(34, 0)
    ctx.lineTo(34, h)
    ctx.stroke()
    const ink = '#1e2a4a'
    fitText(ctx, '25/IV-27 г.', w * 0.62, 62, 26, w * 0.6, { font: SERIF, italic: true, weight: 600, color: ink })
    fitText(ctx, 'Выдано т. Бендеру', w * 0.55, 118, 25, w * 0.78, { font: SERIF, italic: true, weight: 600, color: ink })
    fitText(ctx, 'Р.— 8', w * 0.72, 172, 30, w * 0.4, { font: SERIF, italic: true, weight: 700, color: ink })
    // росчерк
    ctx.strokeStyle = ink
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(120, 196)
    ctx.bezierCurveTo(150, 210, 190, 186, 226, 200)
    ctx.stroke()
  })
}

/** Маленький блокнотик (раскрыт) и карандашик. */
export function notebook(k: Kit): { book: THREE.Group; pencil: THREE.Group } {
  const book = new THREE.Group()
  const cover = k.mat('#3a2a22', { rough: 0.7 })
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.1, 0.006), cover)
  book.add(back)
  const page = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.092), k.mat('#ffffff', { map: notebookTex(), rough: 0.9 }))
  page.position.z = 0.0035
  book.add(page)
  const pencil = new THREE.Group()
  const p = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.09, 6), k.mat('#a8331f', { rough: 0.6 }))
  pencil.add(p)
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.0035, 0.012, 6), k.mat('#d8b890', { rough: 0.8 }))
  tip.position.y = -0.051
  tip.rotation.x = Math.PI
  pencil.add(tip)
  book.visible = pencil.visible = false
  return { book, pencil }
}

// ───────────── утро: полотенце, зеркальце, флаконы, ножницы, бритва ─────────────

/** Полотенце, испачканное «тем радикальным черным цветом» (или чистое). */
export function towelTex(dirty: boolean): THREE.CanvasTexture {
  return canvasTex(dirty ? 'tl-towel-dirty' : 'tl-towel', 128, 192, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4d2'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#a8331f'
    ctx.fillRect(0, h - 26, w, 8)
    ctx.fillRect(0, h - 14, w, 3)
    if (!dirty) return
    // чёрные мазки: усы оставили два крыла, волосы — разводы
    ctx.fillStyle = 'rgba(14,18,16,0.86)'
    for (const sx of [-1, 1]) {
      ctx.beginPath()
      ctx.ellipse(w / 2 + sx * 22, h * 0.42, 22, 7, sx * 0.25, 0, Math.PI * 2)
      ctx.fill()
    }
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = `rgba(20,26,22,${0.25 + rnd() * 0.45})`
      ctx.beginPath()
      ctx.ellipse(w * (0.2 + rnd() * 0.6), h * (0.1 + rnd() * 0.5), 3 + rnd() * 9, 2 + rnd() * 5, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Полотенце в руках: полотнище со складками, верхний край — у кисти. */
export function towelCloth(k: Kit, dirty: boolean): THREE.Mesh {
  const g = new THREE.PlaneGeometry(0.26, 0.5, 8, 6)
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 40) * 0.012)
  g.computeVertexNormals()
  g.translate(0, -0.22, 0)
  const m = new THREE.Mesh(g, k.mat('#ffffff', { map: towelTex(dirty), rough: 1, side: THREE.DoubleSide }))
  m.castShadow = false
  m.visible = false
  return m
}

/** Карманное зеркальце: круглое, в жестяной оправе. */
export function pocketMirror(k: Kit): THREE.Group {
  const g = new THREE.Group()
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.008, 20), k.mat('#8a8c88', { rough: 0.3, metal: 0.8 }))
  rim.rotation.x = Math.PI / 2
  g.add(rim)
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.036, 20), k.mat('#dfe6ea', { rough: 0.04, metal: 0.9, emissive: '#5a6670', emissiveIntensity: 0.4 }))
  glass.position.z = 0.0045
  g.add(glass)
  g.visible = false
  return g
}

/** Этикетка «Титаника» — с мелкими буквами, которые Ипполит Матвеевич не дочитал. */
export function titanicLabelTex(): THREE.CanvasTexture {
  return canvasTex('tl-titanic', 256, 320, (ctx, w, h) => {
    ctx.fillStyle = '#e8dcc0'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#8a1e14'
    ctx.lineWidth = 8
    ctx.strokeRect(8, 8, w - 16, h - 16)
    fitText(ctx, '«ТИТАНИКЪ»', w / 2, 48, 40, w - 40, { font: SERIF, weight: 700, color: '#8a1e14' })
    // пароход с четырьмя трубами
    ctx.fillStyle = '#1c1915'
    ctx.beginPath()
    ctx.moveTo(30, 150)
    ctx.lineTo(226, 150)
    ctx.lineTo(206, 178)
    ctx.lineTo(46, 178)
    ctx.fill()
    ctx.fillRect(58, 128, 140, 22)
    for (let i = 0; i < 4; i++) ctx.fillRect(74 + i * 30, 94, 14, 34)
    fitText(ctx, 'краска для волос', w / 2, 204, 22, w - 40, { font: SERIF, italic: true, weight: 600, color: '#1c1915' })
    fitText(ctx, 'РАДИКАЛЬНЫЙ ЧЕРНЫЙ ЦВЕТЪ', w / 2, 230, 18, w - 40, { font: SERIF, weight: 700, color: '#1c1915' })
    // мелкие буквы
    const small = ['После мытья горячей и холодной', 'водой или мыльной пеной и керосином', 'волосы надо отнюдь не вытирать,', 'а сушить на солнце или у примуса']
    small.forEach((s, i) => fitText(ctx, s, w / 2, 256 + i * 13, 10.5, w - 34, { font: SERIF, italic: true, weight: 600, color: '#3a2a20' }))
  })
}

/** Этикетка «Наяды»: нимфа у воды, «изумительный каштановый цвет». */
export function naiadLabelTex(): THREE.CanvasTexture {
  return canvasTex('tl-naiad', 256, 320, (ctx, w, h) => {
    ctx.fillStyle = '#efe3c8'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#6a3a1e'
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, w - 20, h - 20)
    fitText(ctx, '«НАЯДА»', w / 2, 50, 42, w - 40, { font: SERIF, weight: 700, italic: true, color: '#6a3a1e' })
    // нимфа: силуэт с распущенными волосами над волной
    ctx.fillStyle = '#5a3a24'
    ctx.beginPath()
    ctx.ellipse(w / 2, 108, 16, 19, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(w / 2 - 14, 100)
    ctx.quadraticCurveTo(w / 2 - 50, 150, w / 2 - 30, 190)
    ctx.lineTo(w / 2 + 30, 190)
    ctx.quadraticCurveTo(w / 2 + 50, 150, w / 2 + 14, 100)
    ctx.fill()
    ctx.strokeStyle = '#3a5a7a'
    ctx.lineWidth = 4
    for (let i = 0; i < 3; i++) {
      ctx.beginPath()
      for (let x = 30; x <= w - 30; x += 4) ctx.lineTo(x, 200 + i * 9 + Math.sin(x / 9) * 3)
      ctx.stroke()
    }
    fitText(ctx, 'изумительный каштановый цвет,', w / 2, 248, 15, w - 36, { font: SERIF, italic: true, weight: 600, color: '#3a2a20' })
    fitText(ctx, 'придающий волосам', w / 2, 268, 15, w - 36, { font: SERIF, italic: true, weight: 600, color: '#3a2a20' })
    fitText(ctx, 'нежность и пушистость', w / 2, 288, 15, w - 36, { font: SERIF, italic: true, weight: 600, color: '#3a2a20' })
  })
}

/** Флакон: «Титаник» — квадратный, тёмного стекла; «Наяда» — круглый, коричневого. */
export function bottle(k: Kit, kind: 'titanic' | 'naiad'): THREE.Group {
  const g = new THREE.Group()
  const glass = k.mat(kind === 'titanic' ? '#1a1614' : '#4a2a16', { rough: 0.08, metal: 0.3 })
  const body = kind === 'titanic' ? new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.13, 0.06), glass) : new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.036, 0.13, 16), glass)
  body.position.y = 0.065
  g.add(body)
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.03, 10), glass)
  neck.position.y = 0.145
  g.add(neck)
  const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.02, 10), k.mat('#6a4a2a', { rough: 0.8 }))
  cork.position.y = 0.17
  g.add(cork)
  const label = new THREE.Mesh(
    kind === 'titanic' ? new THREE.PlaneGeometry(0.05, 0.065) : new THREE.CylinderGeometry(0.0365, 0.0365, 0.068, 16, 1, true, -0.9, 1.8),
    k.mat('#ffffff', { map: kind === 'titanic' ? titanicLabelTex() : naiadLabelTex(), rough: 0.7 }),
  )
  label.position.set(0, 0.065, kind === 'titanic' ? 0.0305 : 0)
  g.add(label)
  body.castShadow = true
  g.visible = false
  return g
}

/** Ножницы: два кольца и лезвия. */
export function scissors(k: Kit): THREE.Group {
  const g = new THREE.Group()
  const steel = k.mat('#9a9c98', { rough: 0.25, metal: 0.9 })
  for (const s of [-1, 1]) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.1, 0.003), steel)
    blade.position.set(s * 0.006, 0.05, 0)
    blade.rotation.z = s * 0.12
    g.add(blade)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.014, 0.003, 5, 12), steel)
    ring.position.set(s * 0.016, -0.016, 0)
    g.add(ring)
  }
  g.visible = false
  return g
}

/** Безопасная бритва «Жиллет», пожелтевшая: ручка и головка с лезвием. */
export function gillette(k: Kit): THREE.Group {
  const g = new THREE.Group()
  const brass = k.mat('#b8a060', { rough: 0.35, metal: 0.8 })
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.09, 8), brass)
  g.add(handle)
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.008, 0.016), brass)
  head.position.y = 0.05
  g.add(head)
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.002, 0.02), k.mat('#cfd4d8', { rough: 0.15, metal: 0.95 }))
  blade.position.y = 0.055
  g.add(blade)
  g.visible = false
  return g
}

/** Простыня цирюльника — подвязана у шеи и спадает на плечи и грудь (накладкой на корпус куклы). */
export function capeOn(_k: Kit, d: Doll, look: DollLook, m: THREE.Material): THREE.Mesh {
  const D = dims(look, getManner())
  const s = D.s
  const R = D.w * 0.148 + s * (look.belly ?? 0) * 0.05
  const cape = new THREE.Mesh(
    new THREE.LatheGeometry(
      [
        [R * 0.42, 0.53 * s],
        [R * 0.7, 0.5 * s],
        [R * 1.3, 0.42 * s],
        [R * 1.9, 0.2 * s],
        [R * 2.05, 0.02 * s],
      ].map(([r, y]) => new THREE.Vector2(r, y)),
      20,
    ),
    m,
  )
  cape.scale.z = 0.86
  cape.castShadow = true
  d.torso.add(cape)
  cape.visible = false
  return cape
}
