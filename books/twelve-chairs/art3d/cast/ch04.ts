// Второстепенные герои главы IV «Муза дальних странствий»: вокзал уездного N, бесплацкартный вагон,
// аптека Липы. Главные герои — в art3d/cast.ts. Внешности в романе почти не описаны — одеты по эпохе
// и по роду занятий, различаются силуэтом и головным убором.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { FYODOR_COAT, IPPOLIT, IPPOLIT_DYED } from '../cast'

/**
 * Отец Федор «в коротеньком, чуть ниже колен пальто», с «открытыми взорам всех мирян полосатыми брюками».
 * У куколки-кегли пальто длиннее 0,3 становится колоколом до земли — и брюк не видно; в этой главе брюки
 * — главное, поэтому пальто здесь короче (поправка для общего FYODOR_COAT — в отчёте).
 */
export const FYODOR_COAT_SHORT: DollLook = { ...FYODOR_COAT, id: 'fyodor-coat-short', outfit: { ...FYODOR_COAT.outfit, len: 0.3 } }

/**
 * Провизор Леопольд Григорьевич, «которого домашние и друзья называли Липа»: «стоял за красным лакированным
 * прилавком», «с нервностью продавал». Белый халат, бородка клинышком, лысеющий.
 */
export const LIPA: DollLook = {
  id: 'lipa',
  h: 1.7,
  thin: 0.55,
  skin: '#dcb898',
  face: { long: 1.08, cheeks: -0.3, age: 0.5 },
  hair: { color: '#2e241c', style: 'thin' },
  beard: { color: '#2e241c', style: 'spade', size: 0.55 },
  stache: { color: '#2e241c', style: 'brush', size: 0.7 },
  outfit: { top: 'jacket', coat: '#ece8de', shirt: '#f4f0e4', tie: '#2a2420', buttons: '#c9c4b6', legs: '#3a3632', boots: '#1d1915', bootH: 0 },
}

/**
 * Свояченица брандмейстера: «требовала пудру Рашель золотистого цвета, придает телу ровный, не достижимый
 * в природе загар». Модница уездного города: шляпка-колокол, шаль цвета той самой пудры.
 */
export const SVOYACH: DollLook = {
  id: 'svoyach',
  h: 1.63,
  female: true,
  belly: 0.4,
  skin: '#e0b896',
  pegTint: 0.28,
  hair: { color: '#5a3a24', style: 'bun' },
  outfit: { top: 'dress', coat: '#5d4656', shawl: '#c9a25a', legs: '#3a2a30', boots: '#1d1915', bootH: 0 },
  hat: { type: 'cloche', color: '#b0352a' },
}

/** Финагент, которого Прусис угощает пивом: форменная тужурка с медными пуговицами, фуражка. */
export const FINAGENT: DollLook = {
  id: 'finagent',
  h: 1.73,
  thin: 0.35,
  skin: '#d8b090',
  face: { age: 0.4 },
  hair: { color: '#4a3a2a', style: 'crop' },
  stache: { color: '#4a3a2a', style: 'walrus', size: 0.85 },
  outfit: { top: 'jacket', coat: '#4a4e46', buttons: '#c7a23c', shirt: '#4a4e46', kosovorotka: true, legs: '#3a3c36', boots: '#1d1915', bootH: 0.32 },
  hat: { type: 'cap', color: '#2e302c', band: '#1e201c' },
}

/** Кассир за окошком: железнодорожная тужурка и фуражка. */
export const CASHIER: DollLook = {
  id: 'cashier',
  h: 1.7,
  thin: 0.5,
  skin: '#dcb898',
  face: { age: 0.55 },
  hair: { color: '#6a6258', style: 'thin' },
  stache: { color: '#6a6258', style: 'brush', size: 0.8 },
  pince: '#2a2420',
  outfit: { top: 'jacket', coat: '#2c323e', buttons: '#c7a23c', shirt: '#e6dfcc', tie: '#1c1915', legs: '#2c323e', boots: '#1d1915', bootH: 0 },
}

