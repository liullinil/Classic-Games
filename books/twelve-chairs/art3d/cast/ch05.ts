// Второстепенные герои главы V «Великий комбинатор» (главные — в art3d/cast.ts).
// Внешности по тексту; где роман молчит — по быту Старгорода 1927 года (паспорт главы).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { OSTAP } from '../cast'

/**
 * Остап в дворницкой: «снял апельсинные штиблеты и растянулся на скамейке»; Ипполит Матвеевич видит его
 * «голые фиолетовые ступни» из-за края стола. Ступни — вместо штиблет («Носков под штиблетами не было»).
 */
export const OSTAP_BARE: DollLook = { ...OSTAP, id: 'ostap-bare', outfit: { ...OSTAP.outfit, boots: '#a27f96' } }

/**
 * Беспризорный: «За ним бежал беспризорный. — Дядя, — весело кричал он, — дай десять копеек!»
 * Мальчишка в чужом, не по росту, обтрёпанном пальто, подпоясанном верёвкой, кепка набекрень.
 */
export const BESPRIZORNY: DollLook = {
  id: 'besp',
  h: 1.3,
  build: 0.9,
  thin: 0.6,
  skin: '#c79c80',
  pegTint: 0.3,
  face: { age: 0 },
  hair: { color: '#5a4430', style: 'bowl' },
  outfit: { top: 'coat', coat: '#5f574b', len: 0.5, buttons: '#2a2420', belt: '#8a7a5a', legs: '#3d3a34', boots: '#3b2f25', bootH: 0.08 },
  hat: { type: 'kepka', color: '#3a3630' },
}

/**
 * Агент Старгуброзыска: «Мимо продавца астролябии уже два раза прошел агент Старгуброзыска… агент перестал
 * магнетизировать молодого человека глазами и ушел». Кожаная куртка, сапоги, кепка — форма угрозыска без формы.
 */
export const AGENT: DollLook = {
  id: 'agent',
  h: 1.77,
  build: 1.04,
  skin: '#d4ae8e',
  face: { age: 0.35, jaw: 1.1 },
  hair: { color: '#2a2018', style: 'crop' },
  stache: { color: '#2a2018', style: 'brush', size: 0.85 },
  outfit: { top: 'jacket', coat: '#1f1c1a', shiny: true, shirt: '#3c3833', buttons: '#6a5a40', belt: '#141210', legs: '#26231f', boots: '#141210', bootH: 0.34 },
  hat: { type: 'kepka', color: '#262320' },
}

/** Слесарь, купивший астролябию «за три рубля»: рабочая блуза, кожаный фартук, картуз, вислые усы. */
export const SLESAR: DollLook = {
  id: 'slesar',
  h: 1.7,
  belly: 0.25,
  skin: '#d0a888',
  face: { age: 0.55 },
  hair: { color: '#5a4836', style: 'bowl' },
  stache: { color: '#5a4836', style: 'walrus', size: 0.95 },
  outfit: { top: 'shirt', coat: '#56606a', belt: '#2a2420', apron: '#43372c', legs: '#3a3c40', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'cap', color: '#2e2c2a', band: '#1c1a18' },
}

// ───────────── продавцы «на развале» ─────────────

/** Старик-старьёвщик: замки, ключи, подковы — седая борода лопатой, поддёвка, картуз. */
export const TRADER_OLD: DollLook = {
  id: 'tr-old',
  h: 1.68,
  belly: 0.15,
  skin: '#cfa384',
  face: { age: 0.9 },
  hair: { color: '#b8b2a6', style: 'thin' },
  beard: { color: '#b8b2a6', style: 'spade', size: 1.1 },
  stache: { color: '#a8a296', style: 'walrus', size: 0.9 },
  outfit: { top: 'poddevka', coat: '#4a4238', len: 0.7, legs: '#3a342c', boots: '#1d1915', bootH: 0.32 },
  hat: { type: 'cap', color: '#2b2622' },
}

/** Торговка тряпьём: платок, шаль, валенки. */
export const TRADER_WOMAN: DollLook = {
  id: 'tr-woman',
  h: 1.58,
  female: true,
  belly: 0.45,
  skin: '#d6b090',
  face: { age: 0.6 },
  outfit: { top: 'dress', coat: '#55483e', shawl: '#7a5c44', apron: '#8f8270', legs: '#3a2e26', boots: '#4d4842', bootH: 0 },
  hat: { type: 'kerchief', color: '#6c5a4a' },
}

