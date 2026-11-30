// Второстепенные герои главы XII «Знойная женщина — мечта поэта» (главные — в art3d/cast.ts).
// Внешности по тексту; где роман молчит — по быту 1927 года (Старгород) и по картинке «великосветских романов»
// (вставной рассказ Остапа о гусаре-схимнике: Петербург, Абиссиния, лесная землянка Аверкиевой пустыни).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { OSTAP_DANDY } from '../cast'

// ───────────── «Сорбонна» и улица ─────────────

/**
 * Остап под утро: «разулся, поставил малиновую обувь на ночной столик» — в «шахматных носках в зеленую и черную
 * клетку», кремовой кепке и румынском шарфе.
 */
export const OSTAP_SOCKS: DollLook = { ...OSTAP_DANDY, id: 'ostap-socks', outfit: { ...OSTAP_DANDY.outfit, boots: '#2c5a34' } }

/**
 * «На открытие трамвая из уездов съезжались делегаты. Из гостиничной линейки с вывеской «Сорбонна» высадилась их
 * целая толпа»: волостной делегат в армяке, рабочий в кожаной куртке с портфелем, делегатка в красной косынке.
 */
export const DELEGATES: DollLook[] = [
  {
    id: 'deleg-muzhik',
    h: 1.76,
    build: 1.08,
    skin: '#cf9f7e',
    pegTint: 0.36,
    face: { age: 0.55 },
    hair: { color: '#7a5a3a', style: 'bowl' },
    beard: { color: '#7a5a3a', style: 'full', size: 0.9 },
    outfit: { top: 'poddevka', coat: '#6a5640', len: 0.55, belt: '#2a2018', legs: '#4a4038', boots: '#1d1915', bootH: 0.34 },
    hat: { type: 'cap', color: '#3a3430', band: '#2a2420' },
  },
  {
    id: 'deleg-rabochy',
    h: 1.78,
    build: 1.04,
    skin: '#d6a888',
    pegTint: 0.3,
    face: { age: 0.35 },
    hair: { color: '#3a2a1e', style: 'crop' },
    stache: { color: '#3a2a1e', style: 'brush', size: 0.9 },
    outfit: { top: 'jacket', coat: '#2a2420', shirt: '#6a7480', kosovorotka: true, legs: '#2e2c2a', boots: '#141210', bootH: 0.3 },
    hat: { type: 'kepka', color: '#2a2622' },
  },
  {
    id: 'deleg-baba',
    h: 1.62,
    female: true,
    build: 1.04,
    belly: 0.3,
    skin: '#dcae90',
    pegTint: 0.3,
    face: { age: 0.4 },
    hair: { color: '#5a3e26', style: 'bun' },
    outfit: { top: 'dress', coat: '#3e4450', legs: '#2e2a2a', boots: '#2a2018', bootH: 0 },
    hat: { type: 'kerchief', color: '#c8321f' },
  },
]

/** Возница гостиничной линейки «Сорбонна»: борода, армяк, картуз. */
export const LINEYKA_DRIVER: DollLook = {
  id: 'lineyka-driver',
  h: 1.72,
  build: 1.06,
  belly: 0.25,
  skin: '#cc9a7a',
  pegTint: 0.38,
  face: { age: 0.6 },
  hair: { color: '#5a4a3a', style: 'bowl' },
  beard: { color: '#5a4a3a', style: 'full', size: 1.1 },
  outfit: { top: 'poddevka', coat: '#3e3a46', len: 0.7, sash: '#8a2a1e', legs: '#2e2a2a', boots: '#141210', bootH: 0.36 },
  hat: { type: 'cap', color: '#2a2622', band: '#1a1816' },
}

/**
 * «Совработники, вышедшие на службу в ватных пальто, задыхались, распахивались, чувствуя тяжесть весны»:
 * ватное пальто до колен, портфель под мышкой, кепка или шляпа.
 */
export const SOVSLUZH: DollLook[] = [
  {
    id: 'sovsluzh1',
    h: 1.74,
    build: 1.02,
    belly: 0.35,
    skin: '#d8ab8c',
    pegTint: 0.3,
    face: { age: 0.45 },
    hair: { color: '#4a3e34', style: 'crop' },
    pince: '#5a5048',
    outfit: { top: 'coat', coat: '#4e5248', len: 0.3, buttons: '#2a2420', legs: '#3a3632', boots: '#1d1915', bootH: 0 },
    hat: { type: 'kepka', color: '#4a4640' },
  },
  {
    id: 'sovsluzh2',
    h: 1.7,
    thin: 0.4,
    skin: '#dcb092',
    pegTint: 0.28,
    face: { age: 0.3 },
    hair: { color: '#6a5038', style: 'crop' },
    stache: { color: '#6a5038', style: 'brush', size: 0.8 },
    outfit: { top: 'coat', coat: '#5a4a3c', len: 0.3, buttons: '#2a2420', legs: '#3a3632', boots: '#1d1915', bootH: 0 },
    hat: { type: 'felt', color: '#4a4036', band: '#2a2420' },
  },
]

