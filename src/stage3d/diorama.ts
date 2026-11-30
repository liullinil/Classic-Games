// Объёмная сцена: декорация, собранная из кода, со светом, тенями, дымкой и камерой.
// Последний проход «печатает» кадр в выбранной манере: тонированная фотография, полный цвет,
// рисованная заливка с контуром, пиксели, гравюра, плакат, театр теней.

import * as THREE from 'three'
import type { BeastLook } from './beast-parts'
import type { DollLook } from './doll-parts'
import { Kit, type Flags, type V3 } from './kit'
import { drawPending, ensureDrawn, pendingDraws, softDisc } from './textures'

export interface View3D {
  /** Куда смотрит камера. */
  at: V3
  /** Ширина и высота кадра (в метрах) на расстоянии цели: оба размера обязаны уместиться. */
  w: number
  h?: number
  /** Поворот камеры вокруг цели, градусы. */
  yaw?: number
  pitch?: number
  /**
   * Ближняя граница видимости, м. По умолчанию — четверть расстояния до цели (точнее глубина, меньше мерцания);
   * у дальнего вида это срезает передний план — тогда задай её явно.
   */
  near?: number
}

export interface TimePreset {
  /** Небо: зенит, середина, горизонт. */
  sky: [string, string, string]
  sun: { dir: V3; color: string; power: number }
  hemi: { sky: string; ground: string; power: number }
  fog: { color: string; density: number }
  exposure?: number
  /** Насыщенность мира (0 — монохром). Красное сохраняется отдельно. */
  sat?: number
  /** Диск солнца или луны: положение, радиус, цвет. */
  disc?: { pos: V3; r: number; color: string; glow?: number }
  stars?: number
  clouds?: { color: string; opacity: number }
  /** Горят ли лампы и окна. */
  lit?: boolean
  /** Тон печати: цвет теней и цвет бумаги. */
  ink?: string
  paper?: string
  vignette?: number
}

export interface Scene3D {
  id: string
  title: string
  build(k: Kit): void
  views: Record<string, View3D>
  hotspots: Record<string, V3>
  times: Record<string, TimePreset>
  defaultTime: string
  fov?: number
  /** Область, где нужны тени: центр и половина размера. */
  shadow?: { center: V3; size: number }
  /** Куклы сцены — их лепят заранее, в фоновых потоках. */
  cast?: DollLook[]
  /** Животные сцены — тоже лепятся заранее, в фоновых потоках. */
  beasts?: BeastLook[]
  /**
   * Живые виды: камера каждый кадр сверяется с видом в views. Сцена может менять вид на ходу — пересчитать
   * по флагам, вести за идущей куклой — и камера это повторит: в полёте летит к новому месту, на месте малые
   * сдвиги повторяет сразу, большие проходит переездом. Без этого вид читается один раз, в момент показа.
   */
  liveViews?: boolean
  /**
   * Тени — вокруг текущего вида, а не одной области `shadow`: для декораций из нескольких мест (участки улиц,
   * дорога, ущелье). Размер области — `shadow.size`.
   */
  shadowFollow?: boolean
}

/** Манера изображения. */
export interface Style3D {
  id: string
  /** 0 — тонированная фотография, 1 — полный цвет, 2 — заливка с контуром, 3 — пиксели,
   *  4 — гравюра, 5 — плакат, 6 — театр теней. */
  mode: number
  /** Декорация из гладкой цветной бумаги, без фактур. */
  flat?: boolean
  /** Число строк «пикселей» (для mode 3). */
  pixel?: number
  grain?: number
  contrast?: number
  /** Поправка света под манеру. */
  tweak?: (p: TimePreset, time: string) => TimePreset
}

export const STYLE_PHOTO: Style3D = { id: 'photo', mode: 0 }

const rad = (d: number) => (d * Math.PI) / 180
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

interface CamState {
  at: THREE.Vector3
  w: number
  h: number
  yaw: number
  pitch: number
}

