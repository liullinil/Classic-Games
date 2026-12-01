// Куклы главы XXXIX «Землетрясение». Главные — в общих файлах: до Тифлиса концессионеры всё те же — Остап в пропылённом
// зелёном костюме и кремовой кепке (OSTAP_DUSTY, cast/ch36.ts), Ипполит Матвеевич — нищий в мятой касторовой шляпе
// (IPP_BEGGAR_HAT); в Тифлисе — «дивный серый в яблоках костюм» Остапа (OSTAP_GREY) и «белый пикейный костюм и морская
// фуражка» Кисы (IPPOLIT_WHITE, cast.ts). Кислярский — «в чесучовом костюме и канотье» (KISL_SUMMER). Персицкий,
// «Суд и быт» и Авдотьин (у романа он в гл. XXIV — Авдотьев) — те же сотрудники «Станка», что в клубе автомобилистов
// (cast/ch24.ts). Пожарные — FIREMAN (cast.ts), дворник Тихон — TIKHON.
// Здесь — их перемены по тексту главы и новые лица: сионские дети, автомобилисты «Станка», хозяин «Франции» и повар,
// крестьянин с арбой, тифлисцы, оркестр на горе Давида и девочка, танцующая лезгинку, матрос «Пестеля», толпа сна,
// «кирпичные девушки» Ялты, актёры театра Колумба в «Женитьбе», ялтинцы в ночь землетрясения.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT_WHITE, OSTAP_GREY, PERSICK, TIKHON } from '../cast'

export { IPPOLIT_WHITE, KISL_SUMMER, OSTAP_GREY, FIREMAN, TOWNSMAN, TOWNSWOMAN, STARUKHI } from '../cast'
export { IPP_BEGGAR_HAT, KURORT_M, KURORT_W, OSTAP_DUSTY, TOURISTS } from './ch36'
export { DRIVER, EXCURS } from './ch38'
export { ARNO, AVDOTYEV, KHUDOZHNIK, MASHINISTKA, SUDIBYT } from './ch24'

// ───────────── концессионеры: перемены ─────────────

/**
 * «Весь день концессионеры провели в гостинице, сидя голыми на полу и поминутно бегая в ванную под душ». Кегля без
 * одежды — тело в цвет кожи (без пуговиц, ворота и галстука), на бёдрах — полотенце (накладкой в сцене).
 */
export const OSTAP_BARE: DollLook = {
  ...OSTAP_GREY,
  id: 'ostap-bare',
  outfit: { top: 'shirt', coat: OSTAP_GREY.skin, shirt: OSTAP_GREY.skin, buttons: OSTAP_GREY.skin, legs: OSTAP_GREY.skin, boots: '#c8987a', bootH: 0 },
  hat: undefined,
}
export const IPP_BARE: DollLook = {
  ...IPPOLIT_WHITE,
  id: 'ipp-bare',
  outfit: { top: 'shirt', coat: IPPOLIT_WHITE.skin, shirt: IPPOLIT_WHITE.skin, buttons: IPPOLIT_WHITE.skin, legs: IPPOLIT_WHITE.skin, boots: '#c49a7c', bootH: 0 },
  hat: undefined,
}
/**
 * На рассвете после землетрясения: «увидел рядом с собой заросший лиловой щетиной подбородок Воробьянинова» —
 * тот же адмиральский костюм, фуражка потеряна в давке.
 */
export const IPP_DAWN: DollLook = { ...IPPOLIT_WHITE, id: 'ipp-dawn', stubble: '#8a6a9c', hat: undefined }
/** Остап на рассвете — без шляпы, в измятом сером костюме. */
export const OSTAP_DAWN: DollLook = { ...OSTAP_GREY, id: 'ostap-dawn', hat: undefined }

// ───────────── Сиони ─────────────

