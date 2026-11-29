// «Двенадцать стульев» — определение книги для движка.

import type { BookDef, ChapterDef, Scenes3DSource } from '../../src/engine/types'
import type { Scene3D } from '../../src/stage3d/diorama'
import { cover } from './art/cover'
import { speakers } from './art/portraits'
import { scenes } from './art/scenes'
import storyUrl from './story.generated.json?url'

const PART_1 = 'Часть первая · Старгородский лев'
const PART_2 = 'Часть вторая · В Москве'
const PART_3 = 'Часть третья · Сокровище мадам Петуховой'

type Chapter = ChapterDef & {
  /** Глава вышла: видна читателю. Остальные — в работе (при разработке: ?chapter=ch5, CHAPTERS=ch5). */
  ready?: boolean
}

const ch = (n: number, num: string, title: string, part: string, desc?: string, ready = false): Chapter => ({
  id: `ch${n}`,
  knot: `ch${n}`,
  num,
  title,
  part,
  desc,
  ready,
})

/** Все сорок глав романа. */
const ALL: Chapter[] = [
  ch(1, 'I', 'Безенчук и «нимфы»', PART_1, 'Утро делопроизводителя загса Ипполита Матвеевича: пенсне, служба, гробовых дел мастер Безенчук — и тёща, которой стало плохо.', true),
  ch(2, 'II', 'Кончина мадам Петуховой', PART_1, 'Умирающая Клавдия Ивановна открывает зятю тайну: брильянты зашиты в сиденье одного из двенадцати стульев.', true),
  ch(3, 'III', '«Зерцало грешного»', PART_1, 'Отец Федор после исповеди: мыло, кролики и домашние обеды в прошлом — ножницы, борода и отъезд «по делу» сегодня.', true),
  ch(4, 'IV', 'Муза дальних странствий', PART_1, 'Ипполит Матвеевич берёт отпуск и едет в Старгород — за брильянтами.'),
  ch(5, 'V', 'Великий комбинатор', PART_1, 'В Старгород входит молодой человек лет двадцати восьми — Остап Бендер.'),
  ch(6, 'VI', 'Брильянтовый дым', PART_1, 'Встреча в дворницкой: Воробьянинов и Бендер становятся компаньонами.'),
  ch(7, 'VII', 'Следы «Титаника»', PART_1),
  ch(8, 'VIII', 'Голубой воришка', PART_1),
  ch(9, 'IX', 'Где ваши локоны?', PART_1),
  ch(10, 'X', 'Слесарь, попугай и гадалка', PART_1),
  ch(11, 'XI', 'Алфавит «Зеркало жизни»', PART_1),
  ch(12, 'XII', 'Знойная женщина — мечта поэта', PART_1),
  ch(13, 'XIII', 'Дышите глубже: вы взволнованы!', PART_1),
  ch(14, 'XIV', '«Союз меча и орала»', PART_1),
  ch(15, 'XV', 'Среди океана стульев', PART_1),
  ch(16, 'XVI', 'Общежитие имени монаха Бертольда Шварца', PART_2),
  ch(17, 'XVII', 'Уважайте матрацы, граждане!', PART_2),
  ch(18, 'XVIII', 'Музей мебели', PART_2),
  ch(19, 'XIX', 'Баллотировка по-европейски', PART_2),
  ch(20, 'XX', 'От Севильи до Гренады', PART_2),
  ch(21, 'XXI', 'Экзекуция', PART_2),
  ch(22, 'XXII', 'Людоедка Эллочка', PART_2),
  ch(23, 'XXIII', 'Авессалом Владимирович Изнуренков', PART_2),
  ch(24, 'XXIV', 'Клуб автомобилистов', PART_2),
  ch(25, 'XXV', 'Разговор с голым инженером', PART_2),
  ch(26, 'XXVI', 'Два визита', PART_2),
  ch(27, 'XXVII', 'Замечательная допровская корзинка', PART_2),
  ch(28, 'XXVIII', 'Курочка и тихоокеанский петушок', PART_2),
  ch(29, 'XXIX', 'Автор «Гаврилиады»', PART_2),
  ch(30, 'XXX', 'В театре Колумба', PART_3),
  ch(31, 'XXXI', 'Волшебная ночь на Волге', PART_3),
  ch(32, 'XXXII', 'Нечистая пара', PART_3),
  ch(33, 'XXXIII', 'Изгнание из рая', PART_3),
  ch(34, 'XXXIV', 'Междупланетный шахматный конгресс', PART_3),
  ch(35, 'XXXV', 'И др.', PART_3),
  ch(36, 'XXXVI', 'Вид на малахитовую лужу', PART_3),
  ch(37, 'XXXVII', 'Зеленый Мыс', PART_3),
  ch(38, 'XXXVIII', 'Под облаками', PART_3),
  ch(39, 'XXXIX', 'Землетрясение', PART_3),
  ch(40, 'XL', 'Сокровище', PART_3),
]

const strip = ({ ready: _r, ...c }: Chapter): ChapterDef => c
const READY = ALL.filter((c) => c.ready).map(strip)
const DRAFTS = ALL.filter((c) => !c.ready).map(strip)

/** Последняя вышедшая глава — для подписи на афише. */
const last = READY[READY.length - 1]
const PARTS: Record<string, string> = {
  [PART_1]: 'Часть первая · «Старгородский лев»',
  [PART_2]: 'Часть вторая · «В Москве»',
  [PART_3]: 'Часть третья · «Сокровище мадам Петуховой»',
}

/**
 * Объёмные сцены — books/twelve-chairs/art3d/<id>.ts (файл назван по сцене). Каждая — отдельный кусок
 * сборки и подгружается, только когда понадобится. Общие детали — в art3d/parts/, внешность — в cast.ts.
 */
const files3d = import.meta.glob(['./art3d/*.ts', '!./art3d/cast.ts', '!./art3d/index.ts', '!./art3d/studio.ts'])
const isScene = (v: unknown): v is Scene3D => !!v && typeof v === 'object' && 'build' in v && 'views' in v
const scenes3d: Scenes3DSource = {
  has: (id) => `./art3d/${id}.ts` in files3d,
  async load(id) {
    const file = files3d[`./art3d/${id}.ts`]
    if (!file) throw new Error(`нет объёмной сцены ${id}`)
    const def = Object.values((await file()) as Record<string, unknown>).find(isScene)
    if (!def) throw new Error(`в файле art3d/${id}.ts нет объёмной сцены`)
    return def
  },
}

export const book: BookDef = {
  id: 'twelve-chairs',
  title: 'Двенадцать стульев',
  titleLines: ['Двенадцать', 'стульев'],
  authors: 'И. Ильф · Е. Петров',
  authorsGen: 'Ильи Ильфа и Евгения Петрова',
  year: '1928',
  tagline: 'Роман, который можно не только читать, но и прожить — словами самих авторов.',
  scope: READY.length === ALL.length ? 'Весь роман · главы I–XL' : `${PARTS[last.part] ?? ''} · главы I–${last.num}`,
  cover,
  storyUrl,
  chapters: READY,
  drafts: DRAFTS,
  upcoming: DRAFTS.map(({ num, title, desc }) => ({ num, title, desc })),
  scenes,
  scenes3d,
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
    {
      id: 'komb',
      name: 'Великий комбинатор',
      hint: 'Остап Бендер: четыреста сравнительно честных способов отъема денег — и «командовать парадом буду я!»',
      hidden: true,
    },
    {
      id: 'styazh',
      name: 'Стяжатель',
      hint: 'Отец Федор: мыло, кролики, домашние обеды — и всё ради свечного заводика в Самаре.',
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