/** Шофёр грузовика Мельстроя на Кооперативной: кожаная куртка, кепка, очки-консервы на лбу не видны — без них. */
export const SHOFER: DollLook = {
  id: 'shofer-melstroy',
  h: 1.75,
  build: 1.05,
  skin: '#cf9f80',
  pegTint: 0.34,
  face: { age: 0.4 },
  hair: { color: '#2e2620', style: 'crop' },
  stache: { color: '#2e2620', style: 'walrus', size: 0.9 },
  outfit: { top: 'jacket', coat: '#2a2622', shirt: '#5a5650', legs: '#2a2a2c', boots: '#141210', bootH: 0.3 },
  hat: { type: 'kepka', color: '#262422' },
}

// ───────────── дом вдовы Грицацуевой ─────────────

/** Гости на свадьбе (гл. XIV: «Гости шумели»): соседки вдовы и их мужья. */
export const GUESTS: DollLook[] = [
  {
    id: 'guest-sosedka1',
    h: 1.6,
    female: true,
    build: 1.08,
    belly: 0.5,
    skin: '#e0b496',
    pegTint: 0.28,
    face: { age: 0.55 },
    hair: { color: '#4a3424', style: 'bun' },
    outfit: { top: 'dress', coat: '#4a5a6a', shawl: '#c8b48a', legs: '#2e2a2a', boots: '#2a2018', bootH: 0 },
    hat: { type: 'kerchief', color: '#8a3a2e' },
  },
  {
    id: 'guest-sosed1',
    h: 1.74,
    build: 1.06,
    belly: 0.45,
    skin: '#d4a080',
    pegTint: 0.32,
    face: { age: 0.6 },
    hair: { color: '#6a6058', style: 'thin' },
    stache: { color: '#6a6058', style: 'walrus', size: 1.0 },
    outfit: { top: 'jacket', coat: '#3a3a40', shirt: '#e6dfcc', kosovorotka: true, legs: '#2e2c2a', boots: '#141210', bootH: 0.3 },
  },
  {
    id: 'guest-sosedka2',
    h: 1.58,
    female: true,
    thin: 0.3,
    skin: '#e2b698',
    pegTint: 0.28,
    face: { age: 0.35 },
    hair: { color: '#7a5030', style: 'bun' },
    outfit: { top: 'dress', coat: '#6a3a4a', legs: '#2e2a2a', boots: '#2a2018', bootH: 0 },
  },
]

// ───────────── рассказ о гусаре-схимнике ─────────────

/**
 * Граф Алексей Буланов, «блестящий гусар»: «фотографический портрет красавца гусара — куртка, расшитая бранденбурами
 * и отороченная зернистым каракулем, высокие прилизанные височки и короткий победительный нос». Алая куртка,
 * чёрный каракуль по вороту и обшлагам, синие чакчиры, высокие сапоги. Шнуры-бранденбуры кладёт сцена (накладкой).
 */
export const BULANOV: DollLook = {
  id: 'bulanov',
  h: 1.86,
  build: 1.08,
  thin: 0.35,
  skin: '#e2b896',
  pegTint: 0.24,
  face: { age: 0.2, nose: { len: 0.8 } },
  hair: { color: '#2a1e16', style: 'crop' },
  brows: '#2a1e16',
  stache: { color: '#2a1e16', style: 'brush', size: 0.8 },
  outfit: { top: 'jacket', coat: '#9a1e22', fur: '#141110', buttons: '#d8b048', shirt: '#9a1e22', legs: '#1e2a4e', boots: '#141210', bootH: 0.42 },
}

/** В Абиссинии: «Он сидел под большими абиссинскими звездами, закутавшись в белый бурнус». */
export const BULANOV_BURNUS: DollLook = {
  ...BULANOV,
  id: 'bulanov-burnus',
  outfit: { top: 'poddevka', coat: '#ece4d2', len: 0.92, legs: '#ece4d2', boots: '#5a4030', bootH: 0 },
}

/**
 * Схимник Евпл в лесной землянке: «Длинная и легкая седая борода закрывала половину гроба»; ряса, «связывающая
 * движения», клобук «с отвесным козырьком, закрывающим лицо» (козырёк ставит сцена). Через двадцать пять лет — старец.
 */
