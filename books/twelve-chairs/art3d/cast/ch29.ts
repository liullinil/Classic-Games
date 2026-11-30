// Второстепенные герои главы XXIX «Автор «Гаврилиады»»: буфет Дома народов (сцена bufet), редакции
// ведомственных журналов на пятом этаже (сцена domnarodov), секретариат «Станка» (сцена stanok).
// Главные — в art3d/cast.ts: Никифор Ляпис-Трубецкой LYAPIS, репортёр Персицкий PERSICK.
// Утренний поток служащих — куклы главы XXVIII (cast/ch28: POMSCHET, BARYSHNYA, KURIER, BRONEPOD, TELEFONISTKA);
// «десяток сотрудников «Станка»» — куклы главы XXIV (cast/ch24).
// Внешность редакторов в романе не описана: куклы различаются силуэтом и платьем по роду журнала —
// охотник у «Герасима и Муму», аптекарь у «Гигроскопического вестника», связист у «Будней морзиста»
// (второй сотрудник «Будней» — помощник счетовода POMSCHET из гл. XXVIII).

import type { DollLook } from '../../../../src/stage3d/doll-parts'

export { GRITSA, LYAPIS, PERSICK } from '../cast'
export { BARYSHNYA, BRONEPOD, KURIER, POMSCHET, TELEFONISTKA } from './ch28'

/**
 * «Добрый Наперников», редактор ежемесячного охотничьего журнала «Герасим и Муму»: «Наперников уже сидел за своей
 * конторкой». Плотный, добродушный, окладистая бородка — и одет охотником: куртка с поясом, высокие сапоги.
 */
export const NAPERNIKOV: DollLook = {
  id: 'ch29-napernikov',
  h: 1.72,
  build: 1.06,
  belly: 0.55,
  skin: '#dcb090',
  face: { cheeks: 0.5, age: 0.45, nose: { tip: 1.25 } },
  hair: { color: '#8a6a44', style: 'thin' },
  brows: '#7a5a38',
  beard: { color: '#8a6a44', style: 'full', size: 0.78 },
  stache: { color: '#7a5a3a', style: 'walrus', size: 0.85 },
  eyes: { iris: '#5a4a34' },
  outfit: { top: 'jacket', coat: '#6a6448', shirt: '#d8d0bc', buttons: '#3a2a1a', belt: '#3a2a1a', legs: '#4a4638', boots: '#2a2018', bootH: 0.42 },
}

/** «Конкурент Ляписа — стихотворец из пригорода»: длинные волосы из-под кепки, косоворотка навыпуск, сапоги. */
export const KONKURENT: DollLook = {
  id: 'ch29-konkurent',
  h: 1.7,
  thin: 0.7,
  skin: '#d8b090',
  face: { long: 1.12, cheeks: -0.4, nose: { len: 1.15 } },
  hair: { color: '#2e2418', style: 'long' },
  brows: '#2e2418',
  eyes: { iris: '#3e342a' },
  outfit: { top: 'shirt', coat: '#8a8a70', kosovorotka: true, belt: '#3a2a1a', legs: '#3e3a32', boots: '#1d1915', bootH: 0.32 },
  hat: { type: 'kepka', color: '#3a3630' },
}

/**
 * Начальник литстранички «Гигроскопического вестника» — «гигроскопическая персона»: журнал работников фармации,
 * и сам он сухой, как аптекарь, — белый халат, пенсне, усики щёточкой; «пошевелил пальцами».
 */
export const GIGRO: DollLook = {
  id: 'ch29-gigro',
  h: 1.68,
  thin: 0.75,
  skin: '#e0c0a4',
  face: { long: 1.15, cheeks: -0.3, age: 0.5, nose: { len: 1.2 } },
  hair: { color: '#5a5048', style: 'thin' },
  brows: '#5a5048',
  stache: { color: '#5a5048', style: 'brush', size: 0.7 },
  eyes: { iris: '#4a4e52' },
  pince: '#c9a24a',
  outfit: { top: 'coat', coat: '#e8e4d8', len: 0.28, buttons: '#ece8e0', shirt: '#e6e0d0', tie: '#2a2a30', legs: '#3a3a3a', boots: '#1d1915', bootH: 0 },
}

/** Сотрудник «Будней морзиста» — «Ляписа встретили гостеприимно»: форменная тужурка связиста с медными пуговицами, фуражка. */
export const MORZIST: DollLook = {
  id: 'ch29-morzist',
  h: 1.74,
  build: 1.02,
  skin: '#dab494',
  face: { cheeks: 0.3, age: 0.35 },
  hair: { color: '#4a3a2a', style: 'crop' },
  brows: '#4a3a2a',
  stache: { color: '#4a3a2a', style: 'brush', size: 0.9 },
  eyes: { iris: '#4a4a3e' },
  outfit: { top: 'jacket', coat: '#34404e', buttons: '#d4aa4a', shirt: '#e0dace', legs: '#34404e', boots: '#141210', bootH: 0 },
  hat: { type: 'cap', color: '#2a3440', band: '#c8a24a' },
}

