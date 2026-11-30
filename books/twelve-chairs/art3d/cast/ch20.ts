// Второстепенные герои главы XX «От Севильи до Гренады» — и перемены главных.
// Главные — в art3d/cast.ts: Ипполит Матвеевич IPPOLIT_BALD_HAT (в «Праге» шляпа в гардеробе — IPPOLIT_BALD),
// Лиза LIZA_CAP (в ресторане без шапочки — LIZA), отец Федор FYODOR_SHIRT (синяя косоворотка), Остап OSTAP_DANDY.
//
// Где роман даёт примету — она и есть кукла («сдобный мужчина в визитке и лаковых туфлях», «куплетист в рубчатой
// бархатной толстовке», «усатый цветочник»); где нет — одеты по эпохе и по роду занятий.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { FYODOR_COAT, FYODOR_SHIRT, IPPOLIT_BALD_HAT, KLAVDIA } from '../cast'

// ───────────── отец Федор в дороге ─────────────

/** В синей косоворотке и в «коричневом утином картузе» брата-булочника: «Здесь, в Харькове, совсем лето». */
export const FYODOR_SHIRT_CAP: DollLook = { ...FYODOR_SHIRT, id: 'fyodor-shirt-cap', hat: FYODOR_COAT.hat }

/** Клавдия Ивановна на смертном одре — та же кукла, что в сцене deathbed (тот же id — общая лепка). */
export const KLAV_BED: DollLook = { ...KLAVDIA, id: 'klav-bed', outfit: { ...KLAVDIA.outfit, coat: '#cfd3d2', shawl: undefined }, hat: undefined }

/** «Обедает ли еще Евстигнеев?» — столовник матушки: толстовка, усы щёточкой. */
export const EVSTIGNEEV: DollLook = {
  id: 'evstigneev',
  h: 1.7,
  belly: 0.55,
  skin: '#d6ae8e',
  face: { age: 0.5, cheeks: 0.6, nose: { tip: 1.25 } },
  hair: { color: '#5a4632', style: 'thin' },
  brows: '#4a3a28',
  stache: { color: '#5a4632', style: 'brush', size: 1.0 },
  outfit: { top: 'shirt', coat: '#6a6252', belt: '#2a2420', legs: '#45433e', boots: '#2a211b', bootH: 0.3 },
}

/** «Город шумный — центр Украинской республики»: дядько в вышитой сорочке, шароварах и соломенном брыле. */
export const DYADKO: DollLook = {
  id: 'dyadko',
  h: 1.78,
  build: 1.06,
  belly: 0.35,
  skin: '#cf9d7a',
  face: { age: 0.55, cheeks: 0.3, nose: { tip: 1.2 } },
  hair: { color: '#7a6a58', style: 'bowl' },
  brows: '#6a5a48',
  stache: { color: '#8a7a64', style: 'long', size: 1.2 },
  outfit: { top: 'shirt', coat: '#efe8d6', kosovorotka: true, shirt: '#b0301e', sash: '#b0301e', legs: '#3a4a5e', boots: '#2a1e16', bootH: 0.34 },
  hat: { type: 'wide', color: '#d8c48a', band: '#3a2a1a' },
}

// ───────────── общежитие: тёмный коридор ─────────────

/**
 * «Кто-то шел по коридору, натыкаясь на его эластичные стены и сладко бормоча»; «В ответ пробасили»;
 * «Искатель Пфеферкорнов недоуменно подождал ответа и, не дождавшись его, пополз дальше».
 */
export const PFEFER: DollLook = {
  id: 'pfefer',
  h: 1.82,
  build: 1.16,
  belly: 0.6,
  skin: '#d49a80',
  face: { cheeks: 0.6, age: 0.45, nose: { tip: 1.6, width: 1.2, color: '#c0604a' }, bags: 0.8 },
  hair: { color: '#4a3a2c', style: 'bowl' },
  brows: '#3a2c20',
  beard: { color: '#4a3a2c', style: 'wild', size: 1.0 },
  stache: { color: '#3e3024', style: 'walrus', size: 1.0 },
  outfit: { top: 'coat', coat: '#4a4238', len: 0.28, fur: '#2a2420', legs: '#3a3630', boots: '#1a1612', bootH: 0.34 },
  hat: { type: 'kepka', color: '#3a342c' },
}

// ───────────── набережная, извозчик ─────────────

/** «Грустно повествовала гармоника»: гармонист на парапете. */
export const GARMONIST: DollLook = {
  id: 'garmonist',
  h: 1.72,
  thin: 0.4,
  skin: '#d8ae8c',
  face: { age: 0.2, cheeks: 0.1 },
  hair: { color: '#8a6a3a', style: 'curls' },
  outfit: { top: 'jacket', coat: '#3a3a36', kosovorotka: true, shirt: '#b0301e', legs: '#2e2e2c', boots: '#1d1915', bootH: 0.34 },
  hat: { type: 'cap', color: '#2a2824', band: '#1a1816' },
}

