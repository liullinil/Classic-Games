// Второстепенные герои главы XXI «Экзекуция» — и их место в сценах auction (торг в пассаже на Петровке),
// petrovka (асфальтовый чан у входа в пассаж) и shvarts (весенний вечер на Сивцевом Вражке, донесения агентов).
// Главные — в art3d/cast.ts: Остап OSTAP_DANDY, Ипполит Матвеевич IPPOLIT_BALD_HAT, Коля KOLYA, незнакомец
// «в костюме лодзинских коричневых цветов» — IZNUR (в главе XXIII он назовётся Изнуренковым); публика,
// аукционист и служитель Василий — в art3d/cast/ch18.ts.
//
// Где роман даёт примету — она и есть кукла («девица с квитанцией», «толстый человек, с раскрытой волосатой
// грудью, в подтяжках»); где нет — одеты по эпохе и по роду занятий.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT } from '../cast'
import { BESPRIZ, BESPRIZ2 } from './ch16'
import { BESPRIZORNY_V } from './ch22'

// ───────────── аукцион ─────────────

/**
 * «К гражданину из первого ряда сейчас же понеслась девица с квитанцией для получения денег»; «К ним рысью
 * приближалась барышня»; «— Хорошо, — сказала барышня кротко, — я сейчас все устрою». Служащая аукциона:
 * стриженая, в тёмном платье с белым воротничком, нарукавники.
 */
export const BARYSHNYA21: DollLook = {
  id: 'barysh-auk',
  h: 1.6,
  female: true,
  thin: 0.5,
  skin: '#ecc8aa',
  face: { age: 0.1, lips: '#b0645a' },
  hair: { color: '#2e2018', style: 'crop' },
  outfit: { top: 'dress', coat: '#34323c', shirt: '#efe8da', legs: '#34323c', boots: '#1e1814', bootH: 0 },
}

/**
 * Гражданин из первого ряда — «любитель «Правосудия»»: «В первом ряду прямо послышалось сопенье. Как видно,
 * гражданину хотелось иметь «Правосудие» в полном составе»; «— Шесть! — четко сказал гражданин»; «Он уплатил и
 * поплелся в другую комнату получать свою бронзу». Тучный, в пенсне, в жилете.
 */
export const LYUBITEL: DollLook = {
  id: 'lyubitel',
  h: 1.7,
  build: 1.08,
  belly: 0.75,
  skin: '#dcac8c',
  face: { age: 0.6, cheeks: 0.7, double: 0.6, nose: { tip: 1.3, width: 1.1 } },
  hair: { color: '#8a8070', style: 'thin' },
  brows: '#6a6050',
  stache: { color: '#7a7060', style: 'brush', size: 1.0 },
  pince: '#c9a24a',
  outfit: { top: 'jacket', coat: '#4a463e', vest: '#3a362e', shirt: '#e8e2d0', tie: '#2a2420', legs: '#4a463e', boots: '#1d1915', bootH: 0 },
}

// ───────────── «Он катил в Эдем» ─────────────

/**
 * Грёза под стук молоточка: «На открытой площадке последнего вагона стоял Ипполит Матвеевич Воробьянинов в белых
 * брюках и курил сигару. Эдельвейсы тихо падали на его голову, снова украшенную блестящей алюминиевой сединой».
 * Седина и усы — прежние, старгородские; брюки — белые.
 */
export const IPP_EDEM: DollLook = {
  ...IPPOLIT,
  id: 'ipp-edem',
  hair: { color: '#d4d8dc', style: 'crop' },
  stache: { color: '#c8ccd0', style: 'walrus', size: 1.18 },
  stubble: undefined,
  outfit: { ...IPPOLIT.outfit, legs: '#f2eee4', stripes: false, tied: false, boots: '#e8e2d4' },
}

// ───────────── Петровка ─────────────

/**
 * Асфальтовые рабочие у чана: «направился к ближайшему асфальтовому чану» — чан с кипящей смолой; в фартуке,
 * чёрном от смолы, в картузе.
 */
