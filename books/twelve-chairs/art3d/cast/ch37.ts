// Куклы главы XXXVII «Зеленый Мыс». Главный герой главы — отец Федор (в art3d/cast.ts: в штатском FYODOR_COAT,
// в синей косоворотке FYODOR_SHIRT); здесь — его перемены по тексту главы: оборванец с лохматой бородкой,
// вымокший на пляже. Новые лица: инженер Брунс и Мусик, возница-аджарец в башлыке, фотограф на шоссе,
// батумская массовка — телеграфистка, торговцы турецкого базара, носильщики, пассажиры последнего автобуса.
// Сцены: dacha (дача Брунса на Зеленом Мысу), shore (приморское шоссе и пляж у Махинджаури), batum (Батум).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { FYODOR_SHIRT } from '../cast'

// ───────────── дача на Зеленом Мысу ─────────────

/**
 * Инженер Андрей Михайлович Брунс: «бритый затылок инженера», «белую его рубашку», «мух с лысины инженера»,
 * «Розы… падали к его сандалиям», «толстые, наливные губы», «неожиданным басом»; «обжора» — пухлый, с брюшком.
 * Лысая голова-шар чуть розовее дерева (сцена ещё и наливает её краской: «покраснел», «багровея»).
 */
export const BRUNS: DollLook = {
  id: 'bruns',
  h: 1.73,
  build: 1.08,
  belly: 0.75,
  skin: '#eab49c',
  pegTint: 0.36,
  face: { cheeks: 0.8, double: 0.6, lips: '#c06a60' },
  outfit: { top: 'shirt', coat: '#f5f2ea', shirt: '#f5f2ea', buttons: '#d6d0c2', legs: '#e6e0d0', boots: '#a07a52', bootH: 0 },
}

/**
 * Мусик, жена инженера: роман её не описывает — «тонко разбиравшаяся в интонациях мужа», «взяла деловой тон»,
 * «у тебя легкие не в порядке». Дачное платье, короткая стрижка двадцатых годов, лёгкая шаль на плечах.
 */
export const MUSIK: DollLook = {
  id: 'musik',
  h: 1.62,
  female: true,
  thin: 0.4,
  skin: '#eecaae',
  pegTint: 0.24,
  hair: { color: '#4e3424', style: 'bowl' },
  outfit: { top: 'dress', coat: '#8e9cb6', legs: '#8e9cb6', boots: '#b8a68c', bootH: 0, shawl: '#ece2cc' },
}

/**
 * Отец Федор: «человек в рваной синей косоворотке, опоясанной потертым витым шнурком с густыми кистями, и в затертых
 * полосатых брюках. На добром лице незнакомца топорщилась лохматая бородка. В руках он держал пиджак».
 * Косоворотка выгорела, бородка отросла клочьями; прорехи, кисти шнурка и пиджак в руках — в сцене.
 */
export const FYODOR_RAGGED: DollLook = {
  ...FYODOR_SHIRT,
  id: 'fyodor-ragged',
  beard: { color: '#6b5034', style: 'wild', size: 1.32 },
  stache: { color: '#6b5034', style: 'brush', size: 1.15 },
  outfit: { top: 'shirt', coat: '#46638c', kosovorotka: true, belt: '#4a3e30', buttons: '#2c3a50', legs: '#5c5850', stripes: true, boots: '#2a2018', bootH: 0.22 },
}

/** «…вымокший, бросился на шоссе. Он брел по шоссе, согнувшись и прижимая к груди мокрый кулак»: всё потемнело от воды. */
export const FYODOR_WET: DollLook = {
  ...FYODOR_RAGGED,
  id: 'fyodor-wet',
  outfit: { ...FYODOR_RAGGED.outfit, coat: '#2e4262', legs: '#3c3a36', boots: '#1a140e' },
}

// ───────────── фургон ─────────────

/**
 * «…велел вознице-аджарцу в башлыке подождать»; «Равнодушный аджарец получил свою пятерку, хлестнул по лошадям и уехал».
 * Башлык обмотан вокруг головы и шеи, концы — за спиной (их вешает сцена); короткая куртка, кушак, мягкие сапоги.
 */