/** «По реке шли лодки»: гребец в лодке. */
export const LODOCHNIK: DollLook = {
  id: 'lodochnik',
  h: 1.74,
  skin: '#d4a684',
  face: { age: 0.25 },
  hair: { color: '#5a4430', style: 'crop' },
  outfit: { top: 'shirt', coat: '#e8e2d2', belt: '#2a2420', legs: '#3a3a44', boots: '#1d1915', bootH: 0 },
  hat: { type: 'kepka', color: '#e0d8c4' },
}

// ───────────── кино «Арс» ─────────────

/** Тапёр немого кино — у экрана, за пианино. */
export const TAPER: DollLook = {
  id: 'taper',
  h: 1.7,
  thin: 0.6,
  skin: '#dcbc9c',
  face: { long: 1.1, age: 0.55, cheeks: -0.4 },
  hair: { color: '#6a6a66', style: 'long' },
  outfit: { top: 'jacket', coat: '#2a2826', shirt: '#e8e2d0', tie: '#141210', legs: '#2a2826', boots: '#141210', bootH: 0 },
}

// ───────────── «Прага» ─────────────

/**
 * Официант «Праги», работник нарпита: «гордо смотрел официант на ее спутника»; «Официант стал топтаться, как конь»;
 * «посмотрел на беззащитную Лизу прозрачными глазами». Чёрная куртка, белый фартук до колен, бабочка.
 */
export const OFICIANT: DollLook = {
  id: 'oficiant',
  h: 1.84,
  thin: 0.55,
  skin: '#e0bc9c',
  face: { long: 1.1, jaw: 0.95, cheeks: -0.3, age: 0.35 },
  hair: { color: '#1e1a16', style: 'crop' },
  brows: '#1e1a16',
  stache: { color: '#1e1a16', style: 'brush', size: 0.6 },
  eyes: { iris: '#a8b8c0' },
  outfit: { top: 'jacket', coat: '#1c1a1a', shirt: '#f4f0e6', tie: '#141210', apron: '#f2ede2', legs: '#1c1a1a', boots: '#141210', bootH: 0 },
}

/** Другие официанты — «кричали официанты на ходу»: пониже, полнее, с салфеткой на руке (салфетку даёт сцена). */
export const OFICIANT2: DollLook = {
  id: 'oficiant2',
  h: 1.7,
  belly: 0.45,
  skin: '#dcb490',
  face: { cheeks: 0.6, age: 0.4 },
  hair: { color: '#5a4430', style: 'thin' },
  stache: { color: '#5a4430', style: 'walrus', size: 0.8 },
  outfit: { top: 'jacket', coat: '#1c1a1a', shirt: '#f4f0e6', tie: '#141210', apron: '#f2ede2', legs: '#1c1a1a', boots: '#141210', bootH: 0 },
}

/** «К столику подошел человек и, ласкательно глядя на Лизу, предложил купить цветы»; «усатого цветочника». */
export const TSVETOCHNIK: DollLook = {
  id: 'tsvetochnik',
  h: 1.68,
  belly: 0.3,
  skin: '#cf9f7c',
  face: { age: 0.5, cheeks: 0.4, nose: { tip: 1.3 } },
  hair: { color: '#2a1e16', style: 'crop' },
  brows: '#2a1e16',
  stache: { color: '#2a1e16', style: 'walrus', size: 1.45 },
  outfit: { top: 'jacket', coat: '#5a4a3a', vest: '#7a6a4a', shirt: '#e6dfcc', legs: '#3e3a34', boots: '#1d1915', bootH: 0 },
  hat: { type: 'kepka', color: '#4a4036' },
}

/** «На эстраду вышел сдобный мужчина в визитке и лаковых туфлях» — конферансье. */
export const KONF: DollLook = {
  id: 'konf',
  h: 1.72,
  build: 1.06,
  belly: 0.85,
  skin: '#e6b89a',
  face: { cheeks: 0.9, double: 0.8, jaw: 1.1, age: 0.35, lips: '#b8675a' },
  hair: { color: '#1e1a16', style: 'crop' },
  brows: '#1e1a16',
  outfit: { top: 'jacket', coat: '#24222a', vest: '#d8d2c4', shirt: '#f6f2e8', tie: '#e8e2d4', legs: '#4a4a52', stripes: true, boots: '#0c0a0a', bootH: 0 },
}