/**
 * «…к каждому проходившему мимо селения автобусу или легковому автомобилю подбегали дети и исполняли перед движущейся
 * аудиторией несколько па наурской лезгинки». Горские мальчишки в маленьких черкесках с поясками и папахах, в рубахах;
 * девочка — в длинном платье и платке.
 */
export const SIONI_KIDS: DollLook[] = [
  {
    id: 'sioni-kid-1',
    h: 1.28,
    thin: 0.6,
    skin: '#c8946e',
    pegTint: 0.3,
    hair: { color: '#1c1612', style: 'crop' },
    outfit: { top: 'coat', coat: '#3e3632', len: 0.22, belt: '#c0b8a4', buttons: '#c0b8a4', legs: '#2a2420', boots: '#1a1612', bootH: 0.3 },
    hat: { type: 'papakha', color: '#2a2420' },
  },
  {
    id: 'sioni-kid-2',
    h: 1.16,
    thin: 0.5,
    skin: '#c08a66',
    pegTint: 0.3,
    hair: { color: '#2a2018', style: 'crop' },
    outfit: { top: 'shirt', coat: '#d8ccb4', kosovorotka: true, belt: '#3a2a1c', legs: '#4a4038', boots: '#3a2e24', bootH: 0.24 },
    hat: { type: 'papakha', color: '#8a7a64' },
  },
  {
    id: 'sioni-kid-3',
    h: 1.1,
    female: true,
    thin: 0.4,
    skin: '#cc9a76',
    pegTint: 0.3,
    hair: { color: '#18120e', style: 'long' },
    outfit: { top: 'dress', coat: '#8a3a2e', legs: '#8a3a2e', boots: '#2a2018', bootH: 0 },
    hat: { type: 'kerchief', color: '#e8dcc4' },
  },
  {
    id: 'sioni-kid-4',
    h: 1.36,
    thin: 0.7,
    skin: '#c48e6a',
    pegTint: 0.3,
    hair: { color: '#141010', style: 'crop' },
    outfit: { top: 'shirt', coat: '#5a5a62', belt: '#2a2018', legs: '#3a3632', boots: '#2a2420', bootH: 0.28 },
    hat: { type: 'kepka', color: '#4a443c' },
  },
  {
    id: 'sioni-kid-5',
    h: 1.02,
    thin: 0.4,
    skin: '#c8926c',
    pegTint: 0.3,
    hair: { color: '#2a1e16', style: 'bowl' },
    outfit: { top: 'coat', coat: '#6a5a48', len: 0.2, belt: '#2a2018', legs: '#3a3430', boots: '#2a2420', bootH: 0.22 },
    hat: { type: 'papakha', color: '#d0c4b0' },
  },
]