/** Редактор «Кооперативной флейты»: лысоватый, круглолицый кооператор в толстовке с пояском и бородкой. */
export const FLEJTA: DollLook = {
  id: 'ch29-flejta',
  h: 1.66,
  build: 1.0,
  belly: 0.45,
  skin: '#e0b898',
  face: { cheeks: 0.55, age: 0.5 },
  hair: { color: '#6a5a48', style: 'thin' },
  brows: '#6a5a48',
  beard: { color: '#6a5a48', style: 'wild', size: 0.6 },
  eyes: { iris: '#4a4a40' },
  outfit: { top: 'shirt', coat: '#5c6058', belt: '#2a2420', legs: '#3e3c3a', boots: '#2a2420', bootH: 0 },
}

/** «Простаки из толстого журнала «Лес, как он есть»»: лесовик с бородой лопатой, в косоворотке и сапогах. */
export const LES: DollLook = {
  id: 'ch29-les',
  h: 1.8,
  build: 1.1,
  skin: '#d4a888',
  face: { cheeks: 0.2, age: 0.55, nose: { tip: 1.3 } },
  hair: { color: '#7a6a50', style: 'bowl' },
  brows: '#6a5a40',
  beard: { color: '#7a6a50', style: 'spade', size: 1.0 },
  stache: { color: '#6a5a40', style: 'walrus', size: 0.9 },
  eyes: { iris: '#5a6a5a' },
  outfit: { top: 'shirt', coat: '#7a6a4a', kosovorotka: true, belt: '#2a2018', legs: '#3a3630', boots: '#1d1915', bootH: 0.34 },
}

/** Второй простак из «Леса» — помоложе, в толстовке и очках-пенсне. */
export const LES2: DollLook = {
  id: 'ch29-les2',
  h: 1.72,
  thin: 0.5,
  skin: '#e0bc9c',
  face: { long: 1.08 },
  hair: { color: '#9a7a4a', style: 'crop' },
  brows: '#8a6a3a',
  beard: { color: '#9a7a4a', style: 'wild', size: 0.55 },
  eyes: { iris: '#5a6a70' },
  pince: '#2a2420',
  outfit: { top: 'shirt', coat: '#9a9a80', belt: '#3a2a20', legs: '#4a4844', boots: '#2a2018', bootH: 0 },
}

/** Редактор «Работника булки»: дородный, румяный, в светлом пиджаке — с ним «после деликатной борьбы» выкинули посвящение. */
export const BULKA: DollLook = {
  id: 'ch29-bulka',
  h: 1.7,
  build: 1.12,
  belly: 0.85,
  skin: '#e4b494',
  face: { cheeks: 0.8, double: 0.5, age: 0.4 },
  hair: { color: '#c8b496', style: 'crop' },
  brows: '#b8a486',
  stache: { color: '#c8b496', style: 'brush', size: 1.0 },
  eyes: { iris: '#5a5a4a' },
  outfit: { top: 'jacket', coat: '#c8bea6', shirt: '#ece6d6', tie: '#6a3a2a', legs: '#8a8270', boots: '#3a2a20', bootH: 0 },
}

/** Кассирша буфета у «никелированной кассы»: блузка, шаль на плечах, высокая причёска. */
export const KASSIRSHA: DollLook = {
  id: 'ch29-kassirsha',
  h: 1.62,
  female: true,
  belly: 0.45,
  skin: '#e6c2a2',
  face: { cheeks: 0.5, age: 0.45 },
  hair: { color: '#3a2a20', style: 'bun' },
  outfit: { top: 'dress', coat: '#5a4a5a', shawl: '#8a6a5a', legs: '#5a4a5a', boots: '#2a2018', bootH: 0 },
}

/** Буфетчица за стойкой: белый передник и белая косынка. */
export const BUFETCHICA: DollLook = {
  id: 'ch29-bufetchica',
  h: 1.64,
  female: true,
  build: 1.05,
  belly: 0.6,
  skin: '#e8c4a2',
  face: { cheeks: 0.7, double: 0.3 },
  hair: { color: '#7a5a3a', style: 'bun' },
  outfit: { top: 'dress', coat: '#6a7a8a', apron: '#f0ece2', legs: '#6a7a8a', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#efebe0' },
}
