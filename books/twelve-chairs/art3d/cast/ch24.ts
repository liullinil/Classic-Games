// Второстепенные герои главы XXIV «Клуб автомобилистов» — сотрудники газеты «Станок», гости редакции,
// городошники в саду за окном. Их место — сцена stanok (редакция на втором этаже Дома народов).
// Главные — в art3d/cast.ts: репортёр Персицкий PERSICK, Остап OSTAP_DANDY.
// В романе внешность почти никого не описана — куклы различаются силуэтом, волосами, бородой,
// пенсне, головным убором и одеждой эпохи (толстовка, юнгштурмовка, блуза художника, гольфы иностранца).

import type { DollLook } from '../../../../src/stage3d/doll-parts'

export { OSTAP_DANDY, PERSICK } from '../cast'

/**
 * Секретарь редакции Александр Иосифович: «секретарь был уже лысоват, много работал, находился во власти семьи
 * и квартиры, любил полежать после обеда на диване и почитать перед сном «Правду»». Толстовка с пояском.
 */
export const SEKRETAR: DollLook = {
  id: 'stk-sekretar',
  h: 1.72,
  build: 0.98,
  belly: 0.4,
  skin: '#dcb394',
  face: { cheeks: 0.35, age: 0.45, double: 0.2 },
  hair: { color: '#6a5a48', style: 'thin' },
  brows: '#5a4a3a',
  stache: { color: '#5a4a3a', style: 'brush', size: 0.75 },
  eyes: { iris: '#4a4a40' },
  outfit: { top: 'shirt', coat: '#7d827c', belt: '#2a2420', legs: '#3e3c3a', boots: '#2a2420', bootH: 0 },
}

/** Заведующий шахматным отделом маэстро Судейкин — «вежливый, но полный горечи»: пенсне, бородка, чёрная пара. */
export const SUDEIKIN: DollLook = {
  id: 'stk-sudeikin',
  h: 1.68,
  thin: 0.55,
  skin: '#e0bc9e',
  face: { long: 1.08, cheeks: -0.3, age: 0.6 },
  hair: { color: '#9a958c', style: 'thin' },
  brows: '#8a857c',
  beard: { color: '#a29d94', style: 'spade', size: 0.62 },
  stache: { color: '#9a958c', style: 'brush', size: 0.8 },
  eyes: { iris: '#4a4e52' },
  pince: '#c9a24a',
  outfit: { top: 'jacket', coat: '#26252a', vest: '#3a3940', shirt: '#ece6d6', tie: '#5a2a24', legs: '#2c2b30', stripes: true, boots: '#1a1714', bootH: 0 },
}

/** Сотрудник отдела объявлений: «— У нас секаровская жидкость! — кричал он грустным голосом». Висячие усы. */
export const REKLAMA: DollLook = {
  id: 'stk-reklama',
  h: 1.75,
  thin: 0.6,
  skin: '#d8b090',
  face: { long: 1.15, cheeks: -0.5, age: 0.4, nose: { len: 1.2 } },
  hair: { color: '#2e2620', style: 'crop' },
  brows: '#2e2620',
  stache: { color: '#2e2620', style: 'walrus', size: 0.95 },
  eyes: { iris: '#3e342c' },
  outfit: { top: 'jacket', coat: '#6a5a46', shirt: '#e2dccb', tie: '#3a3a44', legs: '#4a4238', boots: '#2a2018', bootH: 0 },
}

/** Завхоз, что «плелся… таща с собой купленный для редактора на аукционе мягкий стул»: кожанка, фуражка, сапоги. */
export const ZAVKHOZ: DollLook = {
  id: 'stk-zavkhoz',
  h: 1.66,
  build: 1.08,
  belly: 0.6,
  skin: '#d4a684',
  face: { cheeks: 0.6, jaw: 1.12, age: 0.5, nose: { tip: 1.3 } },
  hair: { color: '#4a3a2a', style: 'crop' },
  brows: '#4a3a2a',
  stache: { color: '#4a3a2a', style: 'brush', size: 1.1 },
  eyes: { iris: '#4a3e30' },
  outfit: { top: 'jacket', coat: '#2a2622', shiny: true, shirt: '#8a8478', kosovorotka: true, legs: '#3a3630', boots: '#1a1612', bootH: 0.32 },
  hat: { type: 'cap', color: '#2a2a26', band: '#1a1a18' },
}

