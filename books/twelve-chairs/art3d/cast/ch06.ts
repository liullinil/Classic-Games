// Куклы главы VI «Брильянтовый дым»: перемены главных героев за ночь в дворницкой и герои снов.
// Главные внешности — в art3d/cast.ts (Ипполит Матвеевич крашеный IPPOLIT_DYED_COAT, Остап OSTAP, Тихон TIKHON);
// здесь — то, что видно только в этой главе (и утром главы VII).

import type { DollLook, OutfitSpec } from '../../../../src/stage3d/doll-parts'
import { BEZENCHUK, IPPOLIT, IPPOLIT_DYED, IPPOLIT_DYED_COAT, OSTAP } from '../cast'

/**
 * «Ипполит Матвеевич снял с головы пятнистую касторовую шляпу, расчесал усы…» — дальше весь вечер в пальто
 * с осыпавшимся бархатным воротником, но без шляпы (шляпа лежит рядом на лавке — предметом сцены).
 */
export const IPP_COAT_BARE: DollLook = { ...IPPOLIT_DYED_COAT, id: 'ipp-dyed-coat-bare', hat: undefined }

/**
 * Рубашка Ипполита Матвеевича — пальто, люстриновый пиджачок и лунный жилет сняты на ночь. Жилеты поверх рубашки
 * (лунный «в мелкую серебряную звезду», под ним «гарусный, ярко-голубой») сцена надевает накладкой на корпус.
 * Брюки и сапоги — те же «довоенные штучные», с тесемками у щиколоток.
 */
export const IPP_SHIRT_OUTFIT: OutfitSpec = {
  top: 'shirt',
  coat: '#e6dfcd',
  shirt: '#efe8d8',
  buttons: '#8a8070',
  legs: IPPOLIT.outfit.legs,
  stripes: true,
  tied: true,
  boots: IPPOLIT.outfit.boots,
  bootH: IPPOLIT.outfit.bootH,
  squareToe: true,
}
export const IPP_SHIRT: DollLook = { ...IPPOLIT_DYED, id: 'ipp-dyed-shirt', outfit: IPP_SHIRT_OUTFIT }

/**
 * «…снял с себя шерстяные напульсники, баронские сапоги и, оставшись в заштопанном егерском белье, посапывая,
 * полез под одеяло». Егерское бельё — серовато-бежевая шерстяная фуфайка и кальсоны; ноги босые.
 */
export const IPP_LINEN_OUTFIT: OutfitSpec = { top: 'shirt', coat: '#c2b69a', shirt: '#c2b69a', buttons: '#7a6e58', legs: '#bfb397', boots: '#cfa98a', bootH: 0 }
export const IPP_LINEN: DollLook = { ...IPPOLIT_DYED, id: 'ipp-dyed-linen', outfit: IPP_LINEN_OUTFIT }

/**
 * «У Остапа под пиджаком оказалась рубашка «ковбой» в черную и красную клетку. Под ковбойкой не было уже больше
 * ничего». У точёной куколки клетки нет — рубашка красная (красное уцелевает в сепии) с чёрным воротом и планкой.
 */
export const OSTAP_COWBOY: DollLook = {
  ...OSTAP,
  id: 'ostap-cowboy',
  outfit: { top: 'shirt', coat: '#a5302a', shirt: '#1e1a18', buttons: '#1e1a18', legs: OSTAP.outfit.legs, boots: OSTAP.outfit.boots, bootH: 0 },
}

// ───────────── сны ─────────────

/** «Воробьянинову привиделись сны черные: … гробовых дел мастер Безенчук в смокинге, но небритый». */
export const BEZ_SMOKING: DollLook = {
  ...BEZENCHUK,
  id: 'bez-smoking',
  outfit: { top: 'jacket', coat: '#17140f', shiny: true, shirt: '#f2eee2', tie: '#0e0c0a', legs: '#17140f', boots: '#0e0c0a', bootH: 0 },
  hat: undefined,
}

/**
 * «Остап видел … заведующего Маслотрестом»: начальник — в толстовке под ремешок, с портфелем и пузом;
 * во сне держит брусок масла.
 */
export const MASLOTREST: DollLook = {
  id: 'maslotrest',
  h: 1.7,
  build: 1.08,
  belly: 0.95,
  skin: '#e2b494',
  pegTint: 0.3,
  hair: { color: '#4a3a2c', style: 'thin' },
  stache: { color: '#4a3a2c', style: 'brush', size: 0.9 },
  outfit: { top: 'shirt', coat: '#9c9584', belt: '#3a2e24', legs: '#4a4640', boots: '#2a2018', bootH: 0.3 },
  hat: { type: 'kepka', color: '#5a5448' },
}

/**
 * «…и Тараса Бульбу, продающего открытки с видами Днепростроя»: старый запорожец — долгие сивые усы, бритая голова
 * под высокой шапкой, красный жупан с кушаком, широкие синие шаровары, сапоги.
 */
export const TARAS: DollLook = {
  id: 'taras',
  h: 1.86,
  build: 1.22,
  belly: 0.55,
  skin: '#cf9c7c',
  pegTint: 0.3,
  stache: { color: '#bdb8ac', style: 'long', size: 0.9 },
  outfit: { top: 'coat', coat: '#8e2a1e', len: 0.28, buttons: '#d7a03a', sash: '#d7a03a', legs: '#2f4e86', boots: '#5a2a1a', bootH: 0.3 },
  hat: { type: 'papakha', color: '#3a2e26' },
}