/** Горянка в ближнем ауле, у которой «истратили заработанные деньги на сыр и чуреки»: тёмное платье, белый платок. */
export const AUL_WOMAN: DollLook = {
  id: 'aul-woman',
  h: 1.6,
  female: true,
  belly: 0.25,
  skin: '#c89a78',
  pegTint: 0.28,
  face: { age: 0.6 },
  hair: { color: '#2a2018', style: 'bun' },
  outfit: { top: 'dress', coat: '#3a3236', apron: '#7a5a46', legs: '#3a3236', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#efe6d4' },
}
/** Старик-горец, хозяин сакли, где ночуют концессионеры: черкеска, белая папаха, седые усы. */
export const AUL_OLD: DollLook = {
  id: 'aul-old',
  h: 1.72,
  thin: 0.45,
  skin: '#c08c6a',
  pegTint: 0.28,
  face: { age: 0.9, long: 1.06 },
  hair: { color: '#c8c4bc', style: 'crop' },
  beard: { color: '#d0ccc4', style: 'full', size: 0.8 },
  stache: { color: '#d0ccc4', style: 'walrus', size: 1.1 },
  outfit: { top: 'coat', coat: '#4a4038', len: 0.6, belt: '#c0b8a6', buttons: '#c0b8a6', legs: '#2a2420', boots: '#141210', bootH: 0.4 },
  hat: { type: 'papakha', color: '#e2dccc' },
}

// ───────────── Пассанаур: автомобильный клуб «Станка» ─────────────

/**
 * Персицкий-автомобилист: «Персицкий учтиво снял шляпу»; «сидя у руля, сделал ручкой». Те же жёлтые ботинки
 * (гл. XXIV: «— Я сам в желтых ботинках»), светлый пыльник поверх пиджака, мягкая шляпа.
 */
export const PERSICK_HAT: DollLook = {
  ...PERSICK,
  id: 'persick-hat',
  outfit: { ...PERSICK.outfit, top: 'coat', coat: '#cfc6ae', len: 0.26, buttons: '#8a7e66' },
  hat: { type: 'felt', color: '#a8a090', band: '#2e2a24' },
}
/** Хозяин гостиницы «Франция»: «— Хозяин! Пятнадцать шашлыков!» Усатый, в жилете поверх белой рубахи. */
export const FRANCE_HOST: DollLook = {
  id: 'france-host',
  h: 1.72,
  build: 1.06,
  belly: 0.55,
  skin: '#c89070',
  face: { cheeks: 0.4, age: 0.45, nose: { len: 1.3, tip: 1.2 } },
  hair: { color: '#2a2420', style: 'thin' },
  brows: '#1e1a16',
  stache: { color: '#1e1a16', style: 'walrus', size: 1.3 },
  outfit: { top: 'shirt', coat: '#ece6d8', vest: '#2a2a2e', belt: '#2a2018', legs: '#2e2a28', boots: '#141210', bootH: 0.36 },
}
/** Повар, что волочёт барана «за ноги на кухню»: белый фартук, колпак-шапочка. */
export const FRANCE_COOK: DollLook = {
  id: 'france-cook',
  h: 1.68,
  build: 1.04,
  skin: '#c48c6a',
  pegTint: 0.28,
  hair: { color: '#1e1a16', style: 'crop' },
  stache: { color: '#1e1a16', style: 'brush', size: 1.0 },
  outfit: { top: 'shirt', coat: '#dcd4c2', apron: '#f2eee4', belt: '#5a4a3a', legs: '#3a3632', boots: '#2a2018', bootH: 0.3 },
  hat: { type: 'cap', color: '#f2eee4', band: '#f2eee4' },
}

// ───────────── дорога: арба ─────────────

/** «…свели дружбу с крестьянином, который привез их на арбе в Тифлис»: чоха с газырями, башлык-папаха, усы. */
export const ARBA_MAN: DollLook = {
  id: 'arba-man',
  h: 1.74,
  thin: 0.35,
  skin: '#bd8662',
  pegTint: 0.3,
  face: { age: 0.55, long: 1.05, nose: { len: 1.3 } },
  hair: { color: '#2a2420', style: 'crop' },
  brows: '#1e1a16',
  stache: { color: '#2a2420', style: 'walrus', size: 1.2 },
  outfit: { top: 'coat', coat: '#5a4a3c', len: 0.5, belt: '#2a2018', buttons: '#c8c0ac', legs: '#2e2a26', boots: '#1d1915', bootH: 0.38 },
  hat: { type: 'papakha', color: '#3a3026' },
}

// ───────────── Тифлис ─────────────

/**
 * «…в тот самый час, когда вечерняя свежесть вызывает на улицу истомившихся после душного дня жителей грузинской
 * столицы»: тифлисцы в чохах с поясами и кинжалами, в белых летних толстовках; грузинки в длинных платьях и
 * белых покрывалах-лечаки.
 */
export const TIFLIS_FOLK: DollLook[] = [
  {
    id: 'tfl-chokha',
    h: 1.8,
    thin: 0.45,
    skin: '#cf9e7c',
    face: { long: 1.05, nose: { len: 1.3 } },
    hair: { color: '#141210', style: 'crop' },
    brows: '#141210',
    stache: { color: '#141210', style: 'brush', size: 1.1 },
    outfit: { top: 'coat', coat: '#2a2a32', len: 0.55, belt: '#c0b8a6', buttons: '#c0b8a6', legs: '#1e1c1e', boots: '#121010', bootH: 0.42 },
    hat: { type: 'papakha', color: '#1a1818' },
  },
  {
    id: 'tfl-lady',
    h: 1.64,
    female: true,
    thin: 0.35,
    skin: '#e2b89a',
    hair: { color: '#141010', style: 'long' },
    brows: '#141010',
    outfit: { top: 'dress', coat: '#3a2a3a', shawl: '#f2eee4', legs: '#3a2a3a', boots: '#2a2018', bootH: 0 },
    hat: { type: 'kerchief', color: '#f4f0e6' },
  },
  {
    id: 'tfl-white',
    h: 1.76,
    belly: 0.35,
    skin: '#d8aa88',
    face: { cheeks: 0.3 },
    hair: { color: '#2a2018', style: 'thin' },
    stache: { color: '#1e1a16', style: 'walrus', size: 1.05 },
    outfit: { top: 'shirt', coat: '#efebe0', belt: '#3a2e24', buttons: '#9a9080', legs: '#ece6d6', boots: '#e6dccc', bootH: 0 },
    hat: { type: 'panama', color: '#efe6cc', band: '#3a342c' },
  },
  {
    id: 'tfl-girl',
    h: 1.6,
    female: true,
    thin: 0.4,
    skin: '#e6c0a0',
    hair: { color: '#2a1a14', style: 'bun' },
    outfit: { top: 'dress', coat: '#c8b8a2', legs: '#c8b8a2', boots: '#e8dcc6', bootH: 0 },
  },
  {
    id: 'tfl-old',
    h: 1.7,
    build: 1.04,
    belly: 0.5,
    skin: '#c89474',
    face: { age: 0.8 },
    hair: { color: '#c8c4bc', style: 'thin' },
    stache: { color: '#d0ccc4', style: 'walrus', size: 1.3 },
    outfit: { top: 'coat', coat: '#5a5048', len: 0.55, belt: '#2a2018', legs: '#2e2a28', boots: '#141210', bootH: 0.4 },
    hat: { type: 'papakha', color: '#d6d0c4' },
  },
]
/** Фаэтонщик «экипажа с посеребренными спицами»: картуз, рубаха навыпуск, борода. */
export const PHAETON_DRIVER: DollLook = {
  id: 'tfl-phaeton',
  h: 1.76,
  build: 1.06,
  skin: '#d0a07c',
  hair: { color: '#5a4430', style: 'bowl' },
  beard: { color: '#5a4430', style: 'full', size: 0.9 },
  stache: { color: '#5a4430', style: 'walrus', size: 1.0 },
  outfit: { top: 'shirt', coat: '#3a3a4a', kosovorotka: true, belt: '#b8a070', legs: '#2a2826', boots: '#141210', bootH: 0.4 },
  hat: { type: 'cap', color: '#2a2622', band: '#1a1816' },
}
/** «Глухо бубнил кавказский оркестр»: зурначи и барабанщик-доли в чохах. */
export const ORCHESTRA: DollLook[] = [
  {
    id: 'tfl-zurna',
    h: 1.72,
    thin: 0.3,
    skin: '#c48c6a',
    hair: { color: '#1e1a16', style: 'crop' },
    stache: { color: '#1e1a16', style: 'walrus', size: 1.1 },
    outfit: { top: 'coat', coat: '#3a3036', len: 0.5, belt: '#c0b8a6', buttons: '#c0b8a6', legs: '#2a2420', boots: '#141210', bootH: 0.4 },
    hat: { type: 'papakha', color: '#2a2420' },
  },
  {
    id: 'tfl-doli',
    h: 1.7,
    build: 1.06,
    belly: 0.4,
    skin: '#c08866',
    face: { age: 0.5 },
    hair: { color: '#2a2420', style: 'thin' },
    stache: { color: '#3a3430', style: 'walrus', size: 1.25 },
    outfit: { top: 'shirt', coat: '#e8e2d4', belt: '#2a2018', legs: '#2a2826', boots: '#141210', bootH: 0.38 },
    hat: { type: 'papakha', color: '#4a4038' },
  },
  {
    id: 'tfl-duduk',
    h: 1.76,
    thin: 0.4,
    skin: '#c8926e',
    face: { age: 0.7 },
    hair: { color: '#8a847a', style: 'crop' },
    stache: { color: '#9a948a', style: 'brush', size: 1.0 },
    outfit: { top: 'coat', coat: '#4a4a52', len: 0.5, belt: '#2a2018', legs: '#2a2420', boots: '#141210', bootH: 0.4 },
  },
]
/** «…маленькая девочка, под счастливыми взглядами родителей, по собственному почину танцевала между столиками лезгинку». */
export const LEZGIN_GIRL: DollLook = {
  id: 'tfl-lezgin-girl',
  h: 1.0,
  female: true,
  thin: 0.4,
  skin: '#e4bc9c',
  pegTint: 0.24,
  hair: { color: '#1a1210', style: 'long' },
  outfit: { top: 'dress', coat: '#f2ece0', legs: '#f2ece0', boots: '#2a2018', bootH: 0 },
}
/** Её счастливые родители — отец в белом кителе, мать в тёмном платье с белым покрывалом. */
export const PARENTS: DollLook[] = [
  {
    id: 'tfl-father',
    h: 1.78,
    build: 1.04,
    belly: 0.3,
    skin: '#d0a07e',
    hair: { color: '#1e1a16', style: 'crop' },
    stache: { color: '#1e1a16', style: 'brush', size: 1.1 },
    outfit: { top: 'jacket', coat: '#ece8dc', shirt: '#f4f0e6', buttons: '#c9a24a', legs: '#ece8dc', boots: '#2a2018', bootH: 0 },
  },
  {
    id: 'tfl-mother',
    h: 1.62,
    female: true,
    belly: 0.25,
    skin: '#e2b898',
    hair: { color: '#1e1612', style: 'bun' },
    outfit: { top: 'dress', coat: '#2e2a38', shawl: '#efe8dc', legs: '#2e2a38', boots: '#2a2018', bootH: 0 },
    hat: { type: 'kerchief', color: '#f2ede2' },
  },
]
/** Официант ресторана на горе Давида: белая куртка, фартук, полотенце на руке. */
export const WAITER: DollLook = {
  id: 'tfl-waiter',
  h: 1.74,
  thin: 0.35,
  skin: '#cf9c7a',
  hair: { color: '#1a1614', style: 'crop' },
  stache: { color: '#1a1614', style: 'brush', size: 0.95 },
  outfit: { top: 'jacket', coat: '#f2eee4', shirt: '#f6f2ea', tie: '#1a1614', apron: '#f6f2ea', legs: '#1e1c1c', boots: '#121010', bootH: 0 },
}
/** Ночные посетители соседних столиков. */
export const DINERS_DAVID: DollLook[] = [TIFLIS_FOLK[0], TIFLIS_FOLK[2]]

// ───────────── «Пестель» и сон ─────────────

/** «Пришел дворник Тихон в пиджачном костюме»: та же борода и картуз, но пиджачная пара с жилетом. */
export const TIKHON_SUIT: DollLook = {
  ...TIKHON,
  id: 'tikhon-suit',
  outfit: { top: 'jacket', coat: '#3a3a42', vest: '#4a4648', shirt: '#e6e0d0', legs: '#3a3a42', boots: '#1d1915', bootH: 0 },
}
/** Матрос черноморского парохода: белая форменка, тельняшка в вырезе, бескозырка. */
export const SAILOR: DollLook = {
  id: 'pestel-sailor',
  h: 1.76,
  build: 1.06,
  skin: '#cc9670',
  hair: { color: '#4a3a2a', style: 'crop' },
  outfit: { top: 'shirt', coat: '#f0ece2', shirt: '#2a3a5a', belt: '#1e1a16', legs: '#1e2230', boots: '#121010', bootH: 0 },
  hat: { type: 'cap', color: '#f0ece2', band: '#1a1c24' },
}

// ───────────── Ялта ─────────────

/** «Кирпичные девушки вращали развернутыми зонтиками и махали платками»: загар кирпичного цвета, светлые платья. */
export const BRICK_GIRLS: DollLook[] = [
  {
    id: 'yalta-brick-1',
    h: 1.62,
    female: true,
    thin: 0.4,
    skin: '#b8664a',
    pegTint: 0.45,
    hair: { color: '#6a3a22', style: 'crop' },
    outfit: { top: 'dress', coat: '#f2ece0', legs: '#f2ece0', boots: '#e8dcc6', bootH: 0 },
  },
  {
    id: 'yalta-brick-2',
    h: 1.6,
    female: true,
    thin: 0.3,
    skin: '#b26048',
    pegTint: 0.45,
    hair: { color: '#2a1a12', style: 'bun' },
    outfit: { top: 'dress', coat: '#d8a8a0', legs: '#d8a8a0', boots: '#e8dcc6', bootH: 0 },
    hat: { type: 'cloche', color: '#f2ead6', band: '#c8321f' },
  },
  {
    id: 'yalta-brick-3',
    h: 1.58,
    female: true,
    thin: 0.45,
    skin: '#bc6c50',
    pegTint: 0.45,
    hair: { color: '#c89a5a', style: 'crop' },
    outfit: { top: 'dress', coat: '#9ab4c8', legs: '#9ab4c8', boots: '#e8dcc6', bootH: 0 },
    hat: { type: 'kerchief', color: '#f4efe2' },
  },
]
/** Возница ялтинского экипажа: белая рубаха, жилет, круглая татарская шапочка. */
export const YALTA_DRIVER: DollLook = {
  id: 'yalta-driver',
  h: 1.72,
  build: 1.02,
  skin: '#c28a66',
  pegTint: 0.3,
  hair: { color: '#1e1a16', style: 'crop' },
  stache: { color: '#1e1a16', style: 'brush', size: 1.1 },
  outfit: { top: 'shirt', coat: '#ece6d6', vest: '#2a2a30', belt: '#7a2a24', legs: '#2a2826', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#2a2622', band: '#2a2622' },
}
/** Ялтинцы в ночь землетрясения — «блуждали вместе с паническими толпами»: в чём выбежали — в белье, с одеялом. */
export const NIGHT_FOLK: DollLook[] = [
  {
    id: 'yalta-night-1',
    h: 1.74,
    thin: 0.3,
    skin: '#d8aa88',
    hair: { color: '#3a2a1e', style: 'crop' },
    outfit: { top: 'shirt', coat: '#f0ece2', buttons: '#c8c0b0', legs: '#f0ece2', boots: '#d8ae8e', bootH: 0 },
  },
  {
    id: 'yalta-night-2',
    h: 1.62,
    female: true,
    belly: 0.3,
    skin: '#e2b898',
    hair: { color: '#5a3a24', style: 'long' },
    outfit: { top: 'dress', coat: '#efe9dc', shawl: '#8a6a5a', legs: '#efe9dc', boots: '#d8b090', bootH: 0 },
  },
  {
    id: 'yalta-night-3',
    h: 1.7,
    belly: 0.5,
    skin: '#d4a684',
    face: { age: 0.7 },
    hair: { color: '#9a948a', style: 'thin' },
    stache: { color: '#9a948a', style: 'walrus', size: 1.0 },
    outfit: { top: 'coat', coat: '#6a5a6a', len: 0.7, legs: '#6a5a6a', boots: '#3a2a22', bootH: 0 },
  },
  {
    id: 'yalta-night-4',
    h: 1.58,
    female: true,
    thin: 0.3,
    skin: '#e8c4a4',
    hair: { color: '#2a1a12', style: 'bun' },
    outfit: { top: 'dress', coat: '#c8c4d8', legs: '#c8c4d8', boots: '#2a2018', bootH: 0 },
    hat: { type: 'kerchief', color: '#efe8d8' },
  },
]

// ───────────── «Женитьба» театра Колумба ─────────────

/**
 * Агафья Тихоновна (гл. XXX): «Она была в трико телесного цвета и мужском котелке. Балансируя зеленым зонтиком
 * с надписью: «Я хочу Подколесина», она переступала по проволоке»; «молоденькая девушка с ногами твердыми
 * и блестящими, как кегли». Трико — до пят, котелок чёрный.
 */
export const AGAFYA_STAGE: DollLook = {
  id: 'kol-agafya-stage',
  h: 1.62,
  female: true,
  thin: 0.5,
  skin: '#e6c0a2',
  hair: { color: '#2a1e16', style: 'crop' },
  outfit: { top: 'shirt', coat: '#e8c0a4', shirt: '#e8c0a4', buttons: '#e8c0a4', legs: '#e8c0a4', boots: '#d8b090', bootH: 0 },
  hat: { type: 'bowler', color: '#161414' },
}
/** Степан: «одетый в барсову шкуру» (гл. XXX) — пятнистая шкура (пятна — накладкой в сцене), босиком. */
export const STEPAN: DollLook = {
  id: 'kol-stepan',
  h: 1.76,
  build: 1.08,
  skin: '#d8a888',
  hair: { color: '#3a2a1e', style: 'bowl' },
  stache: { color: '#3a2a1e', style: 'brush', size: 0.9 },
  outfit: { top: 'shirt', coat: '#c89a52', buttons: '#c89a52', legs: '#c89a52', belt: '#6a4a24', boots: '#d8a888', bootH: 0 },
}
/** Подколесин: «наряжен в камергерский мундир» — тёмно-зелёный, с золотыми пуговицами и шитьём. */
export const PODKOLESIN: DollLook = {
  id: 'kol-podkolesin',
  h: 1.78,
  thin: 0.3,
  skin: '#e0b494',
  hair: { color: '#6a4a30', style: 'crop' },
  outfit: { top: 'coat', coat: '#24382c', len: 0.25, buttons: '#d7a03a', belt: '#d7a03a', legs: '#efe8d8', boots: '#141210', bootH: 0.4 },
}
/** Кочкарев «в балетных пачках» (пачка — накладкой в сцене): белое трико, бакенбарды. */
export const KOCHKAREV: DollLook = {
  id: 'kol-kochkarev',
  h: 1.74,
  build: 1.04,
  skin: '#dcb090',
  hair: { color: '#2a2018', style: 'curls' },
  stache: { color: '#2a2018', style: 'walrus', size: 1.0 },
  outfit: { top: 'shirt', coat: '#f2eadc', buttons: '#f2eadc', legs: '#f0d8d0', boots: '#f0d8d0', bootH: 0 },
}
/** Сваха Фекла — «в костюме вагоновожатого»: форменная тужурка, фуражка. */
export const FEKLA: DollLook = {
  id: 'kol-fekla',
  h: 1.6,
  female: true,
  belly: 0.5,
  skin: '#e0b494',
  face: { age: 0.6, cheeks: 0.5 },
  hair: { color: '#5a4030', style: 'bun' },
  outfit: { top: 'coat', coat: '#2e3646', len: 0.7, buttons: '#c9a24a', legs: '#2e3646', boots: '#1d1915', bootH: 0 },
  hat: { type: 'cap', color: '#2e3646', band: '#c8321f' },
}
