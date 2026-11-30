// Второстепенные герои главы XI «Алфавит «Зеркало жизни»» (главные — в art3d/cast.ts).
// Внешности по тексту; где роман молчит — по быту Старгорода 1927 года (паспорт главы).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { KOROB, OSTAP } from '../cast'

/**
 * Остап без пиджака: «Остап облачился в гарусный жилет, выбил о спинку кровати пиджак». Под пиджаком (гл. VI) —
 * «рубашка «ковбой» в черную и красную клетку»; голубой гарусный жилет надевается поверх (накладкой в сцене).
 */
export const OSTAP_SHIRT: DollLook = {
  ...OSTAP,
  id: 'ostap-shirt',
  outfit: { top: 'shirt', coat: '#8e2a22', shirt: '#2a1a18', buttons: '#1a1210', legs: '#4d6a3a', boots: '#d27a2a', bootH: 0, scarf: '#8a7656' },
}

/**
 * Коридорный меблированных комнат «Сорбонна»: «ответил лукавый коридорный» (в гл. XII его зовут Александр —
 * «коридорный Александр с тючком грязного белья»). Молодой, прилизанный, с усиками; суконная тужурка поверх
 * белой косоворотки, сапоги; полотенце через руку.
 */
export const KORIDOR: DollLook = {
  id: 'koridor',
  h: 1.72,
  build: 0.98,
  thin: 0.4,
  skin: '#dcae8e',
  pegTint: 0.3,
  face: { age: 0.25, cheeks: -0.3 },
  hair: { color: '#3a2a1c', style: 'crop' },
  stache: { color: '#3a2a1c', style: 'brush', size: 0.95 },
  outfit: { top: 'jacket', coat: '#3e4048', shirt: '#ece6d6', kosovorotka: true, buttons: '#c9a24a', legs: '#2e2c2a', boots: '#1d1915', bootH: 0.3 },
}

/** Горничная «Сорбонны» — из «небольшого штата отельной прислуги»: тёмное платье, белый фартук, платочек. */
export const GORNICHNAYA: DollLook = {
  id: 'gornichnaya',
  h: 1.6,
  female: true,
  belly: 0.15,
  skin: '#e2b698',
  pegTint: 0.28,
  face: { age: 0.3 },
  hair: { color: '#6a4a2c', style: 'bun' },
  outfit: { top: 'dress', coat: '#4a4250', apron: '#ece6d6', legs: '#3a3438', boots: '#2a2420', bootH: 0 },
  hat: { type: 'kerchief', color: '#e2dccc' },
}

/** Управляющий «Сорбонны»: пожилой, лысеющий, в жилетке поверх рубахи, со связкой ключей. */
export const UPRAV: DollLook = {
  id: 'uprav',
  h: 1.68,
  build: 1.02,
  belly: 0.55,
  skin: '#d8a888',
  pegTint: 0.3,
  face: { age: 0.7 },
  hair: { color: '#8a8478', style: 'thin' },
  stache: { color: '#7a7468', style: 'walrus', size: 0.95 },
  outfit: { top: 'jacket', coat: '#5a4a3a', vest: '#3a3430', shirt: '#e6dfcc', legs: '#3a3632', boots: '#1d1915', bootH: 0 },
}

/**
 * Служащий архива Старкомхоза (за сценой: «концессионеры побывали в Старкомхозе, где получили все необходимые
 * сведения»): конторщик в толстовке, нарукавники, очки.
 */
export const ARKHIV: DollLook = {
  id: 'arkhiv-clerk',
  h: 1.7,
  thin: 0.55,
  skin: '#dab394',
  pegTint: 0.28,
  face: { age: 0.5 },
  hair: { color: '#6a5a48', style: 'crop' },
  pince: '#5a5048',
  outfit: { top: 'shirt', coat: '#6e6a62', belt: '#2a2420', legs: '#3e3a36', boots: '#1d1915', bootH: 0 },
}

/**
 * Коробейников на ночь: «Он разделся, невнимательно помолился богу, лег в узенькую девичью постельку» —
 * в длинной белой ночной рубахе.
 */
export const KOROB_NIGHT: DollLook = {
  ...KOROB,
  id: 'korob-night',
  outfit: { top: 'shirt', coat: '#ebe5d6', len: 0.7, legs: '#ebe5d6', boots: '#cbb8a0', bootH: 0 },
}

/**
 * Машинист паровоза на виадуке: «Машинист не расслышал, махнул рукой». Промасленная тужурка, картуз
 * с околышем железнодорожника, усы.
 */
export const MASHINIST: DollLook = {
  id: 'mashinist',
  h: 1.76,
  build: 1.06,
  skin: '#c8987a',
  pegTint: 0.42,
  face: { age: 0.45 },
  hair: { color: '#3a3028', style: 'crop' },
  stache: { color: '#2e2620', style: 'walrus', size: 1.0 },
  outfit: { top: 'jacket', coat: '#2a2a2c', shirt: '#5a5650', legs: '#26262a', boots: '#141210', bootH: 0.3 },
  hat: { type: 'cap', color: '#24262c', band: '#1a1a1e' },
}

/** Железнодорожники Гусища у клуба: «Там жили преимущественно железнодорожники». */
export const ZHELDOR: DollLook[] = [
  {
    id: 'zheldor1',
    h: 1.78,
    build: 1.06,
    skin: '#d2a284',
    pegTint: 0.3,
    face: { age: 0.35 },
    hair: { color: '#3a2a1e', style: 'crop' },
    stache: { color: '#3a2a1e', style: 'brush', size: 0.9 },
    outfit: { top: 'jacket', coat: '#2e3440', shirt: '#7a6a5a', buttons: '#c9a24a', legs: '#2a2e36', boots: '#141210', bootH: 0.32 },
    hat: { type: 'cap', color: '#262c38', band: '#1a1e26' },
  },
  {
    id: 'zheldor2',
    h: 1.62,
    female: true,
    belly: 0.25,
    skin: '#dcb092',
    pegTint: 0.28,
    face: { age: 0.4 },
    hair: { color: '#5a3e26', style: 'bun' },
    outfit: { top: 'dress', coat: '#4a3e3a', shawl: '#6a5a4a', legs: '#3a3030', boots: '#2a2018', bootH: 0 },
    hat: { type: 'kerchief', color: '#8a7a68' },
  },
]
