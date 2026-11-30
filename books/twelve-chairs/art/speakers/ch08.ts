// Говорящие главы VIII «Голубой воришка» (портреты-фотокарточки снимаются с кукол — art3d/faces/ch08.ts).
// Громкоговоритель — не кукла: у него рисованный медальон (рупор на мытом паркете).

import type { SpeakerDef } from '../../../../src/engine/types'

/** «Стоявший в углу на мытом паркете громкоговоритель»: раструб, «труба» и коробка. */
const horn = [
  '<rect width="200" height="200" fill="#d9cfb8"/>',
  '<rect y="150" width="200" height="50" fill="#a88a62"/>',
  '<path d="M0,162 H200 M0,176 H200 M0,190 H200" stroke="#8a6e4c" stroke-width="2"/>',
  '<rect x="78" y="128" width="58" height="30" rx="4" fill="#3a2e24"/>',
  '<path d="M92,130 C92,100 104,86 122,74" fill="none" stroke="#2e241c" stroke-width="12" stroke-linecap="round"/>',
  '<path d="M112,86 L150,22 Q178,40 172,78 Z" fill="#4a3a2c"/>',
  '<ellipse cx="161" cy="50" rx="13" ry="30" transform="rotate(30 161 50)" fill="#1e1712"/>',
  '<path d="M118,80 L152,26" stroke="#7a6248" stroke-width="3"/>',
  '<circle cx="96" cy="143" r="5" fill="#b8955a"/><circle cx="118" cy="143" r="5" fill="#b8955a"/>',
].join('')

export const speakers: Record<string, SpeakerDef> = {
  ostap: { name: 'Остап Бендер' },
  alkhen: { name: 'Альхен' },
  pasha: { name: 'Паша Эмильевич' },
  star1: { name: 'Старушка' },
  star2: { name: 'Другая старушка' },
  star3: { name: 'Третья старушка' },
  radio: { name: 'Громкоговоритель', portrait: horn },
}