export const EVPL: DollLook = {
  id: 'evpl',
  h: 1.84,
  build: 0.98,
  thin: 0.75,
  skin: '#dcc0a8',
  pegTint: 0.24,
  face: { age: 1, cheeks: -0.6 },
  hair: { color: '#e4e0d8', style: 'long' },
  brows: '#d8d4cc',
  beard: { color: '#ece8e0', style: 'spade', size: 1.75 },
  stache: { color: '#e4e0d8', style: 'walrus', size: 1.0 },
  outfit: { top: 'poddevka', coat: '#24201e', len: 0.98, belt: '#3a2a20', legs: '#24201e', boots: '#2a2018', bootH: 0 },
  hat: { type: 'skufia', color: '#161412' },
}

/** Старец, вышедший из землянки, — без клобука. */
export const EVPL_BARE: DollLook = { ...EVPL, id: 'evpl-bare', hat: undefined }

/** «Сейчас он служит кучером конной базы Московского коммунального хозяйства»: армяк, картуз, та же седая борода. */
export const EVPL_KUCHER: DollLook = {
  ...EVPL,
  id: 'evpl-kucher',
  build: 1.04,
  thin: 0.45,
  hair: { color: '#e4e0d8', style: 'bowl' },
  outfit: { top: 'poddevka', coat: '#3a4250', len: 0.62, sash: '#8a2a1e', legs: '#2e2c2a', boots: '#141210', bootH: 0.36 },
  hat: { type: 'cap', color: '#2a2622', band: '#1a1816' },
}

/**
 * «Абиссинский мальчик Васька»; в Петербурге — на запятках графской кареты, «вызывая своей чернотой и тонким станом
 * изумление прохожих». В Абиссинии — белая шамма; в Петербурге — алая ливрея с позументом.
 */
export const VASKA: DollLook = {
  id: 'vaska',
  h: 1.36,
  thin: 0.8,
  skin: '#3a2a22',
  pegTint: 0.85,
  face: { age: 0 },
  hair: { color: '#141010', style: 'curls' },
  outfit: { top: 'shirt', coat: '#ece4d2', len: 0.55, legs: '#ece4d2', boots: '#3a2a22', bootH: 0 },
}
export const VASKA_LIVERY: DollLook = {
  ...VASKA,
  id: 'vaska-livery',
  h: 1.5,
  outfit: { top: 'jacket', coat: '#9a1e22', buttons: '#d8b048', shirt: '#ece4d2', legs: '#ece4d2', boots: '#141210', bootH: 0.3 },
  hat: { type: 'felt', color: '#141210', band: '#d8b048' },
}

/** Абиссинские воины у костра (фон бивака): белые шаммы, копья ставит сцена. */
export const ABYSSINIAN: DollLook = {
  id: 'abyssinian',
  h: 1.8,
  thin: 0.55,
  skin: '#3e2c22',
  pegTint: 0.85,
  hair: { color: '#141010', style: 'curls' },
  outfit: { top: 'shirt', coat: '#e8dcc4', len: 0.6, legs: '#e8dcc4', boots: '#3e2c22', bootH: 0 },
}

/** Графский кучер на козлах кареты: бородач в синем армяке и низкой шляпе. */
export const KUCHER_GRAF: DollLook = {
  id: 'kucher-graf',
  h: 1.78,
  build: 1.16,
  belly: 0.5,
  skin: '#d4a080',
  pegTint: 0.3,
  hair: { color: '#2a2018', style: 'bowl' },
  beard: { color: '#2a2018', style: 'full', size: 1.3 },
  outfit: { top: 'poddevka', coat: '#24304a', len: 0.8, sash: '#8a2a1e', legs: '#24304a', boots: '#141210', bootH: 0.3 },
  hat: { type: 'felt', color: '#141210', band: '#2a2420' },
}

/** Княгиня Белорусско-Балтийская, «последняя пассия графа»: вечернее платье, высокая причёска, шаль. */
export const KNYAGINYA: DollLook = {
  id: 'knyaginya',
  h: 1.7,
  female: true,
  thin: 0.4,
  skin: '#ecc8ac',
  pegTint: 0.22,
  face: { age: 0.25 },
  hair: { color: '#3a2618', style: 'bun' },
  outfit: { top: 'dress', coat: '#e2d8c8', shawl: '#2a2430', legs: '#e2d8c8', boots: '#2a2430', bootH: 0 },
}