const POST_VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`
const POST_FRAG = `
precision highp float;
uniform sampler2D tDiffuse;
uniform sampler2D tDepth;
uniform float uTime, uSat, uExposure, uVig, uGrain, uContrast, uNear, uFar, uPixel;
uniform int uMode;
uniform vec2 uRes;
uniform vec3 uInk, uPaper, uFog;
varying vec2 vUv;
const vec3 RED = vec3(0.80, 0.20, 0.12);
vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
vec3 shot(vec2 uv){ return pow(aces(texture2D(tDiffuse, uv).rgb * uExposure), vec3(1.0/2.2)); }
float depthAt(vec2 uv){ float z = texture2D(tDepth, uv).x; return (2.0*uNear*uFar)/(uFar+uNear-(z*2.0-1.0)*(uFar-uNear)); }
float edge(vec2 uv, vec2 px){
  float c = depthAt(uv);
  float e = abs(depthAt(uv+vec2(px.x,0.0))-c) + abs(depthAt(uv-vec2(px.x,0.0))-c) + abs(depthAt(uv+vec2(0.0,px.y))-c) + abs(depthAt(uv-vec2(0.0,px.y))-c);
  return smoothstep(0.02, 0.07, e / max(c, 0.001));
}
float redMask(vec3 c){
  float mx = max(c.r, max(c.g, c.b));
  float mn = min(c.r, min(c.g, c.b));
  float s = mx > 0.001 ? (mx - mn) / mx : 0.0;
  return smoothstep(0.27, 0.45, c.r - max(c.g, c.b)) * smoothstep(0.3, 0.6, s);
}
vec3 vivid(vec3 c, float k){ return clamp(mix(vec3(lum(c)), c, k), 0.0, 1.0); }
float lineAA(float t, float th){ return 1.0 - smoothstep(th - 0.07, th + 0.07, abs(fract(t) - 0.5)); }

