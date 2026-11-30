// Второстепенные герои главы XXVIII «Курочка и тихоокеанский петушок» — сцены stanok (комната репортёров)
// и domnarodov (коридоры и лестницы Дома народов, улица «закрытых дверей» отступления).
// Главные — в art3d/cast.ts: вдова GRITSA, репортёр PERSICK, Остап-щёголь OSTAP_DANDY.
// Служащие Дома народов годятся и главе XXIX («курьеры, входящие и исходящие барышни, сменные телефонистки,
// юные помощники счетоводов и бронеподростки»).

import type { DollLook } from '../../../../src/stage3d/doll-parts'

export { GRITSA, OSTAP_DANDY, PERSICK } from '../cast'

/**
 * Степа из «Науки и жизни»: подшутил над Персицким — «Степа, посмеиваясь, убежал». В романе не описан:
 * молодой, вихрастый, в светлой толстовке с пояском — рядом с Персицким (пиджак, кепка) различим сразу.
 */
export const STEPA: DollLook = {
  id: 'dn-stepa',
  h: 1.7,
  thin: 0.55,
  skin: '#e4c0a0',
  face: { cheeks: 0.2, ears: 0.6 },
  hair: { color: '#b8925a', style: 'curls' },
  brows: '#a08050',
  eyes: { iris: '#5a6a70' },
  outfit: { top: 'shirt', coat: '#c8c2b0', belt: '#3a2a20', legs: '#4a4a52', boots: '#2a2018', bootH: 0 },
}

/** «На крики вдовы набрел проснувшийся сторож»: старик с бородой, в долгом армяке и фуражке, в сапогах. */
export const STOROZH: DollLook = {
  id: 'dn-storozh',
  h: 1.68,
  build: 1.05,
  belly: 0.3,
  skin: '#d4a888',
  face: { age: 0.8, bags: 0.6, nose: { tip: 1.3 } },
  hair: { color: '#b8b2a6', style: 'thin' },
  brows: '#a8a296',
  beard: { color: '#c2bcb0', style: 'full', size: 1.05 },
  stache: { color: '#b8b2a6', style: 'walrus', size: 1.0 },
  outfit: { top: 'coat', coat: '#5a5040', len: 0.42, belt: '#2a2018', legs: '#3a342c', boots: '#1d1915', bootH: 0.34 },
  hat: { type: 'cap', color: '#2e2c2a', band: '#1a1816' },
}

/** Машинистка, что «дошлепывала страницу» в опустевшей канцелярии: блузка, тёмная юбка, стрижка. */
export const TYPIST: DollLook = {
  id: 'dn-typist',
  h: 1.6,
  female: true,
  thin: 0.35,
  skin: '#e6c4a6',
  hair: { color: '#3a2a1e', style: 'crop' },
  outfit: { top: 'dress', coat: '#3e3c44', shirt: '#e8e2d4', legs: '#3e3c44', boots: '#2a2018', bootH: 0 },
}

// ───────────── служащие Дома народов (коридоры; утренний поток в гл. XXIX) ─────────────

/** «Юный помощник счетовода»: пиджачок, нарукавники, портфель — «шел чуть убыстренным шагом». */
export const POMSCHET: DollLook = {
  id: 'dn-pomschet',
  h: 1.72,
  thin: 0.6,
  skin: '#e0bc9c',
  hair: { color: '#5a4430', style: 'crop' },
  pince: '#2a2420',
  outfit: { top: 'jacket', coat: '#5c5a54', shirt: '#e6e0d0', tie: '#2a2a30', legs: '#4a4844', boots: '#1d1915', bootH: 0 },
}

