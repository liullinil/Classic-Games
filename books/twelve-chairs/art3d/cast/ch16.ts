// Второстепенные герои главы XVI «Общежитие имени монаха Бертольда Шварца» — и их место в сценах
// train (подход к Москве), kalanch (Рязанский вокзал и Каланчевская площадь), moscow (улицы с извозчика)
// и shvarts (розовый домик на Сивцевом Вражке). Главные — в art3d/cast.ts: Ипполит Матвеевич IPPOLIT_BALD_HAT,
// Остап OSTAP_DANDY, Коля KOLYA, Лиза LIZA.
//
// Внешности в романе почти не описаны: где текст даёт примету — она и есть кукла («в коричневой бараньей шапке»,
// «в пеньковой бороде», «краснобородые таджики»); где нет — одеты по эпохе и по роду занятий.
// Чалму узбекам и бухарцам, шаровары иностранцу, лотки лоточникам надевает сцена (у куклы таких частей нет).

import type { DollLook } from '../../../../src/stage3d/doll-parts'

// ───────────── вокзалы: «Московские вокзалы — ворота города» ─────────────

/**
 * «Через Александровский вокзал входит в Москву иностранец на каучуковых подошвах, в костюме для гольфа
 * (шаровары и толстые шерстяные чулки наружу)». Клетчатая кепка, трубка; шаровары — сцена (golfPants).
 */
export const GOLFER: DollLook = {
  id: 'golfer',
  h: 1.86,
  thin: 0.6,
  skin: '#e6c4a6',
  face: { long: 1.12, jaw: 1.05, cheeks: -0.3 },
  hair: { color: '#c8a46a', style: 'crop' },
  outfit: { top: 'jacket', coat: '#8a7a5a', shirt: '#ece4d0', tie: '#7a2a20', legs: '#d8cfb4', boots: '#e0d4b8', bootH: 0 },
  hat: { type: 'kepka', color: '#9a8a66' },
}

/** «С Курского — попадает в Москву кавказец в коричневой бараньей шапке с вентиляционными дырочками». */
export const KAVKAZ: DollLook = {
  id: 'kavkaz',
  h: 1.78,
  build: 1.04,
  thin: 0.5,
  skin: '#c9966f',
  face: { long: 1.08, nose: { len: 1.5, tip: 1.1, width: 1.0 }, brow: 0.8 },
  hair: { color: '#141210', style: 'crop' },
  brows: '#141210',
  stache: { color: '#141210', style: 'walrus', size: 1.25 },
  outfit: { top: 'poddevka', coat: '#3a3530', len: 0.78, belt: '#1c1a18', legs: '#2a2622', boots: '#141210', bootH: 0.34 },
  hat: { type: 'papakha', color: '#6b4a2e' },
}

/** «…и рослый волгарь в пеньковой бороде». */
export const VOLGAR: DollLook = {
  id: 'volgar',
  h: 1.96,
  build: 1.14,
  belly: 0.2,
  skin: '#d4a684',
  face: { cheeks: 0.3, jaw: 1.12, nose: { tip: 1.3 } },
  hair: { color: '#c9b07a', style: 'bowl' },
  beard: { color: '#cdb782', style: 'full', size: 1.45 },
  stache: { color: '#c0a670', style: 'walrus', size: 1.2 },
  outfit: { top: 'shirt', coat: '#cbbfa4', kosovorotka: true, sash: '#7a2a20', legs: '#3c3a36', boots: '#1d1915', bootH: 0.34 },
  hat: { type: 'cap', color: '#2c2a26', band: '#1c1a18' },
}

/**
 * «С Октябрьского — выскакивает полуответственный работник с портфелем из дивной свиной кожи. Он приехал
 * из Ленинграда по делам увязки, согласования и конкретного охвата». Френч, галифе, кепка; портфель — сцена.
 */
