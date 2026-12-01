// Говорящие главы XXVII «Замечательная допровская корзинка». Портреты-фотокарточки снимаются с кукол
// (лица — art3d/faces/ch27.ts). Полесов (polesov), Кислярский (kisl), Дядьев (dyadyev), Никеша и Владя (nikvla),
// вдова (gritsa), Варфоломеич (korob) и отец Федор (fyodor) — заданы раньше.

import type { SpeakerDef } from '../../../../src/engine/types'

export const speakers: Record<string, SpeakerDef> = {
  /** «— Куда очередь стоит? — спрашивали граждане». */
  grazhdane: { name: 'Граждане' },
  /** «— А что, разве придут? — спросила Генриетта Кислярская». */
  genrietta: { name: 'Генриетта Кислярская' },
  /** «— А как же деньги? — спросил Рубенс». */
  rubens: { name: 'Рубенс' },
  /** «— Можно! — ответил хорошо знакомый Кислярскому голос» — голос губернского прокурора. */
  prokuror: { name: 'Губернский прокурор' },
  /** «попугай ударил клювом в клетку и первый раз в жизни заговорил человечьим голосом». */
  parrot: {
    name: 'Попугай',
    // «непорочно белый попугай в красных подштанниках» — портрет-медальон (кукольного лица у птицы нет)
    portrait:
      '<rect width="200" height="200" fill="#cfc5ab"/><rect width="200" height="200" fill="url(#dots-fine)" opacity=".08"/>' +
      '<path d="M40,200 L60,150 L140,150 L160,200 Z" fill="#6a4a2a"/>' +
      '<rect x="20" y="156" width="160" height="8" rx="4" fill="#5a3a22"/>' +
      '<ellipse cx="100" cy="118" rx="38" ry="46" fill="#f2efe8" stroke="#8a8478" stroke-width="2"/>' +
      '<ellipse cx="84" cy="150" rx="13" ry="12" fill="#c8321f"/><ellipse cx="116" cy="150" rx="13" ry="12" fill="#c8321f"/>' +
      '<ellipse cx="100" cy="66" rx="28" ry="26" fill="#f2efe8" stroke="#8a8478" stroke-width="2"/>' +
      '<path d="M86,44 Q90,14 100,22 Q104,8 110,26 Q118,12 116,44 Z" fill="#f2efe8" stroke="#8a8478" stroke-width="2"/>' +
      '<path d="M112,62 Q134,62 132,82 Q128,92 116,84 Q122,76 112,74 Z" fill="#3a3a38"/>' +
      '<circle cx="96" cy="60" r="4.5" fill="#141210"/><circle cx="97.5" cy="58.5" r="1.4" fill="#fff"/>' +
      '<path d="M70,110 Q64,140 80,158" fill="none" stroke="#c9c3b6" stroke-width="3"/>',
  },
}
