// Куклы главы XXXI «Волшебная ночь на Волге». Главные внешности — в art3d/cast.ts: Остап — OSTAP_DANDY (зелёный
// костюм, голубой жилет, малиновые штиблеты, кремовая кепка и шарф румынского оттенка — с гл. XII); Ипполит
// Матвеевич — с «серебряным газончиком» на голове и «отросшими слегка усами» (так они названы в гл. XXXIII, а её
// первая ночь — та же, что в конце гл. XXXII; с парохода он с усами): IPPOLIT_REGROWN, на берегу — в касторовой
// шляпе IPPOLIT_REGROWN_HAT (IPPOLIT_LAWN оставлен для сцены парохода — там усатого показывает флаг ix = regrown); репортёр «Станка» Персицкий — PERSICK (бинокль
// даёт сцена); монтёр Мечников — MECHNIKOV; звуковое оформление — пятеро тощих «рыцарей эсмарховских кружек»
// ZVUK из cast/ch36.ts. Здесь — новые лица: «аппарат, прибывший из Москвы» (машинистки, гражданин с фиолетовой
// эспаньолкой, член комиссии, толстенький завхоз, часовой), колумбовцы (Ник. Сестрин, его помощник Сережа, жена
// Густа, Агафья Тихоновна — она же Мура, виртуоз-балалаечник, Симбиевич-Синдиевич, Жоржетта Тираспольских,
// Платон Плащук, X. Иванов), пароход (капитан, вахтенный у сходен, духовой оркестр, кинооператор) и пристань
// (крючники), местком (председатель и «суровые участники заседания»).
// Сцены: nizhny (пристань в Нижнем), steamer (пароход «Скрябин»), volga (Волга при отплытии).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { ZVUK } from './ch36'

export { IPPOLIT_LAWN, IPPOLIT_REGROWN, IPPOLIT_REGROWN_HAT, MECHNIKOV, OSTAP_DANDY, PERSICK } from '../cast'
export { ZVUK }

// ───────────── плавучий тираж: «целое учреждение» ─────────────

/**
 * «На жернове примостился гражданин с фиолетовой эспаньолкой. На коленях у него лежала стопка эмалированных
 * дощечек»; «Бледный человек с фиолетовой эспаньолкой ходил по всему пароходу и навешивал на соответствующие двери
 * свои эмалированные таблицы». Бледный, узкий конторщик в чёрном пиджаке; эспаньолка — клинышком, фиолетовая.
 */
export const ESPANOLKA: DollLook = {
  id: 'espanolka',
  h: 1.72,
  thin: 0.7,
  skin: '#eee0d2',
  pegTint: 0.12,
  face: { long: 1.12, cheeks: -0.6 },
  hair: { color: '#2a2230', style: 'thin' },
  brows: '#2a2230',
  beard: { color: '#6a3c8e', style: 'wild', size: 0.62 },
  stache: { color: '#5a3478', style: 'brush', size: 0.6 },
  outfit: { top: 'jacket', coat: '#2a2a2e', shirt: '#ece6d8', tie: '#1c1a1e', legs: '#33333a', boots: '#141214', bootH: 0 },
}

/**
 * «Нежные создания с чемоданчиками и портпледами сидели на бунтах проволоки, сторожа свои ундервуды»; на пароходе —
 * «из каюты машинисток вперемежку со смехом слышалось цоканье пишущих машинок». Две машинистки: стриженые, в лёгких
 * платьях, на берегу — в шляпках-колоколах.
 */
export const TYPIST_A: DollLook = {
  id: 'typist-a',
  h: 1.6,
  female: true,
  thin: 0.4,
  skin: '#eecaae',
  pegTint: 0.22,
  hair: { color: '#5a3a24', style: 'bowl' },
  outfit: { top: 'dress', coat: '#c8d0dc', legs: '#c8d0dc', boots: '#2a2420', bootH: 0 },
  hat: { type: 'cloche', color: '#6a5a4c', band: '#c8321f' },
}
export const TYPIST_B: DollLook = {
  id: 'typist-b',
  h: 1.57,
  female: true,
  thin: 0.3,
  skin: '#f0d0b4',
  pegTint: 0.22,
  hair: { color: '#c09a60', style: 'crop' },
  outfit: { top: 'dress', coat: '#e6dcc4', legs: '#e6dcc4', boots: '#3a3028', bootH: 0 },
  hat: { type: 'cloche', color: '#2e3440', band: '#2e3440' },
}
/** На пароходе — без шляпок. */
export const TYPIST_A_IN: DollLook = { ...TYPIST_A, id: 'typist-a-in', hat: undefined }
export const TYPIST_B_IN: DollLook = { ...TYPIST_B, id: 'typist-b-in', hat: undefined }