/** Художник-карикатурист: блуза навыпуск, длинные волосы — «Стальной Шлем и общее положение Германии…» */
export const KHUDOZHNIK: DollLook = {
  id: 'stk-khudozhnik',
  h: 1.74,
  thin: 0.7,
  skin: '#e2be9e',
  face: { long: 1.06, cheeks: -0.2, age: 0.25 },
  hair: { color: '#5a4026', style: 'long' },
  brows: '#4a3420',
  stache: { color: '#5a4026', style: 'brush', size: 0.6 },
  eyes: { iris: '#4a3e30' },
  outfit: { top: 'shirt', coat: '#d6cdb8', belt: '#4a3a2a', legs: '#3a3a40', boots: '#2a2420', bootH: 0 },
}

/** Художники, что «скребли фотографии бритвенными ножичками «Жиллет»»: рубаха с поясом и пиджак с бабочкой-галстуком. */
export const KHUD2: DollLook = {
  id: 'stk-khud2',
  h: 1.7,
  thin: 0.4,
  skin: '#dfb898',
  face: { age: 0.2 },
  hair: { color: '#8a6a44', style: 'curls' },
  brows: '#7a5a38',
  eyes: { iris: '#4a5a52' },
  outfit: { top: 'shirt', coat: '#5e6a74', belt: '#2a2420', legs: '#3c3c40', boots: '#2a2420', bootH: 0 },
}
export const KHUD3: DollLook = {
  id: 'stk-khud3',
  h: 1.73,
  build: 1.02,
  belly: 0.3,
  skin: '#d9b090',
  face: { cheeks: 0.3, age: 0.45 },
  hair: { color: '#3a2c22', style: 'thin' },
  brows: '#3a2c22',
  stache: { color: '#3a2c22', style: 'walrus', size: 0.8 },
  eyes: { iris: '#3e342c' },
  pince: '#2a2420',
  outfit: { top: 'jacket', coat: '#5a4e44', vest: '#3e3630', shirt: '#e6dfcc', tie: '#2a2420', legs: '#3e3832', boots: '#2a2018', bootH: 0 },
}

/** Редактор «Станка»: «улыбался и, быстро кивая головой то на ручку, то на гостей, весело объяснял». Френч, очки. */
export const REDAKTOR: DollLook = {
  id: 'stk-redaktor',
  h: 1.76,
  build: 1.02,
  skin: '#dcb292',
  face: { cheeks: 0.2, age: 0.35, jaw: 1.04 },
  hair: { color: '#2e2a26', style: 'crop' },
  brows: '#2e2a26',
  stache: { color: '#2e2a26', style: 'brush', size: 0.7 },
  eyes: { iris: '#3e3a34' },
  pince: '#1e1a16',
  outfit: { top: 'shirt', coat: '#56584a', belt: '#2a2018', legs: '#3a3a34', boots: '#1a1612', bootH: 0.3 },
}

/** Редакционный переводчик: «смотрел в лицо говорящего иностранца и, обращаясь к редактору, говорил». Пенсне, галстук. */
export const PEREVODCHIK: DollLook = {
  id: 'stk-perevod',
  h: 1.72,
  thin: 0.65,
  skin: '#e2c0a2',
  face: { long: 1.1, cheeks: -0.4, age: 0.3 },
  hair: { color: '#2a2420', style: 'crop' },
  brows: '#2a2420',
  eyes: { iris: '#3e3a34' },
  pince: '#c9a24a',
  outfit: { top: 'jacket', coat: '#4a4c52', shirt: '#eee8da', tie: '#6a2a24', legs: '#3a3c42', boots: '#1a1714', bootH: 0 },
}

