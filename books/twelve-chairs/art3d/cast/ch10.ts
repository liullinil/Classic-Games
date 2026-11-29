// Второстепенные лица главы X «Слесарь, попугай и гадалка» (главные — Боур, Полесов, вдова — в art3d/cast.ts).
// Роман их почти не описывает: внешность — по роду занятий и по тому, что они делают в главе.

import type { DollLook } from '../../../../src/stage3d/doll-parts'

/**
 * Дворник дома № 5: «Во двор медленно вошел дворник дома № 5, остановился подле колодца и стал озирать дворовые
 * постройки»; «потерял еженощный заработок: ворот не было, нечего было открывать»; «ударил ногой в замок»;
 * «Дворник покорно обнял милиционера за шею и заплакал». Белый фартук и картуз — как у всякого дворника.
 */
export const DVORNIK5: DollLook = {
  id: 'dvornik5',
  h: 1.76,
  build: 1.1,
  belly: 0.35,
  skin: '#d39a7c',
  pegTint: 0.32,
  face: { age: 0.55 },
  hair: { color: '#5a4630', style: 'bowl' },
  beard: { color: '#5a4630', style: 'spade', size: 0.95 },
  stache: { color: '#4f3e2a', style: 'walrus', size: 0.9 },
  outfit: { top: 'jacket', coat: '#46463e', kosovorotka: true, shirt: '#8a6a4a', apron: '#ddd6c4', legs: '#3a3630', boots: '#1d1915', bootH: 0.34 },
  hat: { type: 'cap', color: '#2a2622', band: '#1a1714' },
}

/**
 * Милиционер: «явился милиционер и молча стал тащить скандалиста в район». Тёмно-синяя форма 1920-х годов,
 * ремень с портупеей, фуражка с красным околышем.
 */