/** «Мировая исполнительница русских народных песен, хорошо известная в Марьиной Роще, Варвара Ивановна Годлевская». */
export const GODLEVSKAYA: DollLook = {
  id: 'godlevskaya',
  h: 1.7,
  female: true,
  build: 1.16,
  belly: 0.8,
  skin: '#e8bc9a',
  face: { cheeks: 0.9, double: 0.6, age: 0.4, lips: '#b84a3c' },
  hair: { color: '#3a2416', style: 'bun' },
  outfit: { top: 'dress', coat: '#b02a1e', shawl: '#d8a24a', apron: '#efe6cc', legs: '#7a1e16', boots: '#2a1810', bootH: 0 },
  hat: { type: 'kerchief', color: '#d8a24a' },
}

/** «Когда на сцену вышел куплетист в рубчатой бархатной толстовке». */
export const KUPLETIST: DollLook = {
  id: 'kupletist',
  h: 1.76,
  thin: 0.5,
  skin: '#e0bc9c',
  face: { long: 1.06, cheeks: -0.2, age: 0.2 },
  hair: { color: '#2a1c12', style: 'curls' },
  brows: '#2a1c12',
  outfit: { top: 'shirt', coat: '#5e3e2c', belt: '#1e1612', buttons: '#c9a24a', legs: '#2e2a28', boots: '#141210', bootH: 0 },
}

/** Оркестр у эстрады («выпиливал дежурное попурри из «Баядерки»»): скрипка, виолончель, рояль. */
export const MUZYKANT1: DollLook = {
  id: 'muzykant1',
  h: 1.74,
  thin: 0.6,
  skin: '#dcbc9c',
  face: { long: 1.12, age: 0.5 },
  hair: { color: '#2a2420', style: 'curls' },
  outfit: { top: 'jacket', coat: '#1c1a1a', shirt: '#f4f0e6', tie: '#141210', legs: '#1c1a1a', boots: '#141210', bootH: 0 },
}
export const MUZYKANT2: DollLook = {
  id: 'muzykant2',
  h: 1.7,
  belly: 0.6,
  skin: '#d8b090',
  face: { age: 0.65, cheeks: 0.4 },
  hair: { color: '#9a958c', style: 'thin' },
  stache: { color: '#8a857c', style: 'walrus', size: 0.9 },
  pince: '#2a2420',
  outfit: { top: 'jacket', coat: '#1c1a1a', shirt: '#f4f0e6', tie: '#141210', legs: '#1c1a1a', boots: '#141210', bootH: 0 },
}
export const MUZYKANT3: DollLook = {
  id: 'muzykant3',
  h: 1.78,
  thin: 0.4,
  skin: '#e0bc9c',
  face: { age: 0.3 },
  hair: { color: '#5a4430', style: 'crop' },
  outfit: { top: 'jacket', coat: '#1c1a1a', shirt: '#f4f0e6', tie: '#141210', legs: '#1c1a1a', boots: '#141210', bootH: 0 },
}

/** «Довольно разношерстная публика» образцовой столовой МСПО. */
export const PUBLIKA20: DollLook[] = [
  // нэпман с брюшком
  { id: 'pub20-nepman', h: 1.7, belly: 0.8, build: 1.08, skin: '#e2b494', face: { cheeks: 0.8, double: 0.6, age: 0.45 }, hair: { color: '#2a2018', style: 'thin' }, stache: { color: '#2a2018', style: 'brush', size: 0.8 }, outfit: { top: 'jacket', coat: '#5a4e40', vest: '#8a7a5a', shirt: '#efe8d8', tie: '#7a2a20', legs: '#4a4238', boots: '#1d1915', bootH: 0 } },
  // дама в шляпке-колоколе
  { id: 'pub20-dama', h: 1.64, female: true, thin: 0.3, skin: '#ecc8aa', face: { lips: '#b84a3c' }, hair: { color: '#c08a4a', style: 'crop' }, outfit: { top: 'dress', coat: '#6a4a5e', fur: '#e8e0d0', legs: '#5a4050', boots: '#1e1418', bootH: 0 }, hat: { type: 'cloche', color: '#2a2630', band: '#c8321f' } },
  // совслужащий в толстовке
  { id: 'pub20-sluzh', h: 1.76, thin: 0.5, skin: '#dcb898', face: { age: 0.3 }, hair: { color: '#6a5236', style: 'crop' }, pince: '#2a2420', outfit: { top: 'shirt', coat: '#6e7276', belt: '#2a2420', legs: '#3e4044', boots: '#1d1915', bootH: 0 } },
  // военный в гимнастёрке
  { id: 'pub20-voen', h: 1.8, build: 1.08, skin: '#d4a888', face: { jaw: 1.1, age: 0.3 }, hair: { color: '#3a2e24', style: 'crop' }, stache: { color: '#3a2e24', style: 'brush', size: 0.9 }, outfit: { top: 'shirt', coat: '#6e6a4c', belt: '#3a2a1c', buttons: '#3a3628', legs: '#3c3a30', boots: '#141210', bootH: 0.36 } },
]

