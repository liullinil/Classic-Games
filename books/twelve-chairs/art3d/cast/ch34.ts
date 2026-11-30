// Второстепенные лица главы XXXIV «Междупланетный шахматный конгресс» и главные — в том виде, в каком они в ней.
// Главные: Ипполит Матвеевич с «отросшими слегка усами» (гл. XXXIII) — IPPOLIT_REGROWN; Остап в «зеленом походном
// пиджаке», малиновых башмаках и кремовой кепке — OSTAP_DANDY (оба — в art3d/cast.ts). Краску на сапогах Ипполита
// Матвеевича, повязку на глаз одноглазого и его «единственное око» добавляют сцены (parts/chess.ts → oneEye).
// Сцены: vasyuki (улица, лестница, пристань), shahklub (шахсекция), newmoscow (видение), kartonazhnik (клуб), boat (Волга).

import type { DollLook } from '../../../../src/stage3d/doll-parts'

export { IPPOLIT_REGROWN, OSTAP_DANDY } from '../cast'

// ───────────── Васюки ─────────────

/**
 * Одноглазый председатель шахсекции: «сидел одноглазый человек и читал роман Шпильгагена в пантелеевском издании»;
 * «Одноглазый сейчас же схватил свои уши руками»; «Экспедицией командовал одноглазый»; «пискнул одноглазый капитан».
 * Роман не описывает ни роста, ни платья: провинциальный служащий в толстовке с пояском, в сапогах, с жидкими
 * волосами и щёточкой усов. Повязка и глаз — сценой.
 */
export const ODNOGLAZY: DollLook = {
  id: 'v34-odnoglazy',
  h: 1.69,
  thin: 0.6,
  skin: '#d8b090',
  face: { age: 0.55, ears: 0.7, long: 1.06 },
  hair: { color: '#6a5a48', style: 'thin' },
  brows: '#5a4a3a',
  stache: { color: '#5a4a3a', style: 'brush', size: 0.8 },
  outfit: { top: 'shirt', coat: '#77785f', belt: '#2a2018', buttons: '#4a4a3a', legs: '#3a3832', boots: '#1d1915', bootH: 0.3 },
}

/** «Одноглазый вернулся с дюжиной граждан разного возраста» — старик с седой бородой лопатой, в долгом пиджаке. */
export const V_STARIK: DollLook = {
  id: 'v34-starik',
  h: 1.66,
  thin: 0.4,
  skin: '#dcb898',
  face: { age: 1 },
  hair: { color: '#d8d4cc', style: 'thin' },
  beard: { color: '#dcd8d0', style: 'spade', size: 1.05 },
  outfit: { top: 'jacket', coat: '#4a4038', shirt: '#e2dccb', kosovorotka: true, legs: '#3a3430', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'cap', color: '#2a2622', band: '#2a2622' },
}

/** Молодой мастеровой с картонной фабрики: косоворотка навыпуск, кепка. */
export const V_PAREN: DollLook = {
  id: 'v34-paren',
  h: 1.74,
  build: 1.05,
  skin: '#d6ae8c',
  face: { age: 0.1 },
  hair: { color: '#6a4a30', style: 'crop' },
  outfit: { top: 'shirt', coat: '#8a9cb0', kosovorotka: true, belt: '#2a2018', legs: '#33302c', boots: '#1d1915', bootH: 0.32 },
  hat: { type: 'kepka', color: '#4a463e' },
}

/** Конторщик в пенсне и канотье, при галстуке. */
export const V_KONTORSHCHIK: DollLook = {
  id: 'v34-kontor',
  h: 1.7,
  thin: 0.7,
  skin: '#dcbca0',
  face: { age: 0.5, long: 1.1 },
  hair: { color: '#4a3a2c', style: 'crop' },
  pince: '#9a9a96',
  outfit: { top: 'jacket', coat: '#5c5a52', shirt: '#ece6d6', tie: '#2a2522', legs: '#4a4842', stripes: true, boots: '#221b16', bootH: 0 },
  hat: { type: 'boater', color: '#d8c890', band: '#1c1915' },
}

