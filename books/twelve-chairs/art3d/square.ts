// Старопанская площадь — в объёме (глава II: иссякающая заря, потом луна).
// Посреди площади — «бюстик поэта Жуковского с высеченной на цоколе надписью»; вокруг судачат
// горожане, парикмахер «Пьер и Константин» и палаточник Прусис у своей палатки. По ту сторону
// площади — кооператив «Плуг и молот» с петухом, устье Осыпной улицы, «деревянные с наружными
// ставнями домики», где «уже пели самовары», и «желтенькая с белым» колокольня.
// Зритель стоит на южном краю площади (+Z) и смотрит на север (−Z).

import * as THREE from 'three'
import type { Scene3D, TimePreset } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { pole, roof, tree, wall, weeds, windowUnit, wire, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, mud, planks, plaster, roofTin, shade, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { BARBER, IPPOLIT_HAT, PRUSIS, TOWNSMAN, TOWNSWOMAN, ippolit } from './cast'

const INK = '#1c1915'
const PAPER = '#efe6d0'
const OCHRE = '#d7a03a'
const RED = '#c8321f'
/** Когда в домиках горят окна и фонари. */
const LIT = ['dusk', 'moon', 'night']
const D2R = Math.PI / 180

/** Памятник, палатка, колокольня; линия фасадов той стороны площади; ось Осыпной улицы. */
const MON: V3 = [0, 0, -6.2]
const STALL: V3 = [7.7, 0, -6.1]
const BEL: V3 = [13.4, 0, -19.6]
const FAR = -16
const OSYP = -12.6

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

// ───────────── фактуры ─────────────

/** Бревенчатый сруб: круглые венцы, трещины, пакля в пазах. Повтор — 8 венцов. */
function logsTex(color: string): THREE.CanvasTexture {
  return canvasTex(`sq-logs:${color}`, 512, 512, (ctx, w, h, rnd) => {
    const n = 8
    const step = h / n
    for (let i = 0; i < n; i++) {
      const y0 = i * step
      const k = 0.84 + rnd() * 0.3
      const g = ctx.createLinearGradient(0, y0, 0, y0 + step)
      g.addColorStop(0, shade(color, k * 0.45))
      g.addColorStop(0.16, shade(color, k * 1.14))
      g.addColorStop(0.46, shade(color, k))
      g.addColorStop(0.84, shade(color, k * 0.7))
      g.addColorStop(1, shade(color, k * 0.38))
      ctx.fillStyle = g
      ctx.fillRect(0, y0, w, step)
      for (let j = 0; j < 8; j++) {
        ctx.strokeStyle = `rgba(20,12,6,${0.15 + rnd() * 0.3})`
        ctx.lineWidth = 0.8 + rnd() * 1.4
        const yy = y0 + step * (0.22 + rnd() * 0.5)
        const x0 = rnd() * w
        ctx.beginPath()
        ctx.moveTo(x0, yy)
        ctx.lineTo(x0 + 30 + rnd() * 140, yy + (rnd() - 0.5) * 4)
        ctx.stroke()
      }
      // пакля в пазу между венцами
      ctx.fillStyle = 'rgba(152,130,88,0.55)'
      for (let x = 0; x < w; x += 6) ctx.fillRect(x, y0 + step - 2 - rnd() * 2, 6, 2 + rnd() * 3)
    }
    stains(ctx, w, h, rnd, 10, 0.25)
    speckle(ctx, w, h, rnd, 2400, 0.12)
  })
}

/** Кирпич с расшивкой швов. Повтор — 4 кирпича по длине и 16 рядов. */
function brickTex(): THREE.CanvasTexture {
  return canvasTex('sq-brick', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8d8270'
    ctx.fillRect(0, 0, w, h)
    const rows = 16
    const bh = h / rows
    const bw = w / 4
    for (let r = 0; r < rows; r++) {
      const off = r % 2 ? bw / 2 : 0
      for (let x = -off; x < w; x += bw) {
        ctx.fillStyle = shade('#8a4630', 0.7 + rnd() * 0.45)
        ctx.fillRect(x + 3, r * bh + 3, bw - 5, bh - 5)
      }
    }
    stains(ctx, w, h, rnd, 16, 0.3, 0.3)
    speckle(ctx, w, h, rnd, 5000, 0.14)
  })
}

/**
 * «На медной его спине можно было ясно разобрать написанное мелом краткое ругательство».
 * Неразборчивый росчерк: вязь петель и крючков без единой настоящей буквы.
 */
function chalkTex(): THREE.CanvasTexture {
  return canvasTex('sq-chalk', 512, 256, (ctx, _w, _h, rnd) => {
    const line = (y0: number, x0: number, x1: number, amp: number) => {
      ctx.beginPath()
      ctx.moveTo(x0, y0)
      let x = x0
      while (x < x1) {
        const kind = rnd()
        const s = 20 + rnd() * 18
        if (kind < 0.42) {
          ctx.bezierCurveTo(x + s * 0.15, y0 - amp * (1 + rnd()), x + s * 0.95, y0 - amp * (1 + rnd()), x + s * 0.5, y0 + 2)
          ctx.bezierCurveTo(x + s * 0.3, y0 + 7, x + s * 0.8, y0 + 5, x + s, y0)
        } else if (kind < 0.74) {
          ctx.quadraticCurveTo(x + s * 0.4, y0 - amp * 0.9, x + s * 0.6, y0 + amp * 0.7)
          ctx.quadraticCurveTo(x + s * 0.75, y0 + amp, x + s, y0)
        } else {
          ctx.lineTo(x + s * 0.3, y0 - amp * 1.25)
          ctx.lineTo(x + s * 0.6, y0 + 3)
          ctx.lineTo(x + s, y0 - amp * 0.4)
        }
        x += s
      }
    }
    const chalk = () => {
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.strokeStyle = 'rgba(246,243,232,0.3)'
      ctx.lineWidth = 15
      ctx.stroke()
      ctx.strokeStyle = 'rgba(246,243,232,0.94)'
      ctx.lineWidth = 7
      ctx.stroke()
    }
    line(108, 36, 470, 40)
    chalk()
    line(178, 80, 400, 30)
    chalk()
    ctx.beginPath()
    ctx.moveTo(56, 222)
    ctx.quadraticCurveTo(250, 244, 474, 210)
    chalk()
    for (let i = 0; i < 320; i++) {
      ctx.fillStyle = `rgba(246,243,232,${rnd() * 0.5})`
      ctx.fillRect(26 + rnd() * 460, 54 + rnd() * 190, 1 + rnd() * 2.6, 1 + rnd() * 2.6)
    }
  })
}

/**
 * «С высеченной на цоколе надписью: „Поэзия есть бог в святых мечтах земли“».
 * Памятник открыт в 1897 году — буквы врезаны ещё по старой орфографии.
 */
