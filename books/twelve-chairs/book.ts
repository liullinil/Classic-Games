// «Двенадцать стульев» — определение книги для движка.

import type { BookDef } from '../../src/engine/types'
import { cover } from './art/cover'
import { speakers } from './art/portraits'
import { scenes } from './art/scenes'
import storyUrl from './story.generated.json?url'

const PART_1 = 'Часть первая · Старгородский лев'

export const book: BookDef = {
  id: 'twelve-chairs',
  title: 'Двенадцать стульев',
  titleLines: ['Двенадцать', 'стульев'],
  authors: 'И. Ильф · Е. Петров',
  authorsGen: 'Ильи Ильфа и Евгения Петрова',
  year: '1928',
  tagline: 'Роман, который можно не только читать, но и прожить — словами самих авторов.',
  scope: 'Часть первая · «Старгородский лев» · главы I–II',
  cover,
  storyUrl,
  chapters: [
    { id: 'ch1', knot: 'ch1', num: 'I', title: 'Безенчук и «нимфы»', part: PART_1 },
    { id: 'ch2', knot: 'ch2', num: 'II', title: 'Кончина мадам Петуховой', part: PART_1 },
  ],
  upcoming: [
    { num: 'III', title: '«Зерцало грешного»' },
    { num: 'IV', title: 'Муза дальних странствий' },
    { num: 'V', title: 'Великий комбинатор' },
  ],
  scenes,
  scenes3d: () => import('./art3d/index').then((m) => m.scenes3d),
  faces3d: () => import('./art3d/index').then((m) => m.faces3d),
  speakers,
  meters: [
    {
      id: 'pred',
      name: 'Предводитель',
      hint: 'Бывший предводитель дворянства: грудь колесом и «как говаривалось раньше».',
    },
    {
      id: 'delo',
      name: 'Делопроизводитель',
      hint: 'Советский служащий загса: подушечка на стуле, скоросшиватель № 2 и покорность.',
    },
    {
      id: 'dym',
      name: 'Брильянтовый дым',
      hint: 'Чем он гуще, тем хуже видно всё остальное.',
      hidden: true,
    },
  ],
  noteCategories: [
    { id: 'люди', name: 'Люди' },
    { id: 'места', name: 'Места' },
    { id: 'вещи', name: 'Вещи' },
    { id: 'фразы', name: 'Фразы' },
  ],
}
