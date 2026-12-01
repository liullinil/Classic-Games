// Второстепенные герои главы XXVII «Замечательная допровская корзинка» (главные — члены «Союза меча и орала»,
// вдова, гадалка, Варфоломеич, Альхен и отец Федор — в art3d/cast.ts). Роман их почти не описывает: внешность —
// по роду занятий и по месту; где роман говорит («яйцевидный животик», «вертлявый старичок») — по роману.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { DYADYEV, KISL } from '../cast'
import { AGENT } from './ch05'

/**
 * Кислярский на улице: «Кислярский степенно вышел на улицу, держа за ручку допровскую корзинку»; «выставив вперед
 * свой яйцевидный животик, опоясанный широким дачным поясом с накладным карманчиком для часов». Летний картуз.
 */
export const KISL_OUT: DollLook = { ...KISL, id: 'kisl-out27', hat: { type: 'cap', color: '#4a4236', band: '#2a2420' } }

/**
 * В камере: «переменив белье и растянувшись на допровской корзинке» — в свежей белой рубахе навыпуск,
 * пиджак и картуз — на крючках корзинки.
 */
export const KISL_CELL: DollLook = {
  ...KISL,
  id: 'kisl-cell27',
  outfit: { top: 'shirt', coat: '#efe9dc', kosovorotka: true, shirt: '#efe9dc', legs: '#4a4640', boots: '#2a2018', bootH: 0 },
}

/**
 * Генриетта Кислярская: «— Так что, уже приготовить белье? Несчастная моя жизнь! Вечно носить передачу».
 * Дородная хозяйка в домашнем платье с передником, волосы узлом.
 */
export const GENRIETTA: DollLook = {
  id: 'genrietta27',
  h: 1.6,
  female: true,
  build: 1.08,
  belly: 0.6,
  skin: '#e2b496',
  pegTint: 0.3,
  face: { age: 0.5, cheeks: 0.5 },
  hair: { color: '#2a1e16', style: 'bun' },
  outfit: { top: 'dress', coat: '#5e3a4c', apron: '#e6dcc6', legs: '#3a2a2a', boots: '#2a2018', bootH: 0 },
}

/**
 * Рубенс, которому Кислярский должен: «— А как же деньги? — спросил Рубенс»; «— А почему вы с корзинкой? —
 * подозрительно осведомился Рубенс». Кредитор-нэпман: котелок, тёмное пальто, бородка клинышком.
 */
export const RUBENS: DollLook = {
  id: 'rubens27',
  h: 1.77,
  thin: 0.35,
  skin: '#dcb69a',
  pegTint: 0.3,
  face: { age: 0.55, long: 1.1, nose: { len: 1.25 } },
  hair: { color: '#3a2e26', style: 'crop' },
  beard: { color: '#3a2e26', style: 'spade', size: 0.65 },
  outfit: { top: 'coat', coat: '#2c2a2c', len: 0.3, vest: '#4a4038', shirt: '#efe8d8', tie: '#1c1915', legs: '#3a3632', stripes: true, boots: '#141210', bootH: 0 },
  hat: { type: 'bowler', color: '#1e1c1a' },
}

/**
 * Губернский прокурор: «— Можно! — ответил хорошо знакомый Кислярскому голос». Френч защитного цвета под ремень,
 * сапоги, щёточка усов, пенсне.
 */
export const PROKUROR: DollLook = {
  id: 'prokuror27',
  h: 1.78,
  build: 1.06,
  belly: 0.2,
  skin: '#d8b292',
  pegTint: 0.3,
  face: { age: 0.45, jaw: 1.1 },
  hair: { color: '#4a3a2c', style: 'crop' },
  stache: { color: '#4a3a2c', style: 'brush', size: 0.8 },
  pince: '#2a2622',
  outfit: { top: 'shirt', coat: '#56604a', belt: '#3a2a1c', buttons: '#8a7a50', legs: '#3a3e34', boots: '#141210', bootH: 0.34 },
}

/**
 * Рабочий связи: «криками подбадривал рабочего связи, который, цепляясь железными когтями за столб, подбирался
 * к изоляторам». Рабочая блуза, кепка; когти и пояс — у сцены.
 */
export const SVYAZIST: DollLook = {
  id: 'svyazist27',
  h: 1.74,
  build: 1.04,
  skin: '#d4a888',
  pegTint: 0.3,
  face: { age: 0.3 },
  hair: { color: '#5a4430', style: 'crop' },
  outfit: { top: 'shirt', coat: '#56606a', belt: '#2a2018', legs: '#3a3a40', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'kepka', color: '#3a3a3e' },
}

