// Куклы главы XXXVIII «Под облаками». Концессионеры — те же, что в Пятигорске (cast/ch36.ts): Остап — в пропылённом
// зелёном костюме и кремовой кепке (OSTAP_DUSTY), Ипполит Матвеевич — нищий, «старик в золотом пенсне», в мятой
// шляпе (IPP_BEGGAR_HAT); монтёр — MECH_SHABBY. Отец Федор — тот же оборванец, что на Зеленом Мысу: FYODOR_RAGGED
// (cast/ch37.ts, приметы — parts/ragged.ts), в этой главе — с «высокой клюкой с загнутым концом» (parts/caucasus.ts).
// Проводник поезда — CONDUCTOR (cast/ch04.ts), пожарный — FIREMAN (cast.ts).
// Здесь — царица Тамара, «ласковые люди» Закавтопромторга и шофёр, горожане Владикавказа, хозяин духана в Ларсе
// и его гости, опытные проводники и экскурсанты, брандмейстер владикавказской пожарной команды.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { FIREMAN } from '../cast'

// ───────────── царица Тамара ─────────────

/**
 * «Царица прилетела к нему из своего замка и кокетливо сказала: — Соседями будем». Внешность роман не описывает:
 * грузинская царица — длинное тёмно-красное платье, белое покрывало на плечах, чёрные косы; корона — в сцене.
 */
export const TAMARA: DollLook = {
  id: 'tamara',
  h: 1.72,
  female: true,
  thin: 0.4,
  skin: '#eccaae',
  pegTint: 0.22,
  face: { long: 1.04 },
  hair: { color: '#141012', style: 'long' },
  brows: '#141012',
  outfit: { top: 'dress', coat: '#a2221e', legs: '#a2221e', shawl: '#f2ead8', boots: '#2a1a14', bootH: 0 },
}

// ───────────── Владикавказ ─────────────

/**
 * «Ласковые люди» Закавтопромторга у вокзала: «— Кто поедет по Военно-Грузинской дороге, тех в город везем
 * бесплатно». Агенты автомобильного общества — в кожанке и фуражке с красным околышем, в белой толстовке и кепке.
 */
export const ZAKAVTO: DollLook[] = [
  {
    id: 'zakavto-1',
    h: 1.77,
    build: 1.04,
    skin: '#cf9e7e',
    face: { cheeks: 0.3 },
    hair: { color: '#1e1a16', style: 'crop' },
    brows: '#1e1a16',
    stache: { color: '#1e1a16', style: 'brush', size: 1.05 },
    outfit: { top: 'jacket', coat: '#2c2622', shirt: '#e6dfcf', buttons: '#6a6058', legs: '#34343a', boots: '#141210', bootH: 0.32 },
    hat: { type: 'cap', color: '#2a2a2e', band: '#c8321f' },
  },
  {
    id: 'zakavto-2',
    h: 1.72,
    belly: 0.3,
    skin: '#d6a684',
    face: { cheeks: 0.5 },
    hair: { color: '#2a201a', style: 'thin' },
    stache: { color: '#2a201a', style: 'walrus', size: 1.1 },
    outfit: { top: 'shirt', coat: '#ece6d8', belt: '#3a2a1e', buttons: '#9a8c78', legs: '#4a4640', boots: '#2a2018', bootH: 0 },
    hat: { type: 'kepka', color: '#e2dac8' },
  },
]