/**
 * Член тиражной комиссии: «— Почему же вы мне раньше не сказали?! — кричал член комиссии»; «Члены тиражной комиссии
 * томно прихлебывали чай». Ответственный работник: чесучовый пиджак, косоворотка, очки-пенсне, лысина.
 */
export const CHLENKOM: DollLook = {
  id: 'chlenkom',
  h: 1.74,
  build: 1.04,
  belly: 0.35,
  skin: '#e0b898',
  face: { age: 0.6, brow: 0.6 },
  hair: { color: '#6a5a4a', style: 'thin' },
  pince: '#8a8a86',
  outfit: { top: 'jacket', coat: '#cfc2a0', shirt: '#ece6d6', kosovorotka: true, legs: '#5a564e', boots: '#1d1915', bootH: 0 },
}
/** Второй член комиссии за чаем — в тёмной толстовке, с бородкой. */
export const CHLENKOM_2: DollLook = {
  id: 'chlenkom-2',
  h: 1.7,
  thin: 0.3,
  skin: '#dcb494',
  face: { age: 0.8 },
  hair: { color: '#b4aea4', style: 'crop' },
  beard: { color: '#b4aea4', style: 'spade', size: 0.7 },
  outfit: { top: 'shirt', coat: '#4a4c50', belt: '#1e1a17', legs: '#3a3a3c', boots: '#1d1915', bootH: 0.26 },
}

/**
 * Заведующий хозяйством плавучего тиража: «в белой каюте толстенького заведующего хозяйством», «толстячок»,
 * «толстунчик», «толстяк смотрел на нового художника лучезарным взглядом»; «Толстяк угрюмо отошел». Маленький,
 * круглый, в белой толстовке с пояском (каюта у него белая — и сам он в белом), в парусиновых туфлях.
 */
export const ZAVKHOZ: DollLook = {
  id: 'zavkhoz-tirazh',
  h: 1.58,
  build: 1.12,
  belly: 1,
  skin: '#e8b898',
  pegTint: 0.3,
  face: { cheeks: 1, double: 0.8 },
  hair: { color: '#7a6048', style: 'thin' },
  outfit: { top: 'shirt', coat: '#ece8dc', belt: '#5a4430', buttons: '#c8c2b2', legs: '#d8d2c0', boots: '#e0d8c4', bootH: 0 },
}

/** «У запечатанного несгораемого шкафа прогуливался часовой»: красноармеец в гимнастёрке, с винтовкой (её даёт сцена). */
export const SENTRY: DollLook = {
  id: 'sentry-31',
  h: 1.76,
  build: 1.04,
  skin: '#d6aa88',
  hair: { color: '#5a4430', style: 'crop' },
  outfit: { top: 'shirt', coat: '#7a7a5a', belt: '#3a2a1c', buttons: '#5a5a40', legs: '#5a5a46', boots: '#1d1915', bootH: 0.34 },
  hat: { type: 'cap', color: '#6a6a4e', band: '#c8321f' },
}

// ───────────── пристань ─────────────

/**
 * «Грузчики вонзали железные когти в тюки хлопка»; «Над несгораемой кассой уже трудились крючники». Здоровяк
 * в выгоревшей рубахе навыпуск, подпоясан, в картузе; на спине — кожаная подушка (её даёт сцена).
 */
export const KRYUCHNIK: DollLook = {
  id: 'kryuchnik',
  h: 1.8,
  build: 1.18,
  skin: '#c89070',
  pegTint: 0.34,
  hair: { color: '#5a4028', style: 'bowl' },
  beard: { color: '#5a4028', style: 'full', size: 0.75 },
  outfit: { top: 'shirt', coat: '#9a8e74', kosovorotka: true, belt: '#3a2a1c', legs: '#4a4238', boots: '#2a2018', bootH: 0.3 },
  hat: { type: 'cap', color: '#3a342c', band: '#2a2420' },
}
/** Второй крючник — помоложе, безбородый. */
export const KRYUCHNIK_2: DollLook = {
  ...KRYUCHNIK,
  id: 'kryuchnik-2',
  h: 1.76,
  beard: undefined,
  stache: { color: '#3a2a1c', style: 'brush', size: 0.9 },
  outfit: { ...KRYUCHNIK.outfit, coat: '#6e7a84' },
  hat: { type: 'kepka', color: '#4a4640' },
}