/** Жена Дядьева: «Дядьев поцеловал жену» — купчиха в платке и шали. */
export const DYADYEVA: DollLook = {
  id: 'dyadyeva27',
  h: 1.64,
  female: true,
  build: 1.1,
  belly: 0.6,
  skin: '#e4b898',
  pegTint: 0.3,
  face: { age: 0.5, cheeks: 0.5 },
  hair: { color: '#5a3a24', style: 'bun' },
  outfit: { top: 'dress', coat: '#3e4a5a', shawl: '#c8b08a', legs: '#2a2a30', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#e8dcc4' },
}

/** Дядьев выбегает на улицу без картуза — в чём был дома (тот же «губернатор», что у гадалки). */
export const DYADYEV_HOME = DYADYEV

/**
 * «Пришли агенты — пиковые короли — и увели прорицательницу»; они же привозят Чарушникова. Второй агент —
 * в чёрной тужурке и фуражке, без усов (первый — агент Старгуброзыска из главы V).
 */
export const AGENT_B: DollLook = {
  ...AGENT,
  id: 'agent27',
  h: 1.83,
  stache: undefined,
  face: { age: 0.25, jaw: 1.15 },
  outfit: { ...AGENT.outfit, coat: '#24201e', shiny: true },
  hat: { type: 'cap', color: '#1e1c1a', band: '#141210' },
}

/** Приказчик мучного лабаза «Хлебопродукта»: в фартуке, обсыпанном мукой, в картузе. */
export const PRIKAZCHIK: DollLook = {
  id: 'prikazchik27',
  h: 1.76,
  build: 1.1,
  belly: 0.4,
  skin: '#d6a888',
  pegTint: 0.3,
  face: { age: 0.4, cheeks: 0.4 },
  hair: { color: '#6a5034', style: 'bowl' },
  stache: { color: '#6a5034', style: 'brush', size: 0.9 },
  outfit: { top: 'shirt', coat: '#d8d0bc', kosovorotka: true, belt: '#3a2a1c', apron: '#ece6d6', legs: '#3a3630', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'cap', color: '#3a342c', band: '#2a2420' },
}

/**
 * Старгородские граждане в очереди: «Граждане недоверчиво подкручивали усы, вступали с Полесовым в спор и ссылались
 * на «Старгородскую правду»»; «граждане бежали домой, брали все наличные деньги и присоединялись к мучной очереди».
 */
export const GRAZHDANE: DollLook[] = [
  // усатый совслужащий в толстовке и фуражке — с газетой
  {
    id: 'grazh27-a',
    h: 1.76,
    build: 1.02,
    belly: 0.3,
    skin: '#d8b090',
    pegTint: 0.3,
    face: { age: 0.45 },
    hair: { color: '#4a3a2a', style: 'crop' },
    stache: { color: '#4a3a2a', style: 'walrus', size: 1.05 },
    outfit: { top: 'shirt', coat: '#8a8470', belt: '#2a2420', legs: '#3a3a3a', boots: '#1d1915', bootH: 0 },
    hat: { type: 'cap', color: '#3a3a36', band: '#2a2a26' },
  },
  // обыватель в пиджаке и соломенной шляпе, с усами щёточкой
  {
    id: 'grazh27-b',
    h: 1.7,
    belly: 0.45,
    skin: '#dcb498',
    pegTint: 0.3,
    face: { age: 0.6 },
    hair: { color: '#6a5a4a', style: 'thin' },
    stache: { color: '#6a5a4a', style: 'brush', size: 0.9 },
    outfit: { top: 'jacket', coat: '#5a5048', shirt: '#e4dccb', kosovorotka: true, legs: '#4a4440', boots: '#2a2018', bootH: 0 },
    hat: { type: 'boater', color: '#d8c890', band: '#2a2420' },
  },
  // хозяйка с кошёлкой, в платке
  {
    id: 'grazh27-c',
    h: 1.58,
    female: true,
    build: 1.04,
    belly: 0.45,
    skin: '#e2b898',
    pegTint: 0.3,
    face: { age: 0.45 },
    hair: { color: '#5a3e28', style: 'bun' },
    outfit: { top: 'dress', coat: '#6a5a48', shawl: '#8a7a64', legs: '#2e2a2a', boots: '#2a2018', bootH: 0 },
    hat: { type: 'kerchief', color: '#cfc4ac' },
  },
  // молодой рабочий в косоворотке и кепке
  {
    id: 'grazh27-d',
    h: 1.75,
    thin: 0.3,
    skin: '#d6a888',
    pegTint: 0.3,
    face: { age: 0.2 },
    hair: { color: '#3a2a1e', style: 'crop' },
    outfit: { top: 'shirt', coat: '#6a7a8a', kosovorotka: true, belt: '#2a2018', legs: '#33302c', boots: '#1d1915', bootH: 0.28 },
    hat: { type: 'kepka', color: '#4a4640' },
  },
  // старушка в тёмной шали
  {
    id: 'grazh27-e',
    h: 1.52,
    female: true,
    thin: 0.4,
    skin: '#d8b298',
    pegTint: 0.3,
    face: { age: 0.95 },
    hair: { color: '#b0aaa0', style: 'bun' },
    outfit: { top: 'dress', coat: '#2e2a2c', shawl: '#4a4440', legs: '#1e1a18', boots: '#1a1612', bootH: 0 },
    hat: { type: 'kerchief', color: '#3a3634' },
  },
]