/** Толстяк-лавочник в чесучовой толстовке и панаме. */
export const V_TOLSTYAK: DollLook = {
  id: 'v34-tolstyak',
  h: 1.64,
  belly: 0.9,
  build: 1.1,
  skin: '#e0b496',
  face: { age: 0.6, cheeks: 0.8, double: 0.7 },
  hair: { color: '#8a7058', style: 'thin' },
  stache: { color: '#7a6048', style: 'walrus', size: 0.9 },
  outfit: { top: 'shirt', coat: '#d8ccaa', belt: '#5a4430', legs: '#6a6458', boots: '#2a2018', bootH: 0.28 },
  hat: { type: 'panama', color: '#ece4cc', band: '#5a4a3a' },
}

/** Учитель лесного техникума: пиджак поверх косоворотки, «небольшая дикая бородка», фуражка. */
export const V_UCHITEL: DollLook = {
  id: 'v34-uchitel',
  h: 1.76,
  thin: 0.5,
  skin: '#d8b496',
  face: { age: 0.45 },
  hair: { color: '#3a2e24', style: 'crop' },
  beard: { color: '#3a2e24', style: 'wild', size: 0.9 },
  pince: '#c0a060',
  outfit: { top: 'jacket', coat: '#3e4a3c', shirt: '#cfd6c0', kosovorotka: true, legs: '#3a3a34', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'cap', color: '#3a3a30', band: '#2a2a22' },
}

/** Комсомолец в гимнастёрке с ремнём, без шапки. */
export const V_KOMSOMOLETS: DollLook = {
  id: 'v34-komsomol',
  h: 1.71,
  skin: '#d4a888',
  face: { age: 0 },
  hair: { color: '#5a3e28', style: 'bowl' },
  outfit: { top: 'shirt', coat: '#8a8a6a', belt: '#3a2a1a', buttons: '#5a5a3a', legs: '#4a4a3a', boots: '#1d1915', bootH: 0.34 },
}

/** Пожилой счетовод: седые усы, жилет без пиджака, нарукавники — в коридоре управления коннозаводством. */
export const V_SCHETOVOD: DollLook = {
  id: 'v34-schetovod',
  h: 1.68,
  thin: 0.3,
  belly: 0.3,
  skin: '#dcb89a',
  face: { age: 0.85 },
  hair: { color: '#b8b4ac', style: 'thin' },
  stache: { color: '#c8c4bc', style: 'walrus', size: 1.0 },
  outfit: { top: 'shirt', coat: '#e4dece', vest: '#3a3632', shirt: '#e4dece', legs: '#3a3632', boots: '#1d1915', bootH: 0.28 },
}

/** Парень в тельняшке-фуфайке и картузе — лодочник с пристани. */
export const V_LODOCHNIK: DollLook = {
  id: 'v34-lodochnik',
  h: 1.73,
  build: 1.08,
  skin: '#c89c78',
  face: { age: 0.3 },
  hair: { color: '#7a5a3a', style: 'crop' },
  stache: { color: '#7a5a3a', style: 'brush', size: 0.85 },
  outfit: { top: 'shirt', coat: '#3a4658', belt: '#2a2018', legs: '#2e2c2a', boots: '#1d1915', bootH: 0.36 },
  hat: { type: 'cap', color: '#2a2a2e', band: '#2a2a2e' },
}

/** «Например, вон тот блондинчик в третьем ряду… Блондин в третьем ряду зарделся» — молоденький, светлые волосы. */
export const BLONDIN: DollLook = {
  id: 'v34-blondin',
  h: 1.72,
  thin: 0.4,
  skin: '#e6c2a6',
  face: { age: 0 },
  hair: { color: '#e8d08a', style: 'crop' },
  brows: '#d8c080',
  outfit: { top: 'shirt', coat: '#e8e2d2', kosovorotka: true, belt: '#4a3a2a', legs: '#4a4a52', boots: '#2a2018', bootH: 0 },
}