/** Гардеробщик внизу: «номерок от гардероба был у великосветского льва». */
export const GARDEROB: DollLook = {
  id: 'garderob',
  h: 1.7,
  belly: 0.4,
  skin: '#d6b090',
  face: { age: 0.85 },
  hair: { color: '#c8c4ba', style: 'thin' },
  beard: { color: '#d0ccc2', style: 'full', size: 1.1 },
  stache: { color: '#c8c4ba', style: 'walrus', size: 1.0 },
  outfit: { top: 'jacket', coat: '#3a3a4a', buttons: '#c9a24a', shirt: '#efe8d8', legs: '#3a3a4a', boots: '#1d1915', bootH: 0 },
}

// ───────────── ночь: переулок, Смоленский рынок ─────────────

/** Ипполит Матвеевич без пенсне: «свалилось пенсне с золотой дужкой и… с хрустом раскрошилось». */
export const IPP_NOPINCE: DollLook = { ...IPPOLIT_BALD_HAT, id: 'ipp-bald-hat-np', pince: undefined }
/** Наутро в милиции: без пенсне и без шляпы (шляпа лежит рядом на лавке). */
export const IPP_NOPINCE_BARE: DollLook = { ...IPP_NOPINCE, id: 'ipp-bald-np-bare', hat: undefined }

/** «Купил у старушки все ее баранки вместе с корзиной». */
export const STARUSHKA: DollLook = {
  id: 'starushka20',
  h: 1.48,
  female: true,
  belly: 0.35,
  skin: '#d8b49a',
  face: { age: 1, cheeks: 0.2 },
  hair: { color: '#c8c4bc', style: 'bun' },
  outfit: { top: 'dress', coat: '#5a5048', shawl: '#7a6a58', apron: '#a89a84', legs: '#4a4038', boots: '#2a221c', bootH: 0 },
  hat: { type: 'kerchief', color: '#8a8478' },
}

/** «Ипполит Матвеевич подружился с лихачом»: лихач — в синем кафтане с кушаком, в низкой шапке, борода лопатой. */
export const LIHACH: DollLook = {
  id: 'lihach',
  h: 1.82,
  build: 1.2,
  belly: 0.55,
  skin: '#cf9878',
  face: { age: 0.4, cheeks: 0.6, nose: { tip: 1.3, color: '#c4735a' } },
  hair: { color: '#2a1e16', style: 'bowl' },
  beard: { color: '#2a1e16', style: 'spade', size: 1.3 },
  stache: { color: '#2a1e16', style: 'walrus', size: 1.0 },
  outfit: { top: 'poddevka', coat: '#1e2a4a', len: 0.95, sash: '#c8321f', legs: '#1e1e26', boots: '#0e0c0a', bootH: 0.34 },
  hat: { type: 'bowler', color: '#141210' },
}

// ───────────── утро: милиция, оптик ─────────────

/** Дежурный по отделению милиции. */
export const DEZHURNY: DollLook = {
  id: 'dezhurny',
  h: 1.76,
  belly: 0.35,
  skin: '#d8ae8c',
  face: { cheeks: 0.4, age: 0.4 },
  hair: { color: '#5a4630', style: 'crop' },
  stache: { color: '#5a4630', style: 'walrus', size: 0.9 },
  outfit: { top: 'shirt', coat: '#ece8dc', belt: '#3a2a1c', buttons: '#c9a24a', legs: '#2a2e3a', boots: '#141210', bootH: 0.36 },
  hat: { type: 'cap', color: '#ece8dc', band: '#c8321f' },
}

/** Задержанный за ночь — спит на лавке рядом. */
export const ZADERZHANNY: DollLook = {
  id: 'zaderzhanny',
  h: 1.72,
  skin: '#d09a7c',
  face: { age: 0.5, nose: { tip: 1.5, color: '#c0604a' } },
  hair: { color: '#6a5a48', style: 'bowl' },
  stubble: '#5a4a3a',
  outfit: { top: 'jacket', coat: '#4a4640', kosovorotka: true, shirt: '#8a7a6a', legs: '#3a3630', boots: '#2a2420', bootH: 0.32 },
}

/** Оптик: «пришлось зайти к оптику и вставить в оправу пенсне новые стекла». */
export const OPTIK: DollLook = {
  id: 'optik',
  h: 1.64,
  thin: 0.5,
  skin: '#dcc0a6',
  face: { age: 0.8, long: 1.08 },
  hair: { color: '#d4d0c8', style: 'thin' },
  stache: { color: '#c8c4bc', style: 'brush', size: 0.8 },
  pince: '#c9a24a',
  outfit: { top: 'jacket', coat: '#ece6d6', shirt: '#f4f0e4', tie: '#2a2420', legs: '#3a3632', boots: '#1d1915', bootH: 0 },
}
