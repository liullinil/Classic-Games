// Лица говорящих главы XXXIV «Междупланетный шахматный конгресс» — для портретов-фотокарточек (действуют с этой
// главы дальше). Ипполит Матвеевич — с «отросшими слегка усами» и «серебряным газончиком»; Остап — в «зеленом
// походном пиджаке» и кремовой кепке; одноглазый председатель шахсекции; васюкинские любители — старик с бородой
// лопатой; брюнет, которому Остап проиграл первым; Капабланка — в светлой шляпе; невообразимая толпа — «мордатый
// иностранец» с фуникулёра.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { BRYUNET, CAPABLANCA, INOSTRANETS, IPPOLIT_REGROWN, ODNOGLAZY, OSTAP_DANDY, V_STARIK } from '../cast/ch34'

export const faces: Record<string, DollLook> = {
  ipp: IPPOLIT_REGROWN,
  ostap: OSTAP_DANDY,
  odnoglazy: ODNOGLAZY,
  vasyuk: V_STARIK,
  brunet: BRYUNET,
  capa: CAPABLANCA,
  nmtolpa: INOSTRANETS,
}
