// Лица говорящих главы XXIX — для портретов-фотокарточек (действуют с этой главы дальше).
// Ляпис — «очень молодой человек с бараньей прической и нескромным взглядом», в брюках из белой рогожи;
// Персицкий — в кепке и желтых ботинках; редакторы ведомственных журналов; «присутствующие» — сотрудники «Станка».

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { POET } from '../cast/ch24'
import { GIGRO, KONKURENT, LYAPIS, MORZIST, NAPERNIKOV, PERSICK } from '../cast/ch29'

export const faces: Record<string, DollLook> = {
  lyapis: LYAPIS,
  gigro: GIGRO,
  morzist: MORZIST,
  napernikov: NAPERNIKOV,
  konkurent: KONKURENT,
  persick: PERSICK,
  prisut: POET,
}
