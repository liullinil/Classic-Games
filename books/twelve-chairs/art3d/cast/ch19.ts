// Второстепенные герои главы XIX «Баллотировка по-европейски» (главные — вдова, гадалка, Полесов и члены «Союза
// меча и орала» — в art3d/cast.ts). Роман их почти не описывает: внешность — по роду занятий и по месту.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { CHARUSH, DYADYEV, POLESOV } from '../cast'

/**
 * Соседки вдовы: «совещалась и конспирировала со своими соседками»; «Все скопом рассматривали оставленную Бендером
 * записку»; «Соседки судачили». Улица Плеханова — окраина: платки, шали, фартуки.
 */
export const SOSEDKI: DollLook[] = [
  // дородная лавочница в тёмном платье, серой шали и белом платке
  {
    id: 'sosedka19-a',
    h: 1.62,
    female: true,
    build: 1.12,
    belly: 0.7,
    skin: '#e0b090',
    pegTint: 0.3,
    face: { age: 0.6, cheeks: 0.6 },
    hair: { color: '#4a3424', style: 'bun' },
    outfit: { top: 'dress', coat: '#3e3a44', shawl: '#8a8478', legs: '#2a2626', boots: '#2a2018', bootH: 0 },
    hat: { type: 'kerchief', color: '#e8e2d2' },
  },
  // сухонькая старуха во всём чёрном — главная сплетница
  {
    id: 'sosedka19-b',
    h: 1.52,
    female: true,
    thin: 0.6,
    skin: '#d8b298',
    pegTint: 0.3,
    face: { age: 1 },
    hair: { color: '#b0aaa0', style: 'bun' },
    outfit: { top: 'dress', coat: '#24201e', legs: '#1e1a18', boots: '#1a1612', bootH: 0 },
    hat: { type: 'kerchief', color: '#2a2624' },
  },
  // молодуха в красном платке и фартуке
  {
    id: 'sosedka19-c',
    h: 1.6,
    female: true,
    build: 1.02,
    belly: 0.3,
    skin: '#e6bc9c',
    pegTint: 0.3,
    face: { age: 0.25, cheeks: 0.5 },
    hair: { color: '#6a4426', style: 'bun' },
    outfit: { top: 'dress', coat: '#5a6a7a', apron: '#d8cfba', legs: '#2e2a2a', boots: '#2a2018', bootH: 0 },
    hat: { type: 'kerchief', color: '#c8321f' },
  },
]

/**
 * Служащие конторы «Старгородской правды»: «— Это ваш сын? — участливо осведомились в конторе»; «Провожаемая
 * странными взглядами, вдова ушла». Приёмщица объявлений — стриженая барышня в белой блузке.
 */
export const PRIEMSHCHITSA: DollLook = {
  id: 'priem19',
  h: 1.6,
  female: true,
  thin: 0.35,
  skin: '#e6c2a4',
  pegTint: 0.28,
  face: { age: 0.15, lips: '#b8584a' },
  hair: { color: '#3a2a1e', style: 'crop' },
  outfit: { top: 'dress', coat: '#e4ded0', belt: '#2a2420', legs: '#3a3a40', boots: '#221c18', bootH: 0 },
}
/** Счетовод конторы: лысоватый, в пенсне, в жилете поверх косоворотки. */
export const SCHETOVOD: DollLook = {
  id: 'schetovod19',
  h: 1.68,
  belly: 0.4,
  skin: '#dab494',
  pegTint: 0.3,
  face: { age: 0.8 },
  hair: { color: '#8a8278', style: 'thin' },
  stache: { color: '#8a8278', style: 'brush', size: 0.8 },
  pince: '#c9a24a',
  outfit: { top: 'shirt', coat: '#c8c0a8', kosovorotka: true, vest: '#3a3a3e', belt: '#2a2420', legs: '#3a3a3e', boots: '#1d1915', bootH: 0 },
}
/** Машинистка конторы: в тёмном платье с белым воротничком, волосы узлом. */
export const MASHINISTKA: DollLook = {
  id: 'mash19',
  h: 1.62,
  female: true,
  thin: 0.4,
  skin: '#e2bea0',
  pegTint: 0.28,
  face: { age: 0.35 },
  hair: { color: '#8a6440', style: 'bun' },
  outfit: { top: 'dress', coat: '#3a4452', legs: '#2a2a30', boots: '#221c18', bootH: 0 },
}