/** «А вон тот брюнет, допустим, хуже» — чёрные волосы, чёрные усики, тёмный пиджак. */
export const BRYUNET: DollLook = {
  id: 'v34-bryunet',
  h: 1.73,
  skin: '#d2a684',
  face: { age: 0.25 },
  hair: { color: '#141210', style: 'crop' },
  brows: '#141210',
  stache: { color: '#141210', style: 'brush', size: 0.7 },
  outfit: { top: 'jacket', coat: '#2e2c30', shirt: '#d8d2c4', tie: '#5a2a24', legs: '#2e2c30', boots: '#141210', bootH: 0 },
}

/**
 * «Единственный в городе фотолюбитель уже взгромоздился было на стул и собирался поджечь магний» — в светлом
 * пиджаке и кепке; аппарат и вспышку с магнием даёт сцена.
 */
export const FOTOLYUBITEL: DollLook = {
  id: 'v34-foto',
  h: 1.67,
  thin: 0.5,
  skin: '#dcb498',
  face: { age: 0.35, nose: { len: 1.3 } },
  hair: { color: '#5a4636', style: 'crop' },
  outfit: { top: 'jacket', coat: '#b8a888', shirt: '#ece6d6', tie: '#3a3430', legs: '#5a5448', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kepka', color: '#9a8a6a' },
}

/** Дюжина граждан разного возраста — в порядке, в каком они входят в шахсекцию. */
export const VASYUKINTSY: DollLook[] = [V_STARIK, V_PAREN, V_KONTORSHCHIK, V_TOLSTYAK, V_UCHITEL, V_KOMSOMOLETS, V_SCHETOVOD, V_LODOCHNIK, BLONDIN, BRYUNET, FOTOLYUBITEL]

// ───────────── видение: Нью-Москва ─────────────

/**
 * «Из фешенебельной гостиницы «Проходная пешка» вышел чемпион мира Хозе-Рауль Капабланка-и-Граупера. Его окружали
 * дамы»; «поморщился»; «шумно вздохнул». Щеголь: чёрные гладкие волосы, тёмный костюм, белая рубашка, светлая шляпа.
 */
export const CAPABLANCA: DollLook = {
  id: 'v34-capablanca',
  h: 1.77,
  thin: 0.3,
  skin: '#d2a07c',
  face: { age: 0.3, jaw: 1.05 },
  hair: { color: '#101012', style: 'crop' },
  brows: '#101012',
  outfit: { top: 'jacket', coat: '#1e1e26', shirt: '#f4f2ea', tie: '#141418', legs: '#1e1e26', boots: '#0e0e10', bootH: 0 },
  hat: { type: 'felt', color: '#cfc8b8', band: '#141414' },
}

/**
 * «Как большая редька, висел на парашютном кольце человек с чемоданчиком»; «великого философа-шахматиста, доктора
 * Ласкера. Только он один во всем мире носит такие зеленые носочки»; «бодрый экс-чемпион»; «старого ветерана».
 * Седые волосы и усы, серый костюм. Зелёные носочки, чемоданчик и сигару даёт сцена.
 */
export const LASKER: DollLook = {
  id: 'v34-lasker',
  h: 1.66,
  thin: 0.35,
  skin: '#dcb898',
  face: { age: 0.8, nose: { len: 1.25 } },
  hair: { color: '#cfcac0', style: 'thin' },
  brows: '#b8b2a8',
  stache: { color: '#c8c2b8', style: 'walrus', size: 1.05 },
  outfit: { top: 'jacket', coat: '#6a6862', shirt: '#ece6d6', tie: '#2a2a2e', legs: '#5a5852', boots: '#1a1816', bootH: 0 },
}

/** «Доктор Григорьев сбежал по ней, приветственно размахивая новой шляпой» — усы, пенсне, новая шляпа. */
export const GRIGORIEV: DollLook = {
  id: 'v34-grigoriev',
  h: 1.72,
  skin: '#dab094',
  face: { age: 0.45 },
  hair: { color: '#4a3a2c', style: 'crop' },
  stache: { color: '#4a3a2c', style: 'brush', size: 0.9 },
  pince: '#c0a060',
  outfit: { top: 'jacket', coat: '#5a4a3c', shirt: '#ece6d6', tie: '#7a2a24', legs: '#4a3e34', boots: '#1d1915', bootH: 0 },
  hat: { type: 'felt', color: '#3a3430', band: '#1c1915' },
}

/** «…будущего чемпиона мира Алехина» — высокий, светловолосый, в тёмном костюме. */
export const ALEKHIN: DollLook = {
  id: 'v34-alekhin',
  h: 1.83,
  thin: 0.35,
  skin: '#e0bea2',
  face: { age: 0.3, long: 1.08 },
  hair: { color: '#c8b07a', style: 'crop' },
  brows: '#b09a6a',
  outfit: { top: 'jacket', coat: '#2a2c34', shirt: '#f2efe6', tie: '#2a2c34', legs: '#2a2c34', boots: '#0e0e10', bootH: 0 },
}

/** «Его окружали дамы» — шахматные леди: в красном и в светлом, шляпки-колокола. */
export const DAMA_RED: DollLook = {
  id: 'v34-dama-red',
  h: 1.64,
  female: true,
  skin: '#e6c4aa',
  face: { age: 0.1 },
  hair: { color: '#2a1e16', style: 'bun' },
  outfit: { top: 'dress', coat: '#b8281c', legs: '#d8c8b0', boots: '#1c1410', bootH: 0 },
  hat: { type: 'cloche', color: '#1c1414', band: '#b8281c' },
}
export const DAMA_PALE: DollLook = {
  id: 'v34-dama-pale',
  h: 1.62,
  female: true,
  skin: '#e8c8ae',
  face: { age: 0.15 },
  hair: { color: '#d8bc84', style: 'bun' },
  outfit: { top: 'dress', coat: '#ded6c8', shawl: '#c8bca4', legs: '#d8c8b0', boots: '#e0d6c4', bootH: 0 },
  hat: { type: 'cloche', color: '#e8e0d0', band: '#8a7a64' },
}

/**
 * «Милиционер, одетый в специальную шахматную форму (галифе в клетку и слоны на петлицах), вежливо откозырял».
 * Белая гимнастёрка и белый шлем летней формы; клетку галифе и слонов на петлицах ставит сцена.
 */
export const MILITSIONER_SH: DollLook = {
  id: 'v34-militsioner',
  h: 1.78,
  build: 1.05,
  skin: '#d4ac8c',
  face: { age: 0.3 },
  hair: { color: '#4a3826', style: 'crop' },
  stache: { color: '#4a3826', style: 'brush', size: 0.8 },
  outfit: { top: 'shirt', coat: '#ece8dc', belt: '#2a1e16', buttons: '#c7a23c', legs: '#d8d2c2', boots: '#141210', bootH: 0.4 },
  hat: { type: 'cap', color: '#f0ece2', band: '#b8281c' },
}

/** «Мордатые иностранцы» на фуникулёре — сытый господин в клетчатом жилете и котелке. */
export const INOSTRANETS: DollLook = {
  id: 'v34-inostr',
  h: 1.7,
  belly: 0.85,
  build: 1.12,
  skin: '#e8b49a',
  face: { age: 0.5, cheeks: 1, double: 0.8 },
  hair: { color: '#a8743e', style: 'thin' },
  stache: { color: '#a8743e', style: 'walrus', size: 0.8 },
  outfit: { top: 'jacket', coat: '#6a5a44', vest: '#c8b48a', shirt: '#f0ece0', tie: '#8a2a20', legs: '#6a5a44', stripes: true, boots: '#2a2018', bootH: 0 },
  hat: { type: 'bowler', color: '#2a2622' },
}

/** Конюх, ведущий белую лошадь: белая рубаха, картуз. */
export const KONYUKH: DollLook = {
  id: 'v34-konyukh',
  h: 1.72,
  skin: '#d0a482',
  face: { age: 0.4 },
  hair: { color: '#6a4a30', style: 'bowl' },
  beard: { color: '#6a4a30', style: 'full', size: 0.8 },
  outfit: { top: 'shirt', coat: '#ece6d8', kosovorotka: true, belt: '#b8281c', legs: '#3a3632', boots: '#1d1915', bootH: 0.36 },
  hat: { type: 'cap', color: '#2a2622', band: '#2a2622' },
}
