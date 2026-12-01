// Куклы главы XXXIII «Изгнание из рая». Главные внешности — в art3d/cast.ts: Ипполит Матвеевич — с «отросшими
// слегка усами» (IPPOLIT_REGROWN; прыщ на щеке ему добавляет сцена); Остап ночью на палубе и днём у транспаранта —
// босой, как в главе XXXII (OSTAP_BAREFOOT), вечером у мостика и на пристани — в малиновых башмаках (OSTAP_DANDY).
// Команда «Скрябина», тиражная комиссия и театр Колумба — из cast/ch31.ts и cast/ch32.ts (завхоз, председатель
// комиссии, машинистки, члены комиссии, местком, Симбиевич-Синдиевич, Мура, балалаечник, вахтенный, капитан,
// оркестранты, пятеро из звукового оформления). Здесь — новые: духовой оркестр третьего дня (задира-кларнет, геликон),
// электротехник, начальник плавучего тиража («ответственный голос»), население парохода и васюкинцы копиями.
// Сцены: steamer (пароход «Скрябин»), vasyuki (пристань Васюков в полночь).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import type { FolkSpec } from '../parts/folk'
import { MUSICIAN, MUSICIAN_2 } from './ch31'

export { IPPOLIT_REGROWN, OSTAP_DANDY } from '../cast'
export { CHLENKOM, MUSICIAN, MUSICIAN_2, SIMBIEVICH, ZAVKHOZ, ZVUK } from './ch31'
export { OSTAP_BAREFOOT, PREDKOM } from './ch32'

// ───────────── духовой оркестр ─────────────

/**
 * «Вторым прибежал кларнет из духового оркестра»; «— Кем занято? — зловеще спросил кларнет»; «сказал задира-кларнет».
 * Среди «здоровяков с медными трубами» он один поджарый: вертлявый, чернявый, усики щёточкой
 * (в той же оркестрантской куртке с золотыми пуговицами).
 */
export const KLARNET: DollLook = {
  ...MUSICIAN_2,
  id: 'klarnet-skr',
  h: 1.68,
  build: 0.98,
  thin: 0.55,
  belly: 0,
  skin: '#d2a07e',
  face: { long: 1.06, jaw: 0.94, nose: { len: 1.25, width: 0.9 }, brow: 0.6 },
  hair: { color: '#1a1614', style: 'crop' },
  brows: '#1a1614',
  stache: { color: '#1a1614', style: 'brush', size: 0.78 },
}

/**
 * «Трижды опоясанный медным змеем-горынычем стоял геликон — самая мощная машина в оркестре»: самый большой из
 * «здоровяков» — грудь бочкой, живот, моржовые усы. Трубу в три витка даёт сцена.
 */
export const GELIKON: DollLook = {
  ...MUSICIAN,
  id: 'gelikon-skr',
  h: 1.88,
  build: 1.26,
  belly: 0.75,
  face: { cheeks: 0.8, jaw: 1.15, double: 0.5 },
  stache: { color: '#3a2a1e', style: 'walrus', size: 1.15 },
}

// ───────────── у транспаранта ─────────────

/**
 * «В полчаса электротехник подвел к спине транспаранта провода и приладил внутри его три лампочки»: пароходный
 * электротехник — синяя рабочая блуза, подпоясан, кепка, усы щёточкой; моток провода и пробник — у сцены.
 */
export const ELEKTRIK: DollLook = {
  id: 'elektrik-skr',
  h: 1.72,
  thin: 0.4,
  skin: '#d4a482',
  pegTint: 0.28,
  face: { age: 0.35 },
  hair: { color: '#4a3a2a', style: 'crop' },
  stache: { color: '#3a2a1e', style: 'brush', size: 0.85 },
  outfit: { top: 'shirt', coat: '#3e5270', belt: '#2a2018', buttons: '#26324a', legs: '#33384a', boots: '#1d1915', bootH: 0.26 },
  hat: { type: 'kepka', color: '#4a4640' },
}

/**
 * «И суровый голос снизу сказал: — Где завхоз? Голос был настолько ответственный, что завхоз, не считая ступенек,
 * кинулся вниз»; «— Наш начальник не любит шутить!»; «— Гоните его! — донесся снизу ответственный голос».
 * Начальник плавучего тиража: в романе у него только голос. Грузный ответственный работник — защитный френч
 * с накладными карманами, сапоги, фуражка, тяжёлая челюсть, усы щёткой.
 */