function inscriptionTex(): THREE.CanvasTexture {
  return canvasTex('sq-inscription', 256, 448, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#cbc2a8'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 14, 0.22, 0.35)
    speckle(ctx, w, h, rnd, 3200, 0.16)
    ctx.strokeStyle = 'rgba(56,48,36,0.6)'
    ctx.lineWidth = 3
    ctx.strokeRect(13, 13, w - 26, h - 26)
    ctx.strokeStyle = 'rgba(255,250,236,0.45)'
    ctx.lineWidth = 2
    ctx.strokeRect(16, 16, w - 26, h - 26)
    const carve = (s: string, y: number, px: number) => {
      ctx.font = `700 ${px}px 'Old Standard TT', Georgia, serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      const k = Math.min(1, (w - 44) / ctx.measureText(s).width)
      ctx.save()
      ctx.translate(w / 2, y)
      ctx.scale(k, 1)
      ctx.fillStyle = 'rgba(255,251,238,0.6)'
      ctx.fillText(s, 1.6, 1.8)
      ctx.fillStyle = 'rgba(48,40,30,0.92)'
      ctx.fillText(s, 0, 0)
      ctx.restore()
    }
    ;['ПОЭЗІЯ', 'ЕСТЬ БОГЪ', 'ВЪ СВЯТЫХЪ', 'МЕЧТАХЪ', 'ЗЕМЛИ.'].forEach((s, i) => carve(s, 76 + i * 58, 33))
    ctx.strokeStyle = 'rgba(48,40,30,0.5)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(w * 0.3, 372)
    ctx.lineTo(w * 0.7, 372)
    ctx.stroke()
    carve('1897', 400, 22)
  })
}

/** Имя на поясе цоколя. */
function nameTex(): THREE.CanvasTexture {
  return canvasTex('sq-name', 512, 64, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#bdb399'
    ctx.fillRect(0, 0, w, h)
    speckle(ctx, w, h, rnd, 900, 0.16)
    ctx.font = "700 34px 'Old Standard TT', Georgia, serif"
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = 'rgba(255,251,238,0.55)'
    ctx.fillText('В. А. ЖУКОВСКІЙ', w / 2 + 1.5, h / 2 + 1.5)
    ctx.fillStyle = 'rgba(48,40,30,0.9)'
    ctx.fillText('В. А. ЖУКОВСКІЙ', w / 2, h / 2)
  })
}

/** Вечерняя комната за окном: свет керосиновой лампы, кружевные занавески, тени. */
function roomTex(v: number): THREE.CanvasTexture {
  return canvasTex(`sq-room:${v % 3}`, 128, 160, (ctx, w, h, rnd) => {
    const g = ctx.createRadialGradient(w * 0.5, h * 0.3, 3, w * 0.5, h * 0.45, w * 0.95)
    g.addColorStop(0, '#fff3cc')
    g.addColorStop(0.45, '#f4c463')
    g.addColorStop(1, '#9c5c26')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // абажур
    ctx.fillStyle = 'rgba(150,80,30,0.55)'
    ctx.beginPath()
    ctx.moveTo(w * 0.38, h * 0.14)
    ctx.lineTo(w * 0.62, h * 0.14)
    ctx.lineTo(w * 0.72, h * 0.26)
    ctx.lineTo(w * 0.28, h * 0.26)
    ctx.fill()
    ctx.fillStyle = 'rgba(70,36,14,0.5)'
    if (v % 3 === 0) {
      // фикус в кадке
      ctx.fillRect(w * 0.14, h * 0.74, w * 0.14, h * 0.2)
      for (let i = 0; i < 9; i++) {
        ctx.beginPath()
        ctx.ellipse(w * 0.21 + (rnd() - 0.5) * w * 0.22, h * 0.6 + (rnd() - 0.5) * h * 0.22, 6, 3, rnd() * 3, 0, Math.PI * 2)
        ctx.fill()
      }
    } else if (v % 3 === 1) {
      // хозяин за столом: голова и плечи
      ctx.beginPath()
      ctx.ellipse(w * 0.66, h * 0.58, w * 0.08, h * 0.07, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.ellipse(w * 0.66, h * 0.8, w * 0.2, h * 0.13, 0, 0, Math.PI * 2)
      ctx.fill()
    } else {
      // ходики на стене
      ctx.fillRect(w * 0.62, h * 0.36, w * 0.12, h * 0.12)
      ctx.fillRect(w * 0.675, h * 0.48, 2, h * 0.2)
      ctx.beginPath()
      ctx.arc(w * 0.68, h * 0.7, 4, 0, Math.PI * 2)
      ctx.fill()
    }
    // кружевные занавески по бокам и подзор сверху
    for (const x0 of [0, w * 0.8]) {
      ctx.fillStyle = 'rgba(255,248,230,0.5)'
      ctx.fillRect(x0, 0, w * 0.2, h)
      ctx.fillStyle = 'rgba(150,92,40,0.32)'
      for (let y = 6; y < h; y += 9) for (let x = x0 + 3; x < x0 + w * 0.2; x += 8) {
        ctx.beginPath()
        ctx.arc(x + ((y / 9) % 2) * 4, y, 1.6, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.fillStyle = 'rgba(255,248,230,0.5)'
    ctx.fillRect(0, 0, w, h * 0.1)
  })
}

/** Полосатый тент палатки (как на плоской картинке: белое с синим). */
function awningTex(): THREE.CanvasTexture {
  return canvasTex('sq-awning', 256, 64, (ctx, w, h) => {
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = i % 2 ? '#3f6a78' : '#e9e0c6'
      ctx.fillRect((i * w) / 10, 0, w / 10, h)
    }
  })
}

/** Колеи от уисполкомовского автомобиля: «барахтаясь в грязи, пересек Старопанскую площадь». */
function tracksTex(): THREE.CanvasTexture {
  return canvasTex('sq-tracks', 1024, 128, (ctx, w, _h, rnd) => {
    for (const y0 of [40, 90]) {
      const pts: [number, number][] = []
      for (let x = -10; x <= w + 10; x += 24) pts.push([x, y0 + Math.sin(x * 0.006 + y0) * 7 + (rnd() - 0.5) * 3])
      const draw = (dy: number, color: string, lw: number) => {
        ctx.strokeStyle = color
        ctx.lineWidth = lw
        ctx.beginPath()
        pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y + dy) : ctx.moveTo(x, y + dy)))
        ctx.stroke()
      }
      draw(0, 'rgba(26,18,10,0.5)', 15)
      draw(-8, 'rgba(160,134,100,0.3)', 3)
      draw(8, 'rgba(160,134,100,0.25)', 3)
    }
  })
}

/** Свёрнутый в трубку московский журнал «Огонек» — источник медицинских познаний парикмахера. */
function ogonekTex(): THREE.CanvasTexture {
  return canvasTex('sq-ogonek', 128, 64, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6ddc6'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#b8321f'
    ctx.fillRect(0, 4, w, 16)
    ctx.fillStyle = '#efe6d0'
    ctx.font = "700 13px 'Oswald Variable', 'Arial Narrow', sans-serif"
    ctx.textBaseline = 'middle'
    ctx.fillText('ОГОНЕК', 6, 12)
    ctx.fillText('ОГОНЕК', 70, 12)
    ctx.fillStyle = 'rgba(40,32,24,0.55)'
    for (let y = 26; y < h - 4; y += 5) ctx.fillRect(4, y, w - 8 - rnd() * 30, 2)
  })
}

// ───────────── мелкие помощники ─────────────

/** Доска вывески с текстом. */
function board(k: Kit, tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, o: { rz?: number; rx?: number; ry?: number; parent?: THREE.Object3D; frame?: string } = {}): THREE.Group {
  const g = k.group(x, y, z, { parent: o.parent, rz: o.rz, rx: o.rx, ry: o.ry })
  k.box(w + 0.1, h + 0.1, 0.06, k.mat(o.frame ?? '#3a2f26'), 0, -h / 2 - 0.05, -0.04, { parent: g })
  k.plane(w, h, k.mat('#ffffff', { map: tex, rough: 0.85 }), 0, 0, 0.005, { parent: g, receive: true })
  return g
}

/** Контур арки: x, y — левый нижний угол, w — ширина, h — высота до замка. */
function archPts(x: number, y: number, w: number, h: number, n = 10): [number, number][] {
  const r = w / 2
  const pts: [number, number][] = [[x, y]]
  for (let i = 0; i <= n; i++) {
    const a = Math.PI - (i / n) * Math.PI
    pts.push([x + r + Math.cos(a) * r, y + h - r + Math.sin(a) * r])
  }
  pts.push([x + w, y])
  return pts
}

/** Горит ли окно: тёплая комната за стеклом, «включается» вечером. */
function litRoom(k: Kit, parent: THREE.Object3D, w: number, h: number, x: number, y: number, z: number, v: number): THREE.Mesh {
  const m = new THREE.MeshBasicMaterial({ map: roomTex(v), toneMapped: false, fog: false })
  const mesh = k.plane(w, h, m, x, y, z, { parent, receive: false })
  k.timed.push((t) => (mesh.visible = LIT.includes(t)))
  return mesh
}

/** Самовар: латунное тулово, ручки, кран, чайник на конфорке. y — низ. */
function samovar(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, s = 1): void {
  const brass = k.mat('#b98a3e', { rough: 0.32, metal: 0.6 })
  const dark = k.mat('#2a1d12', { rough: 0.6 })
  const g = k.group(x, y, z, { parent })
  g.scale.setScalar(s)
  k.lathe(
    [[0.0, 0], [0.075, 0], [0.07, 0.02], [0.04, 0.05], [0.045, 0.07], [0.1, 0.1], [0.12, 0.17], [0.115, 0.24], [0.085, 0.29], [0.05, 0.3], [0.056, 0.32], [0.04, 0.335], [0.0, 0.335]],
    brass,
    0,
    0,
    0,
    { parent: g },
  )
  for (const sx of [-1, 1]) k.box(0.05, 0.014, 0.014, dark, sx * 0.14, 0.25, 0, { parent: g })
  k.box(0.014, 0.014, 0.07, brass, 0, 0.1, 0.12, { parent: g })
  k.ball(0.056, k.mat('#e8dfc8', { rough: 0.4 }), 0, 0.385, 0, { parent: g, scale: [1, 0.8, 1] })
  k.box(0.012, 0.012, 0.06, k.mat('#e8dfc8'), 0, 0.38, 0.06, { parent: g, rx: -30 })
}

/** Торцы брёвен на углах сруба — «в обло». */
function logCorners(k: Kit, g: THREE.Group, w: number, h: number, m: THREE.Material): void {
  const r = 0.14
  const n = Math.round(h / 0.3)
  for (let i = 0; i < n; i++) {
    const y = 0.15 + i * 0.3
    for (const x of [0, w]) {
      if (i % 2 === 0) k.cyl(r, r, 0.52, m, x + (x === 0 ? 0.14 : -0.14), y, -0.3, { parent: g, rx: 90, seg: 9 })
      else k.cyl(r * 0.95, r * 0.95, 0.54, m, x === 0 ? -0.24 : w - 0.3, y, -0.14, { parent: g, rz: -90, seg: 9 })
    }
  }
}

/** Двускатная крыша с коньком поперёк фасада (щипцом на площадь). y — низ ската. */
function roofZ(k: Kit, g: THREE.Group, w: number, d: number, y: number, rise: number, m: THREE.Material, over = 0.45): void {
  const half = w / 2 + over
  const len = Math.hypot(half, rise)
  const a = Math.atan2(rise, half)
  for (const side of [-1, 1]) {
    const geo = new THREE.BoxGeometry(len, 0.1, d + over * 2)
    geo.translate((side * len) / 2, 0, 0)
    const mesh = new THREE.Mesh(geo, m)
    mesh.position.set(w / 2, y + rise, -d / 2)
    mesh.rotation.z = -side * a
    mesh.castShadow = mesh.receiveShadow = true
    g.add(mesh)
  }
  void k
}

/**
 * Дымка FogExp2 задана в метрах, а на узком экране камера отъезжает втрое-вчетверо дальше (кадр
 * обязан вместить и ширину) — и площадь тонет в тумане. Пока движок этого не учитывает, сцена сама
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

// ───────────── деревянные домики ─────────────

interface House {
  /** Левый край фасада и его плоскость. */
  x: number
  z: number
  w: number
  h?: number
  d?: number
  logs: string
  shutter: string
  roof?: string
  /** Середины окон, от левого края. */
  wins: number[]
  /** В каком окне на подоконнике самовар. */
  samovar?: number[]
  /** Какие окна не горят. */
  dark?: number[]
  /** Щипцом на площадь, со слуховым окном. */
  gable?: boolean
  chimney?: number
  /** Какая ставня отошла от стены (её треплет ветер). */
  loose?: number
}

/**
 * «Деревянные с наружными ставнями домики»: сруб, резные наличники с кокошниками,
 * распахнутые ставни с ромбами, завалинка, железная крыша, труба.
 */
function woodHouse(k: Kit, o: House, smoke: V3[], loose: THREE.Group[]): void {
  const h = o.h ?? 3.0
  const d = o.d ?? 7
  const g = k.group(o.x, 0, o.z)
  const logs = k.tex(logsTex(o.logs), [3.2, 2.4], { rough: 1 })
  const logsBox = k.texN(logsTex(o.logs), 2, 1.25, { rough: 1 })
  const ends = k.mat(shade(o.logs, 1.25), { rough: 1 })
  const trim = k.mat('#e4d9bd', { rough: 0.9 })
  const shutter = k.texN(planks(o.shutter, { dir: 'v', n: 4, worn: 0.7, key: 'shutter' }), 1, 1, { rough: 0.9 })
  const iron = k.mat('#1e1b18', { rough: 0.6, metal: 0.3 })
  const frame = k.mat('#d9cdb0', { rough: 0.9 })
  const glass = k.mat('#9fb4b8', { rough: 0.12, metal: 0.2, transparent: true, opacity: 0.16 })
  const dark = k.mat('#120d09', { rough: 1 })
  const ww = 0.84
  const wh = 1.2
  const sill = 1.08
  wall(k, o.w, h, logs, 0, 0, 0, o.wins.map((cx) => [cx - ww / 2, sill, ww, wh] as [number, number, number, number]), { parent: g, thick: 0.28 })
  k.box(0.28, h, d, logsBox, 0.14, 0, -d / 2, { parent: g })
  k.box(0.28, h, d, logsBox, o.w - 0.14, 0, -d / 2, { parent: g })
  k.box(o.w, h, 0.28, logsBox, o.w / 2, 0, -d + 0.14, { parent: g })
  logCorners(k, g, o.w, h, ends)
  // завалинка
  k.box(o.w + 0.5, 0.36, 0.34, k.mat('#3b3026', { rough: 1 }), o.w / 2, 0, 0.17, { parent: g })
  // крыша
  const tin = k.texN(roofTin(o.roof ?? '#3d3833'), 4, 2, { rough: 0.75, metal: 0.2 })
  const gableM = k.tex(planks(shade(o.logs, 1.05), { dir: 'v', n: 10, worn: 0.7, key: 'gable' }), [2, 2], { rough: 1 })
  if (o.gable) {
    const rise = 2.1
    roofZ(k, g, o.w, d, h, rise, tin)
    // фронтон с полукруглым слуховым окном и резными причелинами
    const semi: [number, number][] = []
    for (let i = 0; i <= 12; i++) {
      const a = (i / 12) * Math.PI
      semi.push([o.w / 2 + Math.cos(a) * 0.4, 0.42 + Math.sin(a) * 0.4])
    }
    k.extrude([[0, 0], [o.w, 0], [o.w / 2, rise]], 0.1, gableM, 0, h, 0.02, { parent: g, holes: [semi] })
    k.extrude([[0, 0], [o.w, 0], [o.w / 2, rise]], 0.1, gableM, 0, h, -d + 0.1, { parent: g })
    k.plane(0.8, 0.42, dark, o.w / 2, h + 0.62, -0.12, { parent: g })
    for (const a of [-50, 0, 50]) k.box(0.035, 0.4, 0.04, frame, o.w / 2, h + 0.42, -0.03, { parent: g, rz: a })
    k.box(0.9, 0.05, 0.08, frame, o.w / 2, h + 0.4, -0.02, { parent: g })
    const a = Math.atan2(rise, o.w / 2 + 0.45) / D2R
    const len = Math.hypot(o.w / 2 + 0.45, rise)
    for (const side of [-1, 1]) {
      const pr = k.box(len, 0.2, 0.05, trim, 0, 0, 0, { parent: g })
      pr.geometry.translate(0, -0.1, 0)
      pr.position.set(o.w / 2 + (side * len * Math.cos(a * D2R)) / 2, h + rise - (len * Math.sin(a * D2R)) / 2 + 0.02, 0.16)
      pr.rotation.z = -side * a * D2R
    }
    // «полотенце» под коньком
    k.extrude([[-0.09, 0], [0.09, 0], [0.09, -0.45], [0, -0.58], [-0.09, -0.45]], 0.04, trim, o.w / 2, h + rise - 0.05, 0.18, { parent: g })
  } else {
    roof(k, o.w, d, 1.5, tin, 0, h, 0, { parent: g, over: 0.5 })
    const side = k.mat(shade(o.logs, 0.9), { rough: 1 })
    k.extrude([[0, 0], [d, 0], [d / 2, 1.5]], 0.25, side, 0.25, h, 0, { parent: g, ry: 90 })
    k.extrude([[0, 0], [d, 0], [d / 2, 1.5]], 0.25, side, o.w, h, 0, { parent: g, ry: 90 })
  }
  // карниз
  k.box(o.w + 0.3, 0.16, 0.22, trim, o.w / 2, h - 0.16, 0.06, { parent: g })
  // окна
  o.wins.forEach((cx, i) => {
    const x = cx - ww / 2
    windowUnit(k, ww, wh, x, sill, -0.07, { parent: g, frame, glass, cols: 2, rows: 2, depth: 0.08, sill: false })
    k.plane(ww, wh, dark, cx, sill + wh / 2, -0.44, { parent: g })
    if (!o.dark?.includes(i)) litRoom(k, g, ww, wh, cx, sill + wh / 2, -0.42, Math.round(o.x * 3) + i)
    if (o.samovar?.includes(i)) samovar(k, g, cx + ww * 0.2, sill + 0.03, -0.2, 0.95)
    // наличник: боковые доски, подоконник с резным подзором, кокошник с «солнышком»
    k.box(0.12, wh + 0.16, 0.05, trim, x - 0.06, sill - 0.08, 0.02, { parent: g })
    k.box(0.12, wh + 0.16, 0.05, trim, x + ww + 0.06, sill - 0.08, 0.02, { parent: g })
    k.box(ww + 0.44, 0.07, 0.16, trim, cx, sill - 0.12, 0.06, { parent: g })
    const aw = ww + 0.34
    const apron: [number, number][] = [[aw / 2, 0], [-aw / 2, 0]]
    const n = 5
    for (let s = 0; s < n; s++) {
      const x0 = -aw / 2 + (aw * s) / n
      for (let j = 0; j <= 6; j++) {
        const t = j / 6
        apron.push([x0 + (aw / n) * t, -0.1 - Math.sin(t * Math.PI) * 0.07])
      }
    }
    k.extrude(apron, 0.035, trim, cx, sill - 0.12, 0.05, { parent: g })
    const pw = ww + 0.48
    const sun: [number, number][] = []
    for (let j = 0; j <= 10; j++) {
      const a = (j / 10) * Math.PI
      sun.push([Math.cos(a) * 0.12, 0.05 + Math.sin(a) * 0.12])
    }
    k.extrude([[-pw / 2, 0], [pw / 2, 0], [0, 0.36]], 0.04, trim, cx, sill + wh + 0.09, 0.04, { parent: g, holes: [sun] })
    k.box(pw + 0.06, 0.06, 0.14, trim, cx, sill + wh + 0.05, 0.05, { parent: g })
    // ставни, распахнутые к стене: ромб, железные навесы
    const sw = ww / 2 + 0.05
    for (const side of [-1, 1]) {
      const isLoose = o.loose === i && side === 1
      const sh = k.group(o.x + cx + side * (ww / 2 + 0.13), sill - 0.05, o.z + 0.07, isLoose ? {} : { parent: k.root })
      if (!isLoose) {
        sh.removeFromParent()
        g.add(sh)
        sh.position.set(cx + side * (ww / 2 + 0.13), sill - 0.05, 0.07)
      }
      k.box(sw, wh + 0.1, 0.035, shutter, (side * sw) / 2, 0, 0, { parent: sh })
      k.box(0.11, 0.11, 0.012, trim, (side * sw) / 2, (wh + 0.1) / 2, 0.022, { parent: sh, rz: 45 })
      for (const yy of [0.16, wh - 0.1]) k.box(sw * 0.86, 0.035, 0.014, iron, side * sw * 0.47, yy, 0.024, { parent: sh })
      if (isLoose) {
        sh.rotation.y = -side * 0.5
        sh.userData.side = side
        loose.push(sh)
      }
    }
  })
  // труба
  if (o.chimney !== undefined) {
    const brick = k.texN(brickTex(), 1, 2, { rough: 1 })
    const top = o.gable ? h + 2.6 : h + 1.6
    k.box(0.5, top - h + 0.4, 0.5, brick, o.chimney, h - 0.2, -d * 0.42, { parent: g })
    k.box(0.64, 0.1, 0.64, k.mat('#4a3c32', { rough: 1 }), o.chimney, top + 0.2, -d * 0.42, { parent: g })
    smoke.push([o.x + o.chimney, top + 0.5, o.z - d * 0.42])
  }
  k.bake(g)
}

// ───────────── земля, мостки, дали ─────────────

/** Деревянные мостки по площади: доски поперёк, на двух лагах. */
function walkway(k: Kit, grp: THREE.Group, a: [number, number], b: [number, number], width: number, plank: THREE.Material, joist: THREE.Material): void {
  const dx = b[0] - a[0]
  const dz = b[1] - a[1]
  const len = Math.hypot(dx, dz)
  const ang = Math.atan2(dx, dz) / D2R
  const nx = dz / len
  const nz = -dx / len
  for (const off of [-width * 0.34, width * 0.34]) {
    k.box(0.1, 0.05, len, joist, (a[0] + b[0]) / 2 + nx * off, 0, (a[1] + b[1]) / 2 + nz * off, { parent: grp, ry: ang })
  }
  for (let s = 0.1; s < len; s += 0.27) {
    const t = s / len
    k.box(width * (0.9 + k.rnd() * 0.14), 0.035, 0.21, plank, a[0] + dx * t + (k.rnd() - 0.5) * 0.06, 0.045, a[1] + dz * t, { parent: grp, ry: ang + (k.rnd() - 0.5) * 5 })
  }
}

function ground(k: Kit): THREE.MeshStandardMaterial {
  // земля с запасом и к зрителю: на узком экране камера отъезжает далеко назад
  const gm = k.texN(mud(), 24, 22, { rough: 0.95 })
  k.plane(240, 220, gm, 0, 0, 0, { rx: -90, receive: true })
  // «грязь под луною сверкала, как антрацит»: ночью площадь мокро блестит
  k.timed.push((t) => {
    gm.roughness = t === 'moon' ? 0.42 : t === 'night' ? 0.6 : 0.95
    gm.metalness = t === 'moon' ? 0.12 : 0
  })
  // колеи уисполкомовского автомобиля
  const tracks = k.mat('#ffffff', { map: tracksTex(), transparent: true, rough: 1 })
  tracks.depthWrite = false
  const tr = k.plane(40, 4.4, tracks, 2, 0.014, -2.5, { rx: -90, receive: true })
  tr.rotation.z = 0.24
  // деревянные мостки вдоль домов той стороны
  const walk = k.texN(planks('#a98c62', { dir: 'v', n: 12, worn: 0.8 }), 26, 1, { rough: 0.95 })
  k.box(64, 0.14, 1.6, walk, 2, 0, FAR + 0.95)
  k.box(64, 0.1, 0.12, k.mat('#6d583a'), 2, 0, FAR + 1.8)
  // мостки наискось через площадь: к памятнику и от него к колокольне
  const grp = k.group()
  const plank = k.mat('#9c8058', { rough: 0.95 })
  const plank2 = k.mat('#8a6f4b', { rough: 0.95 })
  const joist = k.mat('#4a3b2a', { rough: 1 })
  walkway(k, grp, [-13.5, 7], [-1.7, -4.4], 1.15, plank, joist)
  walkway(k, grp, [1.5, -7.6], [10.6, -15.2], 1.0, plank2, joist)
  walkway(k, grp, [OSYP + 1.2, FAR + 0.2], [OSYP + 1.2, -60], 1.1, plank2, joist)
  k.bake(grp)
  // утоптанный пятачок у памятника
  const trod = k.mat('#ffffff', { map: softDisc('#5a4a38'), transparent: true, rough: 1 })
  trod.depthWrite = false
  k.plane(7.5, 5.5, trod, MON[0], 0.016, MON[2] + 0.6, { rx: -90, receive: true })
  // лужи: в них догорает небо
  for (const [x, z, rx, rz] of [[-7.4, 2.4, 1.6, 0.5], [9.6, 2.2, 2.0, 0.6], [12.6, -9.6, 1.5, 0.45], [4.2, 5.2, 1.1, 0.35], [-9.5, -8.4, 1.2, 0.4], [OSYP + 0.4, -30, 1.3, 3.0]]) {
    ;(k.puddle(x, z, rx, rz).material as THREE.MeshBasicMaterial).opacity = 0.55
  }
  weeds(k, -24, 24, 8.5, 90, '#4a4630', 0.55)
  weeds(k, -1.6, 2.2, FAR - 0.2, 26, '#5a5638', 0.5)
  return gm
}

function farTown(k: Kit): void {
  const g = k.group()
  const cols = ['#5d5248', '#6a5a4a', '#55504a', '#74654f', '#4f4a44']
  const roofs = ['#3d3530', '#4a3a30', '#3a3d3c']
  for (let i = 0; i < 40; i++) {
    const x = -70 + i * 3.6 + k.rnd() * 2
    if (Math.abs(x - OSYP) < 5) continue
    const z = -28 - k.rnd() * 40
    const w = 4 + k.rnd() * 5
    const h = 2.6 + k.rnd() * 3.4
    k.box(w, h, 5, k.mat(cols[i % cols.length], { rough: 1 }), x, 0, z, { parent: g })
    const r = k.box(w + 0.8, 0.2, 4.2, k.mat(roofs[i % roofs.length], { rough: 1 }), x, h + 0.7, z + 1.2, { parent: g })
    r.rotation.x = 0.5
    if (i % 3 === 0) k.box(0.5, 1.5, 0.5, k.mat('#4a3c34'), x + 1, h + 0.6, z, { parent: g })
  }
  // дальняя церковь за крышами
  k.box(6, 6, 6, k.mat('#8e8a7c', { rough: 1 }), -34, 0, -62, { parent: g })
  k.cyl(1.4, 1.4, 2.4, k.mat('#8e8a7c', { rough: 1 }), -34, 6, -62, { parent: g })
  k.ball(1.6, k.mat('#4c5a50', { rough: 0.8 }), -34, 9.2, -62, { parent: g, scale: [1, 1.2, 1] })
  k.bake(g)
}

// ───────────── Осыпная улица ─────────────

/** Домики вдоль Осыпной: фасадом на улицу, с горящими окнами. side: −1 — левая сторона, 1 — правая. */
function osypnaya(k: Kit): void {
  const g = k.group()
  const roofM = k.texN(roofTin('#3a3632'), 4, 2, { rough: 0.8, metal: 0.15 })
  const trim = k.mat('#cfc4a8', { rough: 0.9 })
  const glows: [number, number, number, number][] = []
  for (const side of [-1, 1]) {
    // первые дома улицы — за угловыми (дом слева и кооператив справа глубиной ~7 м)
    let z = FAR - 7.6
    let i = 0
    while (z > -82) {
      const len = 6.5 + k.rnd() * 3
      const hgt = 2.7 + k.rnd() * 0.6
      const xf = OSYP + side * 4.2 // плоскость фасада
      const depth = 6
      const xc = xf + (side * depth) / 2
      const col = ['#6a4c36', '#5e4634', '#74583e', '#5a4a3c'][(i + (side > 0 ? 1 : 0)) % 4]
      k.box(depth, hgt, len, k.texN(logsTex(col), 2, 1.1, { rough: 1 }), xc, 0, z - len / 2, { parent: g })
      // крыша вдоль улицы
      const half = depth / 2 + 0.4
      for (const s of [-1, 1]) {
        const slope = k.box(Math.hypot(half, 1.4), 0.1, len + 0.6, roofM, 0, 0, 0, { parent: g })
        slope.geometry.translate((s * Math.hypot(half, 1.4)) / 2, 0, 0)
        slope.position.set(xc, hgt + 1.4, z - len / 2)
        slope.rotation.z = -s * Math.atan2(1.4, half)
      }
      // окна на улицу
      const n = Math.max(2, Math.round(len / 2.4))
      for (let j = 0; j < n; j++) {
        const wz = z - (len * (j + 0.5)) / n
        k.box(0.06, 1.3, 1.0, trim, xf - side * 0.03, 1.0, wz, { parent: g })
        k.box(0.04, 1.1, 0.8, k.mat('#141010', { rough: 1 }), xf - side * 0.05, 1.1, wz, { parent: g })
        k.box(0.05, 1.2, 0.42, k.mat(['#4f7f7a', '#9a5a3a', '#5a7a9a'][(i + j) % 3], { rough: 0.9 }), xf - side * 0.04, 1.05, wz + 0.74, { parent: g })
        k.box(0.05, 1.2, 0.42, k.mat(['#4f7f7a', '#9a5a3a', '#5a7a9a'][(i + j) % 3], { rough: 0.9 }), xf - side * 0.04, 1.05, wz - 0.74, { parent: g })
        if ((i * 3 + j) % 4 !== 2) glows.push([xf - side * 0.07, 1.65, wz, side])
      }
      // забор до следующего домика
      const gap = 2.5 + k.rnd() * 3
      k.box(0.06, 1.7, gap, k.mat('#4d3e2e', { rough: 1 }), xf + side * 0.6, 0, z - len - gap / 2, { parent: g })
      z -= len + gap
      i++
    }
  }
  k.bake(g)
  for (const [x, y, z, side] of glows) {
    const m = new THREE.MeshBasicMaterial({ map: roomTex(Math.round(-z)), toneMapped: false, fog: false })
    const p = k.plane(0.8, 1.1, m, x, y, z, { ry: -side * 90, receive: false })
    k.timed.push((t) => (p.visible = LIT.includes(t)))
  }
  // столбы с проводами вдоль улицы
  for (const z of [-27, -43, -59, -75]) pole(k, OSYP - 3.4, z, 7.6)
  for (const dy of [0, 0.5]) {
    wire(k, [OSYP - 3.4, 7.0 - dy, -27], [OSYP - 3.4, 7.0 - dy, -43], 0.7)
    wire(k, [OSYP - 3.4, 7.0 - dy, -43], [OSYP - 3.4, 7.0 - dy, -59], 0.7)
    wire(k, [OSYP - 3.4, 7.0 - dy, -59], [OSYP - 3.4, 7.0 - dy, -75], 0.7)
  }
  // «на месте Осыпной улицы — просвет зари»: в конце улицы догорает закат
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#c9935e'), transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }))
  glow.position.set(OSYP - 2, 1, -150)
  glow.scale.set(70, 16, 1)
  k.root.add(glow)
  k.timed.push((t) => (glow.visible = t === 'dusk' || t === 'evening'))
}

// ───────────── кооператив «Плуг и молот» ─────────────

/** Петух — «ровно в полдень запел петух в кооперативе „Плуг и молот“». */
function rooster(k: Kit, x: number, y: number, z: number): THREE.Group {
  const g = k.group(x, y, z, { ry: 30 })
  const dark = k.mat('#241f1b', { rough: 0.7 })
  const gold = k.mat('#9a6a32', { rough: 0.7 })
  const red = k.mat(RED, { rough: 0.7 })
  const legM = k.mat(OCHRE, { rough: 0.7 })
  const tail = k.mat('#1e2a24', { rough: 0.45, metal: 0.2 })
  for (const sx of [-0.05, 0.05]) {
    k.cyl(0.012, 0.014, 0.16, legM, sx, 0, 0, { parent: g })
    for (const a of [-30, 0, 30]) k.box(0.012, 0.01, 0.07, legM, sx, 0, 0.03, { parent: g, ry: a })
  }
  k.ball(0.15, dark, 0, 0.3, 0, { parent: g, scale: [0.85, 0.85, 1.2] })
  k.ball(0.1, k.mat('#3a2a1e', { rough: 0.8 }), 0, 0.3, 0.12, { parent: g })
  k.ball(0.08, k.mat('#7d3324', { rough: 0.7 }), 0.1, 0.32, -0.02, { parent: g, scale: [0.5, 0.9, 1.4] })
  k.ball(0.08, k.mat('#7d3324', { rough: 0.7 }), -0.1, 0.32, -0.02, { parent: g, scale: [0.5, 0.9, 1.4] })
  // шея в золотистой гриве
  k.cyl(0.05, 0.085, 0.2, gold, 0, 0.36, 0.13, { parent: g, rx: 25 })
  const head = k.group(0, 0.56, 0.2, { parent: g })
  k.ball(0.055, gold, 0, 0, 0, { parent: head })
  for (let i = 0; i < 4; i++) k.ball(0.022, red, 0, 0.05 + (i % 2) * 0.012, -0.03 + i * 0.022, { parent: head })
  k.ball(0.018, red, 0, -0.06, 0.035, { parent: head, scale: [0.7, 1.4, 0.7] })
  k.cyl(0.003, 0.016, 0.05, legM, 0, -0.005, 0.05, { parent: head, rx: 90 })
  for (const sx of [-1, 1]) k.ball(0.008, k.mat('#c8952f'), sx * 0.04, 0.012, 0.025, { parent: head })
  // хвост: серпы
  for (let i = 0; i < 5; i++) {
    const a = (i - 2) * 0.09
    k.tube(
      [
        [a * 0.5, 0.36, -0.14],
        [a, 0.55 + i * 0.02, -0.26],
        [a * 1.2, 0.62 + i * 0.03, -0.42],
        [a * 1.3, 0.48 + i * 0.02, -0.52],
      ],
      0.018 - i * 0.002,
      tail,
      { parent: g, seg: 16 },
    )
  }
  return head
}

function coop(k: Kit): THREE.Group {
  const x0 = -8.6
  const w = 6.8
  const h = 4.3
  const g = k.group(x0, 0, FAR)
  const brick = k.tex(brickTex(), [1.08, 1.2], { rough: 0.95 })
  const brickBox = k.texN(brickTex(), 6, 3.6, { rough: 0.95 })
  const ledge = k.mat('#7c5442', { rough: 1 })
  const winW = 1.1
  const winH = 1.65
  const sill = 1.0
  wall(k, w, h, brick, 0, 0, 0, [[0.75, sill, winW, winH], [w - 0.75 - winW, sill, winW, winH], [w / 2 - 0.6, 0.18, 1.2, 2.35]], { parent: g, thick: 0.4 })
  // ступенчатый аттик под вывеску
  wall(k, w, 1.6, brick, 0, h, 0, [], {
    parent: g,
    thick: 0.4,
    top: [[w, 0.9], [w - 0.55, 0.9], [w - 0.55, 1.25], [w / 2 + 1.4, 1.25], [w / 2 + 1.4, 1.6], [w / 2 - 1.4, 1.6], [w / 2 - 1.4, 1.25], [0.55, 1.25], [0.55, 0.9], [0, 0.9]],
  })
  k.box(0.4, h + 1.0, 7, brickBox, 0.2, 0, -3.5, { parent: g })
  k.box(0.4, h + 1.0, 7, brickBox, w - 0.2, 0, -3.5, { parent: g })
  k.box(w, h + 0.6, 0.4, brickBox, w / 2, 0, -6.8, { parent: g })
  k.box(w - 0.4, 0.2, 7, k.mat('#3a3430', { rough: 1 }), w / 2, h + 0.4, -3.5, { parent: g })
  // карниз, лопатки, цоколь
  k.box(w + 0.3, 0.18, 0.5, ledge, w / 2, h - 0.06, 0.05, { parent: g })
  for (const px of [0.22, w - 0.22]) k.box(0.48, h, 0.08, ledge, px, 0, 0.03, { parent: g })
  k.box(w + 0.1, 0.5, 0.1, k.mat('#5e4a3e', { rough: 1 }), w / 2, 0, 0.04, { parent: g })
  // вывеска на аттике
  board(
    k,
    signTex('sq-coop', 6.0, 1.3, [{ text: 'КООПЕРАТИВ', size: 0.26, color: OCHRE, weight: 500, ls: 0.34 }, { text: '«ПЛУГ И МОЛОТ»', size: 0.46, color: PAPER, ls: 0.08 }], { bg: INK, border: OCHRE, worn: 0.5 }),
    5.0,
    1.06,
    w / 2,
    h + 0.66,
    0.08,
    { parent: g },
  )
  // на ночь заперто: железные ставни на болтах, засов, замок
  const ironM = k.mat('#3f3a35', { rough: 0.55, metal: 0.45 })
  const bar = k.mat('#1c1916', { rough: 0.5, metal: 0.5 })
  const brass = k.mat(OCHRE, { rough: 0.35, metal: 0.7 })
  for (const wx of [0.75, w - 0.75 - winW]) {
    for (const half of [0, 1]) {
      k.box(winW / 2 - 0.01, winH, 0.04, ironM, wx + winW / 4 + (half * winW) / 2, sill, -0.02, { parent: g })
      for (const yy of [0.28, 0.82]) k.box(0.4, 0.03, 0.01, bar, wx + winW / 4 + (half * winW) / 2, sill + winH * yy, 0.01, { parent: g })
    }
    for (const yy of [0.3, 0.68]) k.box(winW + 0.22, 0.07, 0.05, bar, wx + winW / 2, sill + winH * yy, 0.04, { parent: g })
    k.box(0.07, 0.09, 0.05, brass, wx + winW / 2, sill + winH * 0.47, 0.06, { parent: g })
  }
  const door = k.mat('#4a3626', { rough: 0.9 })
  k.box(0.6, 2.35, 0.06, door, w / 2 - 0.3, 0.18, -0.12, { parent: g })
  k.box(0.6, 2.35, 0.06, door, w / 2 + 0.3, 0.18, -0.12, { parent: g })
  k.box(0.02, 2.35, 0.07, k.mat('#2c1f15'), w / 2, 0.18, -0.1, { parent: g })
  k.box(1.5, 0.09, 0.06, bar, w / 2, 1.2, -0.04, { parent: g })
  k.box(0.08, 0.11, 0.05, brass, w / 2, 1.08, -0.01, { parent: g })
  // «заперт уже три недели по случаю переучета товаров»
  board(
    k,
    signTex('sq-pereuchet', 1.2, 0.8, [{ text: 'ЗАКРЫТО', size: 0.2, color: INK, ls: 0.1 }, { text: 'НА ПЕРЕУЧЕТ', size: 0.13, color: INK, weight: 500 }, { text: 'ТОВАРОВ', size: 0.13, color: RED, weight: 500 }], { bg: '#e6dcc2', worn: 0.9 }),
    0.5,
    0.34,
    w / 2 + 0.3,
    1.62,
    -0.07,
    { parent: g, rz: -3, frame: '#d8cdb0' },
  )
  k.box(1.6, 0.16, 0.6, k.mat('#a49d8c', { rough: 1 }), w / 2, 0, 0.3, { parent: g })
  k.box(1.4, 0.16, 0.36, k.mat('#a49d8c', { rough: 1 }), w / 2, 0.16, 0.18, { parent: g })
  // табличка на углу
  board(k, signTex('sq-osyp', 1.3, 0.34, [{ text: 'ОСЫПНАЯ УЛ.', size: 0.17, color: '#22364a', ls: 0.06 }], { bg: '#f1ead6', border: '#22364a', worn: 0.5 }), 0.95, 0.25, 0.62, 3.2, 0.1, { parent: g, frame: '#22364a' })
  k.bake(g)
  return rooster(k, x0 + w / 2 + 0.9, h + 1.25, FAR - 0.05)
}

// ───────────── колокольня и церковь ─────────────

/** Галка; голова поворачивается. */
function jackdaw(k: Kit, x: number, y: number, z: number, ry: number): THREE.Group {
  const g = k.group(x, y, z, { ry })
  const black = k.mat('#15120f', { rough: 0.6 })
  k.ball(0.065, black, 0, 0.075, 0, { parent: g, scale: [0.85, 0.85, 1.45] })
  k.box(0.07, 0.012, 0.13, black, 0, 0.06, -0.13, { parent: g, rx: -18 })
  for (const sx of [-0.022, 0.022]) k.cyl(0.005, 0.005, 0.04, k.mat('#2a2622'), sx, 0, 0.0, { parent: g })
  const head = k.group(0, 0.13, 0.07, { parent: g })
  k.ball(0.04, black, 0, 0, 0, { parent: head })
  k.cyl(0.002, 0.012, 0.04, black, 0, -0.005, 0.03, { parent: head, rx: 90 })
  // у галки светлые, почти белые глаза
  for (const sx of [-1, 1]) k.ball(0.007, k.mat('#cfd2cc', { rough: 0.3 }), sx * 0.03, 0.01, 0.02, { parent: head })
  g.userData.head = head
  return g
}

function belfry(k: Kit): THREE.Group[] {
  const [bx, , bz] = BEL
  const g = k.group(bx, 0, bz)
  const yelBox = (nx: number, ny: number) => k.texN(plaster('#d4ad4c', { worn: 0.55, key: 'sq-bel' }), nx, ny, { rough: 0.95 })
  const yelExt = k.tex(plaster('#d4ad4c', { worn: 0.55, key: 'sq-bel' }), [3.5, 3.6], { rough: 0.95 })
  const wht = k.mat('#ebe4cd', { rough: 0.95 })
  const dark = k.mat('#1f1a16', { rough: 1 })
  const green = k.mat('#4f6f5c', { rough: 0.8 })
  const gold = k.mat(OCHRE, { rough: 0.35, metal: 0.65 })
  const bronze = k.mat('#8a6a3a', { rough: 0.45, metal: 0.6 })
  // нижний четверик
  k.box(5.2, 0.4, 5.2, k.mat('#8f8a7c', { rough: 1 }), 0, 0, 0, { parent: g })
  k.box(4.8, 6.0, 4.8, yelBox(2, 2.5), 0, 0.4, 0, { parent: g })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.5, 6.0, 0.5, wht, sx * 2.2, 0.4, sz * 2.2, { parent: g })
  k.box(5.3, 0.3, 5.3, wht, 0, 6.4, 0, { parent: g })
  k.box(5.0, 0.18, 5.0, wht, 0, 6.7, 0, { parent: g })
  k.extrude(archPts(-0.85, 0, 1.7, 3.0), 0.12, wht, 0, 0.4, 2.48, { parent: g, holes: [archPts(-0.62, 0, 1.24, 2.7)] })
  k.extrude(archPts(-0.62, 0, 1.24, 2.7), 0.05, dark, 0, 0.4, 2.42, { parent: g })
  for (const sx of [-1.45, 1.45]) {
    k.extrude(archPts(sx - 0.38, 0, 0.76, 1.35), 0.08, wht, 0, 3.9, 2.46, { parent: g, holes: [archPts(sx - 0.26, 0, 0.52, 1.2)] })
    k.extrude(archPts(sx - 0.26, 0, 0.52, 1.2), 0.04, dark, 0, 3.9, 2.42, { parent: g })
  }
  // второй ярус с круглым слуховым окном
  k.box(3.9, 3.2, 3.9, yelBox(1.6, 1.4), 0, 6.88, 0, { parent: g })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.4, 3.2, 0.4, wht, sx * 1.78, 6.88, sz * 1.78, { parent: g })
  k.box(4.4, 0.26, 4.4, wht, 0, 10.08, 0, { parent: g })
  k.cyl(0.46, 0.46, 0.08, wht, 0, 8.45, 1.94, { parent: g, rx: 90, seg: 22 })
  k.cyl(0.32, 0.32, 0.06, dark, 0, 8.45, 1.98, { parent: g, rx: 90, seg: 22 })
  // ярус звона: четыре стены с арками, колокола
  const y3 = 10.34
  const w3 = 3.5
  const h3 = 3.5
  for (let i = 0; i < 4; i++) {
    const side = k.group(0, y3, 0, { parent: g, ry: i * 90 })
    k.extrude([[-w3 / 2, 0], [w3 / 2, 0], [w3 / 2, h3], [-w3 / 2, h3]], 0.32, yelExt, 0, 0, w3 / 2, { parent: side, holes: [archPts(-0.75, 0.45, 1.5, 2.6)] })
    k.extrude(archPts(-0.86, 0, 1.72, 2.72), 0.06, wht, 0, 0.42, w3 / 2 + 0.06, { parent: side, holes: [archPts(-0.75, 0, 1.5, 2.62)] })
    for (const px of [-1.62, 1.62]) k.box(0.3, h3, 0.1, wht, px, 0, w3 / 2 + 0.04, { parent: side })
  }
  k.box(4.0, 0.3, 4.0, wht, 0, y3 + h3, 0, { parent: g })
  k.box(3.2, 0.12, 0.12, k.mat('#3a2c20'), 0, y3 + 2.9, 0, { parent: g })
  const bell = (r: number, x: number, y: number) =>
    k.lathe([[0.37 * r, 0.0], [0.33 * r, 0.06 * r], [0.27 * r, 0.18 * r], [0.23 * r, 0.4 * r], [0.2 * r, 0.6 * r], [0.14 * r, 0.68 * r], [0.0, 0.7 * r]], bronze, x, y, 0, { parent: g })
  bell(1.5, 0, y3 + 1.85)
  bell(0.8, -0.95, y3 + 2.3)
  bell(0.8, 0.95, y3 + 2.3)
  // шатёр, барабанчик, маковка, крест
  k.cyl(0.2, 2.35, 4.2, green, 0, y3 + h3 + 0.3, 0, { parent: g, seg: 8, ry: 22.5 })
  k.cyl(0.28, 0.28, 0.5, wht, 0, y3 + h3 + 4.3, 0, { parent: g, seg: 12 })
  k.ball(0.42, gold, 0, y3 + h3 + 5.1, 0, { parent: g, scale: [1, 1.25, 1] })
  k.cyl(0.03, 0.08, 0.5, gold, 0, y3 + h3 + 5.55, 0, { parent: g })
  k.box(0.06, 1.0, 0.06, gold, 0, y3 + h3 + 5.9, 0, { parent: g })
  k.box(0.56, 0.06, 0.06, gold, 0, y3 + h3 + 6.5, 0, { parent: g })
  k.box(0.36, 0.05, 0.05, gold, 0, y3 + h3 + 6.2, 0, { parent: g, rz: -18 })
  k.bake(g)
  // галки на карнизах: «с колокольни посыпались галки»
  return [
    jackdaw(k, bx - 1.9, 6.88, bz + 2.55, 10),
    jackdaw(k, bx + 1.4, 6.88, bz + 2.55, -20),
    jackdaw(k, bx + 2.5, 6.88, bz + 0.6, -70),
    jackdaw(k, bx - 0.8, 10.34, bz + 2.1, 25),
    jackdaw(k, bx + 1.2, y3 + h3 + 0.3, bz + 1.95, -10),
  ]
}

function church(k: Kit): void {
  const g = k.group(21.2, 0, -23)
  const wht = k.texN(plaster('#e2dbc4', { worn: 0.5, key: 'sq-church' }), 3, 1.5, { rough: 0.95 })
  const green = k.texN(roofTin('#3f5a4e'), 3, 2, { rough: 0.8, metal: 0.2 })
  const dark = k.mat('#20252a', { rough: 1 })
  const gold = k.mat(OCHRE, { rough: 0.35, metal: 0.65 })
  k.box(8, 5.6, 11, wht, 0, 0, 0, { parent: g })
  roofZ(k, g, 8, 11, 5.6, 2.2, green, 0.4)
  g.children.slice(-2).forEach((m) => {
    m.position.x -= 4
    m.position.z += 5.5
  })
  for (const z of [-3.5, 0, 3.5]) k.extrude(archPts(-0.45, 0, 0.9, 2.0), 0.05, dark, -4.02, 1.8, z, { parent: g, ry: -90 })
  for (const x of [-2.4, 0, 2.4]) k.extrude(archPts(x - 0.45, 0, 0.9, 2.0), 0.05, dark, 0, 1.8, 5.53, { parent: g })
  k.cyl(1.3, 1.3, 2.2, wht, 0, 7.0, 0, { parent: g, seg: 16 })
  k.ball(1.5, k.mat('#3f5a4e', { rough: 0.7 }), 0, 9.6, 0, { parent: g, scale: [1, 1.2, 1] })
  k.cyl(0.04, 0.16, 0.9, gold, 0, 11.2, 0, { parent: g })
  k.box(0.07, 1.2, 0.07, gold, 0, 11.9, 0, { parent: g })
  k.box(0.6, 0.07, 0.07, gold, 0, 12.6, 0, { parent: g })
  k.bake(g)
}

// ───────────── бюстик поэта Жуковского ─────────────

/**
 * Сам бюстик вылеплен, как кукла, и отлит в меди: лицо, бакенбарды, кудри, сюртук со стоячим
 * воротом и шейным платком. Фигура «стоит» внутри цоколя — над срезом видны грудь, плечи и голова.
 */
const ZHUKOVSKY: DollLook = {
  id: 'zhukovsky-bust',
  h: 1.45,
  build: 1.04,
  skin: '#93593a',
  face: { long: 1.02, cheeks: 0.5, jaw: 1.0, brow: 0.55, nose: { len: 1.05, tip: 1.1 }, age: 0.2, ears: 0.1 },
  hair: { color: '#6e3e22', style: 'crop' },
  brows: '#6e3e22',
  eyes: { iris: '#93593a' },
  outfit: { top: 'jacket', coat: '#86512f', shirt: '#9a6040', tie: '#74442a', legs: '#86512f', boots: '#86512f', bootH: 0 },
}
/** Высота среза бюстика над подставкой. */
const BUST_TOP = 2.32

function bust(k: Kit, parent: THREE.Object3D): void {
  const s = ZHUKOVSKY.h / 1.75
  const w = s * (ZHUKOVSKY.build ?? 1)
  // корень куклы — так, чтобы середина груди пришлась на срез подставки
  const g = k.group(0, BUST_TOP - 1.2 * s, 0, { parent })
  const d = doll(k, ZHUKOVSKY, 0, 0, { armL: ARMS.down, armR: ARMS.down, head: [0, 3, 0] }, { parent: g })
  d.life = 0
  const copper = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.46, metalness: 0.32 })
  const plain = new THREE.MeshStandardMaterial({ color: '#8d5634', roughness: 0.46, metalness: 0.32 })
  d.root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return
    // рот и веки не нужны: медь не моргает
    const lid = o.geometry instanceof THREE.SphereGeometry && o.geometry.parameters.thetaLength < Math.PI * 0.9
    if (o.material instanceof THREE.MeshBasicMaterial || lid) o.visible = false
    else o.material = o.geometry.getAttribute('color') ? copper : plain
  })
  // ниже среза — внутри цоколя: ноги, таз, предплечья не нужны
  d.legL.a.visible = d.legR.a.visible = false
  d.armL.b.visible = d.armR.b.visible = false
  for (const c of d.pelvis.children) if (c instanceof THREE.Mesh) c.visible = false
  // романтические кудри «коком» и бакенбарды
  const cuD = k.mat('#6a3c22', { rough: 0.5, metal: 0.3 })
  const curls: [number, number, number, number][] = [
    [0, 0.118, 0.04, 1.1], [0.042, 0.11, 0.058, 1], [-0.042, 0.11, 0.058, 1], [0.074, 0.09, 0.03, 0.9], [-0.074, 0.09, 0.03, 0.9],
    [0.02, 0.1, 0.085, 0.85], [-0.024, 0.1, 0.083, 0.85], [0.05, 0.118, -0.01, 0.9], [-0.05, 0.118, -0.01, 0.9], [0, 0.12, -0.045, 1],
    [0.06, 0.09, -0.07, 0.85], [-0.06, 0.09, -0.07, 0.85], [0, 0.07, -0.1, 0.9], [0.08, 0.04, -0.05, 0.75], [-0.08, 0.04, -0.05, 0.75],
  ]
  for (const [x, y, z, r] of curls) k.ball(0.024 * s * r, cuD, x * s, y * s, z * s, { parent: d.head, scale: [1.25, 0.75, 1.05], seg: 10 })
  for (const sx of [-1, 1]) k.ball(0.02 * s, cuD, sx * 0.078 * s, -0.012 * s, 0.045 * s, { parent: d.head, scale: [0.6, 1.9, 0.9], seg: 10 })
  // мел на медной спине: заплатка по форме спины (верхний эллипсоид груди куклы)
  const cy = 0.27 * s
  const ry = 0.17 * s
  const rx = 0.168 * w * 1.04
  const rz = 0.112 * s * 1.08
  const geo = new THREE.PlaneGeometry(1, 1, 18, 6)
  const pos = geo.attributes.position
  const uv = geo.attributes.uv
  for (let i = 0; i < pos.count; i++) {
    const u = uv.getX(i)
    const v = uv.getY(i)
    const th = Math.PI + (0.5 - u) * 2.0
    const y = cy + 0.02 * s + (v - 0.5) * 0.15 * s
    const kk = Math.sqrt(Math.max(0.05, 1 - ((y - cy) / ry) ** 2))
    pos.setXYZ(i, Math.sin(th) * rx * kk, y, -0.004 * s + Math.cos(th) * rz * kk)
  }
  geo.computeVertexNormals()
  const chalk = new THREE.MeshStandardMaterial({ map: chalkTex(), transparent: true, depthWrite: false, roughness: 1, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 })
  const patch = new THREE.Mesh(geo, chalk)
  patch.receiveShadow = true
  d.torso.add(patch)
}

function monument(k: Kit): void {
  const g = k.group(MON[0], 0, MON[2])
  const granite = k.mat('#9d968a', { rough: 0.9 })
  const stone = k.texN(plaster('#cdc4aa', { worn: 0.6, key: 'sq-stone' }), 1, 1.6, { rough: 0.85 })
  const stoneD = k.mat('#b4aa90', { rough: 0.9 })
  k.box(1.9, 0.2, 1.9, granite, 0, 0, 0, { parent: g })
  k.box(1.5, 0.18, 1.5, granite, 0, 0.2, 0, { parent: g })
  k.box(1.08, 0.16, 1.08, stoneD, 0, 0.38, 0, { parent: g })
  k.box(0.98, 0.06, 0.98, stoneD, 0, 0.54, 0, { parent: g })
  k.box(0.86, 1.38, 0.86, stone, 0, 0.6, 0, { parent: g })
  k.box(0.94, 0.06, 0.94, stoneD, 0, 1.98, 0, { parent: g })
  k.box(1.02, 0.1, 1.02, stoneD, 0, 2.04, 0, { parent: g })
  k.box(0.9, 0.06, 0.9, stoneD, 0, 2.14, 0, { parent: g })
  k.box(0.5, BUST_TOP - 2.2, 0.42, granite, 0, 2.2, 0, { parent: g })
  k.plane(0.6, 1.05, k.mat('#ffffff', { map: inscriptionTex(), rough: 0.85 }), 0, 1.3, 0.432, { parent: g })
  k.plane(0.8, 0.1, k.mat('#ffffff', { map: nameTex(), rough: 0.85 }), 0, 1.92, 0.432, { parent: g })
  // столбики с цепями вокруг
  const iron = k.mat('#1e1b18', { rough: 0.6, metal: 0.4 })
  const c = 1.45
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    k.cyl(0.035, 0.045, 0.62, iron, sx * c, 0, sz * c, { parent: g, seg: 8 })
    k.ball(0.05, iron, sx * c, 0.64, sz * c, { parent: g, seg: 8 })
  }
  k.bake(g)
  bust(k, g)
  const [mx, , mz] = MON
  const corners: V3[] = [[mx - c, 0.55, mz - c], [mx + c, 0.55, mz - c], [mx + c, 0.55, mz + c], [mx - c, 0.55, mz + c]]
  for (let i = 0; i < 4; i++) wire(k, corners[i], corners[(i + 1) % 4], 0.16)
}

// ───────────── палатка Прусиса ─────────────

/** Палатка: прилавок, полки с товаром, связка бубликов, весы, полосатый тент, фонарь. */
function stall(k: Kit): { awning: THREE.Group; flap: THREE.Group } {
  const ry = -18
  const g = k.group(STALL[0], 0, STALL[2], { ry })
  const woodTex = planks('#7a6046', { dir: 'v', n: 9, worn: 0.85, key: 'sq-stall' })
  const wood = k.texN(woodTex, 2, 1, { rough: 1 })
  const woodSide = k.texN(woodTex, 1.3, 1, { rough: 1 })
  const post = k.mat('#4a3a2a', { rough: 1 })
  const W = 2.3
  const D = 1.5
  k.box(W, 1.02, D, wood, 0, 0, 0, { parent: g })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.09, 2.32, 0.09, post, sx * (W / 2 - 0.045), 0, sz * (D / 2 - 0.045), { parent: g })
  k.box(W, 1.3, 0.05, wood, 0, 1.02, -D / 2 + 0.03, { parent: g })
  for (const sx of [-1, 1]) k.box(0.05, 1.3, D, woodSide, sx * (W / 2 - 0.025), 1.02, 0, { parent: g })
  k.box(W + 0.16, 0.06, 0.62, k.mat('#a08460', { rough: 0.9 }), 0, 1.02, D / 2 - 0.2, { parent: g })
  // полки
  const shelf = k.mat('#5a4632', { rough: 1 })
  for (const sy of [1.42, 1.82]) k.box(W - 0.14, 0.035, 0.32, shelf, 0, sy, -D / 2 + 0.22, { parent: g })
  // банки с монпансье и пачки папирос
  const jarCols = ['#b6452f', '#d8b35a', '#8fb7a0', '#e8dcc0', '#9a6a8a', '#c98a4a']
  for (let i = 0; i < 6; i++) {
    const jx = -0.85 + i * 0.34
    k.cyl(0.07, 0.07, 0.2, k.mat(jarCols[i], { rough: 0.35 }), jx, 1.455, -D / 2 + 0.22, { parent: g, seg: 10 })
    k.cyl(0.075, 0.075, 0.03, k.mat('#7a7468', { rough: 0.4, metal: 0.4 }), jx, 1.655, -D / 2 + 0.22, { parent: g, seg: 10 })
  }
  const packs = ['#efe6d0', '#b6452f', '#3f6a55', '#d7a03a', '#efe6d0', '#22364a']
  for (let i = 0; i < 12; i++) k.box(0.13, 0.08, 0.05, k.mat(packs[i % packs.length], { rough: 0.8 }), -0.95 + (i % 6) * 0.38 + Math.floor(i / 6) * 0.07, 1.855 + Math.floor(i / 6) * 0.08, -D / 2 + 0.24, { parent: g, ry: (i % 3) * 6 })
  // весы с гирьками
  const brass = k.mat('#b9903e', { rough: 0.35, metal: 0.65 })
  k.box(0.36, 0.06, 0.16, k.mat('#2a2420'), 0.6, 1.08, D / 2 - 0.25, { parent: g })
  for (const sx of [-1, 1]) k.cyl(0.08, 0.06, 0.03, brass, 0.6 + sx * 0.14, 1.14, D / 2 - 0.25, { parent: g, seg: 14 })
  k.cyl(0.02, 0.025, 0.05, brass, 0.38, 1.08, D / 2 - 0.1, { parent: g })
  k.cyl(0.015, 0.02, 0.035, brass, 0.33, 1.08, D / 2 - 0.1, { parent: g })
  // мешок семечек, гранёный стакан-мерка
  k.ball(0.2, k.mat('#a8936c', { rough: 1 }), -0.65, 1.2, D / 2 - 0.26, { parent: g, scale: [1, 0.8, 0.85] })
  k.ball(0.15, k.mat('#2e2620', { rough: 1 }), -0.65, 1.32, D / 2 - 0.26, { parent: g, scale: [1, 0.25, 1] })
  k.cyl(0.035, 0.03, 0.09, k.mat('#c9d4d0', { rough: 0.15, metal: 0.1 }), -0.38, 1.08, D / 2 - 0.12, { parent: g, seg: 8 })
  // вывески
  board(k, signTex('sq-prusis', 1.6, 0.42, [{ text: 'ПРУСИС', size: 0.26, color: INK, ls: 0.16 }], { bg: PAPER, border: INK, worn: 0.6 }), 1.4, 0.36, 0, 0.66, D / 2 + 0.02, { parent: g })
  // складная доска-«раскладушка» у прилавка
  const fold = k.group(-W / 2 - 0.45, 0, D / 2 + 0.15, { parent: g, ry: 14 })
  const sandwich = signTex('sq-papirosy', 0.9, 1.3, [{ text: 'ПАПИ-', size: 0.2, color: PAPER }, { text: 'РОСЫ', size: 0.2, color: PAPER }, { text: 'СПИЧКИ', size: 0.15, color: OCHRE }, { text: 'БУБЛИКИ', size: 0.15, color: OCHRE }], { bg: '#22364a', border: PAPER, worn: 0.7 })
  for (const s of [1, -1]) {
    // две доски домиком: низы врозь, верхи сходятся
    const leaf = k.group(0, 0, s * 0.15, { parent: fold, rx: -s * 12 })
    k.box(0.5, 0.74, 0.025, k.mat('#2a2f36', { rough: 1 }), 0, 0, 0, { parent: leaf })
    k.plane(0.44, 0.64, k.mat('#ffffff', { map: sandwich, rough: 0.9 }), 0, 0.38, s * 0.015, { parent: leaf, ry: s > 0 ? 0 : 180 })
  }
  k.bake(g)
  // связка бубликов на гвозде
  const bub = k.mat('#c08a46', { rough: 0.85 })
  for (let i = 0; i < 7; i++) {
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.022, 6, 12), bub)
    const a = (i / 6 - 0.5) * 1.6
    t.position.set(-0.78 + Math.sin(a) * 0.28, 1.86 - Math.cos(a) * 0.28 + 0.1, D / 2 - 0.08)
    t.rotation.set(0.2, 0.3 * i, a)
    t.castShadow = true
    g.add(t)
  }
  k.tube([[-1.06, 2.0, D / 2 - 0.08], [-0.78, 1.66, D / 2 - 0.08], [-0.5, 2.0, D / 2 - 0.08]], 0.005, k.mat('#cbb98f'), { parent: g })
  // фонарь под тентом
  const lantern = k.group(0.7, 1.95, 0.25, { parent: g })
  k.box(0.16, 0.22, 0.16, k.mat('#1e1b18', { metal: 0.4, rough: 0.6 }), 0, 0, 0, { parent: lantern })
  const flame = k.ball(0.06, k.glow('#ffd98a'), 0, 0.11, 0, { parent: lantern })
  k.timed.push((t) => (flame.visible = LIT.includes(t)))
  k.lamp(0.7, 2.0, 0.42, '#ffb060', 5.5, 6.5, LIT, g)
  // тент и фестоны — отдельно: их треплет ветер
  const aw = k.group(STALL[0], 0, STALL[2], { ry })
  const awning = k.group(0, 2.32, 0.1, { parent: aw })
  const stripes = k.mat('#ffffff', { map: awningTex(), rough: 0.95, side: THREE.DoubleSide })
  k.box(W + 0.5, 0.025, D + 0.75, stripes, 0, 0, 0.18, { parent: awning, rx: 9 })
  const flap = k.group(0, -0.08, 0.18 + (D + 0.75) / 2, { parent: awning })
  const scallop: [number, number][] = [[(W + 0.5) / 2, 0], [-(W + 0.5) / 2, 0]]
  const n = 8
  for (let s = 0; s < n; s++) {
    const x0 = -(W + 0.5) / 2 + ((W + 0.5) * s) / n
    for (let j = 0; j <= 6; j++) {
      const t = j / 6
      scallop.push([x0 + ((W + 0.5) / n) * t, -0.2 - Math.sin(t * Math.PI) * 0.09])
    }
  }
  k.extrude(scallop, 0.02, stripes, 0, 0.0, 0.01, { parent: flap })
  return { awning, flap }
}

// ───────────── уличный фонарь ─────────────

function streetLamp(k: Kit, x: number, z: number, ry = 0): void {
  const g = k.group(x, 0, z, { ry })
  const wood = k.mat('#3b3129', { rough: 1 })
  const iron = k.mat('#1e1b18', { rough: 0.6, metal: 0.4 })
  k.cyl(0.075, 0.1, 3.2, wood, 0, 0, 0, { parent: g })
  k.box(0.62, 0.05, 0.05, iron, 0.28, 3.05, 0, { parent: g })
  k.box(0.04, 0.4, 0.04, iron, 0.18, 2.72, 0, { parent: g, rz: -45 })
  const lx = 0.52
  k.box(0.22, 0.03, 0.22, iron, lx, 2.5, 0, { parent: g })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.02, 0.32, 0.02, iron, lx + sx * 0.1, 2.53, sz * 0.1, { parent: g })
  k.cyl(0.02, 0.17, 0.14, iron, lx, 2.85, 0, { parent: g, seg: 4, ry: 45 })
  k.ball(0.03, iron, lx, 3.01, 0, { parent: g })
  k.bake(g)
  const glass = k.box(0.19, 0.29, 0.19, k.mat('#c8c0a8', { rough: 0.2, transparent: true, opacity: 0.35 }), lx, 2.54, 0, { parent: g, cast: false })
  const flame = k.ball(0.055, k.glow('#ffd98a'), lx, 2.66, 0, { parent: g })
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffc070'), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }))
  halo.position.set(lx, 2.66, 0)
  halo.scale.setScalar(1.1)
  g.add(halo)
  k.timed.push((t) => {
    flame.visible = halo.visible = LIT.includes(t)
    ;(glass.material as THREE.MeshStandardMaterial).emissive.set(LIT.includes(t) ? '#6a4a20' : '#000000')
  })
  k.lamp(lx, 2.6, 0, '#ffb060', 13, 13, LIT, g)
}

// ───────────── люди ─────────────

/** Старик с седой бородой (горожанин той же лепки, другая голова). */
const OLDMAN: DollLook = {
  ...TOWNSMAN,
  id: 'townsman-old',
  face: { age: 0.9, cheeks: -0.2, brow: 0.6 },
  hair: { color: '#cfc9bc', style: 'thin' },
  brows: '#bdb7aa',
  stache: { color: '#d9d2c0', style: 'walrus', size: 1.05 },
  beard: { color: '#d9d2c0', style: 'full', size: 1.1 },
}
/** Горожанин в котелке. */
const BOWLER: DollLook = { ...TOWNSMAN, id: 'townsman-bowler', hat: { type: 'bowler', color: '#1f1b18' }, stache: { color: '#6d665a', style: 'walrus', size: 1.0 } }
/** Горожанка в красном платке. */
const REDSCARF: DollLook = { ...TOWNSWOMAN, id: 'townswoman-red', hat: { type: 'kerchief', color: '#a8301e' } }
/** Прусис в фартуке палаточника. */
const PRUSIS_APRON: DollLook = { ...PRUSIS, id: 'prusis-apron', outfit: { ...PRUSIS.outfit, apron: '#d8ceb2' } }

interface Citizen {
  d: Doll
  x: number
  z: number
  pose: Pose
  /** Куда уходит, когда горожане расходятся. */
  exit: [number, number]
  /** На кого поглядывает по очереди. */
  looks: string[]
  ph: number
  period: number
  leaving: boolean
  /** Насколько можно отвернуть голову. */
  clamp: number
}

function people(k: Kit): void {
  const all: Citizen[] = []
  const add = (look: DollLook, x: number, z: number, pose: Pose, exit: [number, number], looks: string[]): Doll => {
    const d = doll(k, look, x, z, pose)
    all.push({ d, x, z, pose, exit, looks, ph: all.length * 1.37, period: 3.2 + (all.length % 3) * 0.9, leaving: false, clamp: 72 })
    return d
  }
  // слева от бюстика — горожане; справа — парикмахер, горожанка, Прусис у палатки
  const old = add(OLDMAN, -1.6, -5.0, { turn: 48, armL: ARMS.crossed, armR: ARMS.crossedB }, [OSYP, -24], ['barber', 'barber', 'prusis', 'bust'])
  const red = add(REDSCARF, -2.4, -5.95, { turn: 38, armL: ARMS.front, armR: ARMS.front }, [-17, 5], ['barber', 'left', 'barber', 'prusis'])
  const man = add(TOWNSMAN, -3.15, -4.7, { turn: 52, armL: ARMS.back, armR: ARMS.back }, [-21, -13.5], ['barber', 'prusis', 'barber', 'right'])
  const bowler = add(BOWLER, -4.0, -5.75, { turn: 40, armL: [22, -8, 72, -30], armR: ARMS.down }, [-23, -5], ['barber', 'barber', 'left', 'prusis'])
  const woman = add(TOWNSWOMAN, 2.55, -5.85, { turn: -32, armL: ARMS.front, armR: ARMS.chest }, [4.6, -14.6], ['barber', 'left', 'prusis', 'barber'])
  const capMan = add(TOWNSMAN, 3.5, -4.85, { turn: -44, armL: ARMS.down, armR: [32, -6, 62, -20] }, [17, 4], ['barber', 'prusis', 'left', 'barber'])
  capMan.hat(true, 'R')
  const barber = add(BARBER, 1.15, -4.35, { turn: -28, armL: [32, 6, 70, -30], armR: [42, -12, 78, -20] }, [15, 7], ['left', 'left', 'prusis', 'left'])
  const prusis = add(PRUSIS_APRON, 5.45, -4.7, { turn: -48, armL: [36, -10, 86, -30], armR: [52, -14, 96, -20] }, [STALL[0] + 0.9, STALL[2] - 1.6], ['barber', 'barber', 'left', 'barber'])
  // говорящие держат лицо к зрителю: голова поворачивается не дальше, чем на 32–40°
  all[6].clamp = 32
  all[7].clamp = 40
  // кто говорит репликами романа: реплики «@town» — каждый раз другой горожанин
  k.talker('barber', barber)
  k.talker('prusis', prusis)
  const townies = [old, bowler, woman, man, red, capMan]
  let nextTown = 0
  k.talker('town', {
    say(sec: number) {
      const here = townies.filter((d) => d.root.visible)
      if (here.length) here[nextTown++ % here.length].say(sec)
    },
  })

  // «Огонек» в руке у парикмахера, расческа и ножницы в нагрудном кармане
  const mag = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.24, 12, 1, false), k.mat('#ffffff', { map: ogonekTex(), rough: 0.9 }))
  mag.position.set(0, -0.085, 0.03)
  mag.rotation.z = Math.PI / 2
  mag.castShadow = true
  barber.armL.c.add(mag)
  const pocket = k.group(0.085, 0.28, 0.108, { parent: barber.torso })
  k.box(0.012, 0.08, 0.004, k.mat('#2a2420', { rough: 0.6 }), -0.012, 0.04, 0, { parent: pocket })
  k.box(0.006, 0.07, 0.004, k.mat('#c9ccc8', { rough: 0.3, metal: 0.8 }), 0.012, 0.035, 0.002, { parent: pocket, rz: 8 })
  k.box(0.006, 0.07, 0.004, k.mat('#c9ccc8', { rough: 0.3, metal: 0.8 }), 0.016, 0.035, 0.002, { parent: pocket, rz: -8 })

  // Ипполит Матвеевич — «по-гимназически, зажав в кулаке рецепт»
  const ipp = ippolit(k, OSYP, -64, { turn: 180, bow: 7, armR: [44, -8, 74, -30], head: [0, 4] }, { hat: true })
  const recipe = k.plane(0.06, 0.085, k.mat('#fffdf2', { rough: 0.9, side: THREE.DoubleSide }), 0, -0.1, 0.035, { parent: ipp.armR.c, rx: 70 })
  void recipe
  ipp.root.visible = false

  const pos = (d: Doll): [number, number] => [d.root.position.x, d.root.position.z]
  const target = (name: string, c: Citizen): [number, number] => {
    if (name === 'barber') return pos(barber)
    if (name === 'prusis') return pos(prusis)
    if (name === 'bust') return [MON[0], MON[2]]
    if (name === 'left') return [-2.8, -5.3]
    if (name === 'right') return [3.0, -5.3]
    return [c.d.root.position.x, c.d.root.position.z + 1]
  }
  const yawTo = (d: Doll, tx: number, tz: number, lim: number) => {
    let a = Math.atan2(tx - d.root.position.x, tz - d.root.position.z) / D2R - d.v.turn
    while (a > 180) a -= 360
    while (a < -180) a += 360
    return clamp(a, -lim, lim)
  }

  let crowdSt = '-'
  let ippOn = false
  let ippGen = 0
  let ippSeen = 0
  let silent = false
  const home = (c: Citizen) => {
    c.leaving = false
    c.d.root.visible = true
    c.d.place(c.x, c.z, c.pose.turn ?? 0).set(c.pose)
    c.d.set({ bow: 0, lean: 0 })
    c.d.v.headY = 0
    c.d.v.headX = 3
  }
  k.flagHooks.push((f) => {
    const st = f.crowd === '1' ? 'on' : 'off'
    if (st !== crowdSt) {
      const was = crowdSt
      crowdSt = st
      if (st === 'on') all.forEach(home)
      else if (was === '-') all.forEach((c) => (c.d.root.visible = false))
      else {
        // «Граждане не стали понапрасну терять время и разошлись»
        all.forEach((c, i) => {
          c.leaving = true
          void c.d
            .wait(0.2 + ((i * 7) % 5) * 0.35)
            .then(() => {
              if (crowdSt !== 'off') return
              void c.d.pose({ armL: ARMS.down, armR: ARMS.down, bow: 0, head: [0, 3] }, 0.5)
              return c.d.walkTo(c.exit[0], c.exit[1], 1.15 + (i % 3) * 0.12)
            })
            .then(() => {
              if (crowdSt === 'off') c.d.root.visible = false
            })
        })
      }
    }
    // «в конце Осыпной улицы показался Ипполит Матвеевич» — и бежит в аптеку
    const on = f.ipp === '1'
    if (on !== ippOn) {
      ippOn = on
      const gen = ++ippGen
      ipp.root.visible = on
      if (on) {
        ippSeen = 0
        ipp.place(OSYP + 0.3, -64, 180).set({ bow: 7, armR: [44, -8, 74, -30], head: [0, 4] })
        void (async () => {
          await ipp.walkTo(OSYP + 0.5, -21, 1.85)
          if (gen !== ippGen) return
          await ipp.walkTo(-27, -13.4, 1.85)
          if (gen === ippGen) ipp.root.visible = false
        })()
      } else ipp.place(OSYP, -64, 180)
    }
  })
  // «Замолчали и горожане, каждый по-своему размышляя о таинственных силах гемоглобина»
  k.timed.push((t) => (silent = t === 'moon' || t === 'night'))

  k.anim((t, dt) => {
    if (crowdSt !== 'on' && !all.some((c) => c.leaving)) return
    const kk = Math.min(1, dt * 2.6)
    if (ippOn) ippSeen += dt
    const ippVisible = ippOn && ipp.root.visible
    // общий протяжный вздох
    const sigh = Math.sin(clamp(((t % 15) - 1) / 2.2, 0, 1) * Math.PI)
    // кто сейчас произносит реплику (куклы шевелят губами по реплике из сценария)
    const barberTalks = barber.v.talk > 0.15
    const prusisTalks = prusis.v.talk > 0.15
    const anyone = all.some((c) => c.d.v.talk > 0.15)
    for (const c of all) {
      const d = c.d
      if (!d.root.visible || c.leaving) continue
      let tx: number
      let tz: number
      let nod = 4
      if (ippVisible && ippSeen > 0.3 + (c.ph % 1.2)) {
        ;[tx, tz] = pos(ipp)
        nod = -1
      } else {
        const slot = Math.floor((t + c.ph) / c.period) % c.looks.length
        ;[tx, tz] = target(c.looks[slot], c)
        if (silent) nod = 13 + (c.ph % 3) * 2
      }
      d.v.headY += (yawTo(d, tx, tz, c.clamp) - d.v.headY) * kk
      d.v.headX += (nod - d.v.headX) * kk
      if (d === barber || d === prusis) continue
      d.v.bow = silent ? 4 : sigh * 5
      // «велись оживленные разговоры»: пока никто не держит реплику, горожане перешёптываются
      if (!silent && !ippVisible && !anyone && Math.sin(t * 0.7 + c.ph * 3) > 0.99) d.say(0.6)
    }
    // парикмахер «и тут не упустил случая выказать свои познания в медицинской области»
    if (barber.root.visible && !all[6].leaving) {
      if (barberTalks) {
        barber.v.armR0 = 52 + Math.sin(t * 2.3) * 22
        barber.v.armR2 = 84 + Math.sin(t * 1.7 + 1) * 24
        barber.v.armR1 = -14 + Math.sin(t * 1.1) * 8
        barber.v.armL0 = 34 + Math.sin(t * 1.3) * 8
        barber.v.bow = 4 + Math.sin(t * 1.1) * 2
      } else {
        barber.v.armR0 += (36 - barber.v.armR0) * kk
        barber.v.armR2 += (74 - barber.v.armR2) * kk
        barber.v.bow += (0 - barber.v.bow) * kk
        // «опасливо оглянувшись»
        if (silent) barber.v.headY = Math.sin(t * 0.6) * 40
      }
    }
    // «Бывший пролетарий умственного труда, а ныне палаточник Прусис даже разнервничался»
    if (prusis.root.visible && !all[7].leaving) {
      if (prusisTalks) {
        prusis.v.armR0 = 70 + Math.sin(t * 3.4) * 24
        prusis.v.armR2 = 100 + Math.sin(t * 2.6) * 20
        prusis.v.armL0 = 48 + Math.sin(t * 2.9 + 1) * 18
        prusis.v.armL2 = 90 + Math.sin(t * 3.1) * 16
        prusis.v.lean = Math.sin(t * 1.9) * 2
      } else {
        // поправляет пенсне
        const fix = smooth(0.82, 0.95, Math.sin(t * 0.45)) * (silent ? 0 : 1)
        prusis.v.armR0 += (52 + fix * 80 - prusis.v.armR0) * kk
        prusis.v.armR2 += (96 + fix * 46 - prusis.v.armR2) * kk
        prusis.v.armL0 += (36 - prusis.v.armL0) * kk
        prusis.v.armL2 += (86 - prusis.v.armL2) * kk
        prusis.v.lean += (0 - prusis.v.lean) * kk
      }
    }
    // «бог дал, бог и взял» — горожанка крестится: лоб, грудь, правое плечо, левое
    if (woman.root.visible && !all[4].leaving && !ippVisible && !silent) {
      const q = (t + 4) % 17
      if (q < 3) {
        const keys: number[][] = [
          [20, -14, 122, -72],
          [118, -34, 152, -40],
          [56, -24, 132, -60],
          [74, -6, 150, -40],
          [78, -40, 150, -50],
          [20, -14, 122, -72],
        ]
        const seg = (q / 3) * (keys.length - 1)
        const i = Math.min(keys.length - 2, Math.floor(seg))
        const f = smooth(0, 1, seg - i)
        for (let j = 0; j < 4; j++) woman.v['armR' + j] = keys[i][j] + (keys[i + 1][j] - keys[i][j]) * f
        woman.v.bow = Math.sin((q / 3) * Math.PI) * 9
      }
    }
    // «Опять в аптеку побежал» — горожанка показывает рукой
    if (red.root.visible && !all[1].leaving) {
      const point = ippVisible && ippSeen > 0.8 ? 1 : 0
      red.v.armR0 += (16 + point * 66 - red.v.armR0) * kk
      red.v.armR1 += (-12 + point * 10 - red.v.armR1) * kk
      red.v.armR2 += (60 - point * 48 - red.v.armR2) * kk
    }
  })
}

// ───────────── ветер, дым, птицы ─────────────

function life(k: Kit, smokeAt: V3[], trees: THREE.Group[], loose: THREE.Group[], stallParts: { awning: THREE.Group; flap: THREE.Group }, birds: THREE.Group[], roosterHead: THREE.Group): void {
  let wind = 0
  // дым из труб — «был час ужина»
  const puffs = smokeAt.flatMap(([x, y, z], j) => [0, 1, 2, 3].map((i) => ({ s: k.puff('#cfc8b4', 0.8, x, y + i, z, 0.35), x, y, z, i, j })))
  k.anim((t) => {
    for (const p of puffs) {
      const q = (t * 0.2 + p.i / 4 + p.j * 0.13) % 1
      p.s.position.set(p.x + q * (0.8 + wind * 5), p.y + q * (3.2 - wind * 1.6), p.z)
      p.s.scale.setScalar(0.5 + q * 1.9)
      p.s.material.opacity = 0.36 * (1 - q)
    }
    // галки поворачивают головы, петух поклёвывает
    birds.forEach((b, i) => {
      const head = b.userData.head as THREE.Group
      head.rotation.y = Math.sin(t * 0.8 + i * 2.1) > 0.6 ? 0.7 : Math.sin(t * 0.5 + i) * 0.3
    })
    roosterHead.rotation.x = Math.max(0, Math.sin(t * 0.9)) ** 8 * 0.6
    roosterHead.rotation.y = Math.sin(t * 0.37) * 0.5
  })
  // «Подул ветер»: сор и прошлогодние листья через всю площадь, гнутся деревья, хлопает тент
  const bits: { m: THREE.Mesh; z: number; y: number; d: number; sp: number; rx: number }[] = []
  const paper = k.mat('#efe6d0', { rough: 0.9, side: THREE.DoubleSide })
  const leaf = k.mat('#8a6a3c', { rough: 0.9, side: THREE.DoubleSide })
  for (let i = 0; i < 26; i++) {
    const s = 0.1 + k.rnd() * 0.14
    const m = k.plane(s, s * (0.6 + k.rnd() * 0.5), i % 3 === 0 ? paper : leaf, -30, 0.2, 0, { cast: true })
    m.visible = false
    bits.push({ m, z: -12 + k.rnd() * 17, y: 0.1 + k.rnd() * 1.4, d: k.rnd() * 0.35, sp: 0.8 + k.rnd() * 0.5, rx: k.rnd() * 6 })
  }
  k.fx('wind', 4.2, (p) => {
    wind = p >= 1 ? 0 : Math.sin(Math.PI * p) ** 0.6
    for (const b of bits) {
      const q = clamp((p - b.d) / 0.62, 0, 1) * b.sp
      b.m.visible = p < 1 && q > 0 && q < 1
      b.m.position.set(-26 + q * 52, b.y + Math.sin(q * 9 + b.rx) * 0.5 + q * 1.2, b.z + Math.sin(q * 4 + b.rx) * 1.2)
      b.m.rotation.set(q * 14 + b.rx, q * 9, q * 11)
    }
    trees.forEach((tr, i) => {
      tr.rotation.z = -wind * (0.035 + Math.sin(p * 26 + i) * 0.02)
      tr.rotation.x = wind * Math.sin(p * 19 + i * 2) * 0.012
    })
    stallParts.flap.rotation.x = -wind * (0.5 + Math.sin(p * 60) * 0.35)
    stallParts.awning.rotation.x = wind * Math.sin(p * 44) * 0.035
    for (const sh of loose) sh.rotation.y = -(sh.userData.side as number) * (0.5 + wind * (0.6 + Math.sin(p * 30) * 0.5))
    // галки снимаются с карнизов и кружат над площадью
    birds.forEach((b, i) => {
      const home = b.userData.home as THREE.Vector3 | undefined
      if (!home) b.userData.home = b.position.clone()
      const h0 = b.userData.home as THREE.Vector3
      const up = smooth(0.05, 0.25, p) * (1 - smooth(0.78, 0.98, p))
      const a = p * 7 + i * 1.3
      b.position.set(h0.x + (Math.cos(a) * 5 - 2) * up, h0.y + (4 + Math.sin(a * 1.3) * 1.5) * up, h0.z + (Math.sin(a) * 4 + 3) * up)
      b.rotation.z = up * Math.sin(p * 90 + i) * 0.35
    })
  })
}

// ───────────── свет по времени суток ─────────────

const times: Record<string, TimePreset> = {
  evening: {
    sky: ['#7d95a4', '#b5c8c8', '#e8d0b2'],
    sun: { dir: [-0.6, 0.3, -0.7], color: '#ffd4a0', power: 2.1 },
    hemi: { sky: '#a3b8c6', ground: '#4a4038', power: 0.8 },
    fog: { color: '#b7bfbb', density: 0.013 },
    sat: 0.36,
    clouds: { color: '#f3d9c2', opacity: 0.45 },
    vignette: 0.5,
  },
  // «на фоне иссякающей зари»: закат догорает за Осыпной улицей, в домиках зажигают лампы
  dusk: {
    sky: ['#17232f', '#3a4756', '#d2683a'],
    sun: { dir: [-0.55, 0.12, -0.83], color: '#ff9a5a', power: 1.25 },
    hemi: { sky: '#56688a', ground: '#2a221c', power: 0.92 },
    fog: { color: '#5b4c4a', density: 0.016 },
    exposure: 1.22,
    sat: 0.42,
    stars: 0.25,
    clouds: { color: '#e0825a', opacity: 0.4 },
    lit: true,
    vignette: 0.6,
  },
  // «когда поднялась луна и ее мятный свет озарил миниатюрный бюстик Жуковского» — луна за бюстиком
  moon: {
    sky: ['#06141a', '#0f2a30', '#1d4a44'],
    sun: { dir: [0.38, 0.5, -0.78], color: '#a9e6c4', power: 1.8 },
    hemi: { sky: '#2a6058', ground: '#0e1a17', power: 0.8 },
    fog: { color: '#12302d', density: 0.014 },
    exposure: 1.28,
    sat: 0.22,
    disc: { pos: [46, 34, -220], r: 8.5, color: '#dcf6e3', glow: 0.5 },
    stars: 0.9,
    clouds: { color: '#2e5a52', opacity: 0.35 },
    lit: true,
    ink: '#05110e',
    paper: '#c6efd4',
    vignette: 0.62,
  },
  night: {
    sky: ['#04080b', '#0a1218', '#121d25'],
    sun: { dir: [0.2, 0.8, -0.5], color: '#8fa3b8', power: 0.5 },
    hemi: { sky: '#1c2a36', ground: '#07090a', power: 0.5 },
    fog: { color: '#0b1318', density: 0.018 },
    exposure: 1.25,
    sat: 0.25,
    stars: 0.8,
    lit: true,
    ink: '#04070a',
    paper: '#c9d3da',
    vignette: 0.7,
  },
}

export const square3d: Scene3D = {
  id: 'square',
  title: 'Старопанская площадь',
  fov: 30,
  shadow: { center: [1, 0, -8], size: 24 },
  cast: [IPPOLIT_HAT, BARBER, PRUSIS_APRON, TOWNSMAN, TOWNSWOMAN, OLDMAN, BOWLER, REDSCARF, ZHUKOVSKY],
  defaultTime: 'dusk',
  times,
  build(k) {
    ground(k)
    farTown(k)
    osypnaya(k)
    const smoke: V3[] = []
    const loose: THREE.Group[] = []
    woodHouse(k, { x: -23.6, z: FAR, w: 7.0, logs: '#6e5038', shutter: '#4f7f7a', wins: [1.5, 3.5, 5.5], samovar: [2], dark: [0], chimney: 4.6 }, smoke, loose)
    const roosterHead = coop(k)
    woodHouse(k, { x: 2.5, z: FAR - 0.6, w: 7.0, logs: '#74563c', shutter: '#9a5a3a', wins: [1.45, 3.5, 5.55], samovar: [0], gable: true, chimney: 5.2, loose: 2 }, smoke, loose)
    woodHouse(k, { x: 25.5, z: FAR + 0.4, w: 8.0, logs: '#6a4e38', shutter: '#5a7a9a', wins: [1.5, 3.9, 6.4], samovar: [1], chimney: 2.2 }, smoke, loose)
    // низкий забор за памятником; ворота к колокольне
    const fenceM = k.texN(planks('#5a4836', { dir: 'v', n: 14, worn: 0.9, key: 'sq-fence' }), 3, 1, { rough: 1 })
    k.box(4.2, 1.5, 0.06, fenceM, 0.3, 0, FAR - 0.4)
    k.box(1.6, 1.8, 0.06, fenceM, 10.25, 0, FAR - 0.6)
    k.box(2.4, 1.8, 0.06, fenceM, 17.2, 0, FAR - 1.4)
    const birds = belfry(k)
    church(k)
    monument(k)
    const stallParts = stall(k)
    streetLamp(k, -5.4, -3.4, 0)
    streetLamp(k, 2.45, -3.35, 0)
    // отсвет противоположной стороны неба: мягкий холодный свет на фасады и лица
    const fill = new THREE.PointLight('#8394b8', 0, 60, 1.6)
    fill.position.set(0, 10, 16)
    k.root.add(fill)
    const FILL: Record<string, [string, number]> = { evening: ['#c8cfd8', 30], dusk: ['#8394b8', 70], moon: ['#7fb8a4', 42], night: ['#6d7f94', 24] }
    k.timed.push((t) => {
      const [c, p] = FILL[t] ?? ['#ffffff', 0]
      fill.color.set(c)
      fill.intensity = p
    })
    // деревья и столбы
    const trees = [
      tree(k, -3.4, -20, 9.5, '#30271f', 7),
      tree(k, 17.6, -12.6, 9.8, '#30271f', 11),
      tree(k, -18.8, -11.5, 8.4, '#2d241d', 3),
      tree(k, 6.5, -24, 11, '#30271f', 17),
      tree(k, -27, -9, 9, '#2a221b', 23),
      tree(k, 24, -9, 8.6, '#2a221b', 29),
    ]
    pole(k, -19.5, -13.9, 8.2)
    pole(k, -9.3, -13.8, 8.4)
    pole(k, 9.9, -13.9, 8.2)
    pole(k, 27, -13.6, 8.3)
    for (const dy of [0, 0.5]) {
      wire(k, [-40, 7.6 - dy, -14], [-19.5, 7.6 - dy, -13.9], 1.0)
      wire(k, [-19.5, 7.6 - dy, -13.9], [-9.3, 7.8 - dy, -13.8], 0.7)
      wire(k, [-9.3, 7.8 - dy, -13.8], [9.9, 7.6 - dy, -13.9], 1.1)
      wire(k, [9.9, 7.6 - dy, -13.9], [27, 7.7 - dy, -13.6], 1.0)
      wire(k, [-19.5, 7.6 - dy, -13.9], [OSYP - 3.4, 7.0 - dy, -27], 0.6)
    }
    people(k)
    life(k, smoke, trees, loose, stallParts, birds, roosterHead)
    fogByDistance(k, times, [0.5, 0, -8], 30)
  },
  views: {
    wide: { at: [0.5, 3.1, -7.5], w: 27, h: 12.5 },
    bust: { at: [0, 1.55, -6.2], w: 3.6, h: 3.9 },
    back: { at: [0, 2.52, -6.2], w: 1.05, h: 0.95, yaw: 180, pitch: -2 },
    town: { at: [-1.5, 1.2, -5.1], w: 6.4, h: 3.5 },
    barber: { at: [1.15, 1.25, -4.35], w: 2.1, h: 2.5, yaw: -20 },
    prusis: { at: [6.4, 1.35, -5.3], w: 5.0, h: 3.5, yaw: -18 },
    street: { at: [OSYP, 2.3, -36], w: 9, h: 6.2 },
  },
  hotspots: {
    barber: [1.15, 1.3, -4.35],
    back: [0, 2.45, -6.31],
  },
}