export const MILITIA: DollLook = {
  id: 'militia',
  h: 1.8,
  build: 1.06,
  skin: '#d8b090',
  pegTint: 0.25,
  face: { jaw: 1.1, age: 0.25 },
  hair: { color: '#3a2a1e', style: 'crop' },
  stache: { color: '#3a2a1e', style: 'brush', size: 0.85 },
  outfit: { top: 'shirt', coat: '#2e3648', belt: '#5a3a22', buttons: '#c7a23c', legs: '#262c3a', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#283044', band: '#b8261a' },
}

/** «Милиционеру помогали молодцы из «Быстроупака»»: рослые упаковщики в холщовых фартуках. */
export const PACKERS: DollLook[] = [
  {
    id: 'packer1',
    h: 1.84,
    build: 1.16,
    skin: '#d6a888',
    pegTint: 0.3,
    face: { age: 0.15, jaw: 1.1 },
    hair: { color: '#6a4a2c', style: 'crop' },
    outfit: { top: 'shirt', coat: '#6a5a48', belt: '#2a2018', apron: '#a2967a', legs: '#3a3630', boots: '#1d1915', bootH: 0.32 },
    hat: { type: 'kepka', color: '#4a4036' },
  },
  {
    id: 'packer2',
    h: 1.8,
    build: 1.12,
    skin: '#d4a080',
    pegTint: 0.3,
    face: { age: 0.2 },
    hair: { color: '#2a2018', style: 'bowl' },
    stache: { color: '#2a2018', style: 'brush', size: 0.8 },
    outfit: { top: 'shirt', coat: '#857660', kosovorotka: true, belt: '#2a2018', apron: '#a2967a', legs: '#3a3630', boots: '#1d1915', bootH: 0.32 },
  },
]

/** Ломовик «с кладью»: окладистая борода, долгая поддёвка с красным кушаком, картуз. */
export const CARTER: DollLook = {
  id: 'carter',
  h: 1.77,
  build: 1.12,
  belly: 0.3,
  skin: '#cf9a78',
  pegTint: 0.3,
  face: { age: 0.5 },
  hair: { color: '#4a3a28', style: 'bowl' },
  beard: { color: '#4a3a28', style: 'full', size: 1.0 },
  stache: { color: '#3a2c1e', style: 'walrus' },
  outfit: { top: 'poddevka', coat: '#5a4a36', len: 0.6, sash: '#8a2a1e', legs: '#33302a', boots: '#1d1915', bootH: 0.34 },
  hat: { type: 'cap', color: '#2a2622' },
}

/** Второй возчик — для телег, сцепившихся осями: армяк посветлее, без бороды, в шапке-кепке. */
export const DRIVER: DollLook = {
  id: 'driver2',
  h: 1.7,
  build: 1.04,
  skin: '#d2a07e',
  pegTint: 0.3,
  face: { age: 0.35 },
  hair: { color: '#7a5a38', style: 'bowl' },
  stache: { color: '#6a4a2c', style: 'walrus', size: 0.85 },
  outfit: { top: 'poddevka', coat: '#7a6a52', len: 0.5, sash: '#3a2a20', legs: '#3a342c', boots: '#1d1915', bootH: 0.32 },
  hat: { type: 'kepka', color: '#3a342c' },
}

/** Рабочие — меняют телеграфный столб, копают провал на Дровяной. */
export const WORKMEN: DollLook[] = [
  {
    id: 'workman1',
    h: 1.75,
    build: 1.06,
    skin: '#d0a07e',
    pegTint: 0.3,
    face: { age: 0.3 },
    hair: { color: '#3a2a1e', style: 'crop' },
    stache: { color: '#3a2a1e', style: 'brush', size: 0.9 },
    outfit: { top: 'shirt', coat: '#5c605a', belt: '#2a2420', legs: '#3c3a36', boots: '#1d1915', bootH: 0.3 },
    hat: { type: 'kepka', color: '#33302c' },
  },
  {
    id: 'workman2',
    h: 1.69,
    build: 1.0,
    skin: '#d6aa88',
    pegTint: 0.3,
    face: { age: 0.2 },
    hair: { color: '#8a6a42', style: 'bowl' },
    outfit: { top: 'shirt', coat: '#8a7a5e', kosovorotka: true, belt: '#2a2420', legs: '#45403a', boots: '#1d1915', bootH: 0.3 },
    hat: { type: 'cap', color: '#2c2824' },
  },
]

/** Вор, что унёс «закипающий во дворе самовар»: тощий, в рваной рубахе, кепка набекрень. */
export const THIEF: DollLook = {
  id: 'thief',
  h: 1.7,
  thin: 0.8,
  skin: '#d2a486',
  pegTint: 0.3,
  face: { age: 0.25, cheeks: -0.6 },
  hair: { color: '#6a5034', style: 'crop' },
  outfit: { top: 'shirt', coat: '#6f665a', belt: '#2a2018', legs: '#4a443a', boots: '#2a221c', bootH: 0 },
  hat: { type: 'kepka', color: '#2e2a26' },
}

/** «Дворовые дети»: двое мальчишек в картузах и девочка в платочке. */
export const KIDS: DollLook[] = [
  {
    id: 'kid1',
    h: 1.22,
    skin: '#e0b494',
    pegTint: 0.28,
    hair: { color: '#9a7a4a', style: 'bowl' },
    outfit: { top: 'shirt', coat: '#c9bfa8', kosovorotka: true, belt: '#4a3a2a', legs: '#4a4a4a', boots: '#3a3028', bootH: 0 },
    hat: { type: 'cap', color: '#3a3430' },
  },
  {
    id: 'kid2',
    h: 1.12,
    skin: '#dcae8e',
    pegTint: 0.28,
    hair: { color: '#5a3e24', style: 'bowl' },
    outfit: { top: 'shirt', coat: '#7d8a92', belt: '#3a2e22', legs: '#3e3c38', boots: '#3a3028', bootH: 0 },
  },
  {
    id: 'kid3',
    h: 1.08,
    female: true,
    skin: '#e4bc9c',
    pegTint: 0.28,
    hair: { color: '#b08a50', style: 'bun' },
    outfit: { top: 'dress', coat: '#a85a4a', legs: '#5a4a40', boots: '#3a3028', bootH: 0 },
    hat: { type: 'kerchief', color: '#e6dcc4' },
  },
]

/** «Слабое женское сословие, густо облепившее подоконники»: жилички дома № 7. */
export const WOMEN: DollLook[] = [
  {
    id: 'tenant-w1',
    h: 1.62,
    female: true,
    belly: 0.4,
    skin: '#dcb898',
    pegTint: 0.28,
    face: { age: 0.45, cheeks: 0.5 },
    hair: { color: '#4a3424', style: 'bun' },
    outfit: { top: 'dress', coat: '#6a5a6a', shawl: '#b8a888', legs: '#3a2a26', boots: '#2a211b', bootH: 0 },
    hat: { type: 'kerchief', color: '#d8cfb8' },
  },
  {
    id: 'tenant-w2',
    h: 1.58,
    female: true,
    belly: 0.2,
    skin: '#e2c0a2',
    pegTint: 0.28,
    face: { age: 0.2 },
    hair: { color: '#2e2016', style: 'bun' },
    outfit: { top: 'dress', coat: '#7d6a52', legs: '#3a2a26', boots: '#2a211b', bootH: 0 },
  },
  {
    id: 'tenant-w3',
    h: 1.55,
    female: true,
    belly: 0.5,
    skin: '#d8b496',
    pegTint: 0.28,
    face: { age: 0.8 },
    hair: { color: '#b0aaa0', style: 'bun' },
    outfit: { top: 'dress', coat: '#4a4440', shawl: '#7a3a2e', legs: '#3a2a26', boots: '#2a211b', bootH: 0 },
    hat: { type: 'kerchief', color: '#5e5446' },
  },
]

/** Жилец в подтяжках — выглядывает из окна, и «загулявший жилец», которому нечего отдать за ворота. */
export const TENANT: DollLook = {
  id: 'tenant-m',
  h: 1.72,
  belly: 0.45,
  skin: '#d8b090',
  pegTint: 0.28,
  face: { age: 0.45 },
  hair: { color: '#5a4836', style: 'thin' },
  stache: { color: '#4a3a2a', style: 'walrus', size: 0.9 },
  outfit: { top: 'shirt', coat: '#e2dccb', belt: '#2a2420', legs: '#45433e', boots: '#2a211b', bootH: 0 },
}

/**
 * Елена Боур в девяносто девятом году — какой её помнит Ипполит Матвеевич: «к поцелуям зовущая, вся такая
 * воздушная». Белое платье, канотье с красной лентой. Видение у колодца.
 */
export const BOUR_YOUNG: DollLook = {
  id: 'bour-young',
  h: 1.64,
  female: true,
  thin: 0.65,
  skin: '#ecc8ac',
  pegTint: 0.22,
  hair: { color: '#5a3a22', style: 'bun' },
  outfit: { top: 'dress', coat: '#efe9dc', shawl: '#f7f2e8', legs: '#e8e0d0', boots: '#d8cfc0', bootH: 0 },
  hat: { type: 'boater', color: '#eadcc0', band: '#c8321f' },
}
