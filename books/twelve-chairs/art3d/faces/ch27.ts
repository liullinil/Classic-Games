// Лица говорящих главы XXVII — для портретов-фотокарточек (действуют с этой главы, пока следующая не задаст свои).
// Полесов — в кепке, как в очередях; Кислярский — в летнем картузе (говорит больше на улице); Дядьев — без шапки
// (выбегает из дому); Генриетта — в домашнем платье; Рубенс — в котелке; прокурор — во френче, в пенсне;
// вдова — в пушистой шали; Варфоломеич — «вертлявый старичок»; отец Федор — уже в «английском кепи»
// (письмо пишется вечером того дня, когда ветер унес в Дон картузик). Попугай — рисованный медальон
// (art/speakers/ch27.ts): кукольного лица у птицы нет.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { DYADYEV, FYODOR_KEPI, GRITSA, KOROB, NIKESHA, POLESOV } from '../cast'
import { GENRIETTA, GRAZHDANE, KISL_OUT, PROKUROR, RUBENS } from '../cast/ch27'

export const faces: Record<string, DollLook> = {
  polesov: POLESOV,
  kisl: KISL_OUT,
  dyadyev: DYADYEV,
  genrietta: GENRIETTA,
  rubens: RUBENS,
  prokuror: PROKUROR,
  nikvla: NIKESHA,
  grazhdane: GRAZHDANE[0],
  gritsa: GRITSA,
  korob: KOROB,
  fyodor: FYODOR_KEPI,
}
