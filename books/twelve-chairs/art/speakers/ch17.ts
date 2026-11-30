// Говорящие главы XVII «Уважайте матрацы, граждане!». Портреты — фотокарточки с лиц кукол (art3d/faces/ch17.ts).
// Коля и Лиза — уже в art/speakers/ch16.ts; третий пенал (pen3) — там же.
// «Гражданин матрац» — без куклы: его медальон нарисован (голубая, в лоснящихся цветочках, дерюга, пуговицы стёжки).

import type { SpeakerDef } from '../../../../src/engine/types'

/** Медальон матраца: стоит стоймя, чуть наклонясь, — «пружинный учитель». */
const matracPortrait = [
  '<defs><radialGradient id="mt-bg" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#efe2c4"/><stop offset="1" stop-color="#b8a07a"/></radialGradient>',
  '<pattern id="mt-fl" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">',
  '<rect width="28" height="28" fill="#5a82bc"/><path d="M0 0L28 28M28 0L0 28" stroke="#2c4670" stroke-width="1" opacity=".5"/>',
  '<g fill="#e2ecf8"><circle cx="14" cy="10" r="3.2"/><circle cx="10" cy="14" r="3.2"/><circle cx="18" cy="14" r="3.2"/><circle cx="12" cy="18" r="3.2"/><circle cx="16" cy="18" r="3.2"/></g>',
  '<circle cx="14" cy="14.5" r="1.8" fill="#f4e8b8"/><circle cx="0" cy="0" r="2" fill="#2c4670"/><circle cx="28" cy="28" r="2" fill="#2c4670"/></pattern></defs>',
  '<rect width="200" height="200" fill="url(#mt-bg)"/>',
  '<g transform="rotate(-7 100 108)">',
  '<rect x="54" y="20" width="92" height="176" rx="14" fill="#3a5a8a"/>',
  '<rect x="50" y="16" width="92" height="176" rx="14" fill="url(#mt-fl)" stroke="#e6e0cc" stroke-width="3"/>',
  '<g fill="#2c4670">',
  [0, 1, 2, 3, 4].map((r) => [0, 1, 2].map((c) => `<circle cx="${70 + c * 26}" cy="${42 + r * 34}" r="3.4"/>`).join('')).join(''),
  '</g>',
  '<path d="M50 104 Q30 100 34 86 M142 104 Q160 98 158 84" fill="none" stroke="#4a4038" stroke-width="3" stroke-linecap="round"/>',
  '</g>',
].join('')

export const speakers: Record<string, SpeakerDef> = {
  /** «— Много воли дано вашей сестре при советской власти, — сказали в крайнем слева пенале». */
  ivan: { name: 'Крайний пенал слева' },
  /** «— Вы пугаете меня, гражданин матрац!» */
  matrac: { name: 'Гражданин матрац', portrait: matracPortrait },
  /** «Даже поэт не может избежать общей участи». */
  poet17: { name: 'Поэт' },
  /** «Есть в Москве особая категория людей… и беспрерывно бормочут: — Эх! Люди жили!» */
  lyudi: { name: 'Особая категория людей' },
}