/** Товарищ Арно — «в бархатных велосипедных брюках»: гольфы, клетчатая кепка, светлый твид. */
export const ARNO: DollLook = {
  id: 'stk-arno',
  h: 1.8,
  thin: 0.45,
  skin: '#e6c6a8',
  face: { long: 1.08, jaw: 1.06, age: 0.3, nose: { len: 1.2 } },
  hair: { color: '#b08a5a', style: 'crop' },
  brows: '#9a7a4e',
  eyes: { iris: '#5a7a90' },
  outfit: { top: 'jacket', coat: '#a08e6c', shirt: '#ece4d2', tie: '#6a4a2a', legs: '#6a4836', tied: true, boots: '#9a8a6a', bootH: 0.3 },
  hat: { type: 'kepka', color: '#8a7a58' },
}

/** Иностранцы делегации: дородный немец в котелке и делегатка в шляпке-колоколе. */
export const INOSTR_KOTELOK: DollLook = {
  id: 'stk-inostr1',
  h: 1.74,
  build: 1.1,
  belly: 0.55,
  skin: '#e2b89a',
  face: { cheeks: 0.7, double: 0.5, age: 0.5 },
  hair: { color: '#c8b48a', style: 'crop' },
  brows: '#b09a70',
  stache: { color: '#c0a878', style: 'walrus', size: 1.1 },
  eyes: { iris: '#5a6a7a' },
  outfit: { top: 'coat', coat: '#3e4044', len: 0.45, buttons: '#1a1a1a', legs: '#34363a', boots: '#1a1714', bootH: 0 },
  hat: { type: 'bowler', color: '#1e1c1a' },
}
export const INOSTRANKA: DollLook = {
  id: 'stk-inostr2',
  h: 1.64,
  female: true,
  thin: 0.4,
  skin: '#e8c8ae',
  face: { age: 0.3, lips: '#a8504a' },
  hair: { color: '#3a2a1e', style: 'crop' },
  eyes: { iris: '#4a5a52' },
  outfit: { top: 'coat', coat: '#5a5450', len: 0.55, fur: '#2a2420', legs: '#4a4440', boots: '#2a2018', bootH: 0 },
  hat: { type: 'cloche', color: '#2a2628', band: '#8a6a4a' },
}

/** «Суд и быт» — «волосатый мужчина»: грива, окладистая борода, усы. «Индифферентно сидел на подоконнике». */
export const SUDIBYT: DollLook = {
  id: 'stk-sudibyt',
  h: 1.8,
  build: 1.1,
  belly: 0.3,
  skin: '#d4a888',
  face: { cheeks: 0.2, brow: 0.8, age: 0.4, nose: { tip: 1.2 } },
  hair: { color: '#2a2018', style: 'long' },
  brows: '#2a2018',
  beard: { color: '#2a2018', style: 'full', size: 1.3 },
  stache: { color: '#2a2018', style: 'walrus', size: 1.25 },
  eyes: { iris: '#3a2e24' },
  outfit: { top: 'jacket', coat: '#5a4a3a', shirt: '#cfc6b2', kosovorotka: true, legs: '#3e3630', boots: '#2a2018', bootH: 0.28 },
}

/** Паша, что «сейчас как раз едет в ночную» редакцию: курьерша в красном платке. */
export const PASHA: DollLook = {
  id: 'stk-pasha',
  h: 1.6,
  female: true,
  belly: 0.15,
  skin: '#e2bc9a',
  face: { cheeks: 0.6, age: 0.1 },
  eyes: { iris: '#4a3e30' },
  outfit: { top: 'dress', coat: '#5a6470', legs: '#3a3e44', boots: '#2a2018', bootH: 0.2 },
  hat: { type: 'kerchief', color: '#c8321f' },
}

