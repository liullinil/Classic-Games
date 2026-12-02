// Куклы главы XXXII «Нечистая пара». Главные внешности — в art3d/cast.ts: Остап — весь день босиком («обжигая босые
// ступни о верхнюю палубу», «пришлепывая босыми пятками») — OSTAP_BAREFOOT (остальное — как OSTAP_DANDY: зелёный
// костюм, голубой жилет, кремовая кепка, шарф румынского оттенка); Ипполит Матвеевич — с «серебряным газончиком»
// и «отросшими слегка усами» (названы в гл. XXXIII, чья первая ночь — та же, что здесь последняя) — IPPOLIT_REGROWN; отец Федор в Баку — в синей косоворотке
// и «английском кепи» (гл. XXVII), пальто и пиджак брата-булочника — на руках: FYODOR_KEPI, в номере без кепи —
// FYODOR_SHIRT. Команда «Скрябина» и театр Колумба — из cast/ch31.ts (завхоз, капитан, вахтенный, оркестр, оператор
// Полкан — KINO, звуковое оформление, Мура, балалаечник, Жоржетта, Симбиевич, члены комиссии, машинистки).
// Здесь — новые: председатель тиражной комиссии, служащие плавучей канцелярии, пристанские, барминцы (крупные
// планы; дальний народ — копиями, parts/folk.ts), колумбовцы в водевиле, бакинцы из письма отца Федора.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { OSTAP_DANDY } from '../cast'

export { FYODOR_KEPI, FYODOR_SHIRT, IPPOLIT_REGROWN, OSTAP_DANDY } from '../cast'

/** «Великий комбинатор, обжигая босые ступни о верхнюю палубу…» — без штиблет и носков. */
export const OSTAP_BAREFOOT: DollLook = { ...OSTAP_DANDY, id: 'ostap-barefoot', outfit: { ...OSTAP_DANDY.outfit, boots: '#d9ad8c', bootH: 0 } }

// ───────────── плавучий тираж ─────────────

/**
 * Председатель тиражной комиссии: «поставил его к белой стенке, сунул в его руку книгу»; «увел стеснявшегося
 * председателя на корму и снял его на фоне заката». Немолодой, сутуловатый, в толстовке и белой летней фуражке,
 * бородка клинышком, очки-пенсне.
 */
export const PREDKOM: DollLook = {
  id: 'predkom',
  h: 1.73,
  thin: 0.45,
  skin: '#dcb494',
  face: { age: 0.65, long: 1.06 },
  hair: { color: '#8a8278', style: 'thin' },
  beard: { color: '#8a8278', style: 'wild', size: 0.55 },
  stache: { color: '#8a8278', style: 'brush', size: 0.8 },
  pince: '#2a2622',
  outfit: { top: 'shirt', coat: '#c8c2b0', belt: '#3a2e24', buttons: '#8a8270', legs: '#4a4844', boots: '#1d1915', bootH: 0 },
  hat: { type: 'cap', color: '#ece8dc', band: '#3a3630' },
}

/** «Тот, кто на суше опаздывал на службу, опаздывал и здесь»: помятый конторщик с портфелем, ворот нараспашку. */
export const LATECOMER: DollLook = {
  id: 'latecomer',
  h: 1.71,
  thin: 0.3,
  skin: '#e0bc9c',
  face: { age: 0.3 },
  hair: { color: '#5a4632', style: 'crop' },
  outfit: { top: 'jacket', coat: '#5a5a62', shirt: '#e8e2d4', legs: '#3e3e44', boots: '#1d1915', bootH: 0 },
}