void main(){
  vec2 px = 1.0 / uRes;
  vec3 col;
  float grain = uGrain;
  float vig = uVig;

  if (uMode == 3) {
    // пиксели: крупная сетка, скупая палитра, тёмный контур
    vec2 grid = vec2(floor(uPixel * uRes.x / uRes.y), uPixel);
    vec2 cell = floor(vUv * grid);
    vec2 uv = (cell + 0.5) / grid;
    vec3 c = vivid(shot(uv), 1.55);
    c = mix(c, c * c * (3.0 - 2.0 * c), 0.5);
    float bayer = mod(cell.x, 2.0) * 0.5 + mod(cell.x + cell.y, 2.0) * 0.25 - 0.375;
    c = floor(c * 6.0 + 0.5 + bayer * 0.34) / 6.0;
    c = mix(c, c * 0.3, edge(uv, 1.0 / grid) * 0.7);
    col = c;
    grain = 0.0;
    vig = 0.0;
  } else {
    vec3 c = shot(vUv);
    float l = lum(c);
    float red = redMask(c);
    if (uMode == 1) {
      // полный цвет
      col = vivid(c, 1.14);
    } else if (uMode == 2) {
      // рисованная заливка: ступени света, холодные тени, контур тушью
      vec3 s = vivid(c, 1.6);
      float v = max(s.r, max(s.g, s.b));
      float vq = (floor(v * 4.0) + smoothstep(0.4, 0.6, fract(v * 4.0))) / 4.0;
      s *= (vq + 0.06) / max(v, 0.001);
      s = mix(s * vec3(0.62, 0.68, 0.98) * 1.2, s, smoothstep(0.2, 0.62, vq));
      col = mix(clamp(s, 0.0, 1.0), vec3(0.15, 0.12, 0.2), edge(vUv, px * 1.5) * 0.92);
      grain = 0.0;
      vig *= 0.4;
    } else if (uMode == 4) {
      // гравюра: штрих по тону, красная вторая краска
      vec2 p = gl_FragCoord.xy + 1.6 * vec2(hash(floor(gl_FragCoord.xy / 19.0)), hash(floor(gl_FragCoord.yx / 27.0)));
      float sp = max(4.0, uRes.y / 150.0);
      float ink = lineAA((p.x + p.y) / sp, clamp((0.7 - l) * 0.8, 0.0, 0.4));
      ink = max(ink, lineAA((p.x - p.y) / sp, clamp((0.5 - l) * 0.9, 0.0, 0.38)));
      ink = max(ink, lineAA(p.y / sp * 1.3, clamp((0.27 - l) * 1.6, 0.0, 0.45)));
      ink = max(ink, edge(vUv, px * 1.3));
      col = mix(uPaper, uInk, ink * 0.94);
      col = mix(col, mix(RED, RED * 0.45, ink), red * 0.92);
      grain *= 0.7;
    } else if (uMode == 5) {
      // плакат: три тона и растр
      vec2 g = gl_FragCoord.xy / max(5.0, uRes.y / 120.0);
      vec2 gp = fract(mat2(0.866, -0.5, 0.5, 0.866) * g) - 0.5;
      float r = sqrt(clamp(1.0 - smoothstep(0.26, 0.72, l), 0.0, 1.0)) * 0.56;
      float dots = 1.0 - smoothstep(r - 0.07, r + 0.07, length(gp));
      col = mix(uPaper, uInk, dots);
      col = mix(col, uInk, 1.0 - smoothstep(0.2, 0.28, l));
      col = mix(col, RED, red);
      col = mix(col, uInk, edge(vUv, px * 1.2) * 0.7);
      grain *= 0.6;
    } else if (uMode == 6) {
      // театр теней: силуэты, тающие в дымке
      float z = texture2D(tDepth, vUv).x;
      float sky = step(0.99995, z);
      float k = clamp(depthAt(vUv) / 110.0, 0.0, 1.0);
      vec3 sil = mix(uInk, uFog, pow(k, 0.62) * 0.9);
      col = mix(sil, c * 1.04, sky);
      float lamp = smoothstep(0.78, 0.95, l) * (1.0 - sky) * step(c.b + 0.08, c.r);
      col = mix(col, vec3(1.0, 0.82, 0.46), lamp);
      col = mix(col, RED * 0.9, red * (1.0 - sky));
    } else {
      // тонированная фотография: почти монохром и уцелевший красный
      float mx = max(c.r, max(c.g, c.b));
      float mn = min(c.r, min(c.g, c.b));
      float s = mx > 0.001 ? (mx - mn) / mx : 0.0;
      float warm = smoothstep(0.05, 0.25, c.r - c.b) * smoothstep(0.3, 0.7, s) * 0.16;
      vec3 toned = mix(uInk, uPaper, smoothstep(0.0, 1.0, l));
      col = mix(toned, c, clamp(uSat + red * 0.85 + warm, 0.0, 1.0));
    }
    col = mix(col, col * col * (3.0 - 2.0 * col), uContrast);
  }
  vec2 q = vUv - 0.5;
  col *= 1.0 - vig * smoothstep(0.25, 0.95, dot(q, q) * 2.2);
  col += (hash(vUv * vec2(1920.0, 1080.0) + fract(uTime) * 91.7) - 0.5) * grain * (1.0 - lum(col) * 0.5);
  gl_FragColor = vec4(col, 1.0);
}`

export class Diorama {
  readonly canvas: HTMLCanvasElement
  /** Вызывается после каждого кадра: сцена обновляет положение меток. */
  onFrame: (() => void) | null = null

  private readonly renderer: THREE.WebGLRenderer
  private readonly scene = new THREE.Scene()
  private readonly camera = new THREE.PerspectiveCamera(30, 1, 0.5, 600)
  private rt: THREE.WebGLRenderTarget
  private readonly postScene = new THREE.Scene()
  private readonly postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  private readonly post: THREE.ShaderMaterial
  private readonly sun = new THREE.DirectionalLight(0xffffff, 1)
  private readonly hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1)
  private readonly fog = new THREE.FogExp2(0xcccccc, 0.01)
  private readonly skyCanvas = document.createElement('canvas')
  private readonly skyTex: THREE.CanvasTexture
  private readonly disc: THREE.Mesh
  private readonly discGlow: THREE.Sprite
  private readonly stars: THREE.Points
  private readonly clouds: THREE.Sprite[] = []

  private kit: Kit | null = null
  private def: Scene3D | null = null
  private style: Style3D = STYLE_PHOTO
  private flags: Flags = {}
  private timeName = ''
  private viewName = 'wide'
  private pFrom: TimePreset | null = null
  private pTo: TimePreset | null = null
  private pMix = 1
  private pDirty = true
  private cFrom: CamState | null = null
  private cTo: CamState | null = null
  private cMix = 1
  /** Ближняя граница текущего вида (View3D.near) или null — по расстоянию. */
  private viewNear: number | null = null
  /** Центр области теней и направление на солнце (для shadowFollow). */
  private shadowCenter: V3 = [0, 0, 0]
  private sunDir = new THREE.Vector3(0, 1, 0)
  private pan = new THREE.Vector2()
  private sway = new THREE.Vector2()
  private swayTo = new THREE.Vector2()
  private running: { start: number; dur: number; run: (p: number) => void }[] = []
  private raf = 0
  private last = 0
  /** Сдвиг часов сцены (для проверки: ?warp=12 проматывает движения на 12 с вперёд). */
  private warp = 0
  private pendingWarp = 0
  private lastDraw = 0
  /** Сцена готовится к показу: кадры не рисуются (иначе первый кадр соберёт шейдеры и подвесит страницу). */
  private holding = false
  private w = 1
  private h = 1
  private dist = 10

  static supported(): boolean {
    try {
      return !!document.createElement('canvas').getContext('webgl2')
    } catch {
      return false
    }
  }

  constructor(private readonly host: HTMLElement) {
    this.canvas = document.createElement('canvas')
    this.canvas.className = 'diorama'
    host.append(this.canvas)
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: false, alpha: false, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 800 ? 1.5 : 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFShadowMap
    this.rt = this.makeTarget(4, 4)

    this.skyCanvas.width = 4
    this.skyCanvas.height = 256
    this.skyTex = new THREE.CanvasTexture(this.skyCanvas)
    this.skyTex.colorSpace = THREE.SRGBColorSpace
    this.scene.background = this.skyTex
    this.scene.fog = this.fog

    this.sun.castShadow = true
    this.sun.shadow.mapSize.set(2048, 2048)
    this.sun.shadow.bias = -0.0006
    this.sun.shadow.normalBias = 0.04
    this.scene.add(this.sun, this.sun.target, this.hemi)

    this.disc = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, depthWrite: false, toneMapped: false }))
    this.discGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffffff'), transparent: true, fog: false, depthWrite: false, opacity: 0.5 }))
    this.scene.add(this.disc, this.discGlow)
    const starPos: number[] = []
    let s = 99
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
    for (let i = 0; i < 420; i++) starPos.push((rnd() - 0.5) * 520, 6 + rnd() * 150, -230 - rnd() * 20)
    const sg = new THREE.BufferGeometry()
    sg.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3))
    this.stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xe8f2e4, size: 0.9, sizeAttenuation: true, transparent: true, fog: false, depthWrite: false }))
    this.scene.add(this.stars)
    for (let i = 0; i < 6; i++) {
      const c = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffffff'), transparent: true, fog: false, depthWrite: false, opacity: 0.5 }))
      c.position.set(-150 + i * 62 + rnd() * 30, 34 + rnd() * 30, -210)
      c.scale.set(70 + rnd() * 60, 9 + rnd() * 9, 1)
      this.clouds.push(c)
      this.scene.add(c)
    }

    this.post = new THREE.ShaderMaterial({
      vertexShader: POST_VERT,
      fragmentShader: POST_FRAG,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
      uniforms: {
        tDiffuse: { value: this.rt.texture },
        tDepth: { value: this.rt.depthTexture },
        uTime: { value: 0 },
        uSat: { value: 0.3 },
        uExposure: { value: 1 },
        uVig: { value: 0.5 },
        uGrain: { value: 0.06 },
        uContrast: { value: 0.45 },
        uNear: { value: this.camera.near },
        uFar: { value: this.camera.far },
        uPixel: { value: 200 },
        uMode: { value: 0 },
        uRes: { value: new THREE.Vector2(1, 1) },
        uInk: { value: new THREE.Color('#1a1611') },
        uPaper: { value: new THREE.Color('#efe4cb') },
        uFog: { value: new THREE.Color('#cccccc') },
      },
    })
    this.postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.post))
    this.resize()
    this.raf = requestAnimationFrame(this.tick)
  }

  private makeTarget(w: number, h: number): THREE.WebGLRenderTarget {
    const rt = new THREE.WebGLRenderTarget(w, h, { samples: 4, type: THREE.UnsignedByteType, depthBuffer: true })
    rt.texture.colorSpace = THREE.SRGBColorSpace
    rt.depthTexture = new THREE.DepthTexture(w, h)
    return rt
  }

  dispose(): void {
    cancelAnimationFrame(this.raf)
    this.clear()
    this.rt.dispose()
    this.renderer.dispose()
    this.canvas.remove()
  }

  resize(): void {
    const w = Math.max(1, this.host.clientWidth)
    const h = Math.max(1, this.host.clientHeight)
    if (w === this.w && h === this.h) return
    this.w = w
    this.h = h
    this.renderer.setSize(w, h, false)
    const pr = this.renderer.getPixelRatio()
    this.rt.dispose()
    this.rt = this.makeTarget(Math.round(w * pr), Math.round(h * pr))
    this.post.uniforms.tDiffuse.value = this.rt.texture
    this.post.uniforms.tDepth.value = this.rt.depthTexture
    ;(this.post.uniforms.uRes.value as THREE.Vector2).set(Math.round(w * pr), Math.round(h * pr))
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
  }

  // ───────────── сцена ─────────────

  /** Для отладки: вся сцена. */
  get world(): THREE.Scene {
    return this.scene
  }

  get sceneId(): string | null {
    return this.def?.id ?? null
  }

  private clear(): void {
    if (!this.kit) return
    this.scene.remove(this.kit.root)
    this.kit.root.traverse((o) => {
      ;(o as THREE.Mesh).geometry?.dispose?.()
    })
    this.kit = null
    this.running = []
  }

  load(def: Scene3D): void {
    this.clear()
    this.def = def
    const kit = new Kit(def.id.length * 131 + 7, { flat: !!this.style.flat })
    def.build(kit)
    this.kit = kit
    this.scene.add(kit.root)
    this.camera.fov = def.fov ?? 30
    this.camera.updateProjectionMatrix()
    const sh = def.shadow ?? { center: [0, 0, 0] as V3, size: 20 }
    const cam = this.sun.shadow.camera
    cam.left = -sh.size
    cam.right = sh.size
    cam.top = sh.size * 0.7
    cam.bottom = -sh.size * 0.7
    cam.near = 1
    cam.far = 160
    cam.updateProjectionMatrix()
    this.sun.target.position.set(...sh.center)
    this.shadowCenter = [...sh.center] as V3
    this.pFrom = this.pTo = null
    this.cFrom = this.cTo = null
    this.timeName = ''
    this.pan.set(0, 0)
    this.setFlags(this.flags)
    // проматывать будем на первом кадре — когда сцене уже выставлены флаги
    this.pendingWarp = import.meta.env.DEV ? Number(new URLSearchParams(location.search).get('warp')) || 0 : 0
  }

/** Не рисовать кадры, пока сцена готовится (см. warm). */
  hold(on: boolean): void {
    this.holding = on
  }

  /**
   * Подготовить собранную сцену к первому кадру, не подвешивая страницу надолго: фактуры уходят
   * в видеокарту по одной, шейдеры собираются по одному материалу (где браузер умеет — параллельно).
   * Между порциями страница получает кадр — полоса прогресса движется честно.
   * onProgress(готово, всего).
   */
  async warm(onProgress: (done: number, total: number) => void, alive: () => boolean = () => true): Promise<void> {
    const r = this.renderer
    const frame = () => new Promise<void>((res) => requestAnimationFrame(() => res()))
    const texKeys = ['map', 'normalMap', 'bumpMap', 'roughnessMap', 'metalnessMap', 'alphaMap', 'emissiveMap', 'aoMap'] as const
    const textures = new Set<THREE.Texture>()
    /** Материал → предмет, на котором он стоит (от предмета зависит вариант шейдера). */
    const reps = new Map<string, THREE.Object3D>()
    const seen = (o: THREE.Object3D) => {
      const m = (o as THREE.Mesh).material
      if (!m) return
      const kind = (o as THREE.InstancedMesh).isInstancedMesh ? 'i' : (o as THREE.Points).isPoints ? 'p' : (o as THREE.Line).isLine ? 'l' : (o as THREE.Sprite).isSprite ? 's' : 'm'
      for (const mat of Array.isArray(m) ? m : [m]) {
        for (const key of texKeys) {
          const t = (mat as unknown as Record<string, THREE.Texture | null>)[key]
          if (t && t.isTexture) textures.add(t)
        }
        const id = mat.uuid + kind
        if (!reps.has(id)) reps.set(id, o)
      }
    }
    this.scene.traverse(seen)
    this.postScene.traverse(seen)
    const texList = [...textures]
    const objs = [...reps.values()]
    const total = texList.length + objs.length
    let done = 0
    let t0 = performance.now()
    const tick = async () => {
      onProgress(++done, total)
      if (performance.now() - t0 > 20) {
        await frame()
        t0 = performance.now()
      }
    }
    onProgress(0, total)
    for (const t of texList) {
      if (!alive()) return
      ensureDrawn(t)
      r.initTexture(t)
      await tick()
    }
    // шейдеры: освещение берётся из всей сцены, вариант — по предмету
    for (const o of objs) {
      if (!alive()) return
      const post = o.parent === this.postScene
      const mats = r.compile(o, post ? this.postCam : this.camera, post ? this.postScene : this.scene)
      // дождаться готовности программы — без остановки страницы, если браузер собирает параллельно
      const parallel = r.extensions.get('KHR_parallel_shader_compile') !== null
      for (const m of mats) {
        const prog = (r.properties.get(m) as { currentProgram?: { isReady(): boolean } }).currentProgram
        if (!prog) continue
        if (parallel) while (!prog.isReady()) await new Promise((res) => setTimeout(res, 8))
        else prog.isReady()
      }
      await tick()
    }
  }

  /** Сменить манеру изображения. */
  setStyle(style: Style3D): void {
    const rebuild = !!style.flat !== !!this.style.flat
    this.style = style
    const u = this.post.uniforms
    u.uMode.value = style.mode
    u.uPixel.value = style.pixel ?? 200
    u.uGrain.value = style.grain ?? 0.06
    u.uContrast.value = style.contrast ?? 0.45
    this.pDirty = true
    if (rebuild && this.def) {
      const time = this.timeName
      const view = this.viewName
      this.load(this.def)
      this.setTime(time, true)
      this.setView(view, true)
    }
  }

  setFlags(flags: Flags): void {
    this.flags = flags
    if (!this.kit) return
    for (const c of this.kit.conds) c.obj.visible = c.test(flags)
    for (const hook of this.kit.flagHooks) hook(flags)
  }

  setTime(name: string | null, instant: boolean): void {
    const def = this.def
    if (!def) return
    const key = name && def.times[name] ? name : def.defaultTime
    if (key === this.timeName) return
    this.timeName = key
    const next = def.times[key]
    if (instant || !this.pTo) {
      this.pFrom = this.pTo = next
      this.pMix = 1
    } else {
      this.pFrom = this.blended()
      this.pTo = next
      this.pMix = 0
    }
    this.pDirty = true
    for (const fn of this.kit?.timed ?? []) fn(key, !!next.lit)
  }

  setView(name: string, instant: boolean): void {
    const def = this.def
    if (!def) return
    const v = def.views[name] ?? def.views.wide
    if (!v) return
    this.viewName = name
    this.viewNear = v.near ?? null
    if (def.shadowFollow) this.moveShadow(v.at)
    const next: CamState = { at: new THREE.Vector3(...v.at), w: v.w, h: v.h ?? v.w * 0.56, yaw: v.yaw ?? 0, pitch: v.pitch ?? 4 }
    this.pan.set(0, 0)
    if (instant || !this.cTo) {
      this.cFrom = this.cTo = next
      this.cMix = 1
    } else {
      this.cFrom = this.camNow()
      this.cTo = next
      this.cMix = 0
    }
  }

  hasView(name: string): boolean {
    return !!this.def?.views[name]
  }

  /** Герой id произносит реплику: его кукла говорит sec секунд. */
  say(id: string, sec: number): void {
    for (const t of this.kit?.talkers.get(id) ?? []) t.say(sec)
  }

  fx(name: string): void {
    for (const e of this.kit?.effects.get(name) ?? []) this.running.push({ start: performance.now() / 1000, dur: e.dur, run: e.run })
  }

  /** Сдвиг кадра пальцем или мышью (в пикселях экрана). */
  nudge(dx: number, dy: number): void {
    const perPx = (2 * this.dist * Math.tan(rad(this.camera.fov / 2))) / this.h
    this.pan.x = THREE.MathUtils.clamp(this.pan.x - dx * perPx, -16, 16)
    this.pan.y = THREE.MathUtils.clamp(this.pan.y + dy * perPx, -2, 3)
  }

  /** Лёгкий параллакс от положения указателя: nx, ny в пределах −1…1. */
  parallax(nx: number, ny: number): void {
    this.swayTo.set(nx, ny)
  }

  /** Экранные координаты точки сцены. */
  project(p: V3): { x: number; y: number; ok: boolean } {
    const v = new THREE.Vector3(...p).project(this.camera)
    return { x: (v.x * 0.5 + 0.5) * this.w, y: (-v.y * 0.5 + 0.5) * this.h, ok: v.z < 1 && Math.abs(v.x) < 1.02 && Math.abs(v.y) < 1.02 }
  }

  /** Снять кадр сейчас же, вне общего цикла (портреты, превью). */
  renderNow(): void {
    if (!this.kit || !this.cTo || !this.pTo) return
    if (pendingDraws()) drawPending()
    this.resize()
    this.applyPreset(this.pTo)
    this.pDirty = false
    this.cMix = 1
    this.applyCamera(0)
    this.renderer.setRenderTarget(this.rt)
    this.renderer.render(this.scene, this.camera)
    this.renderer.setRenderTarget(null)
    this.renderer.render(this.postScene, this.postCam)
  }

  // ───────────── кадр ─────────────

  /** Область теней — к точке (Scene3D.shadowFollow). */
  private moveShadow(c: V3): void {
    this.shadowCenter = [c[0], c[1], c[2]]
    const d = this.sunDir
    this.sun.target.position.set(c[0], c[1], c[2])
    this.sun.position.set(c[0] + d.x * 70, c[1] + d.y * 70, c[2] + d.z * 70)
  }

  /** Живой вид (Scene3D.liveViews): сцена поменяла вид на ходу — камера повторяет. */
  private refreshView(): void {
    const v = this.def?.views[this.viewName]
    const b = this.cTo
    if (!v || !b) return
    const h = v.h ?? v.w * 0.56
    const yaw = v.yaw ?? 0
    const pitch = v.pitch ?? 4
    if (b.at.x === v.at[0] && b.at.y === v.at[1] && b.at.z === v.at[2] && b.w === v.w && b.h === h && b.yaw === yaw && b.pitch === pitch) return
    const next: CamState = { at: new THREE.Vector3(...v.at), w: v.w, h, yaw, pitch }
    this.viewNear = v.near ?? null
    if (this.def?.shadowFollow) this.moveShadow(v.at)
    if (this.cMix >= 1) {
      // на месте: мелкий сдвиг (кукла идёт) — следом сразу; крупный (новый кадр по флагам) — переездом
      const far = next.at.distanceTo(b.at) > Math.max(0.35, b.w * 0.12) || Math.abs(next.w - b.w) > b.w * 0.15 || Math.abs(next.yaw - b.yaw) > 8 || Math.abs(next.pitch - b.pitch) > 6
      if (far) {
        this.cFrom = this.camNow()
        this.cMix = 0
      } else this.cFrom = next
    }
    this.cTo = next
  }

  private camNow(): CamState {
    const a = this.cFrom!
    const b = this.cTo!
    const t = ease(this.cMix)
    return {
      at: a.at.clone().lerp(b.at, t),
      w: a.w + (b.w - a.w) * t,
      h: a.h + (b.h - a.h) * t,
      yaw: a.yaw + (b.yaw - a.yaw) * t,
      pitch: a.pitch + (b.pitch - a.pitch) * t,
    }
  }

  private blended(): TimePreset {
    const a = this.pFrom!
    const b = this.pTo!
    const t = ease(this.pMix)
    if (t >= 1) return b
    const col = (x: string, y: string) => '#' + new THREE.Color(x).lerp(new THREE.Color(y), t).getHexString()
    const num = (x: number | undefined, y: number | undefined, d: number) => (x ?? d) + ((y ?? d) - (x ?? d)) * t
    const v3 = (x: V3, y: V3): V3 => [x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]
    const discA = a.disc ?? b.disc
    const discB = b.disc ?? a.disc
    return {
      sky: [col(a.sky[0], b.sky[0]), col(a.sky[1], b.sky[1]), col(a.sky[2], b.sky[2])],
      sun: { dir: v3(a.sun.dir, b.sun.dir), color: col(a.sun.color, b.sun.color), power: num(a.sun.power, b.sun.power, 1) },
      hemi: { sky: col(a.hemi.sky, b.hemi.sky), ground: col(a.hemi.ground, b.hemi.ground), power: num(a.hemi.power, b.hemi.power, 1) },
      fog: { color: col(a.fog.color, b.fog.color), density: num(a.fog.density, b.fog.density, 0.01) },
      exposure: num(a.exposure, b.exposure, 1),
      sat: num(a.sat, b.sat, 0.3),
      disc:
        discA && discB
          ? { pos: v3(discA.pos, discB.pos), r: num(discA.r, discB.r, 6), color: col(discA.color, discB.color), glow: num(a.disc ? (a.disc.glow ?? 0.5) : 0, b.disc ? (b.disc.glow ?? 0.5) : 0, 0.5) }
          : undefined,
      stars: num(a.stars, b.stars, 0),
      clouds: { color: col(a.clouds?.color ?? '#ffffff', b.clouds?.color ?? '#ffffff'), opacity: num(a.clouds?.opacity, b.clouds?.opacity, 0) },
      lit: b.lit,
      ink: col(a.ink ?? '#1a1611', b.ink ?? '#1a1611'),
      paper: col(a.paper ?? '#efe4cb', b.paper ?? '#efe4cb'),
      vignette: num(a.vignette, b.vignette, 0.5),
    }
  }

  private applyPreset(base: TimePreset): void {
    const p = this.style.tweak ? this.style.tweak(base, this.timeName) : base
    const ctx = this.skyCanvas.getContext('2d')!
    const g = ctx.createLinearGradient(0, 0, 0, 256)
    g.addColorStop(0, p.sky[0])
    g.addColorStop(0.5, p.sky[1])
    g.addColorStop(0.78, p.sky[2])
    g.addColorStop(1, p.sky[2])
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 4, 256)
    this.skyTex.needsUpdate = true
    const c = this.shadowCenter
    const d = this.sunDir.set(...p.sun.dir).normalize()
    this.sun.position.set(c[0] + d.x * 70, c[1] + d.y * 70, c[2] + d.z * 70)
    this.sun.color.set(p.sun.color)
    this.sun.intensity = p.sun.power
    this.hemi.color.set(p.hemi.sky)
    this.hemi.groundColor.set(p.hemi.ground)
    this.hemi.intensity = p.hemi.power
    this.fog.color.set(p.fog.color)
    this.fog.density = p.fog.density
    const u = this.post.uniforms
    u.uExposure.value = p.exposure ?? 1
    u.uSat.value = p.sat ?? 0.3
    u.uVig.value = p.vignette ?? 0.5
    ;(u.uInk.value as THREE.Color).set(p.ink ?? '#1a1611')
    ;(u.uPaper.value as THREE.Color).set(p.paper ?? '#efe4cb')
    ;(u.uFog.value as THREE.Color).set(p.sky[2])
    if (p.disc) {
      this.disc.visible = this.discGlow.visible = true
      this.disc.position.set(...p.disc.pos)
      this.disc.scale.setScalar(p.disc.r)
      ;(this.disc.material as THREE.MeshBasicMaterial).color.set(p.disc.color)
      this.discGlow.position.set(p.disc.pos[0], p.disc.pos[1], p.disc.pos[2] + 1)
      this.discGlow.scale.setScalar(p.disc.r * 9)
      this.discGlow.material.color.set(p.disc.color)
      this.discGlow.material.opacity = p.disc.glow ?? 0.5
    } else this.disc.visible = this.discGlow.visible = false
    ;(this.stars.material as THREE.PointsMaterial).opacity = p.stars ?? 0
    this.stars.visible = (p.stars ?? 0) > 0.01
    for (const cl of this.clouds) {
      cl.material.color.set(p.clouds?.color ?? '#ffffff')
      cl.material.opacity = p.clouds?.opacity ?? 0
    }
    const sky = new THREE.Color(p.sky[2]).lerp(new THREE.Color(p.sky[1]), 0.5)
    for (const m of this.kit?.skyMats ?? []) m.color.copy(sky)
  }

  private applyCamera(dt: number): void {
    const s = this.camNow()
    const tan = Math.tan(rad(this.camera.fov / 2))
    const d = Math.max(s.h / 2 / tan, s.w / 2 / (tan * this.camera.aspect))
    this.dist = d
    this.sway.lerp(this.swayTo, Math.min(1, dt * 3))
    const yaw = rad(s.yaw + this.sway.x * 1.6)
    const pitch = rad(s.pitch - this.sway.y * 0.8)
    const at = s.at.clone()
    // лишняя высота кадра (на узких экранах) уходит в небо, а не в землю под ногами
    at.y += Math.max(0, 2 * d * tan - s.h) * 0.4
    at.x += this.pan.x
    at.y += this.pan.y
    this.camera.position.set(at.x + Math.sin(yaw) * Math.cos(pitch) * d, at.y + Math.sin(pitch) * d, at.z + Math.cos(yaw) * Math.cos(pitch) * d)
    this.camera.lookAt(at)
    // ближняя плоскость — по расстоянию до кадра: чем она дальше, тем точнее глубина и тем меньше
    // мерцают близко лежащие поверхности (лужа на земле, вывеска на стене)
    const near = this.viewNear ?? Math.min(12, Math.max(0.3, d * 0.25))
    if (Math.abs(near - this.camera.near) > 0.01) {
      this.camera.near = near
      this.camera.updateProjectionMatrix()
      this.post.uniforms.uNear.value = near
    }
  }

  private tick = (ms: number): void => {
    this.raf = requestAnimationFrame(this.tick)
    const now = ms / 1000
    const dt = Math.min(0.1, now - this.last || 0.016)
    if (!this.kit || !this.cTo || !this.pTo || this.holding) {
      this.last = now
      return
    }
    const busy = this.cMix < 1 || this.pMix < 1 || this.pDirty || this.running.length > 0 || this.sway.distanceTo(this.swayTo) > 0.002
    // в покое хватает 30 кадров в секунду
    if (!busy && now - this.lastDraw < 1 / 31) return
    this.last = now
    this.lastDraw = now
    if (pendingDraws()) drawPending()
    this.resize()
    if (this.cMix < 1) this.cMix = Math.min(1, this.cMix + dt / 1.5)
    if (this.pMix < 1) {
      this.pMix = Math.min(1, this.pMix + dt / 1.4)
      this.applyPreset(this.blended())
    } else if (this.pDirty) {
      this.applyPreset(this.pTo)
      this.pDirty = false
    }
    if (this.pendingWarp > 0) {
      for (let t = 0; t < this.pendingWarp; t += 1 / 30) for (const fn of this.kit.anims) fn(now + this.warp + t, 1 / 30)
      this.warp += this.pendingWarp
      this.pendingWarp = 0
    }
    for (const fn of this.kit.anims) fn(now + this.warp, dt)
    const t = performance.now() / 1000
    this.running = this.running.filter((e) => {
      const p = Math.min(1, (t - e.start) / e.dur)
      e.run(p)
      return p < 1
    })
    for (let i = 0; i < this.clouds.length; i++) this.clouds[i].position.x += dt * (0.25 + i * 0.04)
    if (this.def?.liveViews) this.refreshView()
    this.applyCamera(dt)
    this.post.uniforms.uTime.value = now
    this.renderer.setRenderTarget(this.rt)
    this.renderer.render(this.scene, this.camera)
    this.renderer.setRenderTarget(null)
    this.renderer.render(this.postScene, this.postCam)
    this.onFrame?.()
  }
}