/** Машинистка, «скромные бедра которой развязывали его поэтические чувства»: стриженая, в светлой блузке. */
export const MASHINISTKA: DollLook = {
  id: 'stk-mash',
  h: 1.6,
  female: true,
  thin: 0.6,
  skin: '#e8c6a8',
  face: { age: 0.05, lips: '#b0605a' },
  hair: { color: '#2a1e16', style: 'crop' },
  eyes: { iris: '#3e342c' },
  outfit: { top: 'dress', coat: '#cdc2ac', legs: '#4a4038', boots: '#2a2018', bootH: 0 },
}
/** Ещё машинистки — с пучком, в тёмном. */
export const MASH2: DollLook = {
  id: 'stk-mash2',
  h: 1.62,
  female: true,
  belly: 0.2,
  skin: '#e2bea0',
  face: { age: 0.2 },
  hair: { color: '#8a6a46', style: 'bun' },
  eyes: { iris: '#4a4a40' },
  outfit: { top: 'dress', coat: '#4a4c56', legs: '#34363c', boots: '#2a2018', bootH: 0 },
}
/** Старшая машинистка, что «кричала на негодяев, незаметно подкидывавших свои материалы вне очереди». */
export const STARSHAYA: DollLook = {
  id: 'stk-starshaya',
  h: 1.63,
  female: true,
  belly: 0.55,
  build: 1.05,
  skin: '#dcb49a',
  face: { cheeks: 0.5, age: 0.6, double: 0.4 },
  hair: { color: '#8e8a82', style: 'bun' },
  eyes: { iris: '#4a4a44' },
  pince: '#2a2420',
  outfit: { top: 'dress', coat: '#2e2a2c', shawl: '#5a4e48', legs: '#2a2628', boots: '#1a1612', bootH: 0 },
}

/** Редакционный поэт: худой, длинноволосый, с шарфом — «Дайте десять копеек на трамвай!» */
export const POET: DollLook = {
  id: 'stk-poet',
  h: 1.78,
  thin: 0.85,
  skin: '#e6c4a6',
  face: { long: 1.14, cheeks: -0.6, age: 0.15 },
  hair: { color: '#9a7a52', style: 'long' },
  brows: '#8a6a44',
  eyes: { iris: '#5a6a72' },
  outfit: { top: 'jacket', coat: '#3a3a3e', shirt: '#e6dfcc', legs: '#34343a', boots: '#2a2420', bootH: 0, scarf: '#d8c8a0' },
}

/** Читчики отдела рабкоров, «самые суровые в редакции люди»: бородач и лысый в очках. */
export const CHITCHIK1: DollLook = {
  id: 'stk-chit1',
  h: 1.72,
  build: 1.02,
  skin: '#d6ae90',
  face: { brow: 0.9, age: 0.55, cheeks: -0.1 },
  hair: { color: '#3a3430', style: 'crop' },
  brows: '#2a2420',
  beard: { color: '#4a4440', style: 'spade', size: 0.95 },
  stache: { color: '#3a3430', style: 'brush', size: 1 },
  eyes: { iris: '#3a342e' },
  outfit: { top: 'jacket', coat: '#4a4640', shirt: '#d8d0bc', kosovorotka: true, legs: '#3a3632', boots: '#2a2018', bootH: 0.28 },
}
export const CHITCHIK2: DollLook = {
  id: 'stk-chit2',
  h: 1.69,
  belly: 0.35,
  skin: '#dab496',
  face: { brow: 0.8, age: 0.6, bags: 0.6 },
  hair: { color: '#6a625a', style: 'thin' },
  brows: '#5a524a',
  stache: { color: '#5a524a', style: 'walrus', size: 1.05 },
  eyes: { iris: '#4a4640' },
  pince: '#2a2420',
  outfit: { top: 'jacket', coat: '#3a3e44', vest: '#2e3034', shirt: '#e2dccb', tie: '#2a2420', legs: '#34363a', boots: '#1a1714', bootH: 0 },
}

/** Экспедитор: фартук поверх косоворотки, кепка — увязывает пачки газет. */
export const EKSPEDITOR: DollLook = {
  id: 'stk-exped',
  h: 1.7,
  build: 1.04,
  skin: '#d2a686',
  face: { cheeks: 0.3, age: 0.35 },
  hair: { color: '#5a4630', style: 'bowl' },
  brows: '#4a3a28',
  stache: { color: '#5a4630', style: 'brush', size: 0.9 },
  eyes: { iris: '#4a4030' },
  outfit: { top: 'shirt', coat: '#6e6a5e', kosovorotka: true, apron: '#8e7e62', belt: '#2a2018', legs: '#3a3630', boots: '#1a1612', bootH: 0.3 },
  hat: { type: 'kepka', color: '#4a4640' },
}

