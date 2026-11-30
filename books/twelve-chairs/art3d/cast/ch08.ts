// Второстепенные герои главы VIII «Голубой воришка» (главные — в art3d/cast.ts: ALKHEN, STARUKHI, OSTAP_VEST).
// Внешности — по тексту главы; где роман молчит — по быту богадельни 1927 года: весь дом, от старух до «сирот»,
// «облачены они были, как и старухи, в мышиный туальденор». Альхен и Сашхен встретятся ещё в Пятигорске
// (гл. XXXVI: «Сашхен, поглаживая бакенбарды»), Паша Эмильевич — под насыпью с тачкой (гл. XIV).

import type { DollLook } from '../../../../src/stage3d/doll-parts'

/** Мышиный туальденор — казённая материя всего 2-го дома Старсобеса. */
export const TOILE = '#8a8780'

/**
 * Александра Яковлевна (Сашхен), жена завхоза: «рослая дама, миловидность которой была несколько обезображена
 * николаевскими полубакенбардами»; лозунги столовой — «художественно выполненные Александрой Яковлевной».
 * Платье своё, не казённое. Полубакенбарды — в сцене, на голове куклы (у кегли нет таких бакенбард).
 */
export const SASHKHEN: DollLook = {
  id: 'sashkhen',
  h: 1.8,
  build: 1.08,
  belly: 0.35,
  female: true,
  skin: '#e0b398',
  pegTint: 0.26,
  face: { age: 0.4, jaw: 1.1 },
  hair: { color: '#3b2a20', style: 'bun' },
  outfit: { top: 'dress', coat: '#5e4656', shawl: '#cfc4b0', legs: '#5e4656', boots: '#2a2024', bootH: 0 },
}

/**
 * Паша Эмильевич, «двоюродный племянник Александры Яковлевны», «тридцатидвухлетний»: «мог слопать в один присест
 * два килограмма тюльки»; «снимая с усов капустные водоросли»; «растоптанный железными ногами Паши Эмильевича»;
 * в гл. XIV — «дюжий усатый молодец». Как и старухи — в мышином туальденоре; сапоги тяжёлые.
 */
export const PASHA: DollLook = {
  id: 'pasha',
  h: 1.83,
  build: 1.16,
  belly: 0.35,
  skin: '#d6a688',
  pegTint: 0.24,
  face: { age: 0.35, jaw: 1.15, cheeks: 0.6 },
  hair: { color: '#2e241c', style: 'crop' },
  stache: { color: '#2e241c', style: 'walrus', size: 1.05 },
  outfit: { top: 'shirt', coat: TOILE, belt: '#4a4640', legs: TOILE, boots: '#1a1714', bootH: 0.34 },
}

/** Братья Альхена — «юные», такие же румяные, как он; одеты в тот же туальденор. */
const yak = (id: string, h: number, hair: DollLook['hair'], o: Partial<DollLook> = {}): DollLook => ({
  id,
  h,
  build: 0.98,
  thin: 0.2,
  skin: '#e2a88e',
  pegTint: 0.32,
  face: { age: 0.05 },
  hair,
  outfit: { top: 'shirt', coat: TOILE, belt: '#5a5650', legs: TOILE, boots: '#2a2420', bootH: 0.1 },
  ...o,
})

/** «Несовершеннолетний Исидор Яковлевич» — младший, ниже всех. */
export const ISIDOR = yak('yak-isidor', 1.6, { color: '#7a6450', style: 'bowl' }, { build: 0.9 })
/** Афанасий Яковлевич. */
export const AFANASY = yak('yak-afanasy', 1.78, { color: '#6b5a48', style: 'crop' })
/** Кирилл Яковлевич. */
export const KIRILL = yak('yak-kirill', 1.72, { color: '#5a4a3a', style: 'curls' })
/** Олег Яковлевич. */
export const OLEG = yak('yak-oleg', 1.69, { color: '#8a7058', style: 'bowl' })
/** «Исидор Яковлевич, Афанасий Яковлевич, Кирилл Яковлевич, Олег Яковлевич» — по порядку романа. */
export const YAKOVLEVICHI: DollLook[] = [ISIDOR, AFANASY, KIRILL, OLEG]

/**
 * Повар: «Была только табуретка, на которой сидел повар в переднике и колпаке из туальденора». Колпак — в сцене
 * (его сбивает пенная струя «Эклера»), поэтому у куклы головного убора нет.
 */
export const POVAR: DollLook = {
  id: 'povar',
  h: 1.71,
  build: 1.08,
  belly: 0.6,
  skin: '#d8ab8c',
  pegTint: 0.22,
  face: { age: 0.6, cheeks: 0.7, double: 0.5 },
  hair: { color: '#4a4038', style: 'crop' },
  stache: { color: '#4a4038', style: 'brush', size: 0.9 },
  outfit: { top: 'shirt', coat: '#9a978f', apron: '#b4b0a6', legs: TOILE, boots: '#2a2420', bootH: 0.1 },
}

/** Старухи, названные порознь: та же казённая материя, свои платки и шали. */
const baba = (id: string, h: number, o: Partial<DollLook>): DollLook => ({
  id,
  h,
  female: true,
  belly: 0.2,
  skin: '#d9b9a0',
  face: { age: 1 },
  hair: { color: '#c9c6c0', style: 'bun' },
  outfit: { top: 'dress', coat: '#8a8680', legs: '#8a8680', boots: '#3a3430', bootH: 0 },
  ...o,
})

/** Кокушкина: «Дисканты, тише! Кокушкина, слабее!» — поёт громче всех; дородная, в тёмном платке. */
export const KOKUSHKINA = baba('kokushkina', 1.55, { belly: 0.55, build: 1.05, hat: { type: 'kerchief', color: '#5e5a54' } })
/** Старушка в своей вязаной шали поверх казённого платья. */
export const STARUHA_SHAWL = baba('staruha-shawl', 1.5, { hair: { color: '#b8b4ac', style: 'bun' }, outfit: { top: 'dress', coat: '#8a8680', shawl: '#6e6658', legs: '#8a8680', boots: '#3a3430', bootH: 0 } })
/** Высокая сухая старуха в переднике. */
export const STARUHA_TALL = baba('staruha-tall', 1.6, { belly: 0.05, thin: 0.5, hair: { color: '#d4d1ca', style: 'bun' }, outfit: { top: 'dress', coat: '#8a8680', apron: '#9c988e', legs: '#8a8680', boots: '#3a3430', bootH: 0 } })
/** Крохотная старушка в светлом платочке. */
export const STARUHA_TINY = baba('staruha-tiny', 1.42, { belly: 0.3, hat: { type: 'kerchief', color: '#a8a49a' } })
/** Старухи главы (вдобавок к общим STARUKHI). */
export const STARUKHI8: DollLook[] = [KOKUSHKINA, STARUHA_SHAWL, STARUHA_TALL, STARUHA_TINY]

/**
 * Перекупщик, которому Паша Эмильевич «с черного хода вынес» стул: роман его не описывает («Перекупщик что,
 * блондин, брюнет?»). Кепка надвинута на глаза, поддёвка, мешок за плечом.
 */
export const PEREKUP: DollLook = {
  id: 'perekup',
  h: 1.72,
  belly: 0.25,
  skin: '#cfa384',
  face: { age: 0.6 },
  hair: { color: '#5a4836', style: 'thin' },
  beard: { color: '#5a4836', style: 'wild', size: 0.9 },
  outfit: { top: 'poddevka', coat: '#4e4438', len: 0.45, belt: '#2a2420', legs: '#3a342c', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'kepka', color: '#3a342e' },
}
