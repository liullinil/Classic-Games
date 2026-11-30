// Второстепенные герои главы XIV «Союз меча и орала» (главные — Остап, Ипполит Матвеевич, гадалка, Полесов, вдова
// и члены «Союза меча и орала» — в art3d/cast.ts). Роман их почти не описывает: внешность — по роду занятий.

import type { DollLook } from '../../../../src/stage3d/doll-parts'

/**
 * Ночной извозчик: «— Это можно, — сказал извозчик»; «Он неторопливо подвез Остапа к закрытому ресторану»;
 * «— Ну, Губернаторская! Я Губернаторскую хорошо знаю. Двадцать пять лет вожу на Губернаторскую». Старый
 * извозчик — в синем армяке с красным кушаком, с окладистой седеющей бородой, в низком картузе.
 */
export const IZVOZCHIK: DollLook = {
  id: 'izvozchik14',
  h: 1.72,
  build: 1.14,
  belly: 0.45,
  skin: '#cf9c7c',
  pegTint: 0.3,
  face: { age: 0.75, cheeks: 0.4 },
  hair: { color: '#8a7c6a', style: 'bowl' },
  beard: { color: '#9a8c78', style: 'full', size: 1.1 },
  stache: { color: '#8a7c6a', style: 'walrus', size: 1.0 },
  outfit: { top: 'poddevka', coat: '#2c3446', len: 0.62, sash: '#a8321f', legs: '#2a2826', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#1e1c1a', band: '#141210' },
}

/**
 * Ночной сторож: «опрашивая ночных сторожей и милиционеров». Тулуп, валенки, борода, шапка; в руке — колотушка
 * (её даёт сцена).
 */
export const STOROZH: DollLook = {
  id: 'storozh14',
  h: 1.68,
  build: 1.1,
  belly: 0.3,
  skin: '#cc9a7a',
  pegTint: 0.3,
  face: { age: 0.85 },
  hair: { color: '#a8a296', style: 'thin' },
  beard: { color: '#b4aea2', style: 'wild', size: 1.0 },
  stache: { color: '#a8a296', style: 'walrus', size: 0.9 },
  outfit: { top: 'tulup', coat: '#7a5a3a', len: 0.6, fur: '#d8ccb2', sash: '#3a2c22', legs: '#3a3630', boots: '#4e4a44', bootH: 0.34 },
  hat: { type: 'papakha', color: '#3a3028' },
}

/**
 * Ещё двое гостей на свадьбе («Гости шумели»): кум-лавочник в жилетке и его жена в цветастом платке — соседи
 * вдовы, торговавшей бакалеей.
 */
export const WEDDING_MORE: DollLook[] = [
  {
    id: 'guest-kum14',
    h: 1.7,
    build: 1.1,
    belly: 0.7,
    skin: '#d6a282',
    pegTint: 0.32,
    face: { age: 0.5, cheeks: 0.7 },
    hair: { color: '#3a2c20', style: 'crop' },
    beard: { color: '#3a2c20', style: 'spade', size: 0.85 },
    outfit: { top: 'shirt', coat: '#8a3a2e', kosovorotka: true, vest: '#2a2622', belt: '#1e1a16', legs: '#2e2c2a', boots: '#141210', bootH: 0.32 },
  },
  {
    id: 'guest-kuma14',
    h: 1.6,
    female: true,
    build: 1.1,
    belly: 0.6,
    skin: '#e2b496',
    pegTint: 0.28,
    face: { age: 0.45 },
    hair: { color: '#5a3a26', style: 'bun' },
    outfit: { top: 'dress', coat: '#3a4a3e', shawl: '#c8a050', legs: '#2e2a2a', boots: '#2a2018', bootH: 0 },
    hat: { type: 'kerchief', color: '#c8321f' },
  },
]