/** «Бывший» с книгами и картинками: котелок, пенсне, потёртое пальто. */
export const TRADER_BYVSHY: DollLook = {
  id: 'tr-byv',
  h: 1.74,
  thin: 0.6,
  skin: '#d8b496',
  face: { age: 0.7, long: 1.08 },
  hair: { color: '#8a857c', style: 'thin' },
  stache: { color: '#8a857c', style: 'brush', size: 0.8 },
  pince: '#2a2420',
  outfit: { top: 'coat', coat: '#3c3a38', len: 0.55, legs: '#3a3632', boots: '#1d1915', bootH: 0 },
  hat: { type: 'bowler', color: '#1f1b18' },
}

/** Сапожник со стоптанными сапогами в ряд: фартук, кепка. */
export const TRADER_BOOTS: DollLook = {
  id: 'tr-boots',
  h: 1.66,
  skin: '#d2a888',
  face: { age: 0.4 },
  hair: { color: '#3b2b1f', style: 'bowl' },
  stache: { color: '#3b2b1f', style: 'brush' },
  stubble: '#4a4038',
  outfit: { top: 'jacket', coat: '#4a4a46', kosovorotka: true, shirt: '#8a8f7a', apron: '#3a3028', legs: '#35332f', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'kepka', color: '#33302c' },
}

// ───────────── мануфактурные палатки ─────────────

/** Приказчик мануфактурной палатки: жилет, косоворотка, аршин в руке. */
export const STALLMAN: DollLook = {
  id: 'stallman',
  h: 1.72,
  belly: 0.35,
  skin: '#d8b090',
  face: { age: 0.4, cheeks: 0.4 },
  hair: { color: '#4a3524', style: 'crop' },
  stache: { color: '#4a3524', style: 'walrus', size: 0.85 },
  outfit: { top: 'jacket', coat: '#2e2c2a', vest: '#3a3632', kosovorotka: true, shirt: '#d8d0bc', legs: '#2e2c2a', boots: '#141210', bootH: 0.32 },
}

/** «Делегации домашних хозяек»: платки, шали, передник (третья торгует посудой на развале). */
export const HOUSEWIVES: DollLook[] = [
  { id: 'wife1', h: 1.6, female: true, belly: 0.4, skin: '#dcb898', face: { age: 0.4 }, outfit: { top: 'dress', coat: '#5a4a4a', shawl: '#8a7a5a', legs: '#3a2a26', boots: '#2a211b', bootH: 0 }, hat: { type: 'kerchief', color: '#e6dccb' } },
  { id: 'wife2', h: 1.55, female: true, belly: 0.65, skin: '#d8b496', face: { age: 0.55, cheeks: 0.8 }, outfit: { top: 'dress', coat: '#3e4450', shawl: '#5a5e66', legs: '#2a2a30', boots: '#2a211b', bootH: 0 }, hat: { type: 'kerchief', color: '#4a3e36' } },
  { id: 'wife3', h: 1.63, female: true, belly: 0.25, skin: '#e0bea0', face: { age: 0.3 }, outfit: { top: 'dress', coat: '#6b5040', apron: '#d8cfba', legs: '#3a2a26', boots: '#2a211b', bootH: 0 }, hat: { type: 'kerchief', color: '#9a3a26' } },
]

/** Мужик, привёзший на рынок картошку и капусту (он же ломовой при битюге): борода, армяк с кушаком, картуз. */
export const MUZHIK: DollLook = {
  id: 'muzhik',
  h: 1.73,
  build: 1.06,
  skin: '#cc9c7c',
  face: { age: 0.5 },
  hair: { color: '#6a4e34', style: 'bowl' },
  beard: { color: '#6a4e34', style: 'full', size: 1.05 },
  stache: { color: '#6a4e34', style: 'walrus', size: 0.9 },
  outfit: { top: 'poddevka', coat: '#6e5c46', len: 0.75, sash: '#8a2c20', legs: '#4a4236', boots: '#1d1915', bootH: 0.32 },
  hat: { type: 'cap', color: '#3a3028' },
}
