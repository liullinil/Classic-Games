// Действующие лица в объёме: одна внешность на все сцены — по описаниям романа.

import { doll, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import type { Kit, Opt } from '../../../src/stage3d/kit'

/**
 * Ипполит Матвеевич: «рост доходил до ста восьмидесяти пяти сантиметров», «сухощавые ноги»,
 * «пятьдесят два года»; «старомодное пенсне с золотой дужкой», «зверски пошевелил усами»,
 * «шероховатый подбородок», «коротко остриженные алюминиевые волосы» («каре волос»),
 * «лунный жилет, усыпанный мелкой серебряной звездой», «переливчатый люстриновый пиджачок»,
 * «довоенные штучные брюки», завязанные «у щиколоток тесемками», «короткие мягкие сапоги
 * с узкими квадратными носами», «запятнанная касторовая шляпа».
 */
export const IPPOLIT: DollLook = {
  id: 'ipp',
  h: 1.85,
  build: 0.93,
  thin: 0.8,
  skin: '#d8b293',
  face: { long: 1.12, jaw: 0.86, chin: 1.08, cheeks: -0.7, brow: 0.7, nose: { len: 1.4, tip: 0.95, width: 0.88 }, age: 0.8, ears: 0.15 },
  hair: { color: '#b9bec0', style: 'crop' },
  brows: '#9ea3a3',
  stache: { color: '#a9aeae', style: 'walrus', size: 1.18 },
  stubble: '#77736d',
  eyes: { iris: '#5b6a73' },
  pince: '#d7a03a',
  outfit: {
    top: 'jacket',
    coat: '#5d587a',
    shiny: true,
    vest: '#cdd8e2',
    vestStars: true,
    shirt: '#efe8d8',
    tie: '#2a2522',
    legs: '#5a5760',
    stripes: true,
    tied: true,
    boots: '#2f241d',
    bootH: 0.13,
    squareToe: true,
  },
}
export const IPPOLIT_HAT: DollLook = { ...IPPOLIT, id: 'ipp-hat', hat: { type: 'felt', color: '#5b4c3e', band: '#2c241e', stains: true } }

/**
 * Гробовых дел мастер Безенчук: «тщедушная фигура», «комплекция мелкая»; «от долговременного
 * употребления внутрь горячительных напитков глаза мастера были ярко-желтыми, как у кота,
 * и горели неугасимым огнем»; картуз.
 */
export const BEZENCHUK: DollLook = {
  id: 'bez',
  h: 1.57,
  build: 0.84,
  thin: 0.7,
  skin: '#d2a386',
  face: { long: 0.96, jaw: 0.86, chin: 0.82, cheeks: -0.8, brow: 0.5, nose: { len: 0.85, tip: 1.65, width: 1.25, color: '#c4573f' }, age: 0.6, bags: 1, ears: 0.85 },
  hair: { color: '#5c4931', style: 'thin' },
  brows: '#4a3a28',
  stubble: '#4a4038',
  eyes: { iris: '#f4c31a', glow: '#ffb000' },
  outfit: { top: 'jacket', coat: '#4c5359', kosovorotka: true, shirt: '#a8362a', legs: '#3a332b', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'cap', color: '#2b2521', band: '#1a1613' },
}
export const BEZENCHUK_TULUP: DollLook = {
  ...BEZENCHUK,
  id: 'bez-tulup',
  build: 0.9,
  outfit: { top: 'tulup', coat: '#8a6a45', len: 0.62, fur: '#e3d7bd', sash: '#3d2b21', legs: '#3a332b', boots: '#1d1915', bootH: 0.3 },
}

/** Трое владельцев похоронного бюро «Нимфа»: поддёвки, сапоги, картузы. */
const NYMPH: Omit<DollLook, 'id' | 'h'> = {
  skin: '#d6b090',
  hair: { color: '#3b2b1f', style: 'bowl' },
  brows: '#3b2b1f',
  eyes: { iris: '#4a3b2e' },
  outfit: { top: 'poddevka', coat: '#283130', len: 0.74, legs: '#222729', boots: '#141210', bootH: 0.32 },
  hat: { type: 'cap', color: '#1d1a17', band: '#121010' },
}
export const NYMPHS: DollLook[] = [
  { ...NYMPH, id: 'nym1', h: 1.7, face: { cheeks: 0.5, jaw: 1.1, nose: { tip: 1.25 }, age: 0.4 }, stache: { color: '#3b2b1f', style: 'brush', size: 1.1 } },
  { ...NYMPH, id: 'nym2', h: 1.63, belly: 0.65, face: { cheeks: 1, double: 0.7, jaw: 1.15, nose: { tip: 1.4 }, age: 0.5 }, beard: { color: '#3b2b1f', style: 'full', size: 0.9 } },
  { ...NYMPH, id: 'nym3', h: 1.83, thin: 0.45, face: { long: 1.12, jaw: 0.95, cheeks: -0.4, nose: { len: 1.2 }, age: 0.45, ears: 0.5 }, stache: { color: '#3b2b1f', style: 'walrus', size: 0.8 } },
]

/**
 * Клавдия Ивановна, тёща: «голос у нее был такой силы и густоты…»; «под носом у нее выросли усы,
 * и каждый ус был похож на кисточку для бритья»; «чепец интенсивно абрикосового цвета».
 */
export const KLAVDIA: DollLook = {
  id: 'klav',
  h: 1.52,
  female: true,
  build: 1.06,
  belly: 0.85,
  skin: '#dbb396',
  face: { cheeks: 0.9, double: 1, jaw: 1.12, chin: 0.9, age: 0.9, nose: { tip: 1.25 }, lips: '#b06a5c' },
  hair: { color: '#a29d93', style: 'bun' },
  brows: '#8d877b',
  stache: { color: '#8f8478', style: 'tufts', size: 1.15 },
  eyes: { iris: '#4a3e34' },
  outfit: { top: 'dress', coat: '#4a3646', shawl: '#6e5b4b', legs: '#3a2a36', boots: '#1c1915', bootH: 0 },
  hat: { type: 'bonnet', color: '#f0a35b' },
}

/** Мадам Кузнецова, агрономша. */
export const KUZNETSOVA: DollLook = {
  id: 'kuz',
  h: 1.62,
  female: true,
  belly: 0.35,
  skin: '#e0bea0',
  face: { cheeks: 0.5, age: 0.35 },
  brows: '#5a4634',
  eyes: { iris: '#3e4a52' },
  outfit: { top: 'dress', coat: '#7d5650', apron: '#e9e1cd', legs: '#3a2a26', boots: '#2a211b', bootH: 0 },
  hat: { type: 'kerchief', color: '#3d5a6c' },
}

/** Агроном Кузнецов: «вместе с мужем, бородатым агрономом». */
export const AGRONOM: DollLook = {
  id: 'agro',
  h: 1.76,
  belly: 0.3,
  skin: '#d9b392',
  face: { cheeks: 0.3, age: 0.45, brow: 0.5 },
  hair: { color: '#5a4632', style: 'crop' },
  brows: '#4a3a28',
  beard: { color: '#5a4632', style: 'spade', size: 1.1 },
  stache: { color: '#5a4632', style: 'brush', size: 1.2 },
  eyes: { iris: '#4a5a52' },
  outfit: { top: 'jacket', coat: '#6b6450', vest: '#4a4438', shirt: '#e6dfcc', legs: '#4f4a40', boots: '#2a211b', bootH: 0.3 },
}

/**
 * Отец Федор: «пышущий жаром священник церкви Фрола и Лавра»; выбегает, «придерживая
 * правой рукой рясу».
 */
export const FYODOR: DollLook = {
  id: 'fyodor',
  h: 1.74,
  build: 0.95,
  skin: '#dca88a',
  face: { long: 1.05, cheeks: 0.2, age: 0.4, brow: 0.4, nose: { len: 1.1, color: '#cf8a74' }, lips: '#b8675a' },
  hair: { color: '#6b5034', style: 'long' },
  brows: '#5a4228',
  beard: { color: '#6b5034', style: 'spade', size: 1.25 },
  stache: { color: '#6b5034', style: 'walrus', size: 0.85 },
  eyes: { iris: '#5a4a3a' },
  outfit: { top: 'poddevka', coat: '#24201f', len: 0.97, legs: '#24201f', boots: '#141210', bootH: 0.3, cross: '#c9c3b0' },
  hat: { type: 'skufia', color: '#1c1917' },
}

/**
 * Отец Федор по дороге домой — «сняв шляпу и теплую, на ватине, рясу»: широкополая шляпа,
 * ряса на ватине (толще обычной).
 */
export const FYODOR_STREET: DollLook = {
  ...FYODOR,
  id: 'fyodor-street',
  build: 1.04,
  belly: 0.15,
  outfit: { ...FYODOR.outfit, coat: '#26211f' },
  hat: { type: 'wide', color: '#1a1716', band: '#0f0d0c' },
}
/** Дома: без шляпы, в рясе; «благообразная борода», «локоны». */
export const FYODOR_HOME: DollLook = { ...FYODOR, id: 'fyodor-home', hat: undefined }
/** «Борода его оказалась скошенной на один бок, неприличной и даже подозрительной». */
export const FYODOR_SKEW: DollLook = { ...FYODOR_HOME, id: 'fyodor-skew', beard: { color: '#6b5034', style: 'skew', size: 1.25 } }
/** «…бойкая черноглазая физиономия с небольшой дикой бородкой и нелепо длинными усами»; «остригся». */
export const FYODOR_WILD: DollLook = {
  ...FYODOR_HOME,
  id: 'fyodor-wild',
  hair: { color: '#6b5034', style: 'bowl' },
  beard: { color: '#6b5034', style: 'wild', size: 1 },
  stache: { color: '#6b5034', style: 'long', size: 1 },
}
/** «Стали подстригать усы, доводя их до пропорциональных размеров». */
export const FYODOR_TRIM: DollLook = { ...FYODOR_WILD, id: 'fyodor-trim', stache: { color: '#6b5034', style: 'brush', size: 1 } }

/** Матушка Катерина Александровна, попадья: «накрывала к ужину»; уходя, «накинув платок». */
export const MATUSHKA: DollLook = {
  id: 'mat',
  h: 1.58,
  female: true,
  belly: 0.4,
  skin: '#dcb898',
  face: { age: 0.35, cheeks: 0.6 },
  hair: { color: '#5a4430', style: 'bun' },
  brows: '#4a3a28',
  eyes: { iris: '#4a3e34' },
  outfit: { top: 'dress', coat: '#55463c', apron: '#ddd3bd', legs: '#3a2a26', boots: '#2a211b', bootH: 0 },
}
export const MATUSHKA_OUT: DollLook = { ...MATUSHKA, id: 'mat-out', hat: { type: 'kerchief', color: '#7a6450' } }

/** Делопроизводитель военкомата Бендин — нахлебник домашних обедов: гимнастерка, ремень, сапоги. */
export const BENDIN: DollLook = {
  id: 'bendin',
  h: 1.72,
  thin: 0.4,
  skin: '#d6b090',
  face: { age: 0.25 },
  hair: { color: '#4a3a2a', style: 'crop' },
  brows: '#3a2a1e',
  eyes: { iris: '#4a4a44' },
  outfit: { top: 'jacket', coat: '#6e6a4c', kosovorotka: true, shirt: '#6e6a4c', buttons: '#3a3628', sash: '#3a2a1c', legs: '#4f4c3a', boots: '#1d1915', bootH: 0.34 },
}
/**
 * Заведующий подотделом благоустройства Козлов, «тщанием которого недавно был снесен единственный
 * в городе памятник старины — Триумфальная арка»: толстовка с ремешком, усы щёточкой.
 */
export const KOZLOV: DollLook = {
  id: 'kozlov',
  h: 1.68,
  belly: 0.7,
  build: 1.05,
  skin: '#d9b294',
  face: { age: 0.45, cheeks: 0.7 },
  hair: { color: '#5a4632', style: 'thin' },
  brows: '#4a3a28',
  stache: { color: '#5a4632', style: 'brush', size: 1.1 },
  eyes: { iris: '#4a3b2e' },
  outfit: { top: 'jacket', coat: '#7d776a', kosovorotka: true, shirt: '#7d776a', sash: '#2a2420', legs: '#45433e', boots: '#2a211b', bootH: 0 },
}
/** Прочие обедающие у Востриковых. */
export const DINERS: DollLook[] = [
  { id: 'diner1', h: 1.71, skin: '#d4ae8e', face: { age: 0.35, cheeks: 0.1 }, hair: { color: '#3b2b1f', style: 'bowl' }, brows: '#3b2b1f', stache: { color: '#3b2b1f', style: 'brush', size: 0.9 }, eyes: { iris: '#4a3b2e' }, outfit: { top: 'jacket', coat: '#4a4a46', kosovorotka: true, shirt: '#d8d2c0', legs: '#35332f', boots: '#1d1915', bootH: 0.3 } },
  { id: 'diner2', h: 1.66, belly: 0.4, skin: '#d8b496', face: { age: 0.4 }, hair: { color: '#2a2018', style: 'crop' }, brows: '#2a2018', eyes: { iris: '#4a3b2e' }, outfit: { top: 'jacket', coat: '#3f3e3a', shirt: '#e6dfcc', tie: '#2a2420', legs: '#3a3936', boots: '#1d1915', bootH: 0 } },
  { id: 'diner3', h: 1.6, female: true, belly: 0.3, skin: '#dcb898', face: { age: 0.3 }, hair: { color: '#3a2a1e', style: 'bun' }, brows: '#3a2a1e', eyes: { iris: '#4a3e34' }, outfit: { top: 'dress', coat: '#6a5a50', shawl: '#9a8a6a', legs: '#3a2a26', boots: '#2a211b', bootH: 0 } },
]

/** Работники прилавка кооператива «Плуг и молот»: «пыхтя от усилий, выкатили на задний двор … бочку». */
export const COOP_WORKERS: DollLook[] = [
  { id: 'coop1', h: 1.74, belly: 0.5, skin: '#d4ae8e', face: { age: 0.3 }, hair: { color: '#3b2b1f', style: 'bowl' }, brows: '#3b2b1f', stache: { color: '#3b2b1f', style: 'walrus', size: 0.9 }, eyes: { iris: '#4a3b2e' }, outfit: { top: 'jacket', coat: '#4a4a46', kosovorotka: true, shirt: '#d8d2c0', apron: '#e2dccb', legs: '#35332f', boots: '#1d1915', bootH: 0.3 }, hat: { type: 'cap', color: '#26231f' } },
  { id: 'coop2', h: 1.66, thin: 0.5, skin: '#d6b090', face: { age: 0.15 }, hair: { color: '#6a4a2c', style: 'crop' }, brows: '#5a3e24', eyes: { iris: '#4a5a6a' }, outfit: { top: 'jacket', coat: '#5a5448', kosovorotka: true, shirt: '#a8362a', apron: '#e2dccb', legs: '#3a332b', boots: '#1d1915', bootH: 0.3 } },
]

/** Палаточник Прусис, «бывший пролетарий умственного труда». */
export const PRUSIS: DollLook = {
  id: 'prusis',
  h: 1.68,
  thin: 0.5,
  skin: '#d6b090',
  face: { long: 1.08, cheeks: -0.4, age: 0.5, nose: { len: 1.15 } },
  hair: { color: '#4a3c30', style: 'thin' },
  brows: '#3a2e24',
  stache: { color: '#4a3c30', style: 'brush', size: 0.8 },
  eyes: { iris: '#4a4a44' },
  pince: '#2a2420',
  outfit: { top: 'jacket', coat: '#5b5a52', shirt: '#e6dfcc', tie: '#3a2a26', legs: '#45433e', boots: '#2a211b', bootH: 0 },
  hat: { type: 'cap', color: '#3b3732' },
}

/** Новобрачные и свидетель в загсе. */
export const GROOM: DollLook = {
  id: 'groom',
  h: 1.73,
  skin: '#dcb593',
  face: { age: 0.05, cheeks: 0.2, jaw: 1.05 },
  hair: { color: '#6a4a2c', style: 'crop' },
  brows: '#5a3e24',
  eyes: { iris: '#4a5a6a' },
  outfit: { top: 'jacket', coat: '#3f4652', kosovorotka: true, shirt: '#e8e1cf', legs: '#3a3f48', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'cap', color: '#2c3038' },
}
export const BRIDE: DollLook = {
  id: 'bride',
  h: 1.6,
  female: true,
  skin: '#e2c0a2',
  face: { age: 0, cheeks: 0.4, chin: 0.9, lips: '#c06a5c' },
  hair: { color: '#7a5634', style: 'bun' },
  brows: '#6a4a2c',
  eyes: { iris: '#4a5a6a' },
  outfit: { top: 'dress', coat: '#8a7a6a', shawl: '#c8321f', legs: '#3a2a26', boots: '#2a211b', bootH: 0 },
  hat: { type: 'kerchief', color: '#efe8d8' },
}
export const WITNESS: DollLook = {
  id: 'witness',
  h: 1.7,
  belly: 0.2,
  skin: '#d4ab8a',
  face: { age: 0.5, cheeks: 0.2, nose: { tip: 1.3 } },
  hair: { color: '#4a3a2a', style: 'bowl' },
  brows: '#3a2a1e',
  stubble: '#4a4038',
  stache: { color: '#4a3a2a', style: 'brush' },
  eyes: { iris: '#4a3b2e' },
  outfit: { top: 'jacket', coat: '#5a4e40', kosovorotka: true, shirt: '#8a8f7a', legs: '#3a332b', boots: '#1d1915', bootH: 0.32 },
  hat: { type: 'cap', color: '#2b2521' },
}

/** Цирюльник «Пьер и Константин»: белый халат, напомаженный пробор, усы колечками. */
export const BARBER: DollLook = {
  id: 'barber',
  h: 1.7,
  belly: 0.25,
  skin: '#dcb898',
  face: { age: 0.3, cheeks: 0.4, nose: { len: 0.95 } },
  hair: { color: '#2a1e16', style: 'crop' },
  brows: '#2a1e16',
  stache: { color: '#2a1e16', style: 'walrus', size: 0.75 },
  eyes: { iris: '#3e3428' },
  outfit: { top: 'jacket', coat: '#ece6d6', shirt: '#f4f0e4', tie: '#2a2420', legs: '#3a3632', boots: '#1d1915', bootH: 0 },
}

/** Горожанин и горожанка — для толпы на площади. */
export const TOWNSMAN: DollLook = {
  id: 'townsman',
  h: 1.71,
  skin: '#d4ae8e',
  face: { age: 0.35, cheeks: 0.1 },
  hair: { color: '#3b2b1f', style: 'bowl' },
  brows: '#3b2b1f',
  stache: { color: '#3b2b1f', style: 'brush', size: 0.9 },
  eyes: { iris: '#4a3b2e' },
  outfit: { top: 'jacket', coat: '#4a4a46', kosovorotka: true, shirt: '#d8d2c0', legs: '#35332f', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'cap', color: '#26231f' },
}
export const TOWNSWOMAN: DollLook = {
  id: 'townswoman',
  h: 1.58,
  female: true,
  belly: 0.3,
  skin: '#dcb898',
  face: { age: 0.4, cheeks: 0.5 },
  brows: '#4a3a28',
  eyes: { iris: '#4a3e34' },
  outfit: { top: 'dress', coat: '#5a4a4a', shawl: '#8a7a5a', legs: '#3a2a26', boots: '#2a211b', bootH: 0 },
  hat: { type: 'kerchief', color: '#6a6a5a' },
}

/** Пожарный обоза. */
export const FIREMAN: DollLook = {
  id: 'fire',
  h: 1.74,
  skin: '#cfae92',
  face: { jaw: 1.05, age: 0.3 },
  brows: '#3a2a1e',
  stache: { color: '#3a2a1e', style: 'walrus', size: 0.9 },
  eyes: { iris: '#4a3b2e' },
  outfit: { top: 'jacket', coat: '#4f5a64', buttons: '#c7a23c', legs: '#cfc6a8', boots: '#141210', bootH: 0.32 },
  hat: { type: 'helmet', color: '#c7a23c' },
}

export function ippolit(k: Kit, x: number, z: number, pose: Pose = {}, look: { hat?: boolean } = {}, o: Opt = {}): Doll {
  return doll(k, look.hat ? IPPOLIT_HAT : IPPOLIT, x, z, pose, o)
}

export function bezenchuk(k: Kit, x: number, z: number, pose: Pose = {}, look: { tulup?: boolean } = {}, o: Opt = {}): Doll {
  return doll(k, look.tulup ? BEZENCHUK_TULUP : BEZENCHUK, x, z, pose, o)
}

export function nymph(k: Kit, i: number, x: number, z: number, pose: Pose = {}, o: Opt = {}): Doll {
  return doll(k, NYMPHS[i % 3], x, z, pose, o)
}

export function klavdia(k: Kit, x: number, z: number, pose: Pose = {}, o: Opt = {}): Doll {
  return doll(k, KLAVDIA, x, z, pose, o)
}

export function kuznetsova(k: Kit, x: number, z: number, pose: Pose = {}, o: Opt = {}): Doll {
  return doll(k, KUZNETSOVA, x, z, pose, o)
}

export function fireman(k: Kit, x: number, z: number, pose: Pose = {}, o: Opt = {}): Doll {
  return doll(k, FIREMAN, x, z, pose, o)
}

// ═══════════════════════════════════════════════════════════════════════════════════════════════
//  Главные герои следующих глав — одна внешность на все сцены (по паспортам глав и тексту романа).
//  Второстепенные герои главы — в cast/chNN.ts.
// ═══════════════════════════════════════════════════════════════════════════════════════════════

// ───────────── Ипполит Матвеевич: перемены внешности ─────────────

/** В дорогу (гл. IV–V): «пальто с осыпавшимся бархатным воротником», «пятнистая касторовая шляпа». */
export const IPPOLIT_COAT: DollLook = {
  ...IPPOLIT,
  id: 'ipp-coat',
  outfit: { ...IPPOLIT.outfit, top: 'coat', coat: '#4a4540', len: 0.3, fur: '#2b2522', buttons: '#2a2420' },
  hat: { type: 'felt', color: '#5b4c3e', band: '#2c241e', stains: true },
}
const DYE = '#16201a'
/**
 * Крашеный «Титаником» (гл. IV–VI): «черноусый и черноволосый. Глаза его сияли под пенсне довоенным блеском»;
 * «Радикальный черный цвет оказался с несколько зеленоватым отливом».
 */
export const IPPOLIT_DYED: DollLook = { ...IPPOLIT, id: 'ipp-dyed', hair: { color: DYE, style: 'crop' }, brows: DYE, stache: { color: DYE, style: 'walrus', size: 1.18 } }
export const IPPOLIT_DYED_COAT: DollLook = { ...IPPOLIT_COAT, id: 'ipp-dyed-coat', hair: IPPOLIT_DYED.hair, brows: DYE, stache: IPPOLIT_DYED.stache }
/** Утро гл. VII: «зеленый, как молодая травка, левый ус… Правый ус был того же омерзительного цвета». */
const GRASS = '#5fae3a'
export const IPPOLIT_GREEN: DollLook = { ...IPPOLIT, id: 'ipp-green', hair: { color: GRASS, style: 'crop' }, brows: GRASS, stache: { color: GRASS, style: 'walrus', size: 1.18 } }
/** После «Наяды» (гл. VII): «в краски солнечного спектра», «ультрафиолетовые волосы». */
const SPECTRUM = '#7b4fb8'
export const IPPOLIT_SPECTRUM: DollLook = { ...IPPOLIT, id: 'ipp-spectrum', hair: { color: SPECTRUM, style: 'crop' }, brows: SPECTRUM, stache: { color: SPECTRUM, style: 'walrus', size: 1.18 } }
/** Обритый Остапом (гл. VII и дальше): голова и лицо бритые, без усов, пенсне остаётся. */
export const IPPOLIT_BALD: DollLook = { ...IPPOLIT, id: 'ipp-bald', hair: undefined, brows: undefined, stache: undefined, stubble: undefined }
/** В Москве (гл. XVI и дальше): бритоголовый, в пиджачке и лунном жилете, «касторовая шляпа». */
export const IPPOLIT_BALD_HAT: DollLook = { ...IPPOLIT_BALD, id: 'ipp-bald-hat', hat: { type: 'felt', color: '#5b4c3e', band: '#2c241e', stains: true } }
export const IPPOLIT_BALD_COAT: DollLook = { ...IPPOLIT_COAT, id: 'ipp-bald-coat', hair: undefined, brows: undefined, stache: undefined, stubble: undefined }

// ───────────── Остап Бендер ─────────────

/**
 * «Молодой человек лет двадцати восьми»: «вошел в зеленом в талию костюме. Его могучая шея была несколько раз
 * обернута старым шерстяным шарфом, ноги были в лаковых штиблетах с замшевым верхом апельсинного цвета.
 * Носков под штиблетами не было. В руке молодой человек держал астролябию»; «высоким лбом, обрамленным
 * иссиня-черными кудрями» (гл. XXX). Под пиджаком (гл. VI) —
 * «рубашка «ковбой» в черную и красную клетку». Пальто у него нет; головного убора роман не называет.
 */
export const OSTAP: DollLook = {
  id: 'ostap',
  h: 1.84,
  build: 1.1,
  thin: 0.25,
  skin: '#d9ad8c',
  face: { long: 1.04, jaw: 1.1, chin: 1.05, nose: { len: 1.2, width: 0.95 } },
  hair: { color: '#12141c', style: 'curls' },
  brows: '#12141c',
  eyes: { iris: '#4a3b2e' },
  outfit: { top: 'jacket', coat: '#4d6a3a', shirt: '#9a2e26', legs: '#4d6a3a', boots: '#d27a2a', bootH: 0, scarf: '#8a7656' },
}
/** С гл. VI: от Воробьянинова — «гарусный, ярко-голубой» жилет («принимая от Воробьянинова теплый еще жилет»). */
export const OSTAP_VEST: DollLook = { ...OSTAP, id: 'ostap-vest', outfit: { ...OSTAP.outfit, vest: '#3b7bd4' } }
/**
 * С вечера гл. XII: «новые малиновые башмаки… шахматные носки в зеленую и черную клетку, кремовая кепка
 * и полушелковый шарф румынского оттенка».
 */
export const OSTAP_DANDY: DollLook = {
  ...OSTAP_VEST,
  id: 'ostap-dandy',
  outfit: { ...OSTAP_VEST.outfit, boots: '#a8243a', scarf: '#d4a23a' },
  hat: { type: 'kepka', color: '#e6d6b0' },
}

// ───────────── Отец Федор в штатском ─────────────

/**
 * В дорогу (гл. IV, IX, XI): у брата-булочника — «пальто с барашковым воротником и коричневый утиный картуз»;
 * «в коротеньком, чуть ниже колен пальто и с плетеной корзинкой»; «открытые взорам всех мирян полосатые брюки»;
 * «небольшая черная бородка». Сапоги «с подковами».
 */
export const FYODOR_COAT: DollLook = {
  ...FYODOR_TRIM,
  id: 'fyodor-coat',
  outfit: { top: 'coat', coat: '#4b4036', len: 0.3, fur: '#2a2420', legs: '#4a4646', stripes: true, boots: '#141210', bootH: 0.22 },
  hat: { type: 'cap', color: '#6b4a30', band: '#4a3220' },
}
/** С гл. XII: «в синей косоворотке, подпоясанной потертым черным шнурком с пышной кисточкой». */
export const FYODOR_SHIRT: DollLook = {
  ...FYODOR_TRIM,
  id: 'fyodor-shirt',
  outfit: { top: 'shirt', coat: '#33507e', kosovorotka: true, belt: '#141210', legs: '#4a4646', stripes: true, boots: '#141210', bootH: 0.22 },
}

// ───────────── Старгород ─────────────

/**
 * Дворник Тихон: «старик дворник», «согнутого в колесо дворника», «зубы росли не подряд, а через один»,
 * «ударяясь картузом»; «новыми валенками Тихона» (гл. XI). «Тяжелого во сне, как комод».
 */
export const TIKHON: DollLook = {
  id: 'tikhon',
  h: 1.66,
  build: 1.0,
  belly: 0.2,
  skin: '#cf9f80',
  face: { age: 0.95 },
  hair: { color: '#9a958c', style: 'thin' },
  beard: { color: '#9a958c', style: 'wild', size: 0.9 },
  stache: { color: '#8a857c', style: 'walrus', size: 0.8 },
  outfit: { top: 'jacket', coat: '#4a4236', kosovorotka: true, shirt: '#7a6a58', legs: '#3d362e', boots: '#5d5852', bootH: 0.34 },
  hat: { type: 'cap', color: '#2d2723', band: '#1b1714' },
}

/**
 * Завхоз 2-го дома Старсобеса Александр Яковлевич (Альхен): «застенчивый ворюга», «хорошо бритые щечки всегда
 * горели румянцем»; «в серой толстовке из того же туальденора и в туальденоровых брюках»; «мышиная толстовочка».
 */
export const ALKHEN: DollLook = {
  id: 'alkhen',
  h: 1.76,
  build: 1.0,
  belly: 0.3,
  skin: '#e2a88e',
  pegTint: 0.32,
  hair: { color: '#6b5a48', style: 'crop' },
  outfit: { top: 'shirt', coat: '#8a8780', belt: '#5a5650', legs: '#8a8780', boots: '#2a2420', bootH: 0 },
}
/** На Первое мая (гл. XIII): «с большим красным бантом на груди». Бант — в сцене, на груди куклы. */
export const ALKHEN_BOW = ALKHEN

/** Старухи 2-го дома Старсобеса: «седеньких старушек в платьях из наидешевейшего туальденора мышиного цвета». */
export const STARUKHI: DollLook[] = [0, 1, 2, 3, 4].map((i) => ({
  id: `starukha-${i}`,
  h: 1.5 + (i % 3) * 0.03,
  female: true,
  belly: 0.15 + (i % 2) * 0.15,
  skin: '#d9b9a0',
  face: { age: 1 },
  hair: { color: ['#c9c6c0', '#b8b4ac', '#d4d1ca'][i % 3], style: 'bun' as const },
  outfit: { top: 'dress' as const, coat: '#8a8680', legs: '#8a8680', boots: '#3a3430', bootH: 0 },
  hat: i % 2 ? { type: 'kerchief' as const, color: '#7f7b74' } : undefined,
}))

/**
 * Елена Станиславовна Боур, гадалка: «пасть пятидесятилетней женщины»; «тяжело передвигаясь на плоских ступнях.
 * Ее полуразвалившийся бюст вяло прыгал в перекрашенной кофточке. На голове рос веничек седеющих волос»;
 * «по-кухарочьи вытерла руки о передник». Когда-то — «к поцелуям зовущая, вся такая воздушная».
 */
export const BOUR: DollLook = {
  id: 'bour',
  h: 1.6,
  female: true,
  belly: 0.45,
  skin: '#d8b498',
  face: { age: 0.7 },
  hair: { color: '#a8a39a', style: 'bun' },
  outfit: { top: 'dress', coat: '#6b4a5a', apron: '#cfc6b0', legs: '#4a3a3a', boots: '#2a2420', bootH: 0 },
}

/**
 * Виктор Михайлович Полесов, слесарь-интеллигент: «лицо оперного дьявола, которого тщательно мазали сажей,
 * перед тем как выпустить на сцену. Его черное лицо блестело на солнце. Белки глаз были желтоваты».
 * «Кипучий лентяй». Набирает воду «в бидон из-под бензина».
 */
export const POLESOV: DollLook = {
  id: 'polesov',
  h: 1.72,
  thin: 0.5,
  skin: '#2c2622',
  pegTint: 0.82,
  hair: { color: '#1a1512', style: 'crop' },
  outfit: { top: 'shirt', coat: '#3e3a36', belt: '#1e1a17', legs: '#33302c', boots: '#1d1915', bootH: 0.12 },
  hat: { type: 'kepka', color: '#2e2a26' },
}

/**
 * Вдова Грицацуева: «в пушистой шали»; торгует бакалеей; гл. XIV: «арбузные груди, нос — обухом, расписные щеки
 * и мощный затылок». «Знойная женщина — мечта поэта».
 */
export const GRITSA: DollLook = {
  id: 'gritsa',
  h: 1.7,
  female: true,
  build: 1.14,
  belly: 0.7,
  skin: '#e6b896',
  pegTint: 0.3,
  hair: { color: '#6a3e22', style: 'bun' },
  outfit: { top: 'dress', coat: '#7a3a2a', shawl: '#d8a24a', legs: '#5a2a20', boots: '#2a2018', bootH: 0 },
}

/**
 * Варфоломей Коробейников, заведующий архивом: «маленького старичка — чистюлю с необыкновенно гибкой спиной»;
 * «бывшего чиновника канцелярии градоначальства». Спина «пришла в движение и утвердительно выгнулась».
 */
export const KOROB: DollLook = {
  id: 'korob',
  h: 1.52,
  thin: 0.75,
  skin: '#dcc0a6',
  face: { age: 1 },
  hair: { color: '#cfcac0', style: 'thin' },
  stache: { color: '#cfcac0', style: 'brush', size: 0.7 },
  outfit: { top: 'jacket', coat: '#3a3a3e', shirt: '#efe8d8', tie: '#1c1915', legs: '#3a3a3e', boots: '#1d1915', bootH: 0 },
}

// ───────────── Ипполит Матвеевич: Москва и дальше ─────────────

/** Гл. XXIII: «у которого на голове уже пророс серебряный газончик»; баронские сапоги, лунный жилет. */
export const IPPOLIT_LAWN: DollLook = { ...IPPOLIT, id: 'ipp-lawn', hair: { color: '#c9ccc9', style: 'crop' }, brows: '#b9bcb9', stache: undefined, stubble: undefined }
export const IPPOLIT_LAWN_HAT: DollLook = { ...IPPOLIT_LAWN, id: 'ipp-lawn-hat', hat: IPPOLIT_BALD_HAT.hat }
/** Гл. XXXIII: «Отросшие слегка усы». */
export const IPPOLIT_REGROWN: DollLook = { ...IPPOLIT_LAWN, id: 'ipp-regrown', stache: { color: '#c3c6c3', style: 'brush', size: 0.85 } }
/** Он же на берегу, в касторовой шляпе (гл. XXXI: пристань в Нижнем). */
export const IPPOLIT_REGROWN_HAT: DollLook = { ...IPPOLIT_REGROWN, id: 'ipp-regrown-hat', hat: IPPOLIT_BALD_HAT.hat }
/** Гл. XXXV–XXXVI: «рваный люстриновый пиджак» — нищий у Провала. */
export const IPPOLIT_RAGGED: DollLook = {
  ...IPPOLIT_REGROWN,
  id: 'ipp-ragged',
  outfit: { ...IPPOLIT.outfit, coat: '#4f4a62', shiny: false, vest: '#a8b2ba', vestStars: true, tie: undefined, boots: '#3a2e24' },
}
/** Гл. XXXIX: «белый пикейный костюм и морская фуражка с золотым клеймом неизвестного яхт-клуба». */
export const IPPOLIT_WHITE: DollLook = {
  ...IPPOLIT_REGROWN,
  id: 'ipp-white',
  outfit: { top: 'jacket', coat: '#efebe0', shirt: '#f6f2e6', tie: '#2a2522', legs: '#efebe0', boots: '#2f241d', bootH: 0.13, squareToe: true },
  hat: { type: 'cap', color: '#1d2230', band: '#d7a03a' },
}
/**
 * Гл. XL: «в лунном жилете»; «отросший ус торчал уже не параллельно земной поверхности, а почти перпендикулярно,
 * как у пожилого кота»; «тряс седыми космами».
 */
export const IPPOLIT_FINAL: DollLook = {
  ...IPPOLIT,
  id: 'ipp-final',
  hair: { color: '#c9ccc9', style: 'long' },
  brows: '#b9bcb9',
  stache: { color: '#c3c6c3', style: 'tufts', size: 1.1 },
}

// ───────────── Отец Федор: дальше ─────────────

/** Гл. XXVII: утиный картуз унесло в Дон — теперь «английский кепи», пальто — на руке. */
export const FYODOR_KEPI: DollLook = { ...FYODOR_SHIRT, id: 'fyodor-kepi', hat: { type: 'kepka', color: '#6a6458' } }

// ───────────── Остап: третья часть ─────────────

/** Гл. XXXIX: «Купил дивный серый в яблоках костюм»; «Бендер учтиво снял шляпу». */
export const OSTAP_GREY: DollLook = {
  ...OSTAP_DANDY,
  id: 'ostap-grey',
  outfit: { ...OSTAP_DANDY.outfit, coat: '#8f9196', legs: '#8f9196', vest: undefined, shirt: '#efe8d8', tie: '#7a2a24', scarf: undefined },
  hat: { type: 'felt', color: '#b8b2a4', band: '#3a342c' },
}

// ───────────── Москва ─────────────

/**
 * Лиза Калачова: «Лиза поспешно с затылка на лоб натягивала голубую вязаную шапочку»; «смахнула с кофточки крошки»;
 * вегетарианка, «воспитываемой на морковке». Ей двадцать лет.
 */
export const LIZA: DollLook = {
  id: 'liza',
  h: 1.6,
  female: true,
  thin: 0.4,
  skin: '#e8c4a6',
  hair: { color: '#7a5634', style: 'crop' },
  outfit: { top: 'dress', coat: '#c9b48e', legs: '#c9b48e', boots: '#2a2018', bootH: 0 },
}
export const LIZA_CAP: DollLook = { ...LIZA, id: 'liza-cap', hat: { type: 'cloche', color: '#5b86c4', band: '#4a72ae' } }

/** Коля Калачов, копировщик чертёжного бюро «Техносила»: в романе не описан — молодой, в толстовке. */
export const KOLYA: DollLook = {
  id: 'kolya',
  h: 1.74,
  thin: 0.55,
  skin: '#e2bc9c',
  hair: { color: '#9a7a50', style: 'crop' },
  outfit: { top: 'shirt', coat: '#b8b4aa', belt: '#3a2e24', legs: '#3c3c44', boots: '#2a2420', bootH: 0 },
}

/**
 * Эллочка Щукина: «лоб приятной высоты и выпуклости, большие влажные глаза, милейший в Московской губернии носик»;
 * «потеряла прекрасную черную косу и перекрасила волосы в рыжий цвет». Дома: «халатик, переделанный из толстовки
 * Эрнеста Павловича и отороченный загадочным мехом» — «Это мексиканский тушкан» (мех, «крашенный зеленой акварелью»);
 * «маленькая», «подбородок с маленьким, нарисованным тушью пятнышком».
 */
export const ELLOCHKA: DollLook = {
  id: 'ellochka',
  h: 1.56,
  female: true,
  thin: 0.35,
  skin: '#ecc8aa',
  hair: { color: '#c0582a', style: 'crop' },
  outfit: { top: 'dress', coat: '#8f969c', fur: '#5f7a48', legs: '#8f969c', boots: '#3a2a22', bootH: 0 },
}
/** На выход: «очень миленькую крепдешиновую кофточку», шляпка. */
export const ELLOCHKA_OUT: DollLook = { ...ELLOCHKA, id: 'ellochka-out', outfit: { ...ELLOCHKA.outfit, coat: '#c86a74', fur: '#6b5240' }, hat: { type: 'cloche', color: '#2a2630', band: '#c8321f' } }

/** Инженер Эрнест Павлович Щукин: «взрослый усатый человек с высшим образованием»; ходит в толстовке. */
export const ERNEST: DollLook = {
  id: 'ernest',
  h: 1.78,
  build: 1.0,
  skin: '#e0b898',
  hair: { color: '#5a4a3a', style: 'crop' },
  stache: { color: '#4a3a2c', style: 'brush', size: 1.05 },
  outfit: { top: 'shirt', coat: '#7d7a72', belt: '#2a2420', legs: '#3c3a38', boots: '#1d1915', bootH: 0 },
}
/** «…абсолютно голый и покрытый мыльной пеной» (гл. XXIII, XXV): тело в цвет кожи; пену добавляет сцена. */
export const ERNEST_NAKED: DollLook = {
  ...ERNEST,
  id: 'ernest-naked',
  // без пуговиц и ворота толстовки — они проступили бы на голом теле
  outfit: { top: 'shirt', coat: '#e0b898', shirt: '#e0b898', buttons: '#e0b898', legs: '#e0b898', boots: '#d8ae8e', bootH: 0 },
}

/**
 * Авессалом Владимирович Изнуренков, остряк: «мужчина в костюме лодзинских коричневых цветов. Он размахивал пухлыми
 * руками, наклонялся, прыгал и отскакивал, словно играл в теннис»; «полными ножками», «выбритым подбородочком»,
 * «волосатыми руками».
 */
export const IZNUR: DollLook = {
  id: 'iznur',
  h: 1.66,
  build: 1.06,
  belly: 0.55,
  skin: '#e2b494',
  hair: { color: '#3a2c22', style: 'thin' },
  outfit: { top: 'jacket', coat: '#7a5638', shirt: '#e8dfcc', tie: '#a8742a', legs: '#6a4a30', stripes: true, boots: '#2a2018', bootH: 0 },
}
/** Гл. XXIII: «Он был в пальто, из-под которого виднелись лиловые кальсоны. В руке он держал брюки». */
export const IZNUR_COAT: DollLook = { ...IZNUR, id: 'iznur-coat', outfit: { top: 'coat', coat: '#3e3a36', len: 0.25, legs: '#9a78ae', boots: '#2a2018', bootH: 0 } }

/** Репортёр «Станка» Персицкий: «— Я сам в желтых ботинках»; в третьей части — «цейсовский бинокль», шляпа. */
export const PERSICK: DollLook = {
  id: 'persick',
  h: 1.76,
  thin: 0.5,
  skin: '#dfb594',
  hair: { color: '#3a2a1e', style: 'crop' },
  outfit: { top: 'jacket', coat: '#6c6a66', shirt: '#e8e2d2', tie: '#3a4a6a', legs: '#5a5856', boots: '#d2a03a', bootH: 0 },
  hat: { type: 'kepka', color: '#6e6a62' },
}

/** Никифор Ляпис-Трубецкой: «очень молодой человек с бараньей прической и нескромным взглядом»; «брюки из белой рогожи». */
export const LYAPIS: DollLook = {
  id: 'lyapis',
  h: 1.75,
  thin: 0.6,
  skin: '#e6c2a2',
  hair: { color: '#b08a5a', style: 'curls' },
  outfit: { top: 'shirt', coat: '#5a6a7a', belt: '#2a2420', legs: '#e6dfcc', boots: '#2a2420', bootH: 0 },
}

// ───────────── «Союз меча и орала» (Старгород, гл. XIV, XIX, XXVII) ─────────────

/**
 * Кислярский, председатель «Одесской бубличной артели»: «выставив вперед свой яйцевидный животик, опоясанный широким
 * дачным поясом с накладным карманчиком для часов»; «поблескивая глазками». С ним — «допровская корзинка».
 */
export const KISL: DollLook = {
  id: 'kisl',
  h: 1.62,
  build: 0.98,
  belly: 0.75,
  skin: '#e0b090',
  hair: { color: '#2a2018', style: 'thin' },
  outfit: { top: 'shirt', coat: '#c8bfa8', belt: '#6a4a2a', legs: '#4a4640', boots: '#2a2018', bootH: 0 },
}
/** Гл. XXXIX: «в чесучовом костюме и канотье». */
export const KISL_SUMMER: DollLook = { ...KISL, id: 'kisl-summer', outfit: { top: 'jacket', coat: '#d8c8a0', shirt: '#efe8d8', legs: '#d8c8a0', boots: '#e8e0d0', bootH: 0 }, hat: { type: 'boater', color: '#e2cf96', band: '#1c1915' } }

/** Дядьев, хозяин «Быстроупака», «губернатор»: «рассудительный»; «гордо рассматривал свои сапоги». */
export const DYADYEV: DollLook = {
  id: 'dyadyev',
  h: 1.74,
  build: 1.04,
  belly: 0.25,
  skin: '#d9ab8c',
  hair: { color: '#5a4632', style: 'crop' },
  beard: { color: '#5a4632', style: 'spade', size: 0.8 },
  outfit: { top: 'jacket', coat: '#3e4a3c', kosovorotka: true, shirt: '#c9b98a', legs: '#33302c', boots: '#1d1915', bootH: 0.3 },
}
/** Максим Петрович Чарушников, бывший гласный городской думы: «тучный старик». */
export const CHARUSH: DollLook = {
  id: 'charush',
  h: 1.7,
  build: 1.1,
  belly: 0.85,
  skin: '#dca88c',
  face: { age: 0.9 },
  hair: { color: '#c4c0b8', style: 'thin' },
  stache: { color: '#c4c0b8', style: 'walrus', size: 1 },
  outfit: { top: 'jacket', coat: '#3a3836', vest: '#4a4642', shirt: '#efe8d8', tie: '#1c1915', legs: '#3a3836', boots: '#1d1915', bootH: 0 },
}
/** Никеша и Владя: «вполне созревшие недотепы», «лет под тридцать». */
export const NIKESHA: DollLook = {
  id: 'nikesha',
  h: 1.78,
  thin: 0.5,
  skin: '#e2bc9c',
  hair: { color: '#a8885a', style: 'bowl' },
  outfit: { top: 'shirt', coat: '#6a7a5a', kosovorotka: true, belt: '#2a2420', legs: '#3a3a40', boots: '#1d1915', bootH: 0.28 },
}
export const VLADYA: DollLook = { ...NIKESHA, id: 'vladya', h: 1.7, hair: { color: '#5a4430', style: 'crop' }, outfit: { ...NIKESHA.outfit, coat: '#7a5a4a' } }

// ───────────── Третья часть ─────────────

/** Монтёр театра Колумба Мечников (гл. XXX–XXXI, XXXVI, XXXVIII): в романе не описан — рабочая одежда, кепка, усы. */
export const MECHNIKOV: DollLook = {
  id: 'mechnikov',
  h: 1.72,
  build: 1.04,
  skin: '#d4a080',
  hair: { color: '#4a3a2a', style: 'crop' },
  stache: { color: '#3a2c20', style: 'brush', size: 1 },
  outfit: { top: 'shirt', coat: '#4a5058', belt: '#1e1a17', legs: '#3a3e44', boots: '#1d1915', bootH: 0.2 },
  hat: { type: 'kepka', color: '#3e3a36' },
}
