// Куклы главы XL «Сокровище» — последней главы романа. Главные — в art3d/cast.ts:
//   Ипполит Матвеевич — IPPOLIT_FINAL («отросший ус торчал уже не параллельно земной поверхности, а почти
//   перпендикулярно, как у пожилого кота»; «тряс седыми космами»), в начале главы — «без пиджака, в лунном жилете,
//   осыпанном мелкой серебряной звездой» (IPPOLIT_SHIRT: жилет со звёздами надевает на куклу сцена shvarts);
//   ночью — в «грязной адмиральской фуражке» (её тоже надевает сцена: parts/klub40.ts → yachtCap);
//   Остап — OSTAP_GREY («серый в яблоках костюм» и шляпа из Тифлиса, гл. XXXIX); спит — без пиджака и шляпы
//   (OSTAP_SHIRT: «вынул из висящего на стуле пиджака Остапа двадцать пять рублей и плоскогубцы»).
// Здесь — сторож клуба железнодорожников, пьяный у пивной «Орел» и «другие люди», которым служит сокровище.
// Сцены: shvarts (комната Иванопуло, Сивцев Вражек — parts/shvarts40.ts), zhdklub (клуб на Каланчевской площади).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT_FINAL, OSTAP_GREY } from '../cast'

export { IPPOLIT_FINAL, IZNUR, OSTAP_GREY } from '../cast'

// ───────────── концессионеры в комнате Иванопуло ─────────────

/**
 * «В дождливый день конца октября Ипполит Матвеевич без пиджака, в лунном жилете, осыпанном мелкой серебряной
 * звездой, хлопотал в комнате Иванопуло»: рукава рубашки; жилет — отдельной деталью (сцена).
 */
export const IPPOLIT_SHIRT: DollLook = {
  ...IPPOLIT_FINAL,
  id: 'ipp-final-shirt',
  outfit: { ...IPPOLIT_FINAL.outfit, coat: '#efe8d8', shiny: false, vest: '#cdd8e2', vestStars: true, buttons: '#d8d0bc' },
}

/** Остап спит: пиджак висит на стуле, шляпа снята, башмаки под стулом — рубашка, серые брюки тифлисского костюма, носки. */
export const OSTAP_SHIRT: DollLook = {
  ...OSTAP_GREY,
  id: 'ostap-grey-shirt',
  outfit: { top: 'shirt', coat: '#efe8d8', shirt: '#efe8d8', buttons: '#cfc8b8', legs: '#8f9196', boots: '#2c3a2e', bootH: 0 },
  hat: undefined,
}

// ───────────── Сивцев Вражек ─────────────

/** «Из пивной «Орел» вытолкнули пьяного. Пьяный заорал». Мастеровой в мятом пиджаке, кепка набекрень. */
export const PYANY: DollLook = {
  id: 'pyany40',
  h: 1.7,
  build: 1.06,
  belly: 0.35,
  skin: '#d8a084',
  pegTint: 0.4,
  face: { cheeks: 0.4, nose: { tip: 1.3, color: '#c46a56' } },
  hair: { color: '#4a3a2a', style: 'crop' },
  stache: { color: '#4a3a2a', style: 'brush', size: 1 },
  outfit: { top: 'jacket', coat: '#4a4640', shirt: '#b8ae9a', legs: '#3a3a3e', boots: '#1d1915', bootH: 0 },
  hat: { type: 'kepka', color: '#5a5448' },
}

// ───────────── клуб железнодорожников ─────────────

/**
 * «Он увидел сторожа в брезентовой спецодежде и в холодных сапогах. Сторож был очень стар и, как видно, добр»;
 * «Ипполит Матвеевич страдальчески смотрел на румяного старика»; «румяный страж».
 */
export const STOROZH40: DollLook = {
  id: 'storozh40',
  h: 1.62,
  build: 1.02,
  belly: 0.3,
  skin: '#e89a80',
  pegTint: 0.6,
  face: { age: 1, cheeks: 0.7, nose: { tip: 1.25 } },
  hair: { color: '#ece8de', style: 'thin' },
  brows: '#e4e0d6',
  beard: { color: '#f0ece2', style: 'full', size: 0.9 },
  stache: { color: '#ece8de', style: 'walrus', size: 0.9 },
  outfit: { top: 'coat', coat: '#a89668', len: 0.26, buttons: '#5a4a30', legs: '#8f7f58', belt: '#4a3a28', boots: '#3a2e22', bootH: 0.32 },
  hat: { type: 'cap', color: '#8f7f58', band: '#6a5a3e' },
}

/** «Оно перешло на службу другим людям»: железнодорожник в форменной тужурке и фуражке. */
export const KLUB_ZHD: DollLook = {
  id: 'klub-zhd',
  h: 1.75,
  build: 1.08,
  skin: '#d8ac8c',
  hair: { color: '#3a2e24', style: 'crop' },
  stache: { color: '#3a2e24', style: 'brush', size: 1 },
  outfit: { top: 'shirt', coat: '#2a3040', buttons: '#c9a24a', belt: '#1c1915', legs: '#2a3040', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'cap', color: '#2a3040', band: '#3a5a48' },
}
/** Молодой рабочий — в косоворотке и кепке (планерная мастерская, бильярдная). */
export const KLUB_YUN: DollLook = {
  id: 'klub-yun',
  h: 1.72,
  thin: 0.3,
  skin: '#deb494',
  hair: { color: '#6a4e30', style: 'crop' },
  outfit: { top: 'shirt', coat: '#c8c0a8', kosovorotka: true, belt: '#3a2a1e', legs: '#3e3e44', boots: '#2a2018', bootH: 0.28 },
  hat: { type: 'kepka', color: '#6a6458' },
}
/** Физкультурник — белая майка, тёмные трусы до колен (гимнастический зал). */
export const KLUB_FIZ: DollLook = {
  id: 'klub-fiz',
  h: 1.74,
  build: 1.1,
  thin: 0.2,
  skin: '#deb090',
  hair: { color: '#2a2018', style: 'crop' },
  outfit: { top: 'shirt', coat: '#f0ece0', buttons: '#f0ece0', legs: '#2a2e3a', boots: '#e8e0d0', bootH: 0 },
}
/** Няня в детских яслях — белый халат, белая косынка. */
export const KLUB_NYANYA: DollLook = {
  id: 'klub-nyanya',
  h: 1.62,
  female: true,
  belly: 0.3,
  skin: '#e8c4a4',
  hair: { color: '#5a3e26', style: 'bun' },
  outfit: { top: 'dress', coat: '#f2eee4', apron: '#fbf8f0', legs: '#f2eee4', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#f6f2e8' },
}
/** Читательница в библиотеке — тёмное платье, красная косынка. */
export const KLUB_CHIT: DollLook = {
  id: 'klub-chit',
  h: 1.64,
  female: true,
  thin: 0.3,
  skin: '#e6c0a0',
  hair: { color: '#3a2a1e', style: 'crop' },
  outfit: { top: 'dress', coat: '#3e4654', legs: '#3e4654', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kerchief', color: '#c8321f' },
}
