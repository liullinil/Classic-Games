// Глава XIII «Дышите глубже: вы взволнованы!» — внешность второстепенных героев (главные — в art3d/cast.ts).
// Толпа Первого мая собрана из немногих повторяющихся внешностей: каждая лепится один раз.

import type { DollLook } from '../../../../src/stage3d/doll-parts'

// ───────────── инженер Треухов ─────────────

/**
 * Инженер Треухов: «Его блеклые усы гневно обвисали. Курносое лицо шевелилось»; из фельетона Маховика —
 * «этот невзрачный строитель нашей мощной трамвайной станции, этот худенький с виду, курносый человек,
 * в затрапезной фуражке с молоточками»; «товарищ в инженерской фуражке».
 */
export const TREUKHOV: DollLook = {
  id: 'treukhov',
  h: 1.69,
  build: 0.9,
  thin: 0.65,
  skin: '#d8b496',
  face: { long: 0.97, cheeks: -0.4, nose: { len: 0.7, tip: 1.3, width: 1.1 }, age: 0.45 },
  hair: { color: '#8a7a5c', style: 'crop' },
  stache: { color: '#c4b48c', style: 'walrus', size: 0.78 },
  outfit: { top: 'jacket', coat: '#55524a', kosovorotka: true, shirt: '#8c8878', buttons: '#2a2622', legs: '#3f3c36', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'cap', color: '#3c3a35', band: '#2b2926' },
}
/** Дома и на семейном вечере: без фуражки, в косоворотке под пояском. */
export const TREUKHOV_HOME: DollLook = {
  ...TREUKHOV,
  id: 'treukhov-home',
  outfit: { top: 'shirt', coat: '#bdb6a2', kosovorotka: true, belt: '#3a2e24', legs: '#3f3c36', boots: '#1d1915', bootH: 0.3 },
  hat: undefined,
}
/** Зимой на опустевшей постройке: «бежал домой, в город, закрывая ладонями замерзшие уши». */
export const TREUKHOV_COAT: DollLook = {
  ...TREUKHOV,
  id: 'treukhov-coat',
  outfit: { top: 'coat', coat: '#3f3a33', len: 0.46, buttons: '#1e1b18', legs: '#3f3c36', boots: '#1d1915', bootH: 0.3 },
}

/** Жена Треухова: «Домой его отвезла жена на извозчике». */
export const TREUKHOVA: DollLook = {
  id: 'treukhova',
  h: 1.6,
  female: true,
  thin: 0.3,
  skin: '#dfbfa2',
  face: { age: 0.3 },
  hair: { color: '#6a4c32', style: 'bun' },
  outfit: { top: 'dress', coat: '#5f5966', shawl: '#8c7c6c', legs: '#3a2e2e', boots: '#2a211b', bootH: 0 },
}

// ───────────── Гаврилин ─────────────

/**
 * Гаврилин, заведующий Старкомхозом, переведённый «в Старгород из Самарканда»: «Почерневший под туркестанским
 * солнцем»; «Лицо Гаврилина было похоже на гладко обструганную репу. Глаза хитрили»; «весил пудов шесть».
 */
export const GAVRILIN: DollLook = {
  id: 'gavrilin',
  h: 1.73,
  build: 1.14,
  belly: 0.9,
  skin: '#8e5c3c',
  pegTint: 0.62,
  face: { cheeks: 0.9, jaw: 1.15, double: 0.5, nose: { tip: 1.2 } },
  outfit: { top: 'shirt', coat: '#6c6a58', belt: '#2a2420', legs: '#46443a', boots: '#1d1915', bootH: 0.34 },
}
/** На пуске: «в кондукторской форменной тужурке, с сумкой через плечо» (сумка — в сцене). */
export const GAVRILIN_CONDUCTOR: DollLook = {
  ...GAVRILIN,
  id: 'gavrilin-cond',
  outfit: { top: 'jacket', coat: '#2c3442', buttons: '#c9a23c', shirt: '#2c3442', legs: '#2c3036', boots: '#1d1915', bootH: 0.34 },
  hat: { type: 'cap', color: '#232a36', band: '#a8301e' },
}