/** Шофёр открытого автобуса: кожаное пальто, кожаная фуражка. */
export const DRIVER: DollLook = {
  id: 'driver-38',
  h: 1.74,
  build: 1.02,
  skin: '#c89474',
  hair: { color: '#2a2420', style: 'crop' },
  stache: { color: '#2a2420', style: 'brush', size: 0.9 },
  outfit: { top: 'coat', coat: '#3a2c22', len: 0.18, buttons: '#2a2420', legs: '#2e2a26', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#2a221c', band: '#1a1612' },
}

/** Горожане, у которых Остап пытается «взимать гривенники» за вид на хребет. */
export const TOWNSFOLK: DollLook[] = [
  {
    id: 'vlk-citizen-1',
    h: 1.75,
    thin: 0.3,
    skin: '#d2a282',
    hair: { color: '#2e2620', style: 'crop' },
    stache: { color: '#2e2620', style: 'brush', size: 0.9 },
    outfit: { top: 'shirt', coat: '#d8d0bc', belt: '#3a2e24', legs: '#4a4a50', boots: '#2a2420', bootH: 0 },
    hat: { type: 'kepka', color: '#6a6458' },
  },
  {
    id: 'vlk-citizen-2',
    h: 1.62,
    female: true,
    belly: 0.15,
    skin: '#e6bc9c',
    hair: { color: '#3a2a1e', style: 'bun' },
    outfit: { top: 'dress', coat: '#6a7a8a', legs: '#6a7a8a', boots: '#2a2420', bootH: 0 },
    hat: { type: 'kerchief', color: '#efe8d6' },
  },
]

// ───────────── духан в Ларсе ─────────────

/** Хозяин бедного духана: усатый, в рубахе навыпуск и фартуке. «Прельстив хозяина и его гостей карточными фокусами». */
export const DUKHANSHIK: DollLook = {
  id: 'dukhanshik',
  h: 1.7,
  build: 1.06,
  belly: 0.45,
  skin: '#c48e6c',
  face: { cheeks: 0.4, age: 0.45, nose: { len: 1.25, tip: 1.2 } },
  hair: { color: '#3a3430', style: 'thin' },
  brows: '#2a2420',
  stache: { color: '#2a2420', style: 'walrus', size: 1.3 },
  outfit: { top: 'shirt', coat: '#5a4a3c', apron: '#d6ccb4', belt: '#2a2018', legs: '#2e2a26', boots: '#1d1915', bootH: 0.3 },
}

/** Гости духана — горцы: черкески с поясом, папахи. */
export const GUESTS: DollLook[] = [
  {
    id: 'lars-guest-1',
    h: 1.8,
    thin: 0.45,
    skin: '#c08a68',
    hair: { color: '#141210', style: 'crop' },
    brows: '#141210',
    beard: { color: '#141210', style: 'full', size: 0.9 },
    stache: { color: '#141210', style: 'walrus', size: 1 },
    outfit: { top: 'coat', coat: '#2e2a28', len: 0.58, belt: '#b8b2a2', buttons: '#b8b2a2', legs: '#24201e', boots: '#141210', bootH: 0.4 },
    hat: { type: 'papakha', color: '#2a2622' },
  },
  {
    id: 'lars-guest-2',
    h: 1.74,
    build: 1.04,
    skin: '#c8946e',
    face: { age: 0.6 },
    hair: { color: '#8a8478', style: 'crop' },
    stache: { color: '#9a9488', style: 'walrus', size: 1.2 },
    outfit: { top: 'coat', coat: '#6a5a48', len: 0.55, belt: '#2a2018', legs: '#3a3430', boots: '#1d1915', bootH: 0.4 },
    hat: { type: 'papakha', color: '#d8d0c0' },
  },
  {
    id: 'lars-guest-3',
    h: 1.76,
    skin: '#ca9670',
    hair: { color: '#2a2018', style: 'crop' },
    stache: { color: '#2a2018', style: 'brush', size: 1.0 },
    outfit: { top: 'shirt', coat: '#4a4a52', kosovorotka: true, belt: '#2a2018', legs: '#2e2c2a', boots: '#1d1915', bootH: 0.36 },
    hat: { type: 'papakha', color: '#5a4636' },
  },
]

// ───────────── Дарьял: проводники, экскурсанты, пожарные ─────────────

/**
 * «Опытные проводники»: «— Направо — замок Тамары… а налево живой человек стоит». Горец-проводник в черкеске
 * и папахе, с длинной палкой; второй — в бешмете и войлочной шляпе.
 */
export const GUIDES: DollLook[] = [
  {
    id: 'guide-1',
    h: 1.78,
    thin: 0.35,
    skin: '#bf8a66',
    face: { long: 1.06, nose: { len: 1.3 } },
    hair: { color: '#1c1816', style: 'crop' },
    brows: '#1c1816',
    stache: { color: '#1c1816', style: 'walrus', size: 1.15 },
    outfit: { top: 'coat', coat: '#4a3e34', len: 0.6, belt: '#c0b8a6', buttons: '#c0b8a6', legs: '#2a2420', boots: '#141210', bootH: 0.42 },
    hat: { type: 'papakha', color: '#1e1a18' },
  },
  {
    id: 'guide-2',
    h: 1.72,
    build: 1.02,
    skin: '#c4906c',
    face: { age: 0.5 },
    hair: { color: '#3a3028', style: 'crop' },
    beard: { color: '#3a3028', style: 'full', size: 0.8 },
    stache: { color: '#3a3028', style: 'walrus', size: 1 },
    outfit: { top: 'coat', coat: '#6a6252', len: 0.5, belt: '#2a2018', legs: '#3a3430', boots: '#1d1915', bootH: 0.38 },
    hat: { type: 'felt', color: '#8a7a62', band: '#4a3e30' },
  },
]

/** Экскурсанты: «— И дикий же народ! — удивлялись экскурсанты. — Дети гор!» — летние толстовки, панамы, косынки. */
export const EXCURS: DollLook[] = [
  {
    id: 'excurs-1',
    h: 1.76,
    thin: 0.3,
    skin: '#e0b090',
    hair: { color: '#6a4a30', style: 'crop' },
    outfit: { top: 'shirt', coat: '#efe9dc', belt: '#3a2e24', buttons: '#9a9080', legs: '#ece6d4', boots: '#6a4a32', bootH: 0 },
    hat: { type: 'panama', color: '#efe6cc', band: '#3a342c' },
  },
  {
    id: 'excurs-2',
    h: 1.62,
    female: true,
    thin: 0.3,
    skin: '#eec8a8',
    hair: { color: '#8a6a44', style: 'crop' },
    outfit: { top: 'dress', coat: '#c8b8a0', legs: '#c8b8a0', boots: '#e8dcc6', bootH: 0 },
    hat: { type: 'kerchief', color: '#c8321f' },
  },
  {
    id: 'excurs-3',
    h: 1.8,
    belly: 0.4,
    skin: '#dca888',
    hair: { color: '#2e2a26', style: 'thin' },
    stache: { color: '#2e2a26', style: 'brush', size: 0.9 },
    pince: '#c9a24a',
    outfit: { top: 'jacket', coat: '#d6ccb2', shirt: '#f4efe2', legs: '#d6ccb2', boots: '#2a2420', bootH: 0 },
    hat: { type: 'boater', color: '#e2cf96', band: '#1c1915' },
  },
  {
    id: 'excurs-4',
    h: 1.6,
    female: true,
    belly: 0.2,
    skin: '#e8c0a0',
    hair: { color: '#3e2c20', style: 'bun' },
    outfit: { top: 'dress', coat: '#7e96aa', legs: '#7e96aa', boots: '#2a2420', bootH: 0 },
    hat: { type: 'cloche', color: '#f0e6d0', band: '#3a342c' },
  },
]

/**
 * Брандмейстер владикавказской пожарной команды: «— Не корысти ради, — сказал отец Федор брандмейстеру».
 * Медная каска, как у пожарных, но китель светлее и пышные усы.
 */
export const BRANDMEISTER: DollLook = {
  ...FIREMAN,
  id: 'brandmeister-38',
  h: 1.78,
  build: 1.06,
  belly: 0.35,
  face: { jaw: 1.08, age: 0.45, cheeks: 0.3 },
  stache: { color: '#5a4a3a', style: 'walrus', size: 1.3 },
  outfit: { top: 'jacket', coat: '#3e4650', buttons: '#c7a23c', belt: '#c7a23c', legs: '#2e3238', boots: '#141210', bootH: 0.36 },
}

// ───────────── Военно-Грузинская дорога ─────────────

/** Часовой у владикавказских казарм («обошли казармы»): гимнастёрка с ремнём, фуражка с красным околышем; винтовка — в сцене. */
export const SENTRY: DollLook = {
  id: 'sentry-38',
  h: 1.76,
  build: 1.02,
  skin: '#d2a282',
  hair: { color: '#5a4430', style: 'crop' },
  outfit: { top: 'shirt', coat: '#8a8a66', belt: '#3a2a1c', buttons: '#5a5a44', legs: '#6e6e52', boots: '#141210', bootH: 0.36 },
  hat: { type: 'cap', color: '#7a7a5a', band: '#c8321f' },
}
