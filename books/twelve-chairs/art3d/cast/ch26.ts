// Второстепенные лица главы XXVI «Два визита» и главные — в том виде, в каком они в ней.
// Главные — в art3d/cast.ts: Остап OSTAP_DANDY, Ипполит Матвеевич с «серебряным газончиком» IPPOLIT_LAWN,
// Изнуренков IZNUR («в костюме лодзинских коричневых цветов», с галстуком: «хватаясь за галстук, как будто его
// душили»). Редактор «Станка» и сотрудники редакции — в cast/ch24.ts.
// Сцены: iznur (кондитерская в первом этаже бывшей гостиницы, комната № 41, лестница, Садовая-Спасская до угла,
// извозчик), shvarts (комната Иванопуло), stanok (редакция «Станка», кабинет редактора).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IZVOZCHIK16 } from './ch16'
import { DEVUSHKA_A } from './ch23'

export { IPPOLIT_LAWN, IZNUR, OSTAP_DANDY } from '../cast'
export { REDAKTOR } from './ch24'

// ───────────── комната № 41 ─────────────

/**
 * «На стуле сидела смешливая девушка из предместья» — «королева Марго»: одна из двух девушек, что глядели на
 * Изнуренкова из окна противоположного дома (гл. XXIII), в красной косынке; «восторгался ее скромным туалетом»
 * — простое светлое платье. Стеклянную брошку («— Скажите, а эта брошка действительно из стекла?») прикалывает сцена.
 */
export const DEVUSHKA_MARG: DollLook = DEVUSHKA_A

// ───────────── кондитерская ─────────────

/**
 * «…так быстро появлялся и исчезал на глазах пораженных приказчиков»: приказчики кондитерского магазина —
 * в белых куртках, гладко причёсанные на пробор; старший — с усиками.
 */
export const PRIKAZCHIK_A: DollLook = {
  id: 'ch26-prikazchik-a',
  h: 1.76,
  thin: 0.35,
  skin: '#e0b898',
  face: { age: 0.3, long: 1.04 },
  hair: { color: '#2a2018', style: 'crop' },
  brows: '#2a2018',
  stache: { color: '#2a2018', style: 'brush', size: 0.55 },
  outfit: { top: 'jacket', coat: '#e8e2d4', shirt: '#f2eee4', tie: '#2a2420', buttons: '#c8c0ae', legs: '#3a3632', boots: '#1d1915', bootH: 0 },
}
/** Младший приказчик: белый фартук поверх косоворотки, вихор. */
export const PRIKAZCHIK_B: DollLook = {
  id: 'ch26-prikazchik-b',
  h: 1.7,
  thin: 0.45,
  skin: '#e6c0a0',
  face: { age: 0.1, cheeks: 0.3 },
  hair: { color: '#8a6a40', style: 'crop' },
  outfit: { top: 'shirt', coat: '#d8d2c4', kosovorotka: true, apron: '#f2eee4', belt: '#3a3028', legs: '#3e3a36', boots: '#1d1915', bootH: 0 },
}

/**
 * «…что кассирша ожидала получить с него по крайней мере рублей тридцать»: кассирша в стеклянной будке — полная,
 * в тёмном платье с белым воротничком (шаль), волосы в пучке.
 */
export const KASSIRSHA_K: DollLook = {
  id: 'ch26-kassirsha',
  h: 1.6,
  female: true,
  belly: 0.5,
  skin: '#e8c4a4',
  face: { cheeks: 0.6, age: 0.4, double: 0.4 },
  hair: { color: '#5a3a24', style: 'bun' },
  outfit: { top: 'dress', coat: '#3e3a48', shawl: '#e6dece', legs: '#3e3a48', boots: '#2a2018', bootH: 0 },
}

// ───────────── Садовая-Спасская ─────────────

/** «Остап отвез стул на извозчике»: московский извозчик в синем кафтане, с бородой лопатой, в картузе. */
export const IZVOZCHIK26: DollLook = {
  ...IZVOZCHIK16,
  id: 'ch26-izvozchik',
  h: 1.74,
  belly: 0.55,
  face: { age: 0.6, cheeks: 0.5, nose: { tip: 1.2, color: '#c4735a' } },
  hair: { color: '#7a6a52', style: 'bowl' },
  beard: { color: '#8a7a62', style: 'spade', size: 1.05 },
  stache: { color: '#7a6a52', style: 'walrus', size: 0.9 },
  outfit: { ...IZVOZCHIK16.outfit, coat: '#2e3440', sash: '#6a5030' },
  hat: { type: 'cap', color: '#26221e', band: '#1a1612' },
}
