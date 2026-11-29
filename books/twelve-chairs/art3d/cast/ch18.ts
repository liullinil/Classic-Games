// Второстепенные герои главы XVIII «Музей мебели» (и их место в сценах museum и auction).
// Главные — в art3d/cast.ts: Лиза LIZA_CAP, Остап OSTAP_DANDY, Ипполит Матвеевич IPPOLIT_BALD.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT_BALD, IPPOLIT_HAT } from '../cast'

/**
 * Ипполит Матвеевич в Москве: бритый наголо («бритоголовый представительный старик»), в касторовой шляпе.
 * В музее шляпа — в руке: голова видна сверху, из коридора.
 */
export const IPPOLIT_BALD_HAT: DollLook = { ...IPPOLIT_BALD, id: 'ipp-bald-hat', hat: IPPOLIT_HAT.hat }

/** «…человека в подержанной бороде, который, упершись тягостным взглядом в малахитовую колонну, цедил сквозь усы». */
export const BORODACH: DollLook = {
  id: 'borodach',
  h: 1.74,
  build: 1.04,
  belly: 0.35,
  skin: '#d2a88a',
  face: { age: 0.65, cheeks: 0.2, nose: { tip: 1.35, width: 1.1 }, bags: 0.6 },
  hair: { color: '#6a5c4a', style: 'thin' },
  brows: '#5a4c3a',
  beard: { color: '#7a6b56', style: 'wild', size: 1.3 },
  stache: { color: '#6a5c4a', style: 'walrus', size: 1.15 },
  eyes: { iris: '#4a3e34' },
  outfit: { top: 'coat', coat: '#5c5448', len: 0.42, buttons: '#2a2420', legs: '#45403a', boots: '#2a221c', bootH: 0.3 },
}

/** Руководитель экскурсии, «обличавший империалистические замыслы Екатерины II»: толстовка, пенсне, указка. */
export const GID: DollLook = {
  id: 'gid',
  h: 1.77,
  thin: 0.65,
  skin: '#e0b898',
  face: { long: 1.1, cheeks: -0.4, age: 0.3 },
  hair: { color: '#3a2a1e', style: 'crop' },
  brows: '#3a2a1e',
  eyes: { iris: '#4a4a44' },
  pince: '#2a2420',
  outfit: { top: 'shirt', coat: '#6c665a', belt: '#2a2420', legs: '#3a3936', boots: '#1d1915', bootH: 0.28 },
}

/** Экскурсанты, «невнимательно слушавшие руководителя»: рабочие, работницы, красноармеец, студентка. */
export const EKSKURS: DollLook[] = [
  {
    id: 'eks-rab',
    h: 1.72,
    skin: '#d4ae8e',
    face: { age: 0.35, cheeks: 0.2 },
    hair: { color: '#3b2b1f', style: 'bowl' },
    stache: { color: '#3b2b1f', style: 'brush', size: 0.9 },
    outfit: { top: 'jacket', coat: '#4a4a46', kosovorotka: true, shirt: '#d8d2c0', legs: '#35332f', boots: '#1d1915', bootH: 0.3 },
    hat: { type: 'kepka', color: '#3a3632' },
  },
  {
    id: 'eks-kosynka',
    h: 1.6,
    female: true,
    belly: 0.25,
    skin: '#dcb898',
    face: { age: 0.25, cheeks: 0.5 },
    outfit: { top: 'dress', coat: '#5a5a62', legs: '#3a3a40', boots: '#2a211b', bootH: 0 },
    hat: { type: 'kerchief', color: '#c8321f' },
  },
  {
    id: 'eks-krasnoarm',
    h: 1.76,
    thin: 0.3,
    skin: '#d6b090',
    face: { age: 0.15 },
    hair: { color: '#4a3a2a', style: 'crop' },
    outfit: { top: 'shirt', coat: '#6e6a4c', kosovorotka: true, belt: '#3a2a1c', legs: '#4f4c3a', boots: '#1d1915', bootH: 0.34 },
    hat: { type: 'cap', color: '#5e5a40', band: '#8a2a20' },
  },
  {
    id: 'eks-staruha',
    h: 1.55,
    female: true,
    belly: 0.4,
    skin: '#d9b9a0',
    face: { age: 0.85 },
    hair: { color: '#b8b4ac', style: 'bun' },
    outfit: { top: 'dress', coat: '#4a4038', shawl: '#7a6a50', legs: '#3a302a', boots: '#2a211b', bootH: 0 },
    hat: { type: 'kerchief', color: '#5a5048' },
  },
  {
    id: 'eks-student',
    h: 1.62,
    female: true,
    thin: 0.5,
    skin: '#e6c2a2',
    face: { age: 0.05 },
    hair: { color: '#3a2a1e', style: 'crop' },
    outfit: { top: 'dress', coat: '#7a6a5a', legs: '#4a3e34', boots: '#2a211b', bootH: 0 },
    hat: { type: 'cloche', color: '#4a4a52', band: '#2a2a30' },
  },
  {
    id: 'eks-paren',
    h: 1.7,
    thin: 0.4,
    skin: '#e2bc9c',
    face: { age: 0.1 },
    hair: { color: '#9a7a50', style: 'crop' },
    outfit: { top: 'shirt', coat: '#8a8a7e', belt: '#3a2e24', legs: '#3c3c44', boots: '#2a2420', bootH: 0 },
    hat: { type: 'cap', color: '#2c3038' },
  },
]

