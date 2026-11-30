// Лица говорящих главы XXI «Экзекуция» — для портретов-фотокарточек (действуют с этой главы дальше).
// Ипполит Матвеевич — бритый, в пенсне (на портрете без шляпы); Остап — щёголь в кремовой кепке; незнакомец
// «в костюме лодзинских коричневых цветов» — будущий Изнуренков; вестник с Варсонофьевского — тот же мальчик,
// что в главе XXII ведёт Остапа к дому Эллочки.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT_BALD, IZNUR, KOLYA, OSTAP_DANDY } from '../cast'
import { AUKCIONIST, PUBLIKA } from '../cast/ch18'
import { BARYSHNYA21, GONETS, KAZARM, LYUBITEL } from '../cast/ch21'
import { BESPRIZORNY_V } from '../cast/ch22'

export const faces: Record<string, DollLook> = {
  ipp: IPPOLIT_BALD,
  ostap: OSTAP_DANDY,
  auct: AUKCIONIST,
  lyub: LYUBITEL,
  dama: PUBLIKA[4],
  barysh: BARYSHNYA21,
  lodz: IZNUR,
  kolya: KOLYA,
  besp: BESPRIZORNY_V,
  malch: KAZARM,
  gonets: GONETS,
}
