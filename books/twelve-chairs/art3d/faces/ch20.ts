// Лица говорящих главы XX — для портретов-фотокарточек.
// Ипполит Матвеевич в Москве — бритый, в пенсне (на портрете без шляпы); Лиза — в голубой вязаной шапочке (вечер
// на улице); отец Федор — «в синей косоворотке» (пишет жене с харьковского вокзала).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { FYODOR_SHIRT, IPPOLIT_BALD, LIZA_CAP } from '../cast'
import { KONF, LIHACH, OFICIANT, OFICIANT2, PFEFER } from '../cast/ch20'

export const faces: Record<string, DollLook> = {
  ipp: IPPOLIT_BALD,
  liza: LIZA_CAP,
  fyodor: FYODOR_SHIRT,
  pfefer: PFEFER,
  oficiant: OFICIANT,
  oficianty: OFICIANT2,
  konf: KONF,
  lihach: LIHACH,
}