// ───────────── пароход ─────────────

/** «…то к капитану, стоявшему на мостике»: тёмный китель, белый чехол на фуражке, седая бородка. */
export const CAPTAIN: DollLook = {
  id: 'captain-skr',
  h: 1.77,
  build: 1.06,
  belly: 0.4,
  skin: '#d4a684',
  face: { age: 0.7 },
  hair: { color: '#c8c4bc', style: 'crop' },
  beard: { color: '#d0ccc4', style: 'full', size: 0.8 },
  stache: { color: '#d0ccc4', style: 'walrus', size: 0.9 },
  outfit: { top: 'jacket', coat: '#1e2230', shirt: '#ece8de', buttons: '#c9a24a', legs: '#1e2230', boots: '#141210', bootH: 0 },
  hat: { type: 'cap', color: '#f2eee4', band: '#1a1c24' },
}

/**
 * У сходен: «При входе его задержали: — Пропуск!» — вахтенный матрос в белой парусиновой рубахе и чёрной фуражке.
 * Он же стоит у лебёдки («Лязг лебедки губил все остальные звуки»).
 */
export const VAKHTA: DollLook = {
  id: 'vakhta',
  h: 1.75,
  build: 1.08,
  skin: '#d0a07c',
  hair: { color: '#3a2a1e', style: 'crop' },
  stache: { color: '#2a1e16', style: 'brush', size: 0.9 },
  outfit: { top: 'shirt', coat: '#dfe2e6', buttons: '#1e2230', belt: '#1e1a17', legs: '#1e2230', boots: '#141210', bootH: 0 },
  hat: { type: 'cap', color: '#1a1c24', band: '#1a1c24' },
}

/**
 * Духовой оркестр тиража: «По дебаркадеру прошли музыканты, опоясанные медными трубами»; в гл. XXXIII — «здоровяки
 * с медными трубами». Оркестранты в одинаковых тёмных куртках со шнурами и в фуражках.
 */
export const MUSICIAN: DollLook = {
  id: 'musician-skr',
  h: 1.8,
  build: 1.14,
  belly: 0.3,
  skin: '#d8a888',
  hair: { color: '#3a2c22', style: 'crop' },
  stache: { color: '#2a2018', style: 'walrus', size: 1.0 },
  outfit: { top: 'jacket', coat: '#2c3038', shirt: '#2c3038', buttons: '#c9a24a', belt: '#c9a24a', legs: '#2c3038', boots: '#141210', bootH: 0.32 },
  hat: { type: 'cap', color: '#2c3038', band: '#c8321f' },
}
/** Второй оркестрант — рыжеусый, помоложе. */
export const MUSICIAN_2: DollLook = { ...MUSICIAN, id: 'musician-skr-2', h: 1.74, build: 1.06, stache: { color: '#8a5a32', style: 'brush', size: 1.0 } }

/**
 * Кинооператор: «пронес свой аппарат высоко над головами толпы и еще на ходу требовал отвода четырехместной каюты для
 * устройства в ней лаборатории»; в гл. XXXII — оператор Полкан, «крысиными глазками», «иноходью». Кожаная куртка,
 * бриджи, гетры, кепка козырьком назад.
 */
export const KINO: DollLook = {
  id: 'kino-polkan',
  h: 1.68,
  thin: 0.6,
  skin: '#dcb494',
  face: { long: 1.08, nose: { len: 1.2 } },
  hair: { color: '#4a3a2a', style: 'crop' },
  outfit: { top: 'jacket', coat: '#3a2e26', shirt: '#cfc6b4', buttons: '#1e1a17', legs: '#6a6250', boots: '#2a2018', bootH: 0.36 },
  hat: { type: 'kepka', color: '#5a5650' },
}

// ───────────── театр Колумба ─────────────

/**
 * Автор спектакля и главный режиссёр Ник. Сестрин, Николай Константинович: роман не описывает его внешность —
 * левый режиссёр двадцатых годов: длинные волосы, роговые очки (пенсне в чёрной оправе), бархатная толстовка
 * с бантом, кепка.
 */