/** Посетители, что «блуждали» по залам: дама в шляпке и господин в котелке, с тростью. */
export const POSETITELI: DollLook[] = [
  {
    id: 'pos-dama',
    h: 1.64,
    female: true,
    belly: 0.2,
    skin: '#e2c0a2',
    face: { age: 0.4, lips: '#b06a5c' },
    hair: { color: '#5a3e24', style: 'bun' },
    outfit: { top: 'coat', coat: '#6a5a6a', len: 0.7, fur: '#3a302a', legs: '#4a3e44', boots: '#2a2018', bootH: 0 },
    hat: { type: 'cloche', color: '#3a3038', band: '#8a6a4a' },
  },
  {
    id: 'pos-gospodin',
    h: 1.74,
    belly: 0.55,
    build: 1.05,
    skin: '#dcb090',
    face: { age: 0.55, cheeks: 0.6 },
    hair: { color: '#5a4a3a', style: 'thin' },
    stache: { color: '#4a3a2c', style: 'walrus', size: 0.9 },
    outfit: { top: 'jacket', coat: '#3e3c38', vest: '#5a5040', shirt: '#efe8d8', tie: '#2a2420', legs: '#4a4844', stripes: true, boots: '#1d1915', bootH: 0 },
    hat: { type: 'bowler', color: '#1c1a18' },
  },
]

/** Заведующий музеем — «этой исторической свалкой»: в романе не описан; пиджак, жилет, пенсне. Полез в книги. */
export const ZAV: DollLook = {
  id: 'zav',
  h: 1.7,
  belly: 0.5,
  skin: '#dcb090',
  face: { age: 0.6, cheeks: 0.3 },
  hair: { color: '#8a8070', style: 'thin' },
  brows: '#6a6050',
  stache: { color: '#6a6050', style: 'brush', size: 1.0 },
  eyes: { iris: '#4a4a44' },
  pince: '#2a2420',
  outfit: { top: 'jacket', coat: '#4a4a44', vest: '#3a3a36', shirt: '#e6dfcc', tie: '#2a2420', legs: '#3a3a36', boots: '#1d1915', bootH: 0 },
}

/** Московский извозчик: синий кафтан, красный кушак, низкая шляпа, окладистая борода. */
export const IZVOZCHIK: DollLook = {
  id: 'izvozchik',
  h: 1.74,
  build: 1.16,
  belly: 0.65,
  skin: '#cf9f80',
  face: { age: 0.6, cheeks: 0.6, nose: { tip: 1.3, color: '#c4735a' } },
  hair: { color: '#5a4632', style: 'bowl' },
  beard: { color: '#5a4632', style: 'full', size: 1.2 },
  stache: { color: '#4a3a28', style: 'walrus', size: 1.0 },
  outfit: { top: 'poddevka', coat: '#2c364a', len: 0.95, sash: '#a82a1e', legs: '#2a2a2e', boots: '#141210', bootH: 0.34 },
  hat: { type: 'bowler', color: '#1c1a18' },
}

/** Продавец в аукционном зале: «— Цены еще нет. Они у нас идут с аукциона». */
export const PRODAVEC: DollLook = {
  id: 'prodavec',
  h: 1.69,
  thin: 0.35,
  skin: '#dcb898',
  face: { age: 0.45, long: 1.06 },
  hair: { color: '#4a3a2a', style: 'crop' },
  brows: '#3a2a1e',
  stache: { color: '#3a2a1e', style: 'brush', size: 0.85 },
  eyes: { iris: '#4a3b2e' },
  outfit: { top: 'jacket', coat: '#5a564c', shirt: '#e6dfcc', tie: '#3a2a26', legs: '#45433e', boots: '#2a211b', bootH: 0 },
}

/**
 * Аукционист (для главы XXI): «аукционист в клетчатых брюках «столетье» и бороде, ниспадавшей на толстовку
 * русского коверкота». Клетка — полосой (у кукол клетчатых брюк нет).
 */
