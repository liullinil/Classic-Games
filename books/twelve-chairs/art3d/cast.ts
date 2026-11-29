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