export const SESTRIN: DollLook = {
  id: 'sestrin',
  h: 1.78,
  thin: 0.5,
  skin: '#e2c0a2',
  face: { long: 1.1 },
  hair: { color: '#2e2620', style: 'long' },
  pince: '#1c1a18',
  outfit: { top: 'shirt', coat: '#4a3a52', shirt: '#4a3a52', tie: '#1a1618', belt: '#1a1618', legs: '#2e2c30', boots: '#141214', bootH: 0 },
  hat: { type: 'kepka', color: '#3a3438' },
}
/** В каюте — без кепки. */
export const SESTRIN_IN: DollLook = { ...SESTRIN, id: 'sestrin-in', hat: undefined }

/** Сережа, помощник режиссёра: «— Что вы, Николай Константинович! Артисты к ритму привыкли». Молодой, в толстовке. */
export const SERYOZHA: DollLook = {
  id: 'seryozha',
  h: 1.73,
  thin: 0.55,
  skin: '#e6c4a4',
  face: { age: 0 },
  hair: { color: '#9a7448', style: 'curls' },
  outfit: { top: 'shirt', coat: '#8a9a8e', belt: '#2a2420', legs: '#3c3c40', boots: '#2a2018', bootH: 0 },
}

/**
 * Густа, жена режиссёра, «которая никакого отношения к нашему коллективу не имеет»: дама в шёлковом платье, с меховой
 * горжеткой, в шляпке-колоколе.
 */
export const GUSTA: DollLook = {
  id: 'gusta',
  h: 1.66,
  female: true,
  build: 1.02,
  belly: 0.3,
  skin: '#f0cfb4',
  pegTint: 0.22,
  hair: { color: '#b8783a', style: 'crop' },
  outfit: { top: 'dress', coat: '#7a4a5a', legs: '#7a4a5a', fur: '#c8b494', boots: '#2a2018', bootH: 0 },
  hat: { type: 'cloche', color: '#2a2024', band: '#c8321f' },
}
export const GUSTA_IN: DollLook = { ...GUSTA, id: 'gusta-in', hat: undefined }

/**
 * Агафья Тихоновна, «она же Мура»: «молоденькая девушка с ногами твердыми и блестящими, как кегли» (гл. XXX);
 * «постукивая ножками, бегала из своей каюты на корму, смотрела в воду». Короткое светлое платьице, стриженая.
 */
export const MURA: DollLook = {
  id: 'mura',
  h: 1.58,
  female: true,
  thin: 0.35,
  skin: '#f2d2b8',
  pegTint: 0.2,
  face: { age: 0 },
  hair: { color: '#3a2618', style: 'bowl' },
  outfit: { top: 'dress', coat: '#efe2c8', legs: '#efe2c8', boots: '#d8c8a8', bootH: 0 },
}

/**
 * Виртуоз-балалаечник: «плелся за Мурочкой и, не находя собственных слов для выражения любви, бормотал слова
 * романса». Эстрадный щёголь: шёлковая косоворотка с вышивкой, пояс с кистями, сапоги гармошкой, напомаженный чуб.
 */
export const BALALAECHNIK: DollLook = {
  id: 'balalaechnik',
  h: 1.76,
  thin: 0.45,
  skin: '#e2bc9a',
  hair: { color: '#6a4424', style: 'curls' },
  stache: { color: '#5a3a20', style: 'brush', size: 0.7 },
  outfit: { top: 'shirt', coat: '#efe9dc', kosovorotka: true, shirt: '#c8321f', sash: '#c8321f', legs: '#2a2a32', boots: '#141210', bootH: 0.36 },
}

/**
 * Симбиевич-Синдиевич, «вещественное оформление»: «Вымочив в пиве усы» (гл. XXX); «простирал руки то к кремлевским
 * высотам, то к капитану»; «уцепившись за поручни, созерцал небесную бездну». Художник-конструктивист: длинные усы,
 * чёрная блуза с бантом, широкополая шляпа.
 */
