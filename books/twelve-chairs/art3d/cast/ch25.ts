// Второстепенные лица главы XXV «Разговор с голым инженером» и главные — в том виде, в каком они в ней.
// Главные — в art3d/cast.ts: Остап OSTAP_DANDY, инженер Щукин голый ERNEST_NAKED (пену добавляет сцена ernest),
// Ипполит Матвеевич с «серебряным газончиком» IPPOLIT_LAWN / в шляпе IPPOLIT_LAWN_HAT, репортёр «Станка» PERSICK.
// Сцены: moscow (Остап — «хозяин Москвы»), teatralnaya (Театральная площадь у стены Малого театра: белая лошадь,
// старик-извозчик, милиционер, зеваки), ernest (лестница щукинского дома и затопленная квартира), shvarts (комната
// Иванопуло), videniya (Миргород в девятнадцатом году, рулетка, разлившаяся река).
//
// Где роман даёт примету — она и есть кукла («старик извозчик», «ватной спине», «голый до пояса и в закатанных до колен
// мокрых брюках», «в летних кальсонах»); где нет — одеты по эпохе и по роду занятий.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { ERNEST_NAKED, OSTAP } from '../cast'

export { ERNEST, ERNEST_NAKED, IPPOLIT_LAWN, IPPOLIT_LAWN_HAT, OSTAP_DANDY, PERSICK } from '../cast'
export { MILITSIONER, PROHOZHIE } from './ch16'
export { MASTEROVOY, NEPMAN_LETO } from './ch23'

// ───────────── инженер Щукин ─────────────

/**
 * «Пришедший в себя Эрнест Павлович, с криками «пардон! пардон!», закрыл краны, умылся и предстал перед Бендером голый
 * до пояса и в закатанных до колен мокрых брюках»; «ключ был уже предусмотрительно положен в карман мокрых штанов».
 * Тело — как у ERNEST_NAKED (без пены: умылся); брюки — тёмные от воды, ниже колен — голые икры и босые ступни.
 */
export const ERNEST_WET: DollLook = {
  ...ERNEST_NAKED,
  id: 'ernest-wet',
  outfit: { ...ERNEST_NAKED.outfit, legs: '#2c2a28', boots: ERNEST_NAKED.skin, bootH: 0.4 },
}

// ───────────── Театральная площадь ─────────────

/**
 * «Он вразвалку подошел к смущенному старику извозчику и треснул его кулаком по ватной спине. Старичок терпеливо
 * перенес наказание». Седой, бородатый, в ватном кафтане (в жару — по-извозчичьи), с кушаком, в картузе.
 */
export const IZV_STARIK: DollLook = {
  id: 'izv-starik',
  h: 1.66,
  build: 1.2,
  belly: 0.85,
  skin: '#d2a282',
  face: { age: 1, cheeks: 0.3, bags: 0.6, nose: { tip: 1.3, color: '#c47a62' } },
  hair: { color: '#d0ccc2', style: 'bowl' },
  brows: '#c8c4ba',
  beard: { color: '#dcd8ce', style: 'full', size: 1.3 },
  stache: { color: '#d0ccc2', style: 'walrus', size: 1.05 },
  outfit: { top: 'poddevka', coat: '#3c4050', len: 0.95, sash: '#8a6a3a', legs: '#2a2a30', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#26262c', band: '#1c1c1e' },
}

// ───────────── Москва: «прием» хозяина ─────────────

/**
 * «…вся Москва с ее памятниками, трамваями, моссельпромщицами…» — продавщица «Моссельпрома»: форменная фуражка
 * с красным околышем, светлая форменная блуза, белый фартук; лоток на ремне (папиросы, ириски) вешает сцена.
 */
export const MOSSELPROM: DollLook = {
  id: 'mosselpromshchitsa',
  h: 1.62,
  female: true,
  thin: 0.35,
  skin: '#e8c4a4',
  face: { lips: '#b0645a' },
  hair: { color: '#5a3e26', style: 'crop' },
  outfit: { top: 'dress', coat: '#d8ceb4', apron: '#f2ece0', legs: '#d8ceb4', boots: '#2a2018', bootH: 0 },
  hat: { type: 'cap', color: '#e6dcc4', band: '#c8321f' },
}

/** «…подсаживал дам в автобусы»: дама в шляпке-колоколе и светлом платье. */
export const DAMA: DollLook = {
  id: 'dama-avtobus',
  h: 1.64,
  female: true,
  thin: 0.3,
  belly: 0.2,
  skin: '#ecc8aa',
  face: { lips: '#b85a4a' },
  hair: { color: '#3a2a1e', style: 'crop' },
  outfit: { top: 'dress', coat: '#c8b8c8', legs: '#c8b8c8', boots: '#2a1e1a', bootH: 0 },
  hat: { type: 'cloche', color: '#4a3a4a', band: '#c8321f' },
}
/** Вторая дама — постарше, полная, с ридикюлем (вешает сцена). */
export const DAMA2: DollLook = {
  id: 'dama-avtobus2',
  h: 1.6,
  female: true,
  belly: 0.7,
  skin: '#e2bc9c',
  face: { cheeks: 0.6, double: 0.4, age: 0.45, lips: '#a8584a' },
  hair: { color: '#6a4a30', style: 'bun' },
  outfit: { top: 'dress', coat: '#5a6070', shawl: '#b8a888', legs: '#4a5060', boots: '#2a2018', bootH: 0 },
  hat: { type: 'cloche', color: '#2a2630', band: '#6a5a70' },
}

// ───────────── видения ─────────────

/**
 * «…выскочил я однажды ночью в одном белье прямо на снег»; «А я бегаю по сугробам в летних кальсонах» — Остап
 * в Миргороде в девятнадцатом году: нательная рубаха, белые кальсоны, босой; без кепки и шарфа.
 */
export const OSTAP_KALSONY: DollLook = {
  ...OSTAP,
  id: 'ostap-kalsony',
  outfit: { top: 'shirt', coat: '#ece8dc', shirt: '#ece8dc', buttons: '#cfc8b8', legs: '#ece6d8', boots: OSTAP.skin, bootH: 0 },
  hat: undefined,
}

/** «Жил я в семействе одном. Хохлы отчаянные! Типичные собственники»: хозяин — усы подковой, вышитая рубаха. */
export const MIRG_HOZYAIN: DollLook = {
  id: 'mirg-hozyain',
  h: 1.74,
  build: 1.08,
  belly: 0.6,
  skin: '#d6a886',
  face: { age: 0.6, cheeks: 0.5, nose: { tip: 1.2 } },
  hair: { color: '#3a2c20', style: 'bowl' },
  stache: { color: '#3a2c20', style: 'long', size: 0.8 },
  outfit: { top: 'shirt', coat: '#ece4d2', kosovorotka: true, sash: '#a8321f', legs: '#3a3a4a', boots: '#1d1915', bootH: 0.34 },
}
/** Хозяйка — в очипке-платке, с иглой: «зашивали керенки в подушку». */
export const MIRG_HOZYAYKA: DollLook = {
  id: 'mirg-hozyayka',
  h: 1.62,
  female: true,
  belly: 0.6,
  skin: '#dcb090',
  face: { cheeks: 0.6, age: 0.5 },
  hair: { color: '#4a3424', style: 'bun' },
  outfit: { top: 'dress', coat: '#5a3a32', apron: '#e6decc', legs: '#4a2e28', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#c8321f' },
}