export const ADZHAR: DollLook = {
  id: 'adzhar',
  h: 1.72,
  thin: 0.45,
  skin: '#c48c6c',
  pegTint: 0.3,
  stache: { color: '#1c1612', style: 'walrus', size: 1.15 },
  outfit: { top: 'jacket', coat: '#33302c', shirt: '#55493e', buttons: '#1c1a18', sash: '#6e5236', legs: '#2c2925', boots: '#191512', bootH: 0.34 },
  hat: { type: 'kerchief', color: '#a08a66' },
}

// ───────────── шоссе ─────────────

/** «…мимо фотографа, лишенного в этот хмурый денек обычной своей клиентуры»: курортный фотограф в канотье. */
export const PHOTOGRAPHER: DollLook = {
  id: 'photographer',
  h: 1.68,
  thin: 0.3,
  skin: '#d8aa8a',
  hair: { color: '#2a2018', style: 'crop' },
  stache: { color: '#2a2018', style: 'brush', size: 0.9 },
  outfit: { top: 'jacket', coat: '#b4aa94', shirt: '#ece6d8', tie: '#3a2a24', legs: '#4a463e', boots: '#2a2018', bootH: 0 },
  hat: { type: 'boater', color: '#dcc890', band: '#1c1915' },
}

/** Шофёр последнего автобуса: кожаная тужурка, кепка, очки-консервы (очки — в сцене). */
export const CHAUFFEUR: DollLook = {
  id: 'chauffeur37',
  h: 1.74,
  build: 1.04,
  skin: '#d0a080',
  stache: { color: '#2a2018', style: 'brush', size: 1.0 },
  outfit: { top: 'jacket', coat: '#2a2420', shirt: '#4a4440', buttons: '#9a948a', legs: '#2a2622', boots: '#14110e', bootH: 0.3 },
  hat: { type: 'kepka', color: '#3a342e' },
}

/** Пассажиры последнего автобуса: курортник в панаме, дама в косынке, аджарец в феске. */
export const BUS_FOLK: DollLook[] = [
  {
    id: 'bus37-kurort',
    h: 1.74,
    thin: 0.3,
    skin: '#dcae8e',
    hair: { color: '#5a4430', style: 'crop' },
    outfit: { top: 'shirt', coat: '#ece6d6', shirt: '#ece6d6', buttons: '#c0b8a6', legs: '#ddd6c2', boots: '#7a5a40', bootH: 0 },
    hat: { type: 'panama', color: '#ebe2c8', band: '#3a342c' },
  },
  {
    id: 'bus37-lady',
    h: 1.6,
    female: true,
    thin: 0.3,
    skin: '#ecc6a6',
    hair: { color: '#3e2c20', style: 'bun' },
    outfit: { top: 'dress', coat: '#7e8c9c', legs: '#7e8c9c', boots: '#2a2420', bootH: 0 },
    hat: { type: 'kerchief', color: '#e6dcc8' },
  },
  {
    id: 'bus37-fez',
    h: 1.7,
    build: 1.02,
    skin: '#c08a6a',
    pegTint: 0.3,
    stache: { color: '#1a1410', style: 'walrus', size: 1.0 },
    outfit: { top: 'jacket', coat: '#4a4038', shirt: '#d8d0bc', legs: '#3a342c', boots: '#1a1612', bootH: 0.2 },
    hat: { type: 'skufia', color: '#b82a1e' },
  },
]

// ───────────── Батум ─────────────

/** Телеграфистка в окошке почты: тёмная блузка, белый воротничок, стрижка. */
export const TELEGRAPHIST: DollLook = {
  id: 'telegraphist',
  h: 1.6,
  female: true,
  thin: 0.35,
  skin: '#eac4a4',
  hair: { color: '#2e2018', style: 'bowl' },
  outfit: { top: 'dress', coat: '#3e4652', legs: '#3e4652', boots: '#1e1a18', bootH: 0, shawl: '#e8e2d4' },
}

/**
 * Турецкий базар: «на котором ему идеальным шепотом советовали купить пудру Коти, шелковые чулки и необандероленный
 * сухумский табак». Торговцы-контрабандисты — в красных фесках, в башлыке, в каракулевой шапке.
 */