export const NACHALNIK: DollLook = {
  id: 'nachalnik-tirazh',
  h: 1.78,
  build: 1.18,
  belly: 0.55,
  skin: '#d8a888',
  face: { jaw: 1.2, brow: 0.9, age: 0.5, chin: 1.1 },
  hair: { color: '#3a3028', style: 'crop' },
  brows: '#2a221c',
  stache: { color: '#2a221c', style: 'brush', size: 1.0 },
  outfit: { top: 'jacket', coat: '#5a5e48', shirt: '#5a5e48', buttons: '#8a8460', belt: '#3a2a1c', legs: '#3a3c34', boots: '#141210', bootH: 0.36 },
  hat: { type: 'cap', color: '#5a5e48', band: '#3e4232' },
}

// ───────────── народ копиями (parts/folk.ts) ─────────────

/**
 * «Машинистки, курьеры, ответственные работники, колумбовцы и пароходная команда столпились, задрав головы,
 * на пассажирской палубе» — население парохода: светлые платья машинисток, толстовки и френчи, блузы колумбовцев,
 * белые рубахи и чёрные фуражки команды.
 */
export const NASELENIE: FolkSpec[] = [
  // машинистки
  { coat: '#c8d0dc', legs: '#c8d0dc', hat: null, female: true, h: 1.6 },
  { coat: '#e6dcc4', legs: '#e6dcc4', hat: null, female: true, h: 1.57 },
  { coat: '#d8c8cc', legs: '#d8c8cc', hat: '#e8e2d2', female: true, h: 1.62 },
  // курьеры
  { coat: '#9aa6b0', legs: '#3a3a40', hat: '#4a4640', h: 1.72 },
  { coat: '#8a7a5e', legs: '#3a3632', hat: null, h: 1.66 },
  // ответственные работники
  { coat: '#cfc2a0', legs: '#5a564e', hat: null, h: 1.74 },
  { coat: '#4a4c50', legs: '#3a3a3c', hat: '#3a3a3c', h: 1.7 },
  { coat: '#5e6a72', legs: '#33343a', hat: null, h: 1.76 },
  { coat: '#e6e0d2', legs: '#4a4642', hat: '#ece8dc', h: 1.71 },
  // колумбовцы
  { coat: '#1e1c20', legs: '#4a4844', hat: null, h: 1.78 },
  { coat: '#8a9a8e', legs: '#3c3c40', hat: null, h: 1.73 },
  { coat: '#efe2c8', legs: '#efe2c8', hat: null, female: true, h: 1.58 },
  { coat: '#7a4a5a', legs: '#7a4a5a', hat: '#2a2024', female: true, h: 1.64 },
  // пароходная команда
  { coat: '#dfe2e6', legs: '#1e2230', hat: '#1a1c24', h: 1.75 },
  { coat: '#dfe2e6', legs: '#1e2230', hat: '#1a1c24', h: 1.7 },
  { coat: '#3a4a5a', legs: '#2a2c34', hat: '#1a1c24', h: 1.78 },
  // уборщицы
  { coat: '#4a4a52', legs: '#4a4a52', hat: '#d8d2c2', female: true, h: 1.58 },
]

/**
 * «…с парохода можно было видеть ошеломленные лица васюкинцев, столпившихся на пристани»: уездный народ в полночь —
 * мастеровые с картонной фабрики, лодочники, мещане, бабы в платках, ребятишки.
 */
export const VASYUKI_FOLK: FolkSpec[] = [
  { coat: '#8a9cb0', legs: '#33302c', hat: '#4a463e', h: 1.74 },
  { coat: '#4a4038', legs: '#3a3430', hat: '#2a2622', h: 1.66 },
  { coat: '#d8d0bc', legs: '#3a3632', hat: null, h: 1.72 },
  { coat: '#6a6250', legs: '#45423b', hat: '#3a342c', h: 1.7 },
  { coat: '#77785f', legs: '#3a3832', hat: null, h: 1.69 },
  { coat: '#9a3a2c', legs: '#2e2c2a', hat: '#2a2622', h: 1.76 },
  { coat: '#3e4a5a', legs: '#3a3632', hat: '#4a4640', h: 1.73 },
  { coat: '#4a4048', legs: '#4a4048', hat: '#f2eee4', female: true, h: 1.6 },
  { coat: '#6a4a3a', legs: '#6a4a3a', hat: '#e8d8a8', female: true, h: 1.58 },
  { coat: '#3a4a5a', legs: '#3a4a5a', hat: '#eeeae0', female: true, h: 1.62 },
  { coat: '#7a3a34', legs: '#7a3a34', hat: '#c8321f', female: true, h: 1.56 },
  { coat: '#efe9dc', legs: '#5a5446', hat: null, h: 1.1 },
  { coat: '#c8a878', legs: '#c8a878', hat: '#f2eee4', female: true, h: 1.02 },
  { coat: '#8a9aa8', legs: '#4a4238', hat: '#3a342c', h: 1.2 },
]
