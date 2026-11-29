// Ателье: все куклы романа в ряд на фоне бумажного задника — чтобы рассмотреть их вблизи.

import type { Scene3D, View3D } from '../../../src/stage3d/diorama'
import { ARMS } from '../../../src/stage3d/doll'
import { AGRONOM, BARBER, BENDIN, BEZENCHUK, BRIDE, COOP_WORKERS, DINERS, FYODOR, FYODOR_HOME, FYODOR_SKEW, FYODOR_STREET, FYODOR_TRIM, FYODOR_WILD, GROOM, IPPOLIT, KLAVDIA, KOZLOV, KUZNETSOVA, MATUSHKA, MATUSHKA_OUT, NYMPHS, PRUSIS, TOWNSWOMAN } from './cast'
import { doll, type DollLook } from '../../../src/stage3d/doll'
import * as CAST from './cast'
import { planks } from '../../../src/stage3d/textures'

const ALL = [
  { id: 'ipp', look: { ...IPPOLIT, id: 'ipp-hat', hat: { type: 'felt' as const, color: '#5b4c3e', band: '#2c241e', stains: true } }, x: -3.3 },
  { id: 'ippbare', look: IPPOLIT, x: -2.2 },
  { id: 'bez', look: BEZENCHUK, x: -1.1 },
  { id: 'nym1', look: NYMPHS[0], x: 0 },
  { id: 'nym2', look: NYMPHS[1], x: 1.1 },
  { id: 'nym3', look: NYMPHS[2], x: 2.2 },
  { id: 'klav', look: KLAVDIA, x: 3.3 },
  { id: 'kuz', look: KUZNETSOVA, x: 4.4 },
  { id: 'fyodor', look: FYODOR, x: 5.5 },
  { id: 'prusis', look: PRUSIS, x: 6.6 },
  { id: 'groom', look: GROOM, x: 7.7 },
  { id: 'bride', look: BRIDE, x: 8.8 },
  { id: 'agro', look: AGRONOM, x: 9.9 },
  { id: 'barber', look: BARBER, x: 11 },
  { id: 'woman', look: TOWNSWOMAN, x: 12.1 },
  // глава III
  { id: 'fstreet', look: FYODOR_STREET, x: 13.2 },
  { id: 'fhome', look: FYODOR_HOME, x: 14.3 },
  { id: 'fskew', look: FYODOR_SKEW, x: 15.4 },
  { id: 'fwild', look: FYODOR_WILD, x: 16.5 },
  { id: 'ftrim', look: FYODOR_TRIM, x: 17.6 },
  { id: 'mat', look: MATUSHKA, x: 18.7 },
  { id: 'matout', look: MATUSHKA_OUT, x: 19.8 },
  { id: 'bendin', look: BENDIN, x: 20.9 },
  { id: 'kozlov', look: KOZLOV, x: 22 },
  { id: 'diner1', look: DINERS[0], x: 23.1 },
  { id: 'diner2', look: DINERS[1], x: 24.2 },
  { id: 'diner3', look: DINERS[2], x: 25.3 },
  { id: 'coop1', look: COOP_WORKERS[0], x: 26.4 },
  { id: 'coop2', look: COOP_WORKERS[1], x: 27.5 },
]

// ?dolls&src=main — все внешности из cast.ts; ?dolls&src=ch05 — из cast/ch05.ts (герои главы), в ряд.
// Виды: all (весь ряд), <id внешности>, <id>-face, <id>-half.
const castFiles = import.meta.glob<Record<string, unknown>>('./cast/*.ts', { eager: true })
const isLook = (v: unknown): v is DollLook => !!v && typeof v === 'object' && 'outfit' in v && 'h' in v && 'id' in v
function looksOf(mod: Record<string, unknown>): DollLook[] {
  const out: DollLook[] = []
  for (const v of Object.values(mod)) {
    if (isLook(v)) out.push(v)
    else if (Array.isArray(v)) for (const x of v) if (isLook(x)) out.push(x)
  }
  return out.filter((l, i) => out.findIndex((o) => o.id === l.id) === i)
}
const src = new URLSearchParams(location.search).get('src')
const srcLooks = src ? looksOf(src === 'main' ? (CAST as Record<string, unknown>) : (castFiles[`./cast/${src}.ts`] ?? {})) : null

