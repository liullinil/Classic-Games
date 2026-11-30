// Второстепенные лица главы XXIII «Авессалом Владимирович Изнуренков» и главные — в том виде, в каком они в ней
// (главные — Ипполит Матвеевич с «серебряным газончиком» IPPOLIT_LAWN / в шляпе IPPOLIT_LAWN_HAT, Остап
// OSTAP_DANDY, Изнуренков IZNUR / в пальто IZNUR_COAT, инженер Щукин ERNEST / голый ERNEST_NAKED — в art3d/cast.ts).
// Сцены: bus (автобус № 6), iznur (дом на Садовой-Спасской, комната № 41), ernest (квартира под крышей
// девятиэтажного дома и лестница).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { ERNEST_NAKED, IZNUR } from '../cast'

export { ERNEST, ERNEST_NAKED, IPPOLIT_LAWN, IPPOLIT_LAWN_HAT, IZNUR, IZNUR_COAT, OSTAP_DANDY } from '../cast'

// ───────────── Изнуренков без пальто ─────────────

/**
 * «Изнуренков сбросил пальто и, не отходя от двери, натянул брюки на свои полные, как у Чичикова, ноги. Изнуренков
 * был толстоват, но лицо имел худое»; «Он начал завязывать галстук и, не довязав, бросил». Белая рубашка навыпуск
 * поверх брюк «лодзинских коричневых цветов» (гл. XXI); галстук — болтается (вешает сцена).
 */
export const IZNUR_SHIRT: DollLook = {
  ...IZNUR,
  id: 'iznur-shirt',
  outfit: { top: 'shirt', coat: '#ebe3d2', shirt: '#ebe3d2', buttons: '#b8ae9a', legs: '#6a4a30', stripes: true, boots: '#2a2018', bootH: 0 },
}

// ───────────── голый инженер ─────────────

/**
 * «…взрослый усатый человек с высшим образованием, абсолютно голый и покрытый шевелящейся еще мыльной пеной».
 * Как ERNEST_NAKED, но без пуговиц и ворота толстовки (они бы проступили на голом теле); пену добавляет сцена.
 */
export const ERNEST_BARE: DollLook = {
  ...ERNEST_NAKED,
  id: 'ernest-bare',
  outfit: { ...ERNEST_NAKED.outfit, shirt: '#e0b898', buttons: '#e0b898' },
}

// ───────────── автобус № 6 ─────────────

/** Кондуктор автобуса: форменная тужурка, фуражка, сумка с билетами через плечо (сумку вешает сцена). */
export const BUS_KONDUKTOR: DollLook = {
  id: 'bus-konduktor',
  h: 1.72,
  thin: 0.3,
  skin: '#d6ae8e',
  face: { age: 0.4 },
  hair: { color: '#4a3a2a', style: 'crop' },
  stache: { color: '#4a3a2a', style: 'brush', size: 0.85 },
  outfit: { top: 'jacket', coat: '#3a3e46', shirt: '#3a3e46', kosovorotka: true, buttons: '#c7a23c', belt: '#1c1915', legs: '#30333a', boots: '#141210', bootH: 0.3 },
  hat: { type: 'cap', color: '#2c3038', band: '#8a2a22' },
}

