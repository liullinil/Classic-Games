// Куклы главы XXXVI «Вид на малахитовую лужу» (Пятигорск). Главные внешности — в art3d/cast.ts:
// Ипполит Матвеевич — IPPOLIT_RAGGED («рваный люстриновый пиджак»), Остап — OSTAP_DANDY, Изнуренков — IZNUR,
// Эллочка — ELLOCHKA_OUT, инженер Щукин — ERNEST, Альхен — ALKHEN, монтёр — MECHNIKOV; Сашхен — cast/ch08.ts.
// Здесь — их перемены по тексту главы и новые лица: начальница станции, курортники, румяный турист с Танюшей,
// харьковские милиционеры, возницы линеек, звуковое оформление театра Колумба, оркестр «Цветника».

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT, IPPOLIT_RAGGED, IZNUR, MECHNIKOV, OSTAP_DANDY } from '../cast'

// ───────────── концессионеры ─────────────

/**
 * «Концессионеры, в тяжелых, грязных сапожищах, тяжелых пыльных брюках, горячих жилетах и раскаленных пиджаках,
 * чувствовали себя чужими»; Остап топчет пиджак Кисы «пыльными штиблетами». Тот же зелёный костюм, голубой жилет,
 * малиновые штиблеты, кремовая кепка и шарф (гл. XII) — только всё пропылилось дорогой.
 */
export const OSTAP_DUSTY: DollLook = {
  ...OSTAP_DANDY,
  id: 'ostap-dusty',
  outfit: { ...OSTAP_DANDY.outfit, legs: '#5a6446', boots: '#86424a' },
  hat: { type: 'kepka', color: '#d6c8a6' },
}

/** Касторовая шляпа Ипполита Матвеевича (гл. I: «запятнанная касторовая шляпа»). «Дайте шляпу!» */
const CASTOR = { type: 'felt' as const, color: '#5b4c3e', band: '#2c241e', stains: true }

/** На перроне: «рваный люстриновый пиджак», лунный жилет, тяжёлые пыльные брюки — и касторовая шляпа. */
export const IPP_RAGGED_HAT: DollLook = { ...IPPOLIT_RAGGED, id: 'ipp-ragged-hat', hat: CASTOR }

/**
 * «— Снимите пиджак, предводитель, поживее»: в рубашке (лунный жилет и касторовую шляпу сцена надевает накладкой),
 * брюки ещё не испачканы.
 */
export const IPP_SHIRT36: DollLook = {
  ...IPPOLIT_RAGGED,
  id: 'ipp-shirt36',
  outfit: { top: 'shirt', coat: '#e2dbc8', shirt: '#ece6d6', buttons: '#8a8070', legs: IPPOLIT.outfit.legs, stripes: true, tied: true, boots: '#3a2e24', bootH: 0.13, squareToe: true },
  hat: undefined,
}

/**
 * «Ипполит Матвеевич через несколько минут стал грязным до отвращения»: растоптанный пиджак снова на плечах —
 * серый от пыли, брюки «посыпаны пылью» и «орошены нарзаном», сапоги в пыли. Шляпа — в руке (или на голове, ночью).
 */
export const IPP_BEGGAR: DollLook = {
  ...IPPOLIT_RAGGED,
  id: 'ipp-beggar',
  outfit: { ...IPPOLIT_RAGGED.outfit, coat: '#5e5650', vest: '#9a9c98', legs: '#77706a', boots: '#6a5e52' },
}
/** Ночью у источника и на Машуке — в своей мятой, запылённой шляпе. */
export const IPP_BEGGAR_HAT: DollLook = { ...IPP_BEGGAR, id: 'ipp-beggar-hat', hat: { ...CASTOR, color: '#6a5c4e' } }

// ───────────── старые знакомые ─────────────

/**
 * «Он сменил коричневый лодзинский костюм на белый пиджак и серые панталоны с игривой искоркой»;
 * «толстенький», «прыгал, как воробышек».
 */
export const IZNUR_WHITE: DollLook = {
  ...IZNUR,
  id: 'iznur-white',
  outfit: { top: 'jacket', coat: '#f0ece2', shirt: '#f6f2e8', tie: '#a8742a', buttons: '#8a8476', legs: '#8e8e92', boots: '#2a2018', bootH: 0 },
}

/**
 * «Мечников, из-за отсутствия денег каждодневно опохмелявшийся нарзаном из источника, пришел в ужасное состояние»:
 * та же рабочая блуза, но выцветшая и без пояса, небритый, кепка набок.
 */
