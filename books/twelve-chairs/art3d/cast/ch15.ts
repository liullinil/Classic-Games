// Второстепенные герои главы XV «Среди океана стульев» — и их место в сценах stattable (аллегорическая
// «статистическая таблица»: средний гражданин за столиком, перепись, подсчёт стульев) и train (концессионеры
// спят на верхних полках московского поезда). Главные — в art3d/cast.ts: Ипполит Матвеевич IPPOLIT_BALD_HAT,
// Остап OSTAP_DANDY.
//
// Средний гражданин в романе описан — он и есть кукла («розовощекий индивид», «тихий сорокалетний холостяк,
// служащий в госмагазине галантереи и трикотажа»); салфетку, кур, вилку и маски «Гаргантюа», «силача Фосса»,
// «Яшки Красной Рубашки» и «Лукулла» надевает сцена. Прочих роман не описывает — одеты по эпохе и по делу.

import type { DollLook } from '../../../../src/stage3d/doll-parts'

/**
 * «Кто он, розовощекий индивид, сидящий с салфеткой на груди за столиком и с аппетитом уничтожающий дымящуюся
 * снедь?» — «Это — Иван Иванович Сидоров или Сидор Сидорович Иванов; средний гражданин…»; «Это — нормальный
 * потребитель калорий и витаминов, тихий сорокалетний холостяк, служащий в госмагазине галантереи и трикотажа».
 * Румяные щёки проступают на деревянной голове; аккуратный пробор, усики, пиджачок продавца с галстуком.
 */
export const INDIVID: DollLook = {
  id: 'individ',
  h: 1.7,
  build: 1.02,
  belly: 0.55,
  skin: '#ee9c82',
  pegTint: 0.46,
  face: { cheeks: 1, double: 0.4, age: 0.35 },
  hair: { color: '#5e4630', style: 'crop' },
  stache: { color: '#5e4630', style: 'brush', size: 0.7 },
  outfit: { top: 'jacket', coat: '#6c665a', shirt: '#f0eadb', tie: '#4a3448', buttons: '#3a362e', legs: '#4c4840', boots: '#1d1915', bootH: 0 },
}

/**
 * Статистик — «но знает даже, сколько в стране статистиков»: сухонький служащий в толстовке и чёрном пенсне,
 * за счётами. Он же считает стулья.
 */
export const STATISTIK: DollLook = {
  id: 'statistik',
  h: 1.64,
  thin: 0.7,
  skin: '#dcc0a4',
  face: { age: 0.6, long: 1.08 },
  hair: { color: '#9a958c', style: 'thin' },
  stache: { color: '#8a857c', style: 'brush', size: 0.75 },
  pince: '#2a2420',
  outfit: { top: 'shirt', coat: '#7a7a72', belt: '#2a2420', buttons: '#3a3a34', legs: '#3c3c3a', boots: '#1d1915', bootH: 0 },
}

/** Крестьянин на завалинке — «девяносто миллионов крестьян, предпочитающих стульям лавки, полати, завалинки». */
export const DED: DollLook = {
  id: 'ded15',
  h: 1.66,
  build: 0.98,
  skin: '#c99a7a',
  face: { age: 1 },
  hair: { color: '#d4d0c6', style: 'thin' },
  beard: { color: '#dedad0', style: 'full', size: 1.15 },
  stache: { color: '#d4d0c6', style: 'walrus', size: 0.95 },
  outfit: { top: 'shirt', coat: '#c8bea4', kosovorotka: true, belt: '#7a3a2a', legs: '#5a5446', boots: '#b8a47e', bootH: 0.12 },
}

/** Гражданин, сидящий «между двух стульев»: полуответственный служащий с портфелем, в котелке. */
export const MEZHDU: DollLook = {
  id: 'mezhdu',
  h: 1.72,
  build: 1.0,
  belly: 0.5,
  skin: '#dcb898',
  face: { cheeks: 0.5, age: 0.4 },
  hair: { color: '#3a2c20', style: 'thin' },
  stache: { color: '#3a2c20', style: 'brush', size: 0.85 },
  outfit: { top: 'jacket', coat: '#4a4a52', shirt: '#ece6d6', tie: '#7a2a24', legs: '#3e3e44', stripes: true, boots: '#1d1915', bootH: 0 },
  hat: { type: 'bowler', color: '#1c1915' },
}

// ───────────── попутчики: ночь в жёстком вагоне московского поезда ─────────────

/** Попутчик на нижней лавке среднего отсека: мастеровой в ватнике, спит, укрывшись с головой полой. */
export const POPUTCHIK: DollLook = {
  id: 'poputchik15',
  h: 1.74,
  build: 1.04,
  skin: '#d0a282',
  face: { age: 0.45 },
  hair: { color: '#4a3a2a', style: 'bowl' },
  stache: { color: '#4a3a2a', style: 'walrus', size: 0.85 },
  outfit: { top: 'coat', coat: '#4e5248', len: 0.28, buttons: '#2a2a26', legs: '#3a3a34', boots: '#1d1915', bootH: 0.32 },
  hat: { type: 'cap', color: '#2e2c28', band: '#1c1a18' },
}

/** Попутчица напротив: в платке и вязаной кофте, спит, подложив под голову узелок. */
export const POPUTCHITSA: DollLook = {
  id: 'poputchitsa15',
  h: 1.6,
  female: true,
  belly: 0.4,
  skin: '#dcb492',
  face: { age: 0.4, cheeks: 0.5 },
  outfit: { top: 'dress', coat: '#6a5448', shawl: '#8a7a5a', legs: '#3a2a26', boots: '#2a211b', bootH: 0 },
  hat: { type: 'kerchief', color: '#a8986e' },
}