export const SIMBIEVICH: DollLook = {
  id: 'simbievich',
  h: 1.8,
  thin: 0.65,
  skin: '#dcb898',
  face: { long: 1.14, nose: { len: 1.25, width: 0.9 } },
  hair: { color: '#3a2e26', style: 'long' },
  stache: { color: '#2e241c', style: 'long', size: 1.05 },
  outfit: { top: 'shirt', coat: '#1e1c20', shirt: '#1e1c20', tie: '#c8321f', belt: '#1e1c20', legs: '#4a4844', boots: '#141210', bootH: 0 },
  hat: { type: 'felt', color: '#2a2622', band: '#1a1816' },
}
/** Ночью у поручней — шляпа в каюте. */
export const SIMBIEVICH_BARE: DollLook = { ...SIMBIEVICH, id: 'simbievich-bare', hat: undefined }

/** «Инструктор акробатики Жоржетта Тираспольских гимнастическим шагом взбежала по сходням»: спортивная фуфайка, берет. */
export const GEORGETTE: DollLook = {
  id: 'georgette',
  h: 1.64,
  female: true,
  thin: 0.6,
  skin: '#e8c0a0',
  pegTint: 0.24,
  hair: { color: '#1e1814', style: 'crop' },
  outfit: { top: 'dress', coat: '#e8e4dc', legs: '#2a2c34', belt: '#c8321f', boots: '#f0ece0', bootH: 0 },
  hat: { type: 'kepka', color: '#c8321f' },
}

/** «В облаке пыли катился к пароходу толстенький Платон Плащук» — художник по свету, круглый, в парусиновом костюме. */
export const PLASHCHUK: DollLook = {
  id: 'plashchuk',
  h: 1.56,
  build: 1.16,
  belly: 1,
  skin: '#eab89a',
  face: { cheeks: 1, double: 0.9 },
  hair: { color: '#c89a62', style: 'thin' },
  outfit: { top: 'jacket', coat: '#d8d0bc', shirt: '#efe8d8', tie: '#4a5a7a', legs: '#d8d0bc', boots: '#6a4a30', bootH: 0 },
  hat: { type: 'panama', color: '#ece4cc', band: '#5a4a3a' },
}

/** «Заведующий музыкальным сопровождением X. Иванов извлекал из инструмента самые лирические ноты»: фрак, пышная шевелюра. */
export const IVANOV: DollLook = {
  id: 'x-ivanov',
  h: 1.7,
  thin: 0.5,
  skin: '#e0bc9c',
  face: { age: 0.5 },
  hair: { color: '#8a8480', style: 'long' },
  outfit: { top: 'jacket', coat: '#1a1a1e', shirt: '#f2eee4', tie: '#121214', legs: '#1a1a1e', boots: '#121214', bootH: 0 },
}

// ───────────── местком ─────────────

/**
 * «…председатель месткома, человек вполне положительный, открывши рот для произнесения речи об условиях труда
 * в необычной обстановке, неожиданно для всех и для самого себя запел». Плотный, усатый, в толстовке с ремнём.
 */
export const MESTKOM: DollLook = {
  id: 'mestkom',
  h: 1.74,
  build: 1.1,
  belly: 0.55,
  skin: '#dcaa88',
  face: { age: 0.5, jaw: 1.1 },
  hair: { color: '#4a3a2a', style: 'crop' },
  stache: { color: '#3a2a1e', style: 'walrus', size: 1.1 },
  outfit: { top: 'shirt', coat: '#5e6a72', belt: '#1e1a17', buttons: '#2a2e32', legs: '#33343a', boots: '#1d1915', bootH: 0.3 },
}
/** «А остальные суровые участники заседания пророкотали припев»: счетовод в жилетке и курьер в косоворотке. */
export const MESTKOMETS: DollLook[] = [
  {
    id: 'mestkomets-1',
    h: 1.7,
    thin: 0.5,
    skin: '#dcb898',
    face: { age: 0.7 },
    hair: { color: '#9a948a', style: 'thin' },
    pince: '#8a8a86',
    outfit: { top: 'shirt', coat: '#e6e0d2', vest: '#4a4642', legs: '#3a3836', boots: '#1d1915', bootH: 0 },
  },
  {
    id: 'mestkomets-2',
    h: 1.75,
    build: 1.05,
    skin: '#d4a482',
    hair: { color: '#6a4a2e', style: 'bowl' },
    outfit: { top: 'shirt', coat: '#9aa6b0', kosovorotka: true, belt: '#2a2018', legs: '#3a3a40', boots: '#1d1915', bootH: 0.3 },
    hat: { type: 'kepka', color: '#4a4640' },
  },
]