export const MECH_SHABBY: DollLook = {
  ...MECHNIKOV,
  id: 'mech-shabby',
  stubble: '#4a3a2a',
  outfit: { ...MECHNIKOV.outfit, coat: '#5e6266', belt: undefined, legs: '#4a4c4e', boots: '#2a2622' },
  hat: { type: 'kepka', color: '#4e4a44' },
}

// ───────────── вокзал ─────────────

/**
 * «На удивление всем приезжим, начальником станции была женщина. Рыжие кудри вырывались из-под красной фуражки
 * с двумя серебряными галунами на околыше. Она носила белый форменный китель и белую юбку». Китель — двубортный
 * (у кегли — пальто до пола: белый колокол юбки), галуны — накладкой в сцене.
 */
export const NACHST: DollLook = {
  id: 'nachst',
  h: 1.66,
  female: true,
  thin: 0.3,
  skin: '#ecc6a6',
  pegTint: 0.24,
  hair: { color: '#c0582a', style: 'curls' },
  outfit: { top: 'coat', coat: '#f4f0e6', len: 0.62, buttons: '#c9cdd0', legs: '#f4f0e6', boots: '#2a2420', bootH: 0 },
  hat: { type: 'cap', color: '#c8321f', band: '#1c1a1e' },
}

/**
 * Курортники: «Белые штаны самого разнообразного свойства мелькали по игрушечному перрону: штаны из рогожки,
 * чертовой кожи, коломянки, парусины и нежной фланели. Здесь ходили в сандалиях и рубашечках «апаш»».
 */
export const KURORT_M: DollLook[] = [
  {
    // рубашка «апаш» навыпуск, парусиновые штаны, сандалии, панама
    id: 'kur-apash',
    h: 1.74,
    thin: 0.45,
    skin: '#d8a888',
    hair: { color: '#5a4430', style: 'crop' },
    outfit: { top: 'shirt', coat: '#f2eee4', shirt: '#f2eee4', buttons: '#c8c0b0', legs: '#ece6d4', boots: '#8a6444', bootH: 0 },
    hat: { type: 'panama', color: '#efe6cc', band: '#3a342c' },
  },
  {
    // чесучовый пиджак, белая фланель, канотье
    id: 'kur-flanel',
    h: 1.78,
    belly: 0.35,
    skin: '#dcae8e',
    hair: { color: '#3a2e24', style: 'thin' },
    stache: { color: '#3a2e24', style: 'brush', size: 0.9 },
    outfit: { top: 'jacket', coat: '#d6c8a2', shirt: '#f4efe2', tie: '#6a3a2a', legs: '#f4f0e6', boots: '#e6dcc8', bootH: 0 },
    hat: { type: 'boater', color: '#e2cf96', band: '#1c1915' },
  },
  {
    // толстовка из коломянки, штаны из «чертовой кожи», кепка
    id: 'kur-kolom',
    h: 1.7,
    build: 1.04,
    skin: '#d4a080',
    hair: { color: '#6a5038', style: 'crop' },
    outfit: { top: 'shirt', coat: '#d2c6a8', belt: '#5a4632', buttons: '#7a6a50', legs: '#dcd4c0', boots: '#6a4a32', bootH: 0 },
    hat: { type: 'kepka', color: '#e2dac6' },
  },
  {
    // «апаш» в полоску, штаны из рогожки, без шляпы
    id: 'kur-rogozh',
    h: 1.76,
    thin: 0.6,
    skin: '#e0b494',
    hair: { color: '#2e241c', style: 'crop' },
    outfit: { top: 'shirt', coat: '#c6d0d4', shirt: '#c6d0d4', buttons: '#7a8288', legs: '#e4dcc4', stripes: true, boots: '#7a5a40', bootH: 0 },
  },
]