// ───────────── люди на митинге и на пуске ─────────────

/** Товарищ Мосин — «Доклад т. Мосина»; его тоже качали. */
export const MOSIN: DollLook = {
  id: 'mosin',
  h: 1.68,
  belly: 0.45,
  skin: '#d8b090',
  face: { age: 0.5, cheeks: 0.4 },
  hair: { color: '#4a3a2a', style: 'thin' },
  stache: { color: '#4a3a2a', style: 'brush', size: 1.05 },
  pince: '#2a2420',
  outfit: { top: 'jacket', coat: '#4a4844', kosovorotka: true, shirt: '#d8d0bc', legs: '#3a3834', boots: '#1d1915', bootH: 0.3 },
}

/** Председатель губисполкома: «разрезал ножницами красную ленточку». Кожанка и фуражка. */
export const CHAIRMAN: DollLook = {
  id: 'chairman',
  h: 1.77,
  build: 1.04,
  skin: '#d6ae8e',
  face: { age: 0.35, jaw: 1.1 },
  hair: { color: '#2e2620', style: 'crop' },
  stache: { color: '#2e2620', style: 'brush', size: 0.9 },
  outfit: { top: 'jacket', coat: '#2a2622', shiny: true, buttons: '#141210', shirt: '#2a2622', belt: '#141210', legs: '#2e2a26', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#24201d', band: '#24201d' },
}

/** Представитель Маслоцентра, «которого давно уже жгло». */
export const MASLO: DollLook = {
  id: 'maslo',
  h: 1.7,
  build: 1.06,
  belly: 0.75,
  skin: '#dcb092',
  face: { cheeks: 0.8, double: 0.6, age: 0.45 },
  hair: { color: '#6a5034', style: 'crop' },
  outfit: { top: 'shirt', coat: '#9a9480', belt: '#3a2e24', legs: '#4a4638', boots: '#2a211b', bootH: 0.3 },
  hat: { type: 'kepka', color: '#5a5446' },
}

/**
 * Фельетонист «Принц Датский, писавший теперь под псевдонимом „Маховик“»: «обремененный большой семьей,
 * давно перевалил за четвертый десяток»; «кроме водки, ничего в рот не брал»; «заикаясь».
 */
export const MAKHOVIK: DollLook = {
  id: 'makhovik',
  h: 1.67,
  belly: 0.55,
  skin: '#dca88e',
  pegTint: 0.3,
  face: { age: 0.6, cheeks: 0.5, nose: { tip: 1.3, color: '#c46a54' } },
  hair: { color: '#5a4a3a', style: 'thin' },
  stache: { color: '#5a4a3a', style: 'walrus', size: 1.0 },
  pince: '#2a2420',
  outfit: { top: 'jacket', coat: '#5c564c', vest: '#4a4238', shirt: '#e2dac6', tie: '#3a2622', legs: '#4a463e', boots: '#2a211b', bootH: 0 },
  hat: { type: 'felt', color: '#4c4438', band: '#2c2620' },
}

/**
 * Московский корреспондент: «холост и юн», «в волосатой кепке. На груди у него висела зеркалка»
 * (зеркалка — в сцене).
 */
export const KORR: DollLook = {
  id: 'korr',
  h: 1.78,
  thin: 0.45,
  skin: '#e0bc9c',
  face: { age: 0.05 },
  hair: { color: '#7a5a3a', style: 'crop' },
  outfit: { top: 'jacket', coat: '#6e6c62', shirt: '#e8e2d2', tie: '#4a5a6a', legs: '#5a5850', boots: '#3a2a1e', bootH: 0 },
  hat: { type: 'kepka', color: '#8a7a62' },
}

/** Вагоновожатый: «Тебя не спросили, — ответил вагоновожатый, — авось засосет». Форменная тужурка и фуражка. */
export const DRIVER: DollLook = {
  id: 'driver',
  h: 1.73,
  belly: 0.3,
  skin: '#d4ae8e',
  face: { age: 0.4 },
  hair: { color: '#3a2e22', style: 'crop' },
  stache: { color: '#3a2e22', style: 'walrus', size: 0.95 },
  outfit: { top: 'jacket', coat: '#30363e', buttons: '#c9a23c', shirt: '#30363e', legs: '#2c3036', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'cap', color: '#2a3038', band: '#2a3038' },
}

/** Мороженщик, «бог весть как попавший в пустой, оцепленный трамвайщиками круг»: белый фартук и картуз. */
export const ICECREAM: DollLook = {
  id: 'icecream',
  h: 1.66,
  belly: 0.4,
  skin: '#d8b090',
  face: { age: 0.4, cheeks: 0.5 },
  hair: { color: '#5a4430', style: 'bowl' },
  stache: { color: '#5a4430', style: 'brush' },
  outfit: { top: 'shirt', coat: '#e6e0d0', apron: '#f2eee2', belt: '#8a7a62', legs: '#4a463e', boots: '#2a211b', bootH: 0.3 },
  hat: { type: 'cap', color: '#ece6d8', band: '#ece6d8' },
}

/** Конный милиционер: тёмная форма, фуражка с красным околышем. */
export const MILITIA: DollLook = {
  id: 'militia',
  h: 1.76,
  build: 1.05,
  skin: '#d4ac8a',
  face: { age: 0.3, jaw: 1.1 },
  hair: { color: '#3a2e22', style: 'crop' },
  stache: { color: '#3a2e22', style: 'brush', size: 0.9 },
  outfit: { top: 'jacket', coat: '#384250', buttons: '#c9a23c', shirt: '#384250', belt: '#1e1a16', legs: '#2c3440', boots: '#141210', bootH: 0.36 },
  hat: { type: 'cap', color: '#2c3440', band: '#b4321e' },
}

// ───────────── кинохроника ─────────────

/**
 * Режиссер: «мужчина в двенадцатиугольных роговых очках и элегантном кожаном армяке без рукавов. Острая
 * длинная борода росла у мужчины прямо из адамова яблока».
 */
export const DIRECTOR: DollLook = {
  id: 'director',
  h: 1.83,
  thin: 0.5,
  skin: '#dcb898',
  face: { long: 1.12, age: 0.3 },
  hair: { color: '#24201c', style: 'crop' },
  beard: { color: '#24201c', style: 'spade', size: 1.45 },
  pince: '#3a2412',
  outfit: { top: 'coat', coat: '#4a2c1a', len: 0.62, shiny: true, buttons: '#2a1a10', shirt: '#e6dfcc', legs: '#2a2826', boots: '#1d1915', bootH: 0 },
  hat: { type: 'kepka', color: '#3a3430' },
}
/** Оператор Коля: «тащил киноаппарат, путаясь в длинном шарфе того стиля, который Остап Бендер обычно называл „шик-модерн“». */
export const KOLYA: DollLook = {
  id: 'kolya',
  h: 1.75,
  thin: 0.3,
  skin: '#dcb898',
  face: { age: 0.15 },
  hair: { color: '#6a4a2c', style: 'crop' },
  outfit: { top: 'jacket', coat: '#5a5650', shirt: '#e2dccc', legs: '#4a4640', boots: '#3a2a1e', bootH: 0, scarf: '#c23a26' },
  hat: { type: 'kepka', color: '#6a6458' },
}
/** «Люда! Милочка! Пройдитесь!» — девушки кинохроники: шляпка-колокол, светлое платье. */
export const LYUDA: DollLook = {
  id: 'lyuda',
  h: 1.62,
  female: true,
  thin: 0.4,
  skin: '#e6c6a8',
  face: { age: 0, lips: '#c0584a' },
  hair: { color: '#2a1e16', style: 'bun' },
  outfit: { top: 'dress', coat: '#d2c8b4', legs: '#d2c8b4', boots: '#2a2018', bootH: 0 },
  hat: { type: 'cloche', color: '#2c2622' },
}

// ───────────── шествие Первого мая ─────────────

/** «Колонна музработников, в мягких отложных воротничках»: пиджак нараспашку, белая рубашка без галстука. */
export const MUSICIAN: DollLook = {
  id: 'musician',
  h: 1.72,
  thin: 0.4,
  skin: '#dcb898',
  face: { age: 0.35 },
  hair: { color: '#3a2c22', style: 'crop' },
  outfit: { top: 'jacket', coat: '#4c4a48', shirt: '#f2ecdc', legs: '#3c3a38', boots: '#1d1915', bootH: 0 },
  hat: { type: 'kepka', color: '#4a4844' },
}
export const MUSICIAN_B: DollLook = {
  id: 'musician-b',
  h: 1.66,
  belly: 0.35,
  skin: '#dab494',
  face: { age: 0.6 },
  hair: { color: '#8a8478', style: 'thin' },
  stache: { color: '#8a8478', style: 'walrus', size: 0.9 },
  pince: '#2a2420',
  outfit: { top: 'jacket', coat: '#3c3a3e', shirt: '#f2ecdc', legs: '#34323a', boots: '#1d1915', bootH: 0 },
}

/** Железнодорожник: чёрная форма с медными пуговицами, форменная фуражка. */
export const RAILMAN: DollLook = {
  id: 'railman',
  h: 1.74,
  build: 1.04,
  skin: '#d4ac8c',
  face: { age: 0.4, jaw: 1.08 },
  hair: { color: '#2e261e', style: 'crop' },
  stache: { color: '#2e261e', style: 'walrus', size: 0.9 },
  outfit: { top: 'jacket', coat: '#24272c', buttons: '#c9a23c', shirt: '#24272c', legs: '#24272c', boots: '#141210', bootH: 0.3 },
  hat: { type: 'cap', color: '#1e2126', band: '#1e2126' },
}

/** Дети на грузовиках: «Самые маленькие стояли у бортов грузовика, а ростом побольше — в середине». */
export const KID_SMALL: DollLook = {
  id: 'kid-small',
  h: 1.04,
  skin: '#e6c6a8',
  hair: { color: '#9a7a52', style: 'bowl' },
  outfit: { top: 'shirt', coat: '#d8d0bc', belt: '#5a4a3a', legs: '#4a4640', boots: '#3a2a1e', bootH: 0 },
}
export const KID_GIRL: DollLook = {
  id: 'kid-girl',
  h: 1.1,
  female: true,
  skin: '#e6c6a8',
  hair: { color: '#6a4a2c', style: 'bun' },
  outfit: { top: 'dress', coat: '#8a6a5a', legs: '#5a4a44', boots: '#3a2a1e', bootH: 0 },
  hat: { type: 'kerchief', color: '#c23a26' },
}
export const KID_TALL: DollLook = {
  id: 'kid-tall',
  h: 1.3,
  skin: '#e2c2a4',
  hair: { color: '#5a4430', style: 'crop' },
  outfit: { top: 'shirt', coat: '#6a6e74', belt: '#3a2e24', legs: '#3c3a38', boots: '#2a211b', bootH: 0.2 },
  hat: { type: 'kepka', color: '#4a4a4a' },
}

/** Пионер: белая рубашка, красный галстук; «Стучали пионерские барабаны». */
export const PIONEER: DollLook = {
  id: 'pioneer',
  h: 1.36,
  skin: '#e2c2a4',
  hair: { color: '#7a5a3a', style: 'crop' },
  outfit: { top: 'shirt', coat: '#e8e2d2', buttons: '#c8bfa8', belt: '#3a2e24', legs: '#2e3036', boots: '#2a211b', bootH: 0, scarf: '#c8321f' },
}

/** Допризывник: «Допризывники выгибали груди и старались идти в ногу». Гимнастёрка с ремнём. */
export const CONSCRIPT: DollLook = {
  id: 'conscript',
  h: 1.73,
  build: 1.04,
  skin: '#dab494',
  face: { age: 0.05 },
  hair: { color: '#5a4430', style: 'crop' },
  outfit: { top: 'shirt', coat: '#76704e', belt: '#3a2a1c', legs: '#5e5a40', boots: '#1d1915', bootH: 0.34 },
  hat: { type: 'cap', color: '#6a6446', band: '#6a6446' },
}

/** Физкультурник: белая майка и тёмные шаровары, белые туфли. */
export const ATHLETE: DollLook = {
  id: 'athlete',
  h: 1.76,
  build: 1.12,
  skin: '#dab090',
  face: { age: 0.1 },
  hair: { color: '#4a3826', style: 'crop' },
  outfit: { top: 'shirt', coat: '#f0ece0', belt: '#c8321f', legs: '#26282c', boots: '#e8e2d2', bootH: 0 },
}

/** «Девушки пели»: красные косынки, светлые блузки. */
export const GIRL: DollLook = {
  id: 'girl',
  h: 1.6,
  female: true,
  skin: '#e2c0a2',
  face: { age: 0.05, lips: '#c0584a' },
  hair: { color: '#5a3e26', style: 'bun' },
  outfit: { top: 'dress', coat: '#e2dccb', legs: '#3a3a44', boots: '#2a211b', bootH: 0 },
  hat: { type: 'kerchief', color: '#c8321f' },
}
export const GIRL_B: DollLook = { ...GIRL, id: 'girl-b', h: 1.56, hair: { color: '#a07a4a', style: 'bun' }, outfit: { ...GIRL.outfit, coat: '#5a6a7a' } }

/** «Три комсомольца во фраках и белых перчатках» (перчатки — в сцене). */
export const KOMSOMOL: DollLook = {
  id: 'komsomol',
  h: 1.74,
  thin: 0.35,
  skin: '#e0bc9c',
  face: { age: 0.05 },
  hair: { color: '#3a2a1e', style: 'crop' },
  outfit: { top: 'coat', coat: '#141313', len: 0.28, shirt: '#f4f0e6', vest: '#f4f0e6', tie: '#f4f0e6', legs: '#181717', boots: '#0e0d0c', bootH: 0 },
}

/** «Рабочий с анатомической мускулатурой» — ряженый с нарисованными мышцами и картонным молотом. */
export const MUSCLEMAN: DollLook = {
  id: 'muscleman',
  h: 1.84,
  build: 1.3,
  skin: '#d8a882',
  face: { jaw: 1.2, age: 0.2 },
  hair: { color: '#2a2018', style: 'crop' },
  outfit: { top: 'shirt', coat: '#d2a07a', shirt: '#c8946e', belt: '#2a2018', legs: '#2c3038', boots: '#1d1915', bootH: 0.3, apron: '#4a3a2a' },
}

/** Старички, которых качали в заторе: «Старички причитали бабьими голосами». */
export const OLDMAN: DollLook = {
  id: 'oldman',
  h: 1.64,
  thin: 0.4,
  skin: '#d8b49a',
  face: { age: 1 },
  hair: { color: '#d0ccc2', style: 'thin' },
  beard: { color: '#d8d4ca', style: 'full', size: 0.9 },
  stache: { color: '#d8d4ca', style: 'walrus', size: 0.9 },
  outfit: { top: 'jacket', coat: '#5a5448', kosovorotka: true, shirt: '#a8a088', legs: '#45423b', boots: '#2a211b', bootH: 0.3 },
  hat: { type: 'cap', color: '#3a3630' },
}

/** Активист: кожанка, кепка. «Активисты летали молча, с серьезными лицами». */
export const ACTIVIST: DollLook = {
  id: 'activist',
  h: 1.72,
  thin: 0.4,
  skin: '#dab494',
  face: { age: 0.2 },
  hair: { color: '#2e241c', style: 'crop' },
  outfit: { top: 'jacket', coat: '#30302e', shiny: true, shirt: '#30302e', belt: '#141210', legs: '#2e2c2a', boots: '#141210', bootH: 0.32 },
  hat: { type: 'kepka', color: '#2a2826' },
}

/** Рабочие: деповцы, канатчики, строители, оркестранты-коммунальники. */
export const WORKER: DollLook = {
  id: 'worker',
  h: 1.73,
  build: 1.05,
  skin: '#d4ac8a',
  face: { age: 0.3 },
  hair: { color: '#4a3826', style: 'bowl' },
  stache: { color: '#4a3826', style: 'brush', size: 0.9 },
  outfit: { top: 'shirt', coat: '#7a6c5a', kosovorotka: true, belt: '#2a2018', legs: '#3a3630', boots: '#1d1915', bootH: 0.32 },
  hat: { type: 'cap', color: '#2e2a26' },
}
export const WORKER_B: DollLook = {
  id: 'worker-b',
  h: 1.7,
  skin: '#d8b090',
  face: { age: 0.2 },
  hair: { color: '#6a4a2c', style: 'crop' },
  outfit: { top: 'jacket', coat: '#4c4c46', kosovorotka: true, shirt: '#3e5a7a', legs: '#3a3834', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'kepka', color: '#3a3a36' },
}

/** Десятник с разноцветным шестом: «За ним ходили с разноцветными шестами десятники». */
export const FOREMAN: DollLook = {
  id: 'foreman',
  h: 1.7,
  belly: 0.35,
  skin: '#d4ac8a',
  face: { age: 0.55 },
  hair: { color: '#5a4836', style: 'thin' },
  beard: { color: '#5a4836', style: 'spade', size: 0.9 },
  stache: { color: '#5a4836', style: 'walrus', size: 0.9 },
  outfit: { top: 'poddevka', coat: '#4a4236', len: 0.5, legs: '#3a3630', boots: '#1d1915', bootH: 0.34 },
  hat: { type: 'cap', color: '#2a2622' },
}

/** Горожане в толпе (в дополнение к общим TOWNSMAN и TOWNSWOMAN). */
export const CITIZEN: DollLook = {
  id: 'citizen',
  h: 1.75,
  thin: 0.3,
  skin: '#dcb898',
  face: { age: 0.4 },
  hair: { color: '#4a3a2c', style: 'crop' },
  outfit: { top: 'jacket', coat: '#6a645a', shirt: '#e2dccc', tie: '#3a2a24', legs: '#4c4840', boots: '#2a211b', bootH: 0 },
  hat: { type: 'boater', color: '#d8cfb6', band: '#2a2420' },
}
export const CITIZENESS: DollLook = {
  id: 'citizeness',
  h: 1.6,
  female: true,
  skin: '#e0bea0',
  face: { age: 0.3 },
  hair: { color: '#4a3424', style: 'bun' },
  outfit: { top: 'dress', coat: '#7a6a72', legs: '#3a2e34', boots: '#2a211b', bootH: 0 },
  hat: { type: 'cloche', color: '#5a4a52' },
}

/** Домашние хозяйки: «Из ворот выбегали домашние хозяйки» — фартук и платок. */
export const HOUSEWIFE: DollLook = {
  id: 'housewife',
  h: 1.58,
  female: true,
  belly: 0.45,
  skin: '#dcb898',
  face: { age: 0.45, cheeks: 0.6 },
  hair: { color: '#5a4430', style: 'bun' },
  outfit: { top: 'dress', coat: '#6a5a4a', apron: '#e2dacb', legs: '#3a2a26', boots: '#2a211b', bootH: 0 },
  hat: { type: 'kerchief', color: '#8a8070' },
}

/** Извозчик у клуба: синий армяк, низкий цилиндр-«котелок», борода. */
export const IZVOZCHIK: DollLook = {
  id: 'izvozchik',
  h: 1.72,
  build: 1.1,
  belly: 0.6,
  skin: '#cfa284',
  face: { age: 0.6, nose: { tip: 1.4, color: '#c05a44' } },
  hair: { color: '#4a3a2a', style: 'bowl' },
  beard: { color: '#4a3a2a', style: 'full', size: 1.1 },
  stache: { color: '#4a3a2a', style: 'walrus' },
  outfit: { top: 'poddevka', coat: '#2c3446', len: 0.92, sash: '#a8301e', legs: '#2c3446', boots: '#141210', bootH: 0.32 },
  hat: { type: 'bowler', color: '#1c1a18' },
}