/** «Входящая и исходящая барышня»: платье в талию, косынка — «средняя рысь». */
export const BARYSHNYA: DollLook = {
  id: 'dn-baryshnya',
  h: 1.62,
  female: true,
  thin: 0.3,
  skin: '#e8c6a8',
  hair: { color: '#6a4a2a', style: 'bun' },
  outfit: { top: 'dress', coat: '#7a8a9a', legs: '#7a8a9a', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#c8321f' },
}

/** Курьер: кепка, косоворотка навыпуск, сапоги — «бегущего во весь дух». */
export const KURIER: DollLook = {
  id: 'dn-kurier',
  h: 1.74,
  thin: 0.4,
  skin: '#d8b090',
  hair: { color: '#3a2a1e', style: 'bowl' },
  outfit: { top: 'shirt', coat: '#8a6a4a', kosovorotka: true, belt: '#2a2018', legs: '#3a3632', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'kepka', color: '#4a4440' },
}

/** Бронеподросток — «отмахавший восемь коридоров»: юнгштурмовка с ремнём, вихор; соперник Нурми. */
export const BRONEPOD: DollLook = {
  id: 'dn-bronepod',
  h: 1.56,
  thin: 0.5,
  skin: '#e2be9e',
  hair: { color: '#9a7a4a', style: 'crop' },
  outfit: { top: 'shirt', coat: '#6a6a4a', belt: '#3a2a1a', legs: '#5a5a40', boots: '#2a2018', bootH: 0.26 },
}

/** Сменная телефонистка (для гл. XXIX): жакет, шляпка-колокол. */
export const TELEFONISTKA: DollLook = {
  id: 'dn-telefonistka',
  h: 1.6,
  female: true,
  thin: 0.4,
  skin: '#e6c2a2',
  hair: { color: '#2e2218', style: 'crop' },
  outfit: { top: 'dress', coat: '#4a3a4a', legs: '#4a3a4a', boots: '#1d1915', bootH: 0 },
  hat: { type: 'cloche', color: '#2a2a30', band: '#8a2a24' },
}

// ───────────── улица «закрытых дверей» (отступление) ─────────────

/** Капельдинер: форменная тужурка с золотыми пуговицами и фуражка — «сцепившись руками, образуют живой барьер». */
export const KAPELD: DollLook = {
  id: 'dn-kapeld',
  h: 1.74,
  build: 1.06,
  skin: '#dab494',
  face: { age: 0.5 },
  hair: { color: '#4a3a2a', style: 'crop' },
  stache: { color: '#4a3a2a', style: 'brush', size: 0.9 },
  outfit: { top: 'jacket', coat: '#2a2c3a', buttons: '#d4aa4a', legs: '#2a2c3a', stripes: true, boots: '#141210', bootH: 0 },
  hat: { type: 'cap', color: '#2a2c3a', band: '#c8a24a' },
}

/** Жилец, что «пробирается в свою квартиру черным ходом»: пальто, котелок, портфель под мышкой. */
export const ZHILEC: DollLook = {
  id: 'dn-zhilec',
  h: 1.73,
  build: 1.02,
  belly: 0.35,
  skin: '#dcb898',
  face: { age: 0.55, cheeks: 0.3 },
  hair: { color: '#5a4a3a', style: 'thin' },
  stache: { color: '#5a4a3a', style: 'brush', size: 0.85 },
  outfit: { top: 'coat', coat: '#4a4640', len: 0.3, buttons: '#1a1814', legs: '#3a3834', boots: '#1d1915', bootH: 0 },
  hat: { type: 'bowler', color: '#2a2622' },
}

/** Посетитель у барьера — «как тигр, ходит вдоль барьера»: принес «полезное изобретение». */
export const POSETITEL: DollLook = {
  id: 'dn-posetitel',
  h: 1.76,
  thin: 0.55,
  skin: '#d8b090',
  face: { long: 1.1, cheeks: -0.3, age: 0.4 },
  hair: { color: '#2e2620', style: 'crop' },
  brows: '#2e2620',
  beard: { color: '#2e2620', style: 'wild', size: 0.7 },
  outfit: { top: 'coat', coat: '#6a5a46', len: 0.28, legs: '#4a4238', boots: '#2a2018', bootH: 0 },
  hat: { type: 'felt', color: '#4a4036', band: '#2a2420' },
}

/** Сотрудник за барьером: пенсне, нарукавники, лысина — «нужный сотрудник». */
export const SOTRUDNIK: DollLook = {
  id: 'dn-sotrudnik',
  h: 1.7,
  belly: 0.45,
  skin: '#e0bc9e',
  face: { age: 0.6, cheeks: 0.4, double: 0.3 },
  hair: { color: '#8a8070', style: 'thin' },
  pince: '#c9a24a',
  outfit: { top: 'shirt', coat: '#8a8a7e', belt: '#2a2420', legs: '#3a3834', boots: '#1d1915', bootH: 0 },
}

/** Прохожий: обходит рогатку лишним километром, спотыкается о веревку. Кепка, пиджак, брюки в полоску. */
export const PROHOZHIY: DollLook = {
  id: 'dn-prohozhiy',
  h: 1.75,
  thin: 0.45,
  skin: '#dcb494',
  hair: { color: '#4a3a2a', style: 'crop' },
  outfit: { top: 'jacket', coat: '#6a6458', shirt: '#e2dccb', legs: '#4a4640', stripes: true, boots: '#2a2018', bootH: 0 },
  hat: { type: 'kepka', color: '#8a8070' },
}

/** Гражданин в ночном сквере — «в голову лезут умные мысли»: панама, светлый костюм. */
export const GRAZHDANIN: DollLook = {
  id: 'dn-grazhdanin',
  h: 1.72,
  build: 1.0,
  skin: '#dab496',
  face: { age: 0.45 },
  hair: { color: '#5a4a38', style: 'crop' },
  stache: { color: '#5a4a38', style: 'brush', size: 0.8 },
  outfit: { top: 'jacket', coat: '#c8bea8', shirt: '#ece6d6', tie: '#5a2a24', legs: '#c8bea8', boots: '#4a3a2a', bootH: 0 },
  hat: { type: 'panama', color: '#e6dcc4' },
}