/** «…веселеньких ситчиков, которыми щеголяли курортные девицы». */
export const KURORT_W: DollLook[] = [
  {
    id: 'kur-sitets-1',
    h: 1.6,
    female: true,
    thin: 0.35,
    skin: '#ecc8aa',
    hair: { color: '#8a6038', style: 'crop' },
    outfit: { top: 'dress', coat: '#d98a86', legs: '#d98a86', boots: '#e8dcc6', bootH: 0 },
    hat: { type: 'cloche', color: '#f0e6d0', band: '#c8321f' },
  },
  {
    id: 'kur-sitets-2',
    h: 1.62,
    female: true,
    thin: 0.25,
    skin: '#e8c2a2',
    hair: { color: '#3e2c20', style: 'bun' },
    outfit: { top: 'dress', coat: '#8eaac6', legs: '#8eaac6', boots: '#2a2420', bootH: 0 },
    hat: { type: 'kerchief', color: '#f2ecdc' },
  },
  {
    id: 'kur-sitets-3',
    h: 1.58,
    female: true,
    thin: 0.4,
    skin: '#eecaa8',
    hair: { color: '#c8a060', style: 'crop' },
    outfit: { top: 'dress', coat: '#e6c66e', legs: '#e6c66e', boots: '#e8dcc6', bootH: 0 },
  },
]

// ───────────── Провал ─────────────

/**
 * «…один румяный турист, завидя Остапа, сказал жене торжествующе: — Видишь, Танюша…»: румяный, в толстовке,
 * белых штанах и кепке, с заплечным мешком (мешок — в сцене).
 */
export const TOURIST: DollLook = {
  id: 'tourist-ruddy',
  h: 1.76,
  build: 1.05,
  belly: 0.25,
  skin: '#e89a80',
  pegTint: 0.42,
  face: { cheeks: 0.6 },
  hair: { color: '#9a7048', style: 'crop' },
  outfit: { top: 'shirt', coat: '#cfc3a4', belt: '#4a3626', buttons: '#7a6a50', legs: '#ece6d4', boots: '#5a3e2a', bootH: 0.12 },
  hat: { type: 'kepka', color: '#c8bca0' },
}
/** Его жена Танюша: ситцевое платье, белая косынка. */
export const TANYUSHA: DollLook = {
  id: 'tanyusha',
  h: 1.6,
  female: true,
  belly: 0.15,
  skin: '#ecc4a4',
  pegTint: 0.3,
  hair: { color: '#7a5434', style: 'bun' },
  outfit: { top: 'dress', coat: '#9eaab4', legs: '#9eaab4', boots: '#3a2e24', bootH: 0 },
  hat: { type: 'kerchief', color: '#f2ecdc' },
}
/** Туристы-одиночки у входа в Провал. */
export const TOURISTS: DollLook[] = [
  {
    id: 'tour-a',
    h: 1.72,
    thin: 0.4,
    skin: '#d8ac8c',
    hair: { color: '#4a3a2a', style: 'crop' },
    outfit: { top: 'shirt', coat: '#e6e0d0', belt: '#3a2e24', legs: '#4a4a50', boots: '#2a2420', bootH: 0 },
    hat: { type: 'kepka', color: '#6a6458' },
  },
  {
    id: 'tour-b',
    h: 1.64,
    female: true,
    skin: '#e8c4a4',
    hair: { color: '#5a4030', style: 'bun' },
    outfit: { top: 'dress', coat: '#b8a48a', legs: '#b8a48a', boots: '#2a2420', bootH: 0 },
    hat: { type: 'cloche', color: '#5a4a3a', band: '#2a2420' },
  },
  {
    id: 'tour-c',
    h: 1.8,
    belly: 0.4,
    skin: '#dcae8e',
    hair: { color: '#2e2a26', style: 'thin' },
    stache: { color: '#2e2a26', style: 'walrus', size: 0.9 },
    outfit: { top: 'jacket', coat: '#5a5450', shirt: '#ece6d6', legs: '#e8e2d0', boots: '#2a2420', bootH: 0 },
    hat: { type: 'panama', color: '#ece4cc', band: '#2a2420' },
  },
]

/**
 * «Перед вечером к Провалу подъехала на двух линейках экскурсия харьковских милиционеров»; «так робко столпились».
 * Летняя форма: белая гимнастёрка с ремнём, тёмные брюки, сапоги, белая фуражка с красным околышем.
 */