/**
 * Старгородский трамвай: «Кондуктора кричали свежими голосами: «Местов нет»»; «На крик: «Получите билеты!»…».
 * Кондуктор — в форменной тужурке и фуражке с красным околышем; через плечо — сумка с билетами (её даёт сцена).
 */
export const KONDUKTOR: DollLook = {
  id: 'konduktor19',
  h: 1.7,
  build: 1.02,
  belly: 0.35,
  skin: '#d6a888',
  pegTint: 0.3,
  face: { age: 0.45 },
  hair: { color: '#5a4430', style: 'crop' },
  stache: { color: '#5a4430', style: 'walrus', size: 0.9 },
  outfit: { top: 'jacket', coat: '#2e3640', buttons: '#c9a23c', shirt: '#2e3640', legs: '#2c3036', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'cap', color: '#262c36', band: '#a8301e' },
}
/** «Инвалиды всех групп»: в старой солдатской шинели и фуражке, на костыле (костыль даёт сцена). */
export const INVALID: DollLook = {
  id: 'invalid19',
  h: 1.72,
  thin: 0.3,
  skin: '#cfa080',
  pegTint: 0.3,
  face: { age: 0.55 },
  hair: { color: '#4a3e30', style: 'crop' },
  stache: { color: '#4a3e30', style: 'brush', size: 1 },
  outfit: { top: 'coat', coat: '#6a6a54', len: 0.5, belt: '#3a3026', legs: '#4a4a3e', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'cap', color: '#5a5a48', band: '#4a4a3c' },
}
/** «…женщины с детьми»: мать в платке и кофте, с мальчонкой за руку. */
export const MAMASHA: DollLook = {
  id: 'mamasha19',
  h: 1.6,
  female: true,
  build: 1.04,
  belly: 0.35,
  skin: '#e0b494',
  pegTint: 0.3,
  face: { age: 0.35 },
  hair: { color: '#5a3e28', style: 'bun' },
  outfit: { top: 'dress', coat: '#6a4a3e', shawl: '#a89a7a', legs: '#2e2a2a', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#d8d0bc' },
}
export const MALCHIK: DollLook = {
  id: 'malchik19',
  h: 1.08,
  skin: '#e6c0a0',
  pegTint: 0.3,
  face: { age: 0 },
  hair: { color: '#8a6a44', style: 'bowl' },
  outfit: { top: 'coat', coat: '#4a5a6a', len: 0.3, legs: '#3a3632', boots: '#2a2018', bootH: 0.12 },
  hat: { type: 'kepka', color: '#3a3a3a' },
}
/** Пассажиры, теснящиеся на задней площадке. */
export const PASSAZHIRY: DollLook[] = [
  {
    id: 'pass19-a',
    h: 1.74,
    build: 1.04,
    skin: '#d8b090',
    pegTint: 0.3,
    face: { age: 0.5 },
    hair: { color: '#3a2e24', style: 'crop' },
    beard: { color: '#3a2e24', style: 'spade', size: 0.8 },
    outfit: { top: 'coat', coat: '#4a4038', len: 0.28, legs: '#2e2c2a', boots: '#161412', bootH: 0.3 },
    hat: { type: 'cap', color: '#2a2624', band: '#1e1a18' },
  },
  {
    id: 'pass19-b',
    h: 1.62,
    female: true,
    skin: '#e2bca0',
    pegTint: 0.3,
    face: { age: 0.3 },
    hair: { color: '#5a3a26', style: 'bun' },
    outfit: { top: 'dress', coat: '#7a6a5a', legs: '#2e2a2a', boots: '#2a2018', bootH: 0 },
    hat: { type: 'cloche', color: '#4a3e36' },
  },
]

/**
 * Видение Полесова: «вороные драконы понесли его на пожар городского театра» — брандмейстер в медной каске.
 * Те же части, что у Полесова, — новая только каска.
 */
export const POLESOV_HELMET: DollLook = { ...POLESOV, id: 'polesov-helmet19', hat: { type: 'helmet', color: '#d2aa48' } }

/**
 * «Губернатор пошел провожать городского голову» — за полночь на Второй Советской: Дядьев в купеческом картузе,
 * Чарушников в котелке бывшего гласного.
 */
export const DYADYEV_OUT: DollLook = { ...DYADYEV, id: 'dyadyev-out19', hat: { type: 'cap', color: '#2a2622', band: '#1e1a16' } }
export const CHARUSH_OUT: DollLook = { ...CHARUSH, id: 'charush-out19', hat: { type: 'bowler', color: '#2a2826' } }