export const AUKCIONIST: DollLook = {
  id: 'aukcionist',
  h: 1.76,
  build: 1.02,
  belly: 0.35,
  skin: '#dcb090',
  face: { age: 0.5 },
  hair: { color: '#4a3a2a', style: 'thin' },
  beard: { color: '#4a3a2a', style: 'spade', size: 1.4 },
  stache: { color: '#4a3a2a', style: 'walrus', size: 1.0 },
  outfit: { top: 'shirt', coat: '#7a7458', belt: '#3a3020', legs: '#9a9078', stripes: true, boots: '#2a2018', bootH: 0 },
}

/** Служитель аукциона Василий (гл. XXI): «Василий так грубо потащил стул…» — фартук поверх рубахи. */
export const VASILY: DollLook = {
  id: 'vasily',
  h: 1.73,
  build: 1.08,
  skin: '#d4a080',
  face: { age: 0.4 },
  hair: { color: '#5a4632', style: 'bowl' },
  stache: { color: '#4a3a28', style: 'brush', size: 1.0 },
  outfit: { top: 'shirt', coat: '#5a5448', kosovorotka: true, apron: '#d8d0bc', belt: '#2a2420', legs: '#3a332b', boots: '#1d1915', bootH: 0.3 },
}

/** Публика аукциона: «Фуражки, кепки, картузы и шляпы пришли в движение» (гл. XXI). */
export const PUBLIKA: DollLook[] = [
  {
    id: 'pub-furazhka',
    h: 1.72,
    skin: '#d4ae8e',
    face: { age: 0.45 },
    hair: { color: '#3b2b1f', style: 'crop' },
    stache: { color: '#3b2b1f', style: 'walrus', size: 0.9 },
    outfit: { top: 'jacket', coat: '#3e4048', shirt: '#d8d2c0', legs: '#35332f', boots: '#1d1915', bootH: 0.3 },
    hat: { type: 'cap', color: '#2a2c34', band: '#1a1a20' },
  },
  {
    id: 'pub-kepka',
    h: 1.7,
    thin: 0.3,
    skin: '#e0b898',
    face: { age: 0.25 },
    hair: { color: '#6a4a2c', style: 'crop' },
    outfit: { top: 'shirt', coat: '#7d7a72', belt: '#2a2420', legs: '#3c3a38', boots: '#1d1915', bootH: 0 },
    hat: { type: 'kepka', color: '#6e6a62' },
  },
  {
    id: 'pub-kartuz',
    h: 1.68,
    belly: 0.6,
    build: 1.06,
    skin: '#d2a386',
    face: { age: 0.7, cheeks: 0.7 },
    hair: { color: '#6a5a48', style: 'bowl' },
    beard: { color: '#6a5a48', style: 'spade', size: 1.0 },
    outfit: { top: 'poddevka', coat: '#3a3430', len: 0.7, legs: '#2a2622', boots: '#141210', bootH: 0.32 },
    hat: { type: 'cap', color: '#26231f', band: '#1a1613' },
  },
  {
    id: 'pub-shlyapa',
    h: 1.78,
    thin: 0.5,
    skin: '#dfb594',
    face: { age: 0.5, long: 1.08 },
    hair: { color: '#4a3c30', style: 'thin' },
    stache: { color: '#4a3c30', style: 'brush', size: 0.8 },
    pince: '#2a2420',
    outfit: { top: 'coat', coat: '#4a4844', len: 0.5, legs: '#3a3836', boots: '#1d1915', bootH: 0 },
    hat: { type: 'felt', color: '#4a4038', band: '#2a241e' },
  },
  {
    id: 'pub-dama',
    h: 1.62,
    female: true,
    belly: 0.35,
    skin: '#e2c0a2',
    face: { age: 0.4, lips: '#b06a5c' },
    hair: { color: '#6a4a30', style: 'bun' },
    outfit: { top: 'dress', coat: '#6a4a52', shawl: '#9a8a6a', legs: '#4a3a3a', boots: '#2a2018', bootH: 0 },
    hat: { type: 'cloche', color: '#2a2630', band: '#c8321f' },
  },
  {
    id: 'pub-sanya',
    h: 1.75,
    belly: 0.45,
    skin: '#dcb090',
    face: { age: 0.4, cheeks: 0.4 },
    hair: { color: '#3a2c22', style: 'crop' },
    outfit: { top: 'jacket', coat: '#5a5040', vest: '#4a4234', shirt: '#efe8d8', tie: '#7a2a24', legs: '#4a4436', boots: '#2a2018', bootH: 0 },
    hat: { type: 'bowler', color: '#2a2622' },
  },
]