/** «Уборщицы разносили чай, бегали с бумажками из регистратуры в личный стол»: платок, тёмная юбка, фартук. */
export const UBORKA: DollLook = {
  id: 'uborka',
  h: 1.58,
  female: true,
  belly: 0.35,
  skin: '#dcb090',
  pegTint: 0.22,
  face: { age: 0.6 },
  hair: { color: '#5a4430', style: 'bun' },
  outfit: { top: 'dress', coat: '#4a4a52', apron: '#e8e2d2', legs: '#4a4a52', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#d8d2c2' },
}

// ───────────── пристань ─────────────

/** «На этой леске пристанские потащили к себе толстый конец причального каната»: матрос пристани в тельняшке, кепке. */
export const PRISTAN: DollLook = {
  id: 'pristan',
  h: 1.76,
  build: 1.12,
  skin: '#c89070',
  pegTint: 0.32,
  hair: { color: '#5a4028', style: 'crop' },
  stache: { color: '#4a3020', style: 'brush', size: 0.9 },
  outfit: { top: 'shirt', coat: '#dcdcd4', belt: '#2a2018', legs: '#2e3038', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'kepka', color: '#3a3836' },
}

// ───────────── барминцы (крупные планы) ─────────────

/** «Парни топали босыми ногами с такой силой, будто хотели расколоть нашу планету»: рубаха навыпуск, босиком. */
export const PAREN: DollLook = {
  id: 'barmino-paren',
  h: 1.76,
  build: 1.06,
  skin: '#d4a080',
  pegTint: 0.3,
  hair: { color: '#9a7448', style: 'bowl' },
  outfit: { top: 'shirt', coat: '#b8402e', kosovorotka: true, shirt: '#d8c8a8', belt: '#2a2018', legs: '#3a3a42', boots: '#d4a080', bootH: 0 },
}
export const PAREN_2: DollLook = { ...PAREN, id: 'barmino-paren-2', h: 1.72, hair: { color: '#4a3424', style: 'crop' }, outfit: { ...PAREN.outfit, coat: '#9ab0c4', shirt: '#9ab0c4', belt: '#2a2018', legs: '#2e2c2a' } }
/** «Девушки плыли»; «табунчик девушек в сарафанах» Жоржетты. Сарафан до пят, рубаха, платок. */
export const SARAFAN: DollLook = {
  id: 'sarafan-a',
  h: 1.6,
  female: true,
  thin: 0.3,
  skin: '#eec8a8',
  pegTint: 0.24,
  hair: { color: '#8a6038', style: 'bun' },
  outfit: { top: 'dress', coat: '#b8402e', shirt: '#f2ece0', legs: '#b8402e', boots: '#3a2a1c', bootH: 0 },
  hat: { type: 'kerchief', color: '#e8d8a8' },
}
export const SARAFAN_2: DollLook = { ...SARAFAN, id: 'sarafan-b', h: 1.58, outfit: { ...SARAFAN.outfit, coat: '#3e5a8a', legs: '#3e5a8a' }, hat: { type: 'kerchief', color: '#c8321f' } }

// ───────────── водевиль о Вавиле ─────────────

/**
 * «…легкий водевиль с пением и танцами, содержание которого сводилось к тому, как Вавила выиграл пятьдесят тысяч
 * рублей и что из этого вышло». Колумбовец в роли Вавилы: мужик в красной рубахе, кушак, приклеенная борода, лапти.
 */
export const VAVILA: DollLook = {
  id: 'vavila',
  h: 1.74,
  build: 1.08,
  skin: '#e0b898',
  hair: { color: '#b8884a', style: 'bowl' },
  beard: { color: '#c89a58', style: 'full', size: 1.1 },
  outfit: { top: 'shirt', coat: '#c8321f', kosovorotka: true, sash: '#2a3a5a', legs: '#d8d0bc', tied: true, boots: '#c8b080', bootH: 0.18 },
  hat: { type: 'cap', color: '#3a3430', band: '#2a2420' },
}
/** Его партнёр — «сберкассовый» франт: визитка, канотье. */
export const VAVILA_FRANT: DollLook = {
  id: 'vavila-frant',
  h: 1.78,
  thin: 0.5,
  skin: '#e4c2a2',
  hair: { color: '#2a2420', style: 'crop' },
  stache: { color: '#2a2420', style: 'tufts', size: 0.9 },
  outfit: { top: 'jacket', coat: '#2a2a32', vest: '#d8d0bc', shirt: '#f2eee4', tie: '#c8321f', legs: '#8a8478', stripes: true, boots: '#141210', bootH: 0 },
  hat: { type: 'boater', color: '#e2cf96', band: '#1c1915' },
}

// ───────────── Баку (письмо отца Федора) ─────────────

/** «А особенно много здесь армяшек и персиян»: торговец-перс — высокая войлочная шапка, долгий кафтан, борода хной. */
export const PERS: DollLook = {
  id: 'baku-pers',
  h: 1.74,
  thin: 0.35,
  skin: '#c89874',
  pegTint: 0.34,
  face: { long: 1.08, age: 0.5 },
  hair: { color: '#2a2018', style: 'crop' },
  beard: { color: '#a8481e', style: 'spade', size: 1.0 },
  stache: { color: '#a8481e', style: 'walrus', size: 0.9 },
  outfit: { top: 'poddevka', coat: '#3a3448', len: 0.85, sash: '#c8a040', legs: '#3a3448', boots: '#3a2a1c', bootH: 0 },
  hat: { type: 'papakha', color: '#1c1a18' },
}
/** Лавочник-армянин: чёрные усы, жилет поверх рубахи, картуз. */
export const ARMYANIN: DollLook = {
  id: 'baku-armyanin',
  h: 1.68,
  build: 1.08,
  belly: 0.6,
  skin: '#d0a07c',
  pegTint: 0.3,
  face: { age: 0.45, nose: { len: 1.3, width: 1.05 } },
  hair: { color: '#1a1614', style: 'crop' },
  stache: { color: '#1a1614', style: 'walrus', size: 1.15 },
  outfit: { top: 'shirt', coat: '#efe8d8', vest: '#2a2a2e', belt: '#2a2018', legs: '#3a3632', boots: '#1d1915', bootH: 0 },
  hat: { type: 'cap', color: '#2a2622', band: '#1a1816' },
}
/** Погонщик верблюда: войлочная шапочка, рубаха навыпуск с кушаком, шаровары. */
export const POGONSHCHIK: DollLook = {
  id: 'baku-pogon',
  h: 1.7,
  thin: 0.5,
  skin: '#b88a64',
  pegTint: 0.36,
  hair: { color: '#1a1614', style: 'crop' },
  beard: { color: '#2a2420', style: 'wild', size: 0.8 },
  outfit: { top: 'shirt', coat: '#c8b890', sash: '#8a3a2a', legs: '#5a5446', tied: true, boots: '#5a4430', bootH: 0 },
  hat: { type: 'felt', color: '#e8e0cc', band: '#c8b890' },
}
/** Женщина в чадре — «мусульманское покрывало» с головы до пят. */
export const CHADRA: DollLook = {
  id: 'baku-chadra',
  h: 1.6,
  female: true,
  thin: 0.2,
  skin: '#d8b090',
  pegTint: 0.1,
  outfit: { top: 'dress', coat: '#1e1c22', legs: '#1e1c22', shawl: '#1e1c22', boots: '#1a1816', bootH: 0 },
  hat: { type: 'kerchief', color: '#1e1c22' },
}
/** «А пиджак ловили всем обществом»: амбал-носильщик в тюбетейке с кожаной подушкой на спине. */
export const AMBAL: DollLook = {
  id: 'baku-ambal',
  h: 1.78,
  build: 1.2,
  skin: '#b88660',
  pegTint: 0.38,
  hair: { color: '#1a1614', style: 'crop' },
  stache: { color: '#1a1614', style: 'brush', size: 1.0 },
  outfit: { top: 'shirt', coat: '#8a7a5e', belt: '#3a2a1c', legs: '#4a4238', tied: true, boots: '#3a2a1c', bootH: 0 },
  hat: { type: 'skufia', color: '#6a2a24' },
}
/** Лодочник с багром — в фуражке и тельняшке. */
export const LODOCHNIK: DollLook = {
  id: 'baku-lodochnik',
  h: 1.74,
  thin: 0.2,
  skin: '#c08c68',
  pegTint: 0.34,
  hair: { color: '#2a2018', style: 'crop' },
  stache: { color: '#2a2018', style: 'walrus', size: 0.95 },
  outfit: { top: 'shirt', coat: '#d8dadc', belt: '#2a2018', legs: '#2e3446', boots: '#2a2018', bootH: 0 },
  hat: { type: 'cap', color: '#1e2230', band: '#1a1c24' },
}
/** Бакинский мальчишка — бритоголовый, в длинной рубахе. */
export const MALCHISHKA: DollLook = {
  id: 'baku-malchishka',
  h: 1.22,
  thin: 0.5,
  skin: '#c49270',
  pegTint: 0.36,
  face: { age: 0 },
  outfit: { top: 'shirt', coat: '#e8e0cc', belt: '#8a3a2a', legs: '#5a5446', boots: '#b88a64', bootH: 0 },
  hat: { type: 'skufia', color: '#2a3a5a' },
}