export const ASFALTCHIK: DollLook = {
  id: 'asfalt',
  h: 1.76,
  build: 1.12,
  skin: '#c89474',
  face: { age: 0.45, cheeks: 0.2, nose: { tip: 1.2 } },
  hair: { color: '#3a2c20', style: 'crop' },
  stache: { color: '#3a2c20', style: 'walrus', size: 1.05 },
  outfit: { top: 'shirt', coat: '#5a5650', kosovorotka: true, apron: '#26221e', belt: '#1a1612', legs: '#2e2c28', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#2a2826', band: '#1a1816' },
}
export const ASFALTCHIK2: DollLook = {
  ...ASFALTCHIK,
  id: 'asfalt2',
  h: 1.7,
  build: 1.0,
  belly: 0.3,
  hair: { color: '#6a5236', style: 'bowl' },
  stache: undefined,
  beard: { color: '#6a5236', style: 'wild', size: 1.0 },
  outfit: { ...ASFALTCHIK.outfit, coat: '#6a6458' },
  hat: { type: 'kepka', color: '#3a3632' },
}

/**
 * «Несовершеннолетние агенты Остапа» — беспризорные от асфальтового чана. Вестник с Варсонофьевского переулка
 * («Очень шибко бежал… из головы выскочило»; в главе XXII он ведёт Остапа к дому) — BESPRIZORNY_V из главы XXII;
 * двое — те же, что сидели у чана в Охотном ряду (глава XVI). Ещё трое: «юный следопыт» и «проныра», что
 * проник в Дом народов, — в большой кепке и отцовском пиджаке; мальчишка, донёсший стул до Казарменного переулка, —
 * в рубахе, подпоясанной верёвкой; «последний гонец» — длинный, в обрезанной шинели.
 */
export const PRONYRA: DollLook = {
  id: 'besp-pronyra',
  h: 1.36,
  build: 0.94,
  thin: 0.55,
  skin: '#caa080',
  pegTint: 0.3,
  face: { age: 0 },
  hair: { color: '#9a6a3a', style: 'bowl' },
  outfit: { top: 'jacket', coat: '#4a4640', shirt: '#8a8070', legs: '#3a3630', boots: '#a87e60', bootH: 0 },
  hat: { type: 'kepka', color: '#5a5650' },
}
export const KAZARM: DollLook = {
  id: 'besp-kazarm',
  h: 1.26,
  build: 0.9,
  thin: 0.6,
  skin: '#c49a7c',
  pegTint: 0.3,
  face: { age: 0 },
  hair: { color: '#2e2218', style: 'bowl' },
  outfit: { top: 'shirt', coat: '#9a8a70', belt: '#7a6a4a', legs: '#3e3a34', boots: '#a07a5c', bootH: 0 },
}
export const GONETS: DollLook = {
  id: 'besp-gonets',
  h: 1.44,
  build: 0.92,
  thin: 0.75,
  skin: '#c69c7e',
  pegTint: 0.3,
  face: { age: 0.05, long: 1.08 },
  hair: { color: '#5a4430', style: 'crop' },
  outfit: { top: 'coat', coat: '#5a5a48', len: 0.3, buttons: '#8a7a4a', belt: '#3a2e20', legs: '#3a3830', boots: '#2e241c', bootH: 0.2 },
  hat: { type: 'cap', color: '#4a4a3a', band: '#2a2a20' },
}
/** Все агенты по порядку донесений: театр Колумба, Варсонофьевский, Садовая-Спасская, Дом народов, Казарменный, вокзал. */
export const AGENTY: DollLook[] = [BESPRIZ, BESPRIZORNY_V, BESPRIZ2, PRONYRA, KAZARM, GONETS]

/**
 * Новые собственники стульев: «как эти стулья везли на тачке, как их выгрузили и втащили в здание через
 * артистический ход» — рабочие театра Колумба; покупатель, с которым мальчишка «пешком шли» до Казарменного
 * переулка.
 */
export const TEATRAL: DollLook = {
  id: 'teatral',
  h: 1.74,
  build: 1.06,
  skin: '#d4a888',
  face: { age: 0.4 },
  hair: { color: '#4a3a2a', style: 'crop' },
  stache: { color: '#4a3a2a', style: 'brush', size: 0.9 },
  outfit: { top: 'shirt', coat: '#7a7a72', belt: '#2a2420', legs: '#3a3a3e', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'kepka', color: '#4a4a44' },
}
export const POKUPATEL: DollLook = {
  id: 'pokupatel-kaz',
  h: 1.72,
  thin: 0.45,
  skin: '#dab494',
  face: { age: 0.5, long: 1.05 },
  hair: { color: '#5a4a3a', style: 'thin' },
  stache: { color: '#4a3a2a', style: 'brush', size: 0.8 },
  outfit: { top: 'coat', coat: '#5a564a', len: 0.3, buttons: '#2a2420', legs: '#3e3c38', boots: '#2a211b', bootH: 0 },
  hat: { type: 'felt', color: '#4a4640', band: '#2a2620' },
}

// ───────────── Сивцев Вражек ─────────────

/**
 * «Толстый человек, с раскрытой волосатой грудью, в подтяжках, стоял у окна и страстно пел». Рубаха нараспашку;
 * подтяжки и грудь доделывает сцена.
 */
export const TOLSTYAK: DollLook = {
  id: 'tolstyak',
  h: 1.74,
  build: 1.2,
  belly: 1.0,
  skin: '#e0ae8e',
  face: { age: 0.5, cheeks: 0.9, double: 0.8, nose: { tip: 1.3 } },
  hair: { color: '#3a2a1e', style: 'thin' },
  brows: '#3a2a1e',
  stache: { color: '#3a2a1e', style: 'brush', size: 1.0 },
  outfit: { top: 'shirt', coat: '#ece6d8', legs: '#4a4640', boots: '#2a211b', bootH: 0 },
}
