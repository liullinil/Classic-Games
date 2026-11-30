// Лица говорящих главы XV — для портретов-фотокарточек.
// В главе никто не говорит: это авторское отступление о статистике, а концессионеры спят. Лица задаются такими,
// какими герои едут в Москву: Ипполит Матвеевич — бритый, в пенсне (на портрете без шляпы); Остап — франт
// с кремовой кепкой и шарфом румынского оттенка.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT_BALD, OSTAP_DANDY } from '../cast'

export const faces: Record<string, DollLook> = {
  ipp: IPPOLIT_BALD,
  ostap: OSTAP_DANDY,
}
