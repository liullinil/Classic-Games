// Второстепенные лица главы XXII «Людоедка Эллочка» и Эллочка в воспоминании (главные — Эллочка ELLOCHKA,
// ELLOCHKA_OUT, инженер Щукин ERNEST, Остап OSTAP_DANDY — в art3d/cast.ts).
// Сцены: ellochka (комната Щукиных, Варсонофьевский переулок, кв. 17) и varsonof (переулок, парадное, лестница).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { ELLOCHKA_OUT } from '../cast'

export { ELLOCHKA, ELLOCHKA_OUT, ERNEST, OSTAP_DANDY } from '../cast'
/** Московский извозчик — тот же, что вёз концессионеров на Петровку (гл. XVIII): «Два стула увезла на извозчике». */
export { IZVOZCHIK } from './ch18'

/**
 * Эллочка четыре года назад: «примеряла очень миленькую крепдешиновую кофточку», ещё с «прекрасной черной косой»
 * (наутро в парикмахерской она «потеряла прекрасную черную косу и перекрасила волосы в рыжий цвет»).
 * Саму косу — по спине до пояса — сцена вешает на голову куклы.
 */
export const ELLOCHKA_KOSA: DollLook = {
  ...ELLOCHKA_OUT,
  id: 'ellochka-kosa',
  hair: { color: '#16120f', style: 'long' },
  hat: undefined,
}
/** «Утро другого дня застало Эллочку в парикмахерской»: та же кофточка — и рыжие волосы. */
export const ELLOCHKA_RED: DollLook = { ...ELLOCHKA_OUT, id: 'ellochka-red', hat: undefined }

/**
 * Фима Собак, «домашний скорняк»: «Мадмуазель Собак слыла культурной девушкой: в ее словаре было около ста
 * восьмидесяти слов»; «говорила Фима, по-куриному окуная голову в плечи». Платье, на шее — горжетка (скорняк!).
 */
export const FIMA: DollLook = {
  id: 'fima',
  h: 1.62,
  female: true,
  thin: 0.3,
  skin: '#e6c2a2',
  face: { long: 1.08, nose: { len: 1.15 } },
  hair: { color: '#3a2a20', style: 'bun' },
  brows: '#3a2a20',
  outfit: { top: 'dress', coat: '#7a6a86', fur: '#8a6440', legs: '#7a6a86', boots: '#2a2018', bootH: 0 },
}
/** «Она принесла с собой морозное дыхание января и французский журнал мод»: зимнее пальто до пят, мех, шляпка. */
export const FIMA_WINTER: DollLook = {
  ...FIMA,
  id: 'fima-winter',
  outfit: { top: 'coat', coat: '#3e3a44', len: 0.85, fur: '#6a4c32', legs: '#3e3a44', boots: '#1d1915', bootH: 0.12 },
  hat: { type: 'cloche', color: '#5a3e3a', band: '#2a1e1a' },
}

/**
 * Дворник дома в Варсонофьевском переулке: «Эрнест Павлович через пять минут вернулся с дворником»
 * (гл. XXIII: «дворник живет в парадном, под лестницей»). Белый фартук, картуз, борода лопатой.
 */
export const DVORNIK_V: DollLook = {
  id: 'dvornik-v',
  h: 1.74,
  build: 1.12,
  belly: 0.3,
  skin: '#d39a7c',
  pegTint: 0.3,
  face: { age: 0.5, cheeks: 0.3 },
  hair: { color: '#7a6040', style: 'bowl' },
  beard: { color: '#7a6040', style: 'spade', size: 1.05 },
  stache: { color: '#6a5034', style: 'walrus', size: 0.9 },
  outfit: { top: 'jacket', coat: '#3e403a', kosovorotka: true, shirt: '#7a8a9a', apron: '#e2dccb', legs: '#34322e', boots: '#1d1915', bootH: 0.34 },
  hat: { type: 'cap', color: '#2a2a2e', band: '#1a1714' },
}

/**
 * «Давешний беспризорный мальчик» с Петровки (гл. XXI): «— Что вы, дядя… Вот сюда, в парадное»;
 * «— Прибавить надо, — сказал мальчик по-извозчичьи». Взрослый пиджак до колен, кепка, босиком.
 */
export const BESPRIZORNY_V: DollLook = {
  id: 'besp-msk',
  h: 1.3,
  build: 0.92,
  thin: 0.55,
  skin: '#c89c7e',
  pegTint: 0.34,
  face: { age: 0 },
  hair: { color: '#6a4a2a', style: 'bowl' },
  outfit: { top: 'coat', coat: '#56504a', len: 0.28, buttons: '#2a2420', legs: '#3e3a34', boots: '#b98c6e', bootH: 0 },
  hat: { type: 'kepka', color: '#46423c' },
}

/** Прохожие в переулке, утро: служащий с портфелем и женщина с кошёлкой. */
export const PROHOZHIY: DollLook = {
  id: 'prohozh-v',
  h: 1.74,
  thin: 0.4,
  skin: '#dcb898',
  hair: { color: '#4a3a2a', style: 'crop' },
  stache: { color: '#3a2a1e', style: 'brush', size: 0.8 },
  outfit: { top: 'jacket', coat: '#6a6458', shirt: '#e6dfcc', tie: '#3a2a26', legs: '#4a4640', boots: '#2a211b', bootH: 0 },
  hat: { type: 'felt', color: '#4a4640', band: '#2a2620' },
}
export const PROHOZHAYA: DollLook = {
  id: 'prohozhaya-v',
  h: 1.6,
  female: true,
  belly: 0.4,
  skin: '#e2bc9c',
  hair: { color: '#5a4430', style: 'bun' },
  outfit: { top: 'dress', coat: '#5a6a5a', apron: '#d8d0bc', legs: '#5a6a5a', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#c8b89a' },
}