/** Буфетчик: белый фартук поверх косоворотки, напомаженный пробор, усы. */
export const BARMAN: DollLook = {
  id: 'barman',
  h: 1.72,
  belly: 0.6,
  skin: '#d9ad8c',
  face: { cheeks: 0.6, age: 0.4 },
  hair: { color: '#2a1e16', style: 'bowl' },
  stache: { color: '#2a1e16', style: 'walrus', size: 1.0 },
  outfit: { top: 'shirt', coat: '#d8d2c0', kosovorotka: true, shirt: '#d8d2c0', apron: '#f2eee4', belt: '#3a2a1c', legs: '#35332f', boots: '#1d1915', bootH: 0.3 },
}

/** Проводник: тёмная форменная тужурка с медными пуговицами, фуражка с околышем. */
export const CONDUCTOR: DollLook = {
  id: 'conductor',
  h: 1.75,
  build: 1.04,
  skin: '#d4ab8a',
  face: { age: 0.5, cheeks: 0.2 },
  hair: { color: '#3a2e24', style: 'crop' },
  stache: { color: '#3a2e24', style: 'walrus', size: 1.05 },
  outfit: { top: 'coat', coat: '#23262c', len: 0.2, buttons: '#c7a23c', legs: '#23262c', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#1e2024', band: '#5a1e1a' },
}

/** Перронный контролёр — та же форма, но фуражка с белым верхом. */
export const CONTROLLER: DollLook = {
  id: 'controller',
  h: 1.71,
  thin: 0.4,
  skin: '#d6b090',
  face: { age: 0.3 },
  hair: { color: '#5a4030', style: 'crop' },
  outfit: { top: 'jacket', coat: '#33373d', buttons: '#c7a23c', shirt: '#33373d', kosovorotka: true, belt: '#1c1915', legs: '#2c2f34', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#e8e2d2', band: '#26292e' },
}

/** Дежурный по станции — в красной фуражке. */
export const STATIONMASTER: DollLook = {
  id: 'stationmaster',
  h: 1.76,
  belly: 0.35,
  skin: '#d6ad8c',
  face: { age: 0.55 },
  hair: { color: '#6a6258', style: 'crop' },
  beard: { color: '#6a6258', style: 'spade', size: 0.75 },
  stache: { color: '#6a6258', style: 'walrus', size: 0.9 },
  outfit: { top: 'coat', coat: '#2a2d33', len: 0.35, buttons: '#c7a23c', legs: '#2a2d33', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#b8302a', band: '#1c1a1a' },
}

/**
 * «Ермаки Тимофеевичи в белых передниках с никелированными бляхами на сердце»: носильщик — дюжий,
 * бородатый, как покоритель Сибири; бляха — в сцене, на груди куклы.
 */
export const PORTER: DollLook = {
  id: 'porter',
  h: 1.83,
  build: 1.14,
  belly: 0.3,
  skin: '#d2a386',
  face: { age: 0.45, cheeks: 0.3 },
  hair: { color: '#3a2a1e', style: 'bowl' },
  beard: { color: '#3a2a1e', style: 'full', size: 1.1 },
  stache: { color: '#3a2a1e', style: 'walrus', size: 1.0 },
  outfit: { top: 'shirt', coat: '#6a5a48', kosovorotka: true, shirt: '#6a5a48', apron: '#f2efe6', belt: '#2a2018', legs: '#3a332b', boots: '#1d1915', bootH: 0.34 },
  hat: { type: 'cap', color: '#2b2521', band: '#1a1613' },
}
export const PORTER2: DollLook = { ...PORTER, id: 'porter2', h: 1.78, beard: { color: '#6a5232', style: 'spade', size: 1.0 }, hair: { color: '#6a5232', style: 'bowl' }, stache: { color: '#6a5232', style: 'walrus', size: 0.9 } }

/** «Безбилетный забулдыга, омрачающий жизнь… перронных контролеров»: пиджак с чужого плеча, кепка набекрень. */
export const DRUNK: DollLook = {
  id: 'drunk',
  h: 1.68,
  thin: 0.5,
  skin: '#d39a80',
  pegTint: 0.34,
  face: { age: 0.6 },
  hair: { color: '#5a4a3a', style: 'bowl' },
  stache: { color: '#5a4a3a', style: 'tufts', size: 0.8 },
  outfit: { top: 'jacket', coat: '#5a5046', shirt: '#7a6a5a', kosovorotka: true, legs: '#3e3832', boots: '#2a2420', bootH: 0.12 },
  hat: { type: 'kepka', color: '#4a4036' },
}

// ───────────── пассажиры: на вокзале с мешками, в вагоне — с анекдотами ─────────────

/** Мужик в поддёвке и картузе, седая борода лопатой. */
export const PASS_MUZHIK: DollLook = {
  id: 'pass-muzhik',
  h: 1.72,
  build: 1.04,
  skin: '#cf9f80',
  face: { age: 0.7 },
  hair: { color: '#8a857c', style: 'bowl' },
  beard: { color: '#8a857c', style: 'spade', size: 1.05 },
  stache: { color: '#7a756c', style: 'walrus', size: 0.9 },
  outfit: { top: 'poddevka', coat: '#4a4034', len: 0.62, legs: '#3a332b', boots: '#1d1915', bootH: 0.34 },
  hat: { type: 'cap', color: '#2b2521', band: '#1a1613' },
}
/** Баба в платке и шали. */
export const PASS_BABA: DollLook = {
  id: 'pass-baba',
  h: 1.58,
  female: true,
  belly: 0.5,
  skin: '#dcb090',
  face: { age: 0.5, cheeks: 0.6 },
  outfit: { top: 'dress', coat: '#5a4a3e', shawl: '#8a6a4a', apron: '#cfc6b0', legs: '#3a2a26', boots: '#2a211b', bootH: 0 },
  hat: { type: 'kerchief', color: '#9a8a6a' },
}
/** Мастеровой в кепке и пиджаке поверх косоворотки. */
export const PASS_WORKER: DollLook = {
  id: 'pass-worker',
  h: 1.75,
  skin: '#d4ae8e',
  face: { age: 0.3 },
  hair: { color: '#5a4030', style: 'crop' },
  stache: { color: '#5a4030', style: 'brush', size: 0.9 },
  outfit: { top: 'jacket', coat: '#4c4a44', kosovorotka: true, shirt: '#8a2e26', legs: '#35332f', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'kepka', color: '#3e3a34' },
}
/** Нэпман в котелке и пальто. */
export const PASS_NEPMAN: DollLook = {
  id: 'pass-nepman',
  h: 1.68,
  belly: 0.75,
  build: 1.06,
  skin: '#dcb090',
  face: { cheeks: 0.8, double: 0.6, age: 0.45 },
  hair: { color: '#2a2018', style: 'thin' },
  stache: { color: '#2a2018', style: 'brush', size: 0.8 },
  outfit: { top: 'coat', coat: '#3e3832', len: 0.55, fur: '#2a2420', buttons: '#1c1915', legs: '#35332f', boots: '#1d1915', bootH: 0 },
  hat: { type: 'bowler', color: '#1c1915' },
}
/** Парень в гимнастёрке с ремнём и фуражке. */
export const PASS_LAD: DollLook = {
  id: 'pass-lad',
  h: 1.77,
  thin: 0.4,
  skin: '#dcb593',
  face: { age: 0.05 },
  hair: { color: '#7a5634', style: 'crop' },
  outfit: { top: 'shirt', coat: '#6e6a4c', belt: '#3a2a1c', legs: '#4f4c3a', boots: '#1d1915', bootH: 0.34 },
  hat: { type: 'cap', color: '#55523e', band: '#3a3828' },
}
/** Горожанка в пальто и вязаном платке. */
export const PASS_WOMAN: DollLook = {
  id: 'pass-woman',
  h: 1.61,
  female: true,
  belly: 0.25,
  skin: '#e0bea0',
  face: { age: 0.35 },
  hair: { color: '#3a2a1e', style: 'bun' },
  outfit: { top: 'dress', coat: '#3d4a52', shawl: '#6a5a50', legs: '#2a2a30', boots: '#1d1915', bootH: 0 },
  hat: { type: 'kerchief', color: '#5a3a3a' },
}

/** «Бархатный голос» — плотный пассажир с окладистой бородой, рассказчик первого анекдота. */
export const VELVET: DollLook = {
  id: 'velvet',
  h: 1.74,
  build: 1.1,
  belly: 0.85,
  skin: '#d9ad8c',
  face: { cheeks: 0.8, double: 0.5, age: 0.5 },
  hair: { color: '#3a2a1e', style: 'thin' },
  beard: { color: '#3a2a1e', style: 'full', size: 1.1 },
  stache: { color: '#3a2a1e', style: 'walrus', size: 1.0 },
  outfit: { top: 'jacket', coat: '#4a3e34', vest: '#6a4a3a', shirt: '#e6dfcc', legs: '#35302a', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'kepka', color: '#5a5046' },
}

/** «Новый исполнитель, толкая локтем соседей и умоляюще крича…» — худой, нервный, в пенсне на шнурке. */
export const TELLER: DollLook = {
  id: 'teller',
  h: 1.7,
  thin: 0.85,
  skin: '#dcb898',
  face: { long: 1.12, cheeks: -0.5, age: 0.35 },
  hair: { color: '#2a2018', style: 'crop' },
  stache: { color: '#2a2018', style: 'brush', size: 0.6 },
  pince: '#9a9488',
  outfit: { top: 'shirt', coat: '#8a8780', kosovorotka: true, belt: '#2a2420', legs: '#3a3a3e', boots: '#1d1915', bootH: 0 },
}

/** Гражданин, «вступающий в полосу отчуждения»: при чемоданах, в шляпе. */
export const CITIZEN: DollLook = {
  id: 'citizen',
  h: 1.73,
  belly: 0.3,
  skin: '#dcb593',
  face: { age: 0.4 },
  hair: { color: '#4a3a2a', style: 'crop' },
  stache: { color: '#4a3a2a', style: 'brush', size: 0.85 },
  pince: '#c9a24a',
  outfit: { top: 'coat', coat: '#5a5448', len: 0.45, buttons: '#2a2420', legs: '#3a3a36', boots: '#1d1915', bootH: 0 },
  hat: { type: 'felt', color: '#4a4036', band: '#2a2420' },
}

// ───────────── Ипполит Матвеевич у умывальника ─────────────

/** В сорочке (пиджак и жилет сняты) — так он красится; волосы и усы ещё седые. Ноги — общие с IPPOLIT. */
export const IPP_SHIRT_GRAY: DollLook = {
  ...IPPOLIT,
  id: 'ipp-shirt-gray',
  outfit: { ...IPPOLIT.outfit, top: 'poddevka', coat: '#ece5d3', len: 0, shiny: false, vest: undefined, vestStars: undefined, tie: undefined, buttons: '#d8d1bf' },
}
const WET = '#0b0a09'
/** «С омерзением стал поливать голову и усы «Титаником»» — мокрые, чернее чёрного. */
export const IPP_SHIRT_WET: DollLook = { ...IPP_SHIRT_GRAY, id: 'ipp-shirt-wet', hair: { color: WET, style: 'crop' }, brows: WET, stache: { color: WET, style: 'walrus', size: 1.12 } }
/** «Радикальный черный цвет оказался с несколько зеленоватым отливом» — после обеда, усы слиплись. */
const TINT = '#16201a'
export const IPP_DYED_TINT: DollLook = { ...IPPOLIT_DYED, id: 'ipp-dyed-tint', hair: { color: TINT, style: 'crop' }, brows: TINT, stache: { color: TINT, style: 'walrus', size: 1.06 } }
