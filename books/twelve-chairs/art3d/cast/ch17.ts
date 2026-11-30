// Второстепенные герои главы XVII «Уважайте матрацы, граждане!» — и их место в сценах shvarts (видения Коли
// и Лизы: граф Толстой), arbat (Арбат воскресным днём, комната матрацевладельца, музей-особняк) и moscow
// (бульвар, торговка). Главные — в art3d/cast.ts: Лиза дома LIZA, на улице LIZA_CAP (голубая вязаная шапочка),
// Коля KOLYA.
//
// Внешности в отступлениях романа почти не описаны: где текст даёт примету — она и есть кукла («счастливцы»
// везут матрацы, поэт «с ужасом прижимается к его мягкому брюху»); где нет — одеты по эпохе и по роду занятий.
// Матрацы, лотки, портфели и колясочки даёт сцена (у куклы таких частей нет).

import type { DollLook } from '../../../../src/stage3d/doll-parts'

// ───────────── Арбат: «счастливцы везут по Арбату с рынка матрацы» ─────────────

/** «Молодожены и советские середняки — главные покупатели пружинных матрацев»: молодожён в толстовке и кепке. */
export const MOLODOY: DollLook = {
  id: 'molodoy',
  h: 1.76,
  thin: 0.45,
  skin: '#e2bc9c',
  face: { age: 0.05 },
  hair: { color: '#6a4a2a', style: 'crop' },
  outfit: { top: 'shirt', coat: '#8a8e96', belt: '#2a2420', legs: '#3a3a40', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kepka', color: '#4a4a50' },
}

/** Молодая жена — в ситцевом платье и белой косынке (она же потом — «жена» матрацевладельца). */
export const MOLODAYA: DollLook = {
  id: 'molodaya',
  h: 1.6,
  female: true,
  thin: 0.35,
  skin: '#ecc8aa',
  face: { age: 0.02, lips: '#b8645a' },
  hair: { color: '#8a6034', style: 'crop' },
  outfit: { top: 'dress', coat: '#a8909a', legs: '#a8909a', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#ece6d6' },
}

/** «Советский середняк»: пиджак поверх косоворотки, картуз, усы щёточкой, животик. */
export const SEREDNYAK: DollLook = {
  id: 'serednyak',
  h: 1.72,
  build: 1.06,
  belly: 0.5,
  skin: '#dcb090',
  face: { age: 0.45, cheeks: 0.5 },
  hair: { color: '#5a4632', style: 'crop' },
  stache: { color: '#4a3a28', style: 'brush', size: 1.0 },
  outfit: { top: 'jacket', coat: '#5a564c', kosovorotka: true, shirt: '#c9b98a', legs: '#45423c', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'cap', color: '#3a3632', band: '#2a2622' },
}

/** Его жена: пальто, шляпка-колокол, полная. */
export const SEREDNYACHKA: DollLook = {
  id: 'serednyachka',
  h: 1.62,
  female: true,
  belly: 0.5,
  skin: '#e0b898',
  face: { age: 0.4, cheeks: 0.6, lips: '#a8584a' },
  hair: { color: '#4a3424', style: 'bun' },
  outfit: { top: 'coat', coat: '#6a5a4a', len: 0.7, fur: '#4a3a2e', legs: '#4a3e34', boots: '#2a2018', bootH: 0 },
  hat: { type: 'cloche', color: '#3a3238', band: '#8a6a4a' },
}

/**
 * «Человек, лишенный матраца, большей частью пишет стихи»: длинные волосы, широкополая шляпа, худоба, шарф
 * бантом (красный — уцелевает в тонированном кадре). «Вот он везет с рынка матрац, с ужасом прижимаясь к его
 * мягкому брюху».
 */
export const POET: DollLook = {
  id: 'poet17',
  h: 1.8,
  thin: 0.95,
  skin: '#e6c6aa',
  face: { long: 1.14, cheeks: -0.7, age: 0.1, bags: 0.4 },
  hair: { color: '#3a2a1e', style: 'long' },
  brows: '#2a2018',
  outfit: { top: 'coat', coat: '#3c3a40', len: 0.3, scarf: '#c8321f', legs: '#36343a', boots: '#2a2420', bootH: 0 },
  hat: { type: 'wide', color: '#1e1c1a' },
}

/** «…шоферы такси посылают ему вдогонку оскорбительные слова»: кожаная фуражка, кожанка. */
export const SHOFER: DollLook = {
  id: 'shofer',
  h: 1.74,
  build: 1.06,
  skin: '#d6a888',
  face: { age: 0.35, cheeks: 0.3, nose: { tip: 1.2 } },
  hair: { color: '#3a2a1e', style: 'crop' },
  stache: { color: '#2a2018', style: 'brush', size: 0.9 },
  outfit: { top: 'jacket', coat: '#2a2622', shiny: true, shirt: '#8a8478', legs: '#2a2622', boots: '#141210', bootH: 0.3 },
  hat: { type: 'cap', color: '#1c1a18', band: '#141210' },
}

/** «…девушки смеются над ним: они не любят идеалистов»; они же «приходят» к матрацевладельцу. */
export const DEVUSHKA: DollLook = {
  id: 'devushka17',
  h: 1.62,
  female: true,
  thin: 0.5,
  skin: '#eccaaa',
  face: { age: 0.02, lips: '#c0645a' },
  hair: { color: '#2e2018', style: 'crop' },
  outfit: { top: 'dress', coat: '#7a8aa0', legs: '#7a8aa0', boots: '#2a2018', bootH: 0 },
  hat: { type: 'cloche', color: '#e6dcc4', band: '#c8321f' },
}

// ───────────── комната матрацевладельца ─────────────

/**
 * «Приходит финагент и девушки… Финагент делает это в целях фискальных, преследующих государственную пользу»:
 * френч, фуражка, пенсне; портфель — сцена.
 */
export const FINAGENT: DollLook = {
  id: 'finagent',
  h: 1.7,
  thin: 0.6,
  skin: '#dcb898',
  face: { long: 1.1, cheeks: -0.3, age: 0.4, nose: { len: 1.25 } },
  hair: { color: '#4a3a2a', style: 'thin' },
  stache: { color: '#3a2a1e', style: 'brush', size: 0.6 },
  pince: '#2a2420',
  outfit: { top: 'shirt', coat: '#5e5a48', belt: '#2a2018', buttons: '#3a3628', legs: '#4a4638', boots: '#1d1915', bootH: 0.32 },
  hat: { type: 'cap', color: '#4a4638', band: '#2a2620' },
}

/** «Я скоро принесу тебе детей!» — дети матрацевладельца: мальчик в рубашке, девочка (двойник — другим тоном). */
export const REBENOK: DollLook = {
  id: 'rebenok17',
  h: 1.0,
  thin: 0.2,
  skin: '#f0cfb0',
  face: { age: 0 },
  hair: { color: '#c8a46a', style: 'bowl' },
  outfit: { top: 'shirt', coat: '#c9bfa8', belt: '#5a4632', legs: '#4a4a52', boots: '#3a2a20', bootH: 0 },
}

// ───────────── музей-особняк: видения «особой категории людей» ─────────────

/** «…сколько лакеев стояло здесь, сколько жалованья и чаевых получал каждый лакей»: ливрея, бакенбарды. */
export const LAKEI: DollLook = {
  id: 'lakei',
  h: 1.82,
  thin: 0.4,
  skin: '#e2c2a4',
  face: { long: 1.12, age: 0.4 },
  hair: { color: '#e8e4dc', style: 'crop' },
  stache: { color: '#d8d4cc', style: 'tufts', size: 0.9 },
  outfit: { top: 'coat', coat: '#2e3e34', len: 0.32, vest: '#c9a24a', shirt: '#f2ece0', tie: '#f2ece0', buttons: '#c9a24a', legs: '#efe6d0', boots: '#141210', bootH: 0 },
}

/** «…что ел здесь бывший хозяин-купец и сколько бы это стоило при теперешней дороговизне?» */
export const KUPEC: DollLook = {
  id: 'kupec17',
  h: 1.76,
  build: 1.16,
  belly: 1.0,
  skin: '#d8a888',
  face: { age: 0.6, cheeks: 0.8, double: 0.7, nose: { tip: 1.3, color: '#c87a64' } },
  hair: { color: '#5a4632', style: 'bowl' },
  beard: { color: '#5a4632', style: 'spade', size: 1.4 },
  stache: { color: '#4a3a28', style: 'walrus', size: 1.1 },
  outfit: { top: 'poddevka', coat: '#2a2a30', len: 0.8, vest: '#6a2a24', sash: '#c8321f', legs: '#2a2a30', boots: '#141210', bootH: 0.36 },
}

// ───────────── бульвар: торговка ─────────────

/** «И Лиза, краснея, купила у торговки бутерброд с вареной колбасой»: платок, фартук, лоток на ремне — сцена. */
export const TORGOVKA: DollLook = {
  id: 'torgovka17',
  h: 1.6,
  female: true,
  belly: 0.7,
  build: 1.08,
  skin: '#d8a888',
  face: { age: 0.55, cheeks: 0.8, lips: '#a8584a' },
  hair: { color: '#5a4030', style: 'bun' },
  outfit: { top: 'dress', coat: '#5a4c44', apron: '#e6dcc4', shawl: '#8a6a4a', legs: '#4a3e36', boots: '#2a211b', bootH: 0 },
  hat: { type: 'kerchief', color: '#c8321f' },
}

// ───────────── видение Лизы: граф Толстой ─────────────

/**
 * «— Лев Толстой, — сказал Коля дрожащим голосом, — тоже не ел мяса. — Да-а, — ответила Лиза, икая от слез, — граф
 * ел спаржу». Седая окладистая борода, лысина с венчиком, кустистые брови, блуза-«толстовка» с ремнём, сапоги.
 */
export const TOLSTOY: DollLook = {
  id: 'tolstoy',
  h: 1.78,
  build: 1.04,
  skin: '#dcae90',
  face: { age: 0.95, brow: 1, nose: { tip: 1.45, width: 1.25 }, bags: 0.7 },
  hair: { color: '#e4e0d8', style: 'thin' },
  brows: '#d8d4cc',
  beard: { color: '#ece8e0', style: 'full', size: 1.75 },
  stache: { color: '#e4e0d8', style: 'walrus', size: 1.2 },
  outfit: { top: 'shirt', coat: '#d8d0bc', belt: '#3a2a1c', legs: '#4a4640', boots: '#1d1915', bootH: 0.36 },
}