// ?dolls&cast=ipp,bez,klav,nym1 — только эти герои, плотной группой (для сравнения манер)
const pick = new URLSearchParams(location.search).get('cast')?.split(',') ?? null
const ROW = srcLooks
  ? srcLooks.map((look, i) => ({ id: look.id, look, x: i * 1.1 }))
  : pick
    ? pick.map((id, i) => ({ ...ALL.find((r) => r.id === id)!, x: (i - (pick.length - 1) / 2) * 0.72 }))
    : ALL

const views: Record<string, View3D> = {
  group: { at: [0, 0.92, 0], w: 3.1, h: 2.05, pitch: 3 },
  faces: { at: [0, 1.53, 0.05], w: 3.0, h: 0.8, pitch: 2 }, all: { at: [0.55, 0.95, 0], w: 9.6, h: 2.4, pitch: 3 }, all2: { at: [8.8, 0.95, 0], w: 8.6, h: 2.4, pitch: 3 }, all3: { at: [20.35, 0.95, 0], w: 15.8, h: 2.6, pitch: 3 } }
if (srcLooks) views.all = { at: [((ROW.length - 1) * 1.1) / 2, 0.95, 0], w: Math.max(3, ROW.length * 1.1 + 0.6), h: 2.4, pitch: 3 }
for (const r of ROW) {
  const top = r.look.h
  views[r.id] = { at: [r.x, top * 0.52, 0], w: 1.0, h: top * 1.12, pitch: 3 }
  views[r.id + '-face'] = { at: [r.x, top - 0.11 * (top / 1.75), 0.05], w: 0.42, h: 0.34, pitch: 2 }
  views[r.id + '-half'] = { at: [r.x, top * 0.74, 0], w: 0.9, h: top * 0.6, pitch: 3 }
}

export const studio3d: Scene3D = {
  id: 'studio',
  title: 'Ателье',
  fov: 12,
  shadow: { center: [4.5, 0, 0], size: 12 },
  defaultTime: 'morning',
  times: {
    morning: {
      sky: ['#cfc6ae', '#ddd3bb', '#e8dfc7'],
      sun: { dir: [0.45, 0.75, 0.6], color: '#fff2d8', power: 3.1 },
      hemi: { sky: '#e4e2da', ground: '#6f6150', power: 1.25 },
      fog: { color: '#ddd3bb', density: 0.001 },
      exposure: 1.2,
      sat: 0.46,
      vignette: 0.32,
    },
    color: {
      sky: ['#cfc6ae', '#ddd3bb', '#e8dfc7'],
      sun: { dir: [0.45, 0.75, 0.6], color: '#fff2d8', power: 3.1 },
      hemi: { sky: '#e4e2da', ground: '#6f6150', power: 1.25 },
      fog: { color: '#ddd3bb', density: 0.001 },
      exposure: 1.2,
      sat: 1,
      vignette: 0.2,
    },
  },
  build(k) {
    // пол и бумажный задник
    k.plane(32, 8, k.texN(planks('#9a7f5a', { dir: 'h', n: 10, worn: 0.6 }), 8, 4, { rough: 0.9 }), 0.5, 0, 1, { rx: -90, receive: true })
    k.plane(32, 6, k.mat('#d9cfb6', { rough: 1 }), 4.5, 3, -1.6, { receive: true })
    const params = new URLSearchParams(location.search)
    const live = params.has('live')
    for (const r of ROW) {
      const d = doll(k, r.look, r.x, 0, { armL: ARMS.down, armR: ARMS.down })
      if (live && r.id === 'bez') d.sway = 0.8
    }
  },
  views,
  hotspots: {},
}