export const TRADERS: DollLook[] = [
  {
    id: 'trader-fez',
    h: 1.7,
    build: 1.05,
    belly: 0.4,
    skin: '#c48e6c',
    pegTint: 0.3,
    stache: { color: '#1a1410', style: 'walrus', size: 1.2 },
    outfit: { top: 'jacket', coat: '#5a4636', vest: '#2e2a26', shirt: '#e2d8c2', sash: '#8a3a26', legs: '#3a322a', boots: '#1a1612', bootH: 0 },
    hat: { type: 'skufia', color: '#c02c1e' },
  },
  {
    id: 'trader-bash',
    h: 1.74,
    thin: 0.5,
    skin: '#b88466',
    pegTint: 0.3,
    beard: { color: '#2a2018', style: 'wild', size: 0.9 },
    outfit: { top: 'jacket', coat: '#3c3832', shirt: '#cfc6b0', legs: '#2c2822', boots: '#191512', bootH: 0.3 },
    hat: { type: 'kerchief', color: '#7a6a50' },
  },
  {
    id: 'trader-papakha',
    h: 1.68,
    build: 0.98,
    skin: '#c89676',
    pegTint: 0.28,
    stache: { color: '#3a2c20', style: 'brush', size: 1.1 },
    outfit: { top: 'coat', coat: '#4a4a42', len: 0.3, legs: '#3a3a34', boots: '#1a1714', bootH: 0.3 },
    hat: { type: 'papakha', color: '#2e2a26' },
  },
]

/** Носильщики батумского вокзала: белые фартуки, бляхи (их вешает сцена), картузы и фески. */
export const PORTERS37: DollLook[] = [
  {
    id: 'porter37-a',
    h: 1.78,
    build: 1.12,
    belly: 0.2,
    skin: '#c89474',
    pegTint: 0.28,
    stache: { color: '#2a2018', style: 'walrus', size: 1.1 },
    outfit: { top: 'shirt', coat: '#5e5244', shirt: '#5e5244', apron: '#efeae0', belt: '#2a2018', legs: '#3a332b', boots: '#1d1915', bootH: 0.3 },
    hat: { type: 'cap', color: '#2b2521', band: '#8a2a1e' },
  },
  {
    id: 'porter37-b',
    h: 1.74,
    build: 1.08,
    skin: '#bc8a6c',
    pegTint: 0.3,
    beard: { color: '#3a2c20', style: 'full', size: 0.9 },
    outfit: { top: 'shirt', coat: '#6a6050', shirt: '#6a6050', apron: '#ece6da', belt: '#2a2018', legs: '#3a342c', boots: '#1d1915', bootH: 0.3 },
    hat: { type: 'skufia', color: '#b02a1e' },
  },
  {
    id: 'porter37-c',
    h: 1.8,
    build: 1.15,
    belly: 0.3,
    skin: '#c4906e',
    pegTint: 0.28,
    stache: { color: '#1e1814', style: 'brush', size: 1.2 },
    outfit: { top: 'shirt', coat: '#4e4a42', shirt: '#4e4a42', apron: '#f0ebe0', belt: '#2a2018', legs: '#33302a', boots: '#1d1915', bootH: 0.3 },
    hat: { type: 'cap', color: '#3a342c', band: '#1a1612' },
  },
]

/** Батумская улица: прохожие под штормовым небом — моряк в бушлате, торговка в платке. */
export const BATUM_FOLK: DollLook[] = [
  {
    id: 'batum-sailor',
    h: 1.76,
    build: 1.06,
    skin: '#d2a282',
    hair: { color: '#3a2c20', style: 'crop' },
    outfit: { top: 'coat', coat: '#1e2430', len: 0.22, buttons: '#c8a850', legs: '#1e2430', boots: '#121010', bootH: 0 },
    hat: { type: 'cap', color: '#1e2430', band: '#14161c' },
  },
  {
    id: 'batum-woman',
    h: 1.58,
    female: true,
    belly: 0.3,
    skin: '#d8aa8a',
    hair: { color: '#2a1e16', style: 'bun' },
    outfit: { top: 'dress', coat: '#3a3430', legs: '#3a3430', boots: '#1a1614', bootH: 0, apron: '#9a8a70' },
    hat: { type: 'kerchief', color: '#2a2622' },
  },
]
