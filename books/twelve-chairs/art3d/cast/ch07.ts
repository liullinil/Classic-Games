// Куклы главы VII «Следы «Титаника»»: Ипполит Матвеевич меняется на глазах — зелёный, в цветах солнечного спектра,
// без усов, бритый. Главные внешности — в art3d/cast.ts (IPPOLIT_GREEN, IPPOLIT_SPECTRUM, IPPOLIT_BALD — в пиджачке;
// Остап — OSTAP_VEST, в голубом жилете Воробьянинова). Рубашка и егерское бельё — из главы VI (cast/ch06.ts).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT_BALD, IPPOLIT_GREEN, IPPOLIT_SPECTRUM } from '../cast'
import { IPP_LINEN_OUTFIT, IPP_SHIRT_OUTFIT } from './ch06'

/**
 * Утро: «В зеркальце отразились большой нос и зеленый, как молодая травка, левый ус… Правый ус был того же
 * омерзительного цвета» — ещё в егерском белье. Чёрный «центр каре» сцена кладёт на макушку накладкой.
 */
export const IPP_LINEN_GREEN: DollLook = { ...IPPOLIT_GREEN, id: 'ipp-green-linen', outfit: IPP_LINEN_OUTFIT }

/** «Снимайте пиджак!» — перекраска: в рубашке (лунный жилет — накладкой сцены), волосы и усы зелёные. */
export const IPP_SHIRT_GREEN: DollLook = { ...IPPOLIT_GREEN, id: 'ipp-green-shirt', outfit: IPP_SHIRT_OUTFIT }

/** «…неожиданно окрасил голову и усы Ипполита Матвеевича в краски солнечного спектра». */
export const IPP_SHIRT_SPECTRUM: DollLook = { ...IPPOLIT_SPECTRUM, id: 'ipp-spectrum-shirt', outfit: IPP_SHIRT_OUTFIT }

/** «Разыскав ножницы, Бендер мигом отхватил усы, они бесшумно свалились на пол» — голова ещё радужная. */
export const IPP_SHIRT_CUT: DollLook = { ...IPPOLIT_SPECTRUM, id: 'ipp-cut-shirt', stache: undefined, stubble: undefined, outfit: IPP_SHIRT_OUTFIT }

/** «Готово… Теперь вы похожи на Боборыкина, известного автора-куплетиста» — бритый наголо, в рубашке. */
export const IPP_SHIRT_BALD: DollLook = { ...IPPOLIT_BALD, id: 'ipp-bald-shirt', outfit: IPP_SHIRT_OUTFIT }