export const PORTFEL: DollLook = {
  id: 'portfel',
  h: 1.72,
  build: 0.98,
  belly: 0.45,
  skin: '#dcb898',
  face: { cheeks: 0.5, double: 0.4, age: 0.35 },
  hair: { color: '#4a3a2a', style: 'thin' },
  pince: '#2a2420',
  outfit: { top: 'shirt', coat: '#6a6656', belt: '#3a2a1c', buttons: '#3a362e', legs: '#5a5648', boots: '#1d1915', bootH: 0.32 },
  hat: { type: 'kepka', color: '#4a463c' },
}

/** «Уже на станции Тихонова пустынь киевляне начинают презрительно улыбаться» — франт в чесуче и канотье. */
export const KIEVLYANIN: DollLook = {
  id: 'kievlyanin',
  h: 1.76,
  thin: 0.45,
  skin: '#e0bc9c',
  face: { long: 1.06, cheeks: -0.2 },
  hair: { color: '#2a2018', style: 'crop' },
  stache: { color: '#2a2018', style: 'brush', size: 0.7 },
  outfit: { top: 'jacket', coat: '#d8c8a2', shirt: '#f0ead8', tie: '#3a3a5a', legs: '#d8c8a2', boots: '#e8e0cc', bootH: 0 },
  hat: { type: 'boater', color: '#e0cc90', band: '#1c1915' },
}