/** Счетовод конторы: пенсне, жилет, венчик волос — щёлкает на счётах. */
export const SCHETOVOD: DollLook = {
  id: 'stk-schetovod',
  h: 1.66,
  belly: 0.45,
  skin: '#dcb69a',
  face: { cheeks: 0.4, age: 0.7, double: 0.3 },
  hair: { color: '#a8a49c', style: 'thin' },
  brows: '#98948c',
  stache: { color: '#a8a49c', style: 'brush', size: 0.85 },
  eyes: { iris: '#4a4a44' },
  pince: '#c9a24a',
  outfit: { top: 'jacket', coat: '#4a4844', vest: '#5a564e', shirt: '#e6e0d0', tie: '#2a2420', legs: '#3a3834', boots: '#1a1714', bootH: 0 },
}

/** Комсомолец Авдотьев, что «верил в торжество автомобильной идеи»: юнгштурмовка с ремнём, сапоги. */
export const AVDOTYEV: DollLook = {
  id: 'stk-avdotyev',
  h: 1.75,
  thin: 0.35,
  skin: '#e0b896',
  face: { jaw: 1.08, age: 0.05 },
  hair: { color: '#b89060', style: 'crop' },
  brows: '#a07a4c',
  eyes: { iris: '#4a5a6a' },
  outfit: { top: 'shirt', coat: '#7a7650', belt: '#4a3420', legs: '#3e3c30', boots: '#1e1a14', bootH: 0.34 },
}

/** «Старики» — так Авдотьев звал «всех сотрудников старше двадцати лет»: усач в пиджаке и лысеющий в пенсне. */
export const STARIK1: DollLook = {
  id: 'stk-starik1',
  h: 1.73,
  skin: '#dab192',
  face: { cheeks: 0.1, age: 0.35 },
  hair: { color: '#3e3026', style: 'crop' },
  brows: '#3e3026',
  stache: { color: '#3e3026', style: 'brush', size: 1.05 },
  eyes: { iris: '#4a3e34' },
  outfit: { top: 'jacket', coat: '#6a645a', shirt: '#e2dccb', tie: '#4a3a2a', legs: '#4a4640', boots: '#2a2018', bootH: 0 },
}
export const STARIK2: DollLook = {
  id: 'stk-starik2',
  h: 1.76,
  thin: 0.4,
  skin: '#dfb898',
  face: { long: 1.08, age: 0.45 },
  hair: { color: '#4a4038', style: 'thin' },
  brows: '#4a4038',
  eyes: { iris: '#4a4640' },
  pince: '#2a2420',
  outfit: { top: 'jacket', coat: '#3e4652', shirt: '#e6e0d0', tie: '#7a2a22', legs: '#383c44', boots: '#1a1714', bootH: 0 },
}

/** Голубоглазый юноша — «старый матрац» с облигациями займа двадцать седьмого года. */
export const YUNOSHA: DollLook = {
  id: 'stk-yunosha',
  h: 1.71,
  thin: 0.5,
  skin: '#e8c8aa',
  face: { age: 0, cheeks: 0.2 },
  hair: { color: '#c8a46e', style: 'crop' },
  brows: '#b0905e',
  eyes: { iris: '#3d6fb0' },
  outfit: { top: 'shirt', coat: '#9aa4aa', belt: '#3a2e24', legs: '#3c3e44', boots: '#2a2420', bootH: 0 },
}

/** Городошники в саду под окнами Дома народов: белая физкультурная рубаха, кепка. */
export const GORODOSHNIK: DollLook = {
  id: 'stk-gorod',
  h: 1.74,
  build: 1.04,
  thin: 0.3,
  skin: '#d8ac88',
  face: { age: 0.2 },
  hair: { color: '#4a3826', style: 'crop' },
  eyes: { iris: '#4a3e30' },
  outfit: { top: 'shirt', coat: '#e6e2d6', belt: '#2a2420', legs: '#2e3036', boots: '#e0dcd0', bootH: 0 },
  hat: { type: 'kepka', color: '#e0dccc' },
}