export const MILITIA: DollLook[] = [
  {
    id: 'mil-kh-1',
    h: 1.78,
    build: 1.04,
    skin: '#d8ae8c',
    hair: { color: '#4a3a2a', style: 'crop' },
    stache: { color: '#4a3a2a', style: 'brush', size: 0.9 },
    outfit: { top: 'shirt', coat: '#ece8dc', belt: '#3a2a1c', buttons: '#c9a24a', legs: '#2a2e3a', boots: '#141210', bootH: 0.36 },
    hat: { type: 'cap', color: '#ece8dc', band: '#c8321f' },
  },
  {
    id: 'mil-kh-2',
    h: 1.72,
    thin: 0.4,
    skin: '#e0b494',
    hair: { color: '#7a5a3a', style: 'crop' },
    outfit: { top: 'shirt', coat: '#e8e4d8', belt: '#3a2a1c', buttons: '#c9a24a', legs: '#2a2e3a', boots: '#141210', bootH: 0.36 },
    hat: { type: 'cap', color: '#e8e4d8', band: '#c8321f' },
  },
]
/** Возница линейки: картуз, рубаха навыпуск, жилет. */
export const VOZNICA: DollLook = {
  id: 'voznica',
  h: 1.72,
  belly: 0.2,
  skin: '#c89070',
  pegTint: 0.3,
  hair: { color: '#2a2420', style: 'crop' },
  stache: { color: '#2a2420', style: 'walrus', size: 1.0 },
  outfit: { top: 'jacket', coat: '#3a3430', shirt: '#7a3a2e', kosovorotka: true, legs: '#2e2a26', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#2a2622', band: '#1a1816' },
}

// ───────────── театр Колумба ─────────────

/**
 * Звуковое оформление — «Галкин, Палкин, Малкин, Чалкин и Залкинд» (гл. XXX: «худые рыцари эсмарховских кружек»):
 * пятеро тощих молодых людей в толстовках.
 */
export const ZVUK: DollLook[] = [
  ['zvuk-galkin', '#6a6e74', '#3a2a1e', 1.76],
  ['zvuk-palkin', '#5a5048', '#1e1a16', 1.72],
  ['zvuk-malkin', '#7a7468', '#6a4a2e', 1.7],
  ['zvuk-chalkin', '#4e5458', '#2a2420', 1.78],
  ['zvuk-zalkind', '#8a8274', '#120f0c', 1.68],
].map(([id, coat, hair, h]) => ({
  id: id as string,
  h: h as number,
  thin: 0.85,
  skin: '#dcb090',
  hair: { color: hair as string, style: 'crop' as const },
  outfit: { top: 'shirt' as const, coat: coat as string, belt: '#2a2420', legs: '#2e2c2a', boots: '#1d1915', bootH: 0 },
}))

// ───────────── «Цветник» ─────────────

/** Музыканты симфонического оркестра в белой раковине: чёрные пиджаки, белые манишки. */
export const MUSICIAN: DollLook = {
  id: 'musician-36',
  h: 1.74,
  skin: '#dcb090',
  hair: { color: '#2a2420', style: 'thin' },
  outfit: { top: 'jacket', coat: '#1e1c1c', shirt: '#f2eee4', tie: '#121010', legs: '#1e1c1c', boots: '#121010', bootH: 0 },
}
/** Продавщица нарзана вразнос: белый фартук, косынка, лоток со стаканами. */
export const NARZAN_GIRL: DollLook = {
  id: 'narzan-girl',
  h: 1.6,
  female: true,
  belly: 0.1,
  skin: '#e6bc9c',
  hair: { color: '#4a3424', style: 'bun' },
  outfit: { top: 'dress', coat: '#7a8a96', apron: '#f2eee2', legs: '#7a8a96', boots: '#2a2420', bootH: 0 },
  hat: { type: 'kerchief', color: '#f2eee2' },
}
/** Кассирша у входа в «Цветник» (за окошком будки). */
export const KASSIRSHA: DollLook = {
  id: 'kassirsha-36',
  h: 1.62,
  female: true,
  belly: 0.35,
  skin: '#e4b898',
  hair: { color: '#5a4030', style: 'bun' },
  outfit: { top: 'dress', coat: '#5a5048', shawl: '#c8bca4', legs: '#5a5048', boots: '#2a2420', bootH: 0 },
}
/** Влюблённая парочка в тощей аллее (ночь). */
export const LOVERS: DollLook[] = [
  {
    id: 'lover-he',
    h: 1.78,
    thin: 0.4,
    skin: '#dcae8e',
    hair: { color: '#3a2a1e', style: 'crop' },
    outfit: { top: 'shirt', coat: '#e8e2d2', belt: '#3a2e24', legs: '#e4dece', boots: '#3a2e24', bootH: 0 },
  },
  {
    id: 'lover-she',
    h: 1.6,
    female: true,
    thin: 0.35,
    skin: '#ecc8aa',
    hair: { color: '#2e2018', style: 'crop' },
    outfit: { top: 'dress', coat: '#d6a0a0', legs: '#d6a0a0', boots: '#e6dcc6', bootH: 0 },
  },
]