/** «Одесситы тащат с собой корзины и плоские коробки с копченой скумбрией» — корзины и коробки даёт сцена. */
export const ODESSIT: DollLook = {
  id: 'odessit',
  h: 1.68,
  build: 1.02,
  belly: 0.55,
  skin: '#d8ac88',
  face: { cheeks: 0.6, nose: { len: 1.2, tip: 1.2 }, age: 0.45 },
  hair: { color: '#2a2018', style: 'thin' },
  stache: { color: '#2a2018', style: 'brush', size: 0.9 },
  outfit: { top: 'jacket', coat: '#5a5a62', shirt: '#e8e2d0', legs: '#4a4a52', boots: '#2a2420', bootH: 0 },
  hat: { type: 'kepka', color: '#3a3a40' },
}
export const ODESSITKA: DollLook = {
  id: 'odessitka',
  h: 1.6,
  female: true,
  belly: 0.5,
  skin: '#dcb090',
  face: { cheeks: 0.6, lips: '#a8584a' },
  hair: { color: '#2a1e16', style: 'bun' },
  outfit: { top: 'dress', coat: '#7a5a5e', shawl: '#c8a050', legs: '#4a3a3a', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#c8321f' },
}

/** «Из Саратова, Аткарска, Тамбова, Ртищева и Козлова в Москву приезжают с Павелецкого вокзала» — мужик с мешком. */
export const SARATOV: DollLook = {
  id: 'saratov',
  h: 1.7,
  build: 1.04,
  skin: '#cf9f7c',
  face: { age: 0.5, cheeks: 0.2, nose: { tip: 1.3 } },
  hair: { color: '#6a5034', style: 'bowl' },
  beard: { color: '#6a5034', style: 'spade', size: 1.0 },
  outfit: { top: 'poddevka', coat: '#5a4a38', len: 0.6, sash: '#3a2a1c', legs: '#4a4034', boots: '#1d1915', bootH: 0.34 },
  hat: { type: 'cap', color: '#2c2824', band: '#1c1814' },
}

/** «Это — башмачники из Талдома…» — фартук, связка сапог через плечо (сцена). */
export const BASHMACHNIK: DollLook = {
  id: 'bashmachnik',
  h: 1.66,
  thin: 0.4,
  skin: '#d6aa86',
  face: { age: 0.55, cheeks: -0.3, bags: 0.6 },
  hair: { color: '#4a3a2a', style: 'bowl' },
  stache: { color: '#4a3a2a', style: 'brush', size: 1.0 },
  outfit: { top: 'shirt', coat: '#7a6a58', kosovorotka: true, apron: '#3a2e24', legs: '#3a342c', boots: '#1d1915', bootH: 0.32 },
  hat: { type: 'kepka', color: '#3a342c' },
}

/** «…или унылый дачник, живущий зимой и летом на станции Хлебниково» — парусиновый костюм, панама. */
export const DACHNIK: DollLook = {
  id: 'dachnik',
  h: 1.78,
  thin: 0.7,
  skin: '#dcb898',
  face: { long: 1.18, cheeks: -0.6, age: 0.5, bags: 0.8 },
  hair: { color: '#6a5a48', style: 'thin' },
  stache: { color: '#6a5a48', style: 'walrus', size: 0.8 },
  pince: '#5a5048',
  outfit: { top: 'shirt', coat: '#d0c8b0', belt: '#5a4a38', legs: '#c8c0a8', boots: '#4a4038', bootH: 0 },
  hat: { type: 'panama', color: '#d8d0b4', band: '#5a5048' },
}

/** «С Ярославского вокзала попадают в столицу люди, приехавшие из Владивостока, Хабаровска, Читы» — кожанка, сундук. */
export const DALNEVOST: DollLook = {
  id: 'dalnevost',
  h: 1.82,
  build: 1.08,
  skin: '#d2a684',
  face: { jaw: 1.12, cheeks: 0.1, age: 0.3 },
  hair: { color: '#2a2018', style: 'crop' },
  stache: { color: '#2a2018', style: 'brush', size: 1.1 },
  outfit: { top: 'coat', coat: '#3a2e26', len: 0.28, buttons: '#1a1612', shiny: true, legs: '#2e2a26', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#3a3430', band: '#1a1612' },
}

/** «Это узбеки в белых кисейных чалмах и цветочных халатах» — чалму надевает сцена (turban). */
export const UZBEK: DollLook = {
  id: 'uzbek',
  h: 1.72,
  build: 1.02,
  belly: 0.3,
  skin: '#bf8a62',
  face: { cheeks: 0.3, age: 0.5 },
  brows: '#141210',
  beard: { color: '#1c1a18', style: 'spade', size: 0.9 },
  stache: { color: '#1c1a18', style: 'walrus', size: 0.9 },
  outfit: { top: 'poddevka', coat: '#c8321f', len: 0.95, stripes: true, sash: '#e2d6b0', legs: '#c8321f', boots: '#2a2018', bootH: 0.3 },
}
export const UZBEK2: DollLook = {
  ...UZBEK,
  id: 'uzbek2',
  h: 1.66,
  belly: 0.1,
  face: { age: 0.25, long: 1.06 },
  beard: undefined,
  stache: { color: '#1c1a18', style: 'brush', size: 0.8 },
  outfit: { ...UZBEK.outfit, coat: '#3e6a8a', sash: '#c8321f', legs: '#3e6a8a' },
}

/** «…краснобородые таджики» — борода крашена хной. */
export const TADZHIK: DollLook = {
  id: 'tadzhik',
  h: 1.76,
  thin: 0.4,
  skin: '#c69068',
  face: { long: 1.12, age: 0.7, nose: { len: 1.35 } },
  brows: '#3a2418',
  beard: { color: '#b8401e', style: 'spade', size: 1.35 },
  stache: { color: '#b8401e', style: 'walrus', size: 1.0 },
  outfit: { top: 'poddevka', coat: '#6a7a4a', len: 0.95, stripes: true, sash: '#d8ccb0', legs: '#6a7a4a', boots: '#2a2018', bootH: 0.3 },
}

/** «…туркмены» — огромная косматая папаха, тёмно-красный халат. */
export const TURKMEN: DollLook = {
  id: 'turkmen',
  h: 1.8,
  build: 1.02,
  thin: 0.4,
  skin: '#bb8660',
  face: { long: 1.1, jaw: 1.05, age: 0.4 },
  brows: '#141210',
  beard: { color: '#141210', style: 'spade', size: 0.85 },
  stache: { color: '#141210', style: 'walrus', size: 1.0 },
  outfit: { top: 'poddevka', coat: '#8a2418', len: 0.95, sash: '#2a2018', legs: '#5a1a12', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'papakha', color: '#e8e0cc' },
}

/** «…хивинцы и бухарцы, над республиками которых сияет вечное солнце» — бухарец в чалме и полосатом халате. */
export const BUKHARETS: DollLook = {
  id: 'bukharets',
  h: 1.74,
  belly: 0.5,
  skin: '#c4906a',
  face: { cheeks: 0.5, double: 0.4, age: 0.6 },
  brows: '#d8d0c0',
  beard: { color: '#e0d8c8', style: 'full', size: 1.1 },
  stache: { color: '#e0d8c8', style: 'walrus', size: 1.0 },
  outfit: { top: 'poddevka', coat: '#d8b04a', len: 0.95, stripes: true, sash: '#3e6a8a', legs: '#d8b04a', boots: '#2a2018', bootH: 0.3 },
}

/** Носильщик — «Ермак Тимофеевич» в белом переднике с бляхой. */
export const NOSILSHCHIK: DollLook = {
  id: 'nosilshchik16',
  h: 1.78,
  build: 1.12,
  skin: '#d2a282',
  face: { cheeks: 0.3, age: 0.4, nose: { tip: 1.2 } },
  hair: { color: '#5a4430', style: 'bowl' },
  beard: { color: '#5a4430', style: 'full', size: 0.9 },
  outfit: { top: 'shirt', coat: '#3a3a36', apron: '#ece6d6', legs: '#30302c', boots: '#141210', bootH: 0.32 },
  hat: { type: 'cap', color: '#2a2a26', band: '#1a1a18' },
}

// ───────────── площадь и улицы ─────────────

/** Извозчик концессионеров: синий кафтан, красный кушак, низкая шляпа («Извозчик издал губами поцелуйный звук»). */
export const IZVOZCHIK16: DollLook = {
  id: 'izvozchik16',
  h: 1.76,
  build: 1.18,
  belly: 0.7,
  skin: '#cf9d7c',
  face: { age: 0.55, cheeks: 0.7, nose: { tip: 1.35, color: '#c4735a' } },
  hair: { color: '#6a5236', style: 'bowl' },
  beard: { color: '#6a5236', style: 'full', size: 1.25 },
  stache: { color: '#5a4430', style: 'walrus', size: 1.0 },
  outfit: { top: 'poddevka', coat: '#26304a', len: 0.95, sash: '#b02a1e', legs: '#262630', boots: '#141210', bootH: 0.34 },
  hat: { type: 'bowler', color: '#1e1c1a' },
}
/** Извозчики, что ждут седоков на Каланчевской площади. */
export const IZVOZCHIKI: DollLook[] = [
  { ...IZVOZCHIK16, id: 'izv-sq1', h: 1.72, outfit: { ...IZVOZCHIK16.outfit, coat: '#2e2a26', sash: '#5a4a2a' }, beard: { color: '#9a9488', style: 'full', size: 1.1 }, hat: { type: 'cap', color: '#1e1c1a', band: '#141210' } },
  { ...IZVOZCHIK16, id: 'izv-sq2', h: 1.8, belly: 0.4, outfit: { ...IZVOZCHIK16.outfit, coat: '#34404a', sash: '#2a2420' }, beard: { color: '#3a2a1e', style: 'spade', size: 1.0 } },
]

/** «Врассыпную, с лотками на головах, как гуси, бежали беспатентные лоточники» — лотки сцена ставит на голову. */
export const LOTOCHNIK: DollLook = {
  id: 'lotochnik',
  h: 1.7,
  thin: 0.3,
  skin: '#d4a886',
  face: { cheeks: 0.2, age: 0.35 },
  hair: { color: '#4a3a2a', style: 'bowl' },
  stache: { color: '#4a3a2a', style: 'brush', size: 0.9 },
  outfit: { top: 'shirt', coat: '#9a8c74', kosovorotka: true, apron: '#e6decc', belt: '#3a2a1c', legs: '#3a342c', boots: '#1d1915', bootH: 0.32 },
}
export const LOTOCHNIK2: DollLook = {
  id: 'lotochnik2',
  h: 1.62,
  female: true,
  belly: 0.4,
  skin: '#d8b090',
  face: { cheeks: 0.5 },
  outfit: { top: 'dress', coat: '#6a5a48', apron: '#e6decc', legs: '#4a3e34', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#d8ccb0' },
}

/** Милиционер: летняя белая гимнастёрка, фуражка с красным околышем («За ними лениво трусил милиционер»). */
export const MILITSIONER: DollLook = {
  id: 'militsioner',
  h: 1.8,
  build: 1.06,
  belly: 0.25,
  skin: '#d8ae8c',
  face: { cheeks: 0.3, jaw: 1.08 },
  hair: { color: '#4a3a2a', style: 'crop' },
  stache: { color: '#4a3a2a', style: 'brush', size: 1.0 },
  outfit: { top: 'shirt', coat: '#ece8dc', belt: '#3a2a1c', buttons: '#c9a24a', legs: '#2a2e3a', boots: '#141210', bootH: 0.36 },
  hat: { type: 'cap', color: '#ece8dc', band: '#c8321f' },
}

/** «Беспризорные сидели возле асфальтового чана и с наслаждением вдыхали запах кипящей смолы» — малы, оборваны, босы. */
export const BESPRIZ: DollLook = {
  id: 'bespriz1',
  h: 1.32,
  thin: 0.6,
  skin: '#c8a080',
  face: { cheeks: -0.2 },
  hair: { color: '#3a2c20', style: 'bowl' },
  outfit: { top: 'coat', coat: '#3a3530', len: 0.3, legs: '#2a2622', boots: '#a07a5c', bootH: 0 },
  hat: { type: 'kepka', color: '#2a2622' },
}
export const BESPRIZ2: DollLook = {
  id: 'bespriz2',
  h: 1.22,
  thin: 0.7,
  skin: '#caa282',
  hair: { color: '#8a6a44', style: 'bowl' },
  outfit: { top: 'shirt', coat: '#5a5246', legs: '#3a342c', boots: '#a87e60', bootH: 0 },
}

/** Москвичи на улицах: служащий в шляпе, барышня в шляпке, рабочий в кепке. */
export const PROHOZHIE: DollLook[] = [
  {
    id: 'proh-sluzh',
    h: 1.74,
    thin: 0.4,
    skin: '#dcb898',
    face: { age: 0.4 },
    hair: { color: '#3a2e24', style: 'crop' },
    stache: { color: '#3a2e24', style: 'brush', size: 0.8 },
    outfit: { top: 'jacket', coat: '#4a4a4e', shirt: '#e8e2d0', tie: '#2a2420', legs: '#4a4a4e', boots: '#1d1915', bootH: 0 },
    hat: { type: 'felt', color: '#3a3632', band: '#1c1a18' },
  },
  {
    id: 'proh-barysh',
    h: 1.62,
    female: true,
    thin: 0.4,
    skin: '#e6c2a2',
    face: { lips: '#b06a5c' },
    hair: { color: '#3a2a1e', style: 'crop' },
    outfit: { top: 'dress', coat: '#8a6a6a', legs: '#5a4a4a', boots: '#2a2018', bootH: 0 },
    hat: { type: 'cloche', color: '#3a3038', band: '#c8321f' },
  },
  {
    id: 'proh-rab',
    h: 1.72,
    skin: '#d4ae8e',
    face: { age: 0.3, cheeks: 0.2 },
    hair: { color: '#3b2b1f', style: 'bowl' },
    outfit: { top: 'shirt', coat: '#4a5058', belt: '#2a2018', legs: '#35332f', boots: '#1d1915', bootH: 0.3 },
    hat: { type: 'kepka', color: '#3a3632' },
  },
]

// ───────────── общежитие на Сивцевом Вражке ─────────────

/**
 * Крайний пенал слева: «зашептал женский голос»; «— Ты слышишь, Иван Андреевич, … твою жену оскорбляют, а ты
 * молчишь». Жена — в капоте, волосы в папильотках под платком; муж молчит.
 */
export const SOSEDKA: DollLook = {
  id: 'sosedka',
  h: 1.6,
  female: true,
  belly: 0.55,
  skin: '#dcb494',
  face: { cheeks: 0.5, double: 0.4, age: 0.5, lips: '#a8584a' },
  hair: { color: '#5a4430', style: 'bun' },
  outfit: { top: 'dress', coat: '#6a5a6e', shawl: '#8a7a6a', legs: '#4a3e48', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#d8d0c0' },
}
/** Иван Андреевич — «а ты молчишь»: тихий, в подтяжках и нижней рубахе, усы щёточкой. */
export const IVAN_ANDREEVICH: DollLook = {
  id: 'ivan-andreevich',
  h: 1.66,
  thin: 0.55,
  skin: '#dab494',
  face: { long: 1.06, cheeks: -0.3, age: 0.55, bags: 0.5 },
  hair: { color: '#7a6a58', style: 'thin' },
  stache: { color: '#6a5a48', style: 'brush', size: 0.9 },
  outfit: { top: 'shirt', coat: '#e2dccb', belt: '#3a3028', legs: '#4a4640', boots: '#3a3028', bootH: 0 },
}
/** «— Да дайте же человеку поспать! — буркнул пенал № 2» — сонный, в нижней рубахе. */
export const SONYA: DollLook = {
  id: 'pen2-sonya',
  h: 1.76,
  build: 1.06,
  belly: 0.4,
  skin: '#d8ae8c',
  face: { cheeks: 0.4, age: 0.35, bags: 0.9 },
  hair: { color: '#3a2c20', style: 'crop' },
  stubble: '#3a3028',
  outfit: { top: 'shirt', coat: '#d8d2c2', legs: '#3a3a40', boots: '#3a3028', bootH: 0 },
}
/** «В третьем пенале радостно зашипели: — К Кольке из милиции пришли. За вчерашнее стекло» — сплетница с мужем. */
export const SPLETNITSA: DollLook = {
  id: 'pen3-spletnitsa',
  h: 1.56,
  female: true,
  thin: 0.3,
  skin: '#dab092',
  face: { long: 1.08, age: 0.6, nose: { len: 1.25, tip: 0.9 } },
  hair: { color: '#6a5a4a', style: 'bun' },
  outfit: { top: 'dress', coat: '#4a4a3a', apron: '#d6ccb4', legs: '#3a3a2e', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#5a4a3a' },
}
export const SPLETNIK: DollLook = {
  id: 'pen3-spletnik',
  h: 1.7,
  thin: 0.6,
  skin: '#d8b090',
  face: { long: 1.14, cheeks: -0.5, age: 0.5, ears: 0.9 },
  hair: { color: '#2e2620', style: 'thin' },
  pince: '#2a2420',
  outfit: { top: 'jacket', coat: '#5a5448', shirt: '#d8d0bc', legs: '#4a463c', boots: '#2a2420', bootH: 0 },
}
/** Пятый пенал — Зверевы: «Там ржал примус и целовались». */
export const ZVEREV: DollLook = {
  id: 'zverev',
  h: 1.78,
  thin: 0.3,
  skin: '#dcb090',
  face: { jaw: 1.06, age: 0.15 },
  hair: { color: '#2a1e16', style: 'crop' },
  outfit: { top: 'shirt', coat: '#6a7a8a', belt: '#2a2018', legs: '#3a3a40', boots: '#2a2018', bootH: 0 },
}
export const ZVEREVA: DollLook = {
  id: 'zvereva',
  h: 1.6,
  female: true,
  thin: 0.3,
  skin: '#e6c0a0',
  face: { lips: '#b85a4a' },
  hair: { color: '#5a3a24', style: 'crop' },
  outfit: { top: 'dress', coat: '#9a6a5a', legs: '#5a4a4a', boots: '#2a2018', bootH: 0 },
}

/**
 * Экс-химики: «дом студентов-химиков давно уже был заселен людьми, имеющими к химии довольно отдаленное
 * отношение» — бывший студент в студенческой фуражке с гитарой, его соседка с бельём.
 */
export const EKSHIMIK: DollLook = {
  id: 'ekshimik',
  h: 1.74,
  thin: 0.5,
  skin: '#dcb898',
  face: { long: 1.08, age: 0.25 },
  hair: { color: '#3a2e22', style: 'long' },
  outfit: { top: 'shirt', coat: '#5a6070', belt: '#2a2420', legs: '#3a3a40', boots: '#2a2420', bootH: 0 },
  hat: { type: 'cap', color: '#2a3040', band: '#3a6a8a' },
}
export const EKSHIMICHKA: DollLook = {
  id: 'ekshimichka',
  h: 1.62,
  female: true,
  belly: 0.3,
  skin: '#dcb494',
  face: { cheeks: 0.4, age: 0.3 },
  hair: { color: '#6a4a2a', style: 'bun' },
  outfit: { top: 'dress', coat: '#7a7a6a', apron: '#e2dac6', legs: '#4a4a40', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#9a3a2a' },
}
/** «Тщетно пытались ряды новых студентов ворваться в общежитие» — первокурсник с фанерным чемоданом. */
export const NOVICHOK: DollLook = {
  id: 'novichok',
  h: 1.72,
  thin: 0.5,
  skin: '#e2bc9c',
  face: { age: 0.05 },
  hair: { color: '#8a6a44', style: 'crop' },
  outfit: { top: 'shirt', coat: '#8a8478', belt: '#3a2e24', legs: '#3c3c44', boots: '#2a2420', bootH: 0 },
  hat: { type: 'cap', color: '#2c3038', band: '#3a6a8a' },
}
export const NOVICHOK2: DollLook = {
  id: 'novichok2',
  h: 1.64,
  female: true,
  thin: 0.4,
  skin: '#e6c2a2',
  hair: { color: '#3a2a1e', style: 'crop' },
  outfit: { top: 'dress', coat: '#5a5a62', legs: '#3a3a40', boots: '#2a211b', bootH: 0 },
  hat: { type: 'kerchief', color: '#c8321f' },
}
/** Из рассказа о скелете: «Беременные женщины были очень недовольны». */
export const BEREMENNAYA: DollLook = {
  id: 'beremennaya',
  h: 1.6,
  female: true,
  belly: 1,
  skin: '#e0b898',
  face: { cheeks: 0.6 },
  hair: { color: '#4a3424', style: 'bun' },
  outfit: { top: 'dress', coat: '#6a7a6a', shawl: '#b8a888', legs: '#4a5048', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#e2dac6' },
}

/** «За железной решеткой играли в теннис» — посольские, в белом. */
export const TENNIS1: DollLook = {
  id: 'tennis1',
  h: 1.84,
  thin: 0.5,
  skin: '#ecc8aa',
  face: { long: 1.1, jaw: 1.06 },
  hair: { color: '#c8a46a', style: 'crop' },
  outfit: { top: 'shirt', coat: '#f2eee4', legs: '#ece6d6', boots: '#f0ece0', bootH: 0 },
}
export const TENNIS2: DollLook = {
  id: 'tennis2',
  h: 1.7,
  female: true,
  thin: 0.4,
  skin: '#eccaac',
  hair: { color: '#8a6a3a', style: 'crop' },
  outfit: { top: 'dress', coat: '#f2eee4', legs: '#ece6d6', boots: '#f0ece0', bootH: 0 },
  hat: { type: 'cloche', color: '#f0ece0', band: '#8a8a9a' },
}