/** Шофёр: кожаная куртка, кепка козырьком назад не надета — по-шофёрски, кожаный картуз. */
export const BUS_SHOFER: DollLook = {
  id: 'bus-shofer',
  h: 1.76,
  build: 1.06,
  skin: '#d2a684',
  face: { age: 0.35, jaw: 1.08 },
  hair: { color: '#3a2c20', style: 'crop' },
  stache: { color: '#3a2c20', style: 'walrus', size: 0.8 },
  outfit: { top: 'jacket', coat: '#2a221c', shiny: true, shirt: '#5a4e40', kosovorotka: true, legs: '#2e2a26', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#1e1a16', band: '#1e1a16' },
}

/** Баба с корзинкой на коленях — летняя, в ситцевом платке. */
export const BABA_KORZINA: DollLook = {
  id: 'baba-korzina',
  h: 1.58,
  female: true,
  belly: 0.5,
  skin: '#dcb090',
  face: { age: 0.5, cheeks: 0.6 },
  hair: { color: '#5a4430', style: 'bun' },
  outfit: { top: 'dress', coat: '#7a6a58', apron: '#d8cfb8', legs: '#4a3a30', boots: '#2a211b', bootH: 0 },
  hat: { type: 'kerchief', color: '#b8a888' },
}

/** Мастеровой в кепке и пиджаке поверх косоворотки. */
export const MASTEROVOY: DollLook = {
  id: 'masterovoy',
  h: 1.74,
  skin: '#d4ae8e',
  face: { age: 0.3 },
  hair: { color: '#5a4030', style: 'crop' },
  stache: { color: '#5a4030', style: 'brush', size: 0.9 },
  outfit: { top: 'jacket', coat: '#4c4a44', kosovorotka: true, shirt: '#7a8a9a', legs: '#35332f', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'kepka', color: '#3e3a34' },
}

/** Нэпман по-летнему: светлый пиджак, канотье. */
export const NEPMAN_LETO: DollLook = {
  id: 'nepman-leto',
  h: 1.68,
  belly: 0.75,
  build: 1.06,
  skin: '#dcb090',
  face: { cheeks: 0.8, double: 0.6, age: 0.45 },
  hair: { color: '#2a2018', style: 'thin' },
  stache: { color: '#2a2018', style: 'brush', size: 0.8 },
  outfit: { top: 'jacket', coat: '#cfc2a0', shirt: '#efe8d8', tie: '#6a2a24', legs: '#cfc2a0', boots: '#e8e0d0', bootH: 0 },
  hat: { type: 'boater', color: '#e2cf96', band: '#1c1915' },
}

// ───────────── Садовая-Спасская ─────────────

/**
 * «…стал часто и мелко кланяться двум девушкам, глядевшим на него из окна противоположного дома»;
 * «— Девушки из предместий! Лучший плод!..» Одна — в красной косынке, другая — светлая, с пучком.
 */
export const DEVUSHKA_A: DollLook = {
  id: 'devushka-a',
  h: 1.6,
  female: true,
  thin: 0.3,
  skin: '#ecc8aa',
  hair: { color: '#6a4a2c', style: 'crop' },
  outfit: { top: 'dress', coat: '#e2d8c4', legs: '#e2d8c4', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#c8321f' },
}
export const DEVUSHKA_B: DollLook = {
  id: 'devushka-b',
  h: 1.62,
  female: true,
  thin: 0.25,
  belly: 0.1,
  skin: '#e8c2a2',
  hair: { color: '#b08a5a', style: 'bun' },
  outfit: { top: 'dress', coat: '#6a7a94', legs: '#6a7a94', boots: '#2a2018', bootH: 0 },
}

/** Прохожие на Садовой: служащий с портфелем, женщина с кошёлкой. */
export const PROHOZHIY_S: DollLook = {
  id: 'prohozh-s',
  h: 1.74,
  thin: 0.4,
  skin: '#dcb898',
  hair: { color: '#4a3a2a', style: 'crop' },
  outfit: { top: 'shirt', coat: '#d8d0bc', belt: '#4a3a2a', legs: '#4a4640', boots: '#2a211b', bootH: 0 },
  hat: { type: 'kepka', color: '#cfc6b0' },
}

// ───────────── лестница девятиэтажного дома ─────────────

/** «…из квартиры вышла барышня с балетным чемоданчиком»: тоненькая, в лёгком пальто и шляпке-колоколе. */
export const BARYSHNYA: DollLook = {
  id: 'baryshnya-balet',
  h: 1.6,
  female: true,
  thin: 0.55,
  skin: '#f0d0b6',
  hair: { color: '#2a1e16', style: 'crop' },
  outfit: { top: 'coat', coat: '#b8a6c0', len: 0.55, legs: '#e8dcd2', boots: '#2a1e1a', bootH: 0 },
  hat: { type: 'cloche', color: '#3a2e3a', band: '#c8321f' },
}

/**
 * «— Несносный мальчишка! — послышался женский голос, многократно усиленный лестничным репродуктором. — Сколько раз
 * я ему говорила!..»; она же внизу толкает вверх «детскую колясочку». Домашнее платье, фартук.
 */
export const MAMASHA: DollLook = {
  id: 'mamasha',
  h: 1.64,
  female: true,
  belly: 0.4,
  skin: '#e2bc9c',
  face: { age: 0.3 },
  hair: { color: '#4a3424', style: 'bun' },
  outfit: { top: 'dress', coat: '#6a5a6e', apron: '#e2dccc', legs: '#4a3e4a', boots: '#2a2018', bootH: 0 },
}

/** «— Наследили за собой, как свиньи! — услышал он старушечий голос с нижней площадки.» Шаль, пучок, палка. */
export const STARUSHKA: DollLook = {
  id: 'starushka-9',
  h: 1.5,
  female: true,
  belly: 0.3,
  skin: '#d9b9a0',
  face: { age: 1 },
  hair: { color: '#cfcac2', style: 'bun' },
  outfit: { top: 'dress', coat: '#4a4440', shawl: '#7a6a5a', legs: '#4a4440', boots: '#2a2420', bootH: 0 },
  hat: { type: 'kerchief', color: '#3a3430' },
}

/** «На самом дне дворовой шахты играли дети»: мальчик в картузе и девочка с косичками. */
export const MALCHIK: DollLook = {
  id: 'malchik-dvor',
  h: 1.22,
  build: 0.9,
  thin: 0.4,
  skin: '#dcb898',
  face: { age: 0 },
  hair: { color: '#8a6a40', style: 'bowl' },
  outfit: { top: 'shirt', coat: '#c8c0ae', belt: '#3a2a1e', legs: '#4a4640', boots: '#2a211b', bootH: 0 },
  hat: { type: 'cap', color: '#4a4640', band: '#2a2620' },
}
export const DEVOCHKA: DollLook = {
  id: 'devochka-dvor',
  h: 1.16,
  female: true,
  thin: 0.4,
  skin: '#e6c4a6',
  face: { age: 0 },
  hair: { color: '#6a4a2a', style: 'long' },
  outfit: { top: 'dress', coat: '#c8321f', apron: '#efe8da', legs: '#c8321f', boots: '#2a211b', bootH: 0 },
}