/** Князь, муж княгини («Княгиня с мужем принимали соболезнования»): фрак, седые бакенбарды-усы. */
export const KNYAZ: DollLook = {
  id: 'knyaz',
  h: 1.76,
  belly: 0.4,
  skin: '#e0b496',
  pegTint: 0.24,
  face: { age: 0.75 },
  hair: { color: '#b8b4ac', style: 'thin' },
  stache: { color: '#c8c4bc', style: 'walrus', size: 1.2 },
  outfit: { top: 'jacket', coat: '#16141a', shirt: '#f2ede2', tie: '#f2ede2', legs: '#16141a', boots: '#0e0c0c', bootH: 0 },
}

/** Светские дамы и кавалер-гвардеец в гостиной: «женщины травились из-за него, мужчины завидовали». */
export const SVET: DollLook[] = [
  {
    id: 'svet-dama1',
    h: 1.68,
    female: true,
    thin: 0.35,
    skin: '#ecc8ac',
    pegTint: 0.22,
    hair: { color: '#8a6a3a', style: 'bun' },
    outfit: { top: 'dress', coat: '#7a8aa0', legs: '#7a8aa0', boots: '#2a2430', bootH: 0 },
  },
  {
    id: 'svet-dama2',
    h: 1.64,
    female: true,
    thin: 0.25,
    skin: '#e8c4a6',
    pegTint: 0.22,
    hair: { color: '#2a1c14', style: 'bun' },
    outfit: { top: 'dress', coat: '#c8a0a0', shawl: '#efe6d6', legs: '#c8a0a0', boots: '#2a2430', bootH: 0 },
  },
  {
    id: 'svet-kavaler',
    h: 1.82,
    build: 1.04,
    skin: '#e0b496',
    pegTint: 0.24,
    hair: { color: '#6a4a2a', style: 'crop' },
    stache: { color: '#6a4a2a', style: 'brush', size: 0.9 },
    outfit: { top: 'jacket', coat: '#ece6d6', buttons: '#d8b048', shirt: '#ece6d6', legs: '#1e2a4e', boots: '#141210', bootH: 0.42 },
  },
]

/** Петербургские прохожие на Миллионной: дама в шляпке-колоколе и господин в котелке. */
export const PITER: DollLook[] = [
  {
    id: 'piter-dama',
    h: 1.66,
    female: true,
    thin: 0.3,
    skin: '#e8c4a6',
    pegTint: 0.22,
    hair: { color: '#5a3e26', style: 'bun' },
    outfit: { top: 'dress', coat: '#4a4a5a', fur: '#3a2e26', legs: '#4a4a5a', boots: '#1a1616', bootH: 0 },
    hat: { type: 'cloche', color: '#2a2430', band: '#8a2a2e' },
  },
  {
    id: 'piter-gospodin',
    h: 1.78,
    belly: 0.3,
    skin: '#dcae90',
    pegTint: 0.26,
    face: { age: 0.5 },
    hair: { color: '#4a3a2a', style: 'crop' },
    stache: { color: '#4a3a2a', style: 'walrus', size: 1.0 },
    outfit: { top: 'coat', coat: '#2a2a30', len: 0.3, fur: '#1a1612', legs: '#2a2a30', boots: '#0e0c0c', bootH: 0 },
    hat: { type: 'bowler', color: '#16141a' },
  },
]

/** «Неизвестный ему старик в лаптях», носивший схимнику сухари и керосин. */
export const KRESTYANIN: DollLook = {
  id: 'krestyanin-sukhari',
  h: 1.66,
  build: 0.98,
  thin: 0.5,
  skin: '#c8987a',
  pegTint: 0.4,
  face: { age: 0.95 },
  hair: { color: '#b8b0a2', style: 'bowl' },
  beard: { color: '#c0b8aa', style: 'wild', size: 1.2 },
  outfit: { top: 'poddevka', coat: '#7a6650', len: 0.6, belt: '#4a3a2a', legs: '#d8ccb4', tied: true, boots: '#b89a64', bootH: 0 },
  hat: { type: 'felt', color: '#5a4a3a', band: '#3a2e24' },
}

/**
 * Пришельцы в землянке: «рослые люди в сапогах со шпорами, в огромных галифе и с маузерами в деревянных полированных
 * ящиках». Галифе (у кегли ног нет — накладкой), маузер и шпоры кладёт сцена.
 */
export const PRISHELEC: DollLook = {
  id: 'prishelec',
  h: 1.94,
  build: 1.16,
  skin: '#d4a080',
  pegTint: 0.32,
  face: { age: 0.35 },
  hair: { color: '#2e2620', style: 'crop' },
  outfit: { top: 'shirt', coat: '#5a5a40', belt: '#2a2018', legs: '#5a5a40', boots: '#141210', bootH: 0.48 },
  hat: { type: 'cap', color: '#3a3a2c', band: '#8a2a1e' },
}
