// Лаборатория стилей: одна и та же сцена в разных манерах — чтобы выбрать глазами.
//   ?lab                     — страница выбора
//   ?lab&style=photo&time=dusk&cam=supper&shot=1  — чистый кадр без панели (для снимков)

import type { BookDef, ViewState } from '../engine/types'
import type { Style3D, TimePreset } from '../stage3d/diorama'
import { h } from './dom'
import { Stage } from './stage'

interface LabStyle {
  id: string
  name: string
  tag: string
  /** null — плоская иллюстрация (SVG), иначе манера объёмной сцены. */
  style: Style3D | null
  what: string
  anim: string
  cost: string
  note?: string
}

/** Яркое небо и чистый свет — для рисованных и пиксельных манер. */
const vivid = (p: TimePreset, time: string): TimePreset => {
  if (time === 'morning') {
    return {
      ...p,
      sky: ['#3f8fd8', '#8cc8f2', '#e2f2fb'],
      fog: { color: '#cfe6f4', density: p.fog.density * 0.5 },
      clouds: { color: '#ffffff', opacity: 0.95 },
      sun: { ...p.sun, color: '#fff3d4', power: p.sun.power * 1.12 },
      hemi: { sky: '#bcdcff', ground: '#8f7e60', power: 1.25 },
      vignette: 0.12,
    }
  }
  if (time === 'dusk') {
    return {
      ...p,
      sky: ['#272b68', '#a04c8c', '#ffa24a'],
      fog: { color: '#7a4a6a', density: p.fog.density * 0.6 },
      clouds: { color: '#ffb07a', opacity: 0.8 },
      hemi: { sky: '#6a5aa8', ground: '#3a2a3c', power: 0.9 },
      sun: { ...p.sun, color: '#ffae6a', power: 1.6 },
      vignette: 0.2,
    }
  }
  return {
    ...p,
    sky: ['#0a1648', '#1c3c80', '#4a78a8'],
    fog: { color: '#1a3460', density: p.fog.density * 0.6 },
    hemi: { sky: '#3a62b0', ground: '#101830', power: 0.95 },
    sun: { ...p.sun, color: '#bcd4ff', power: 1.9 },
    exposure: 1.3,
    vignette: 0.2,
  }
}

/** Натуральные краски без тонировки. */
const natural = (p: TimePreset, time: string): TimePreset =>
  time === 'morning'
    ? {
        ...p,
        sky: ['#86a9c6', '#c5d9e2', '#efe9d6'],
        fog: { color: '#dfe3dc', density: p.fog.density * 0.8 },
        hemi: { sky: '#cfe0ee', ground: '#857560', power: 1.15 },
        vignette: 0.22,
      }
    : time === 'moon'
      ? { ...p, sky: ['#060f22', '#12284a', '#27506a'], hemi: { sky: '#2d5a80', ground: '#0a1216', power: 0.7 }, sun: { ...p.sun, color: '#b8d8f0' }, vignette: 0.4 }
      : { ...p, vignette: 0.35 }

/** Светлая «бумага»: мягкий свет, почти нет тумана. */
const craft = (p: TimePreset, time: string): TimePreset => {
  const v = natural(p, time)
  return { ...v, fog: { color: v.fog.color, density: v.fog.density * 0.55 }, hemi: { ...v.hemi, power: v.hemi.power * 1.2 }, exposure: (v.exposure ?? 1) * 1.05, vignette: 0.14 }
}

const STYLES: LabStyle[] = [
  {
    id: 'paper',
    name: 'Бумажная аппликация',
    tag: 'то, что в игре сейчас',
    style: null,
    what: 'Плоские фигуры, вырезанные будто ножницами, условные «бумажные» человечки, чистые плашки цвета. Картинка — рисунок, без перспективы и света.',
    anim: 'Перекладка: фигуры двигаются целиком и по суставам (поклон, взмах руки), камера ездит по листу.',
    cost: 'Самая дешёвая: две главы уже нарисованы. Летает на любом телефоне.',
  },
  {
    id: 'craft',
    name: 'Бумажный макет',
    tag: 'та же бумага, но в объёме',
    style: { id: 'craft', mode: 1, flat: true, grain: 0.02, contrast: 0.2, tweak: craft },
    what: 'Декорация склеена из гладкой цветной бумаги и стоит в настоящем пространстве: тени, глубина, параллакс при движении камеры. Шарм аппликации сохраняется, но сцена перестаёт быть плоской.',
    anim: 'Куклы-фигурки: ходят, кланяются, жестикулируют; камера облетает макет.',
    cost: 'Средняя: сцены пересобираются в объёме (улица готова). Телефон тянет.',
  },
  {
    id: 'photo',
    name: 'Тонированная фотография',
    tag: 'ближе всего к вашему примеру',
    style: { id: 'photo', mode: 0 },
    what: 'Объёмная декорация, снятая «на плёнку 1927 года»: сепия, зерно, утренняя дымка — и уцелевший красный. По настроению — конструктивистский фотомонтаж и тот самый монохром с красным.',
    anim: 'Кукольная съёмка со светом: тени ползут, фонарь пожарного обоза освещает улицу, туман шевелится.',
    cost: 'Средняя: тот же объём, что у макета, плюс фактуры (доски, штукатурка, ржавчина).',
  },
  {
    id: 'real',
    name: 'Полный цвет',
    tag: 'максимум реализма, доступный из кода',
    style: { id: 'real', mode: 1, grain: 0.03, contrast: 0.3, tweak: natural },
    what: 'Те же объём и фактуры, но в натуральных красках: солнце, небо, тёплое дерево. Честно: это аккуратная миниатюра, а не фотореализм.',
    anim: 'Как у «фотографии»; чем реалистичнее картинка, тем заметнее условность кукол.',
    cost: 'Средняя. Настоящий реализм потребует моделей и картин от художника или нейросети.',
    note: 'Потолок реализма здесь задают не краски, а персонажи: без нарисованных или смоделированных людей это всегда будут куклы.',
  },
  {
    id: 'engraving',
    name: 'Книжная гравюра',
    tag: 'иллюстрация из издания 1928 года',
    style: { id: 'engraving', mode: 4, grain: 0.05, contrast: 0.1 },
    what: 'Тушь и перекрёстный штрих по бумаге, красная — вторая краска. Сцена выглядит как ожившая иллюстрация из книги того времени; идеально дружит с текстом на «странице».',
    anim: 'Сдержанная: штрих «дышит», герои двигаются по ключевым репликам.',
    cost: 'Средняя: это объёмная сцена с другой «печатью», фактуры не нужны.',
  },
  {
    id: 'poster',
    name: 'Плакат',
    tag: 'конструктивизм в чистом виде',
    style: { id: 'poster', mode: 5, grain: 0.04, contrast: 0.1 },
    what: 'Три тона — тушь, бумага, типографский растр — и красное пятно. Резко, графично, очень «двадцатые»; мелкие детали обстановки читаются хуже.',
    anim: 'Рубленая, плакатная: смены планов, наезды, крупные жесты.',
    cost: 'Средняя, как у гравюры.',
  },
  {
    id: 'anime',
    name: 'Рисованная заливка',
    tag: 'в сторону аниме',
    style: { id: 'anime', mode: 2, contrast: 0.15, tweak: vivid },
    what: 'Чистые цвета ступенями, холодные тени, тушевой контур, яркое небо — манера рисованных фонов. Эпоха считывается хуже, зато картинка звонкая.',
    anim: 'Ограниченная анимация: позы-ключи, наезды, «говорящие» крупные планы.',
    cost: 'Фоны — средняя. Персонажи в аниме-манере (лица, глаза, мимика) кодом не сделать: нужны рисованные спрайты от художника или нейросети.',
    note: 'Сейчас в кадре те же куклы — так выглядел бы только фон.',
  },
  {
    id: 'pixel',
    name: 'Пиксель-арт',
    tag: 'в сторону Stardew Valley',
    style: { id: 'pixel', mode: 3, pixel: 170, tweak: vivid },
    what: 'Крупный пиксель и скупая палитра. Уютно и узнаваемо; текст романа рядом с пикселями даёт забавный контраст.',
    anim: 'Покадровые циклы по 4–8 кадров: походка, поклон, язык телёнка.',
    cost: 'Здесь это фильтр поверх объёма — дёшево. Настоящий пиксель-арт рисуют по клеточкам вручную: это отдельное производство на каждую сцену и героя.',
  },
  {
    id: 'shadow',
    name: 'Театр теней',
    tag: 'силуэты в дымке',
    style: { id: 'shadow', mode: 6, grain: 0.05, contrast: 0.2 },
    what: 'Чёрные силуэты, тающие в тумане слоями; светятся только окна, глаза Безенчука и красное. Очень атмосферно и недорого, но лица и мелочи обстановки пропадают.',
    anim: 'Теневой театр: выразительные позы и походки, свет и туман.',
    cost: 'Низкая: силуэтам не нужны ни фактуры, ни лица.',
  },
]

const TIMES = [
  { id: 'morning', name: 'Утро', flags: { bez: 'door', nym: 'gate' }, wide: 'porch', close: 'bezdoor' },
  { id: 'dusk', name: 'Сумерки', flags: { bez: 'gate', nym: 'squat' }, wide: 'supper', close: 'bezgate' },
  { id: 'moon', name: 'Луна', flags: { bez: 'moon' }, wide: 'moonbez', close: 'moonbez' },
] as const

export function lab(root: HTMLElement, book: BookDef, q: URLSearchParams): void {
  root.innerHTML = ''
  const shot = q.has('shot')
  const stage3d = new Stage(book)
  const stage2d = new Stage(book, { flat: true })
  let styleId = q.get('style') ?? 'photo'
  let timeId: string = q.get('time') ?? 'morning'
  let cam = q.get('cam') ?? ''
  let close = false

  const tagEl = h('div', { class: 'lab-tag' })
  const listEl = h('ol', { class: 'lab-list' })
  const timeEl = h('div', { class: 'seg lab-seg', role: 'group', 'aria-label': 'Время суток' })
  const viewEl = h('div', { class: 'seg lab-seg', role: 'group', 'aria-label': 'План' })

  const apply = () => {
    const st = STYLES.find((s) => s.id === styleId) ?? STYLES[0]
    const tm = TIMES.find((t) => t.id === timeId) ?? TIMES[0]
    const view: ViewState = { scene: 'street', time: tm.id, cam: cam || (close ? tm.close : tm.wide), flags: { ...tm.flags }, clock: null }
    const is2d = st.style === null
    stage2d.el.hidden = !is2d
    stage3d.el.hidden = is2d
    if (is2d) stage2d.apply(view)
    else {
      stage3d.setStyle(st.style!)
      stage3d.apply(view)
    }
    tagEl.textContent = st.name
    draw()
  }

  const draw = () => {
    listEl.innerHTML = ''
    STYLES.forEach((s, i) => {
      const on = s.id === styleId
      listEl.append(
        h(
          'li',
          null,
          h(
            'button',
            {
              class: 'lab-card' + (on ? ' on' : ''),
              type: 'button',
              'aria-pressed': on ? 'true' : 'false',
              onclick: () => {
                styleId = s.id
                apply()
              },
            },
            h('span', { class: 'lab-n' }, String(i + 1)),
            h('span', { class: 'lab-name' }, s.name),
            h('span', { class: 'lab-sub' }, s.tag),
          ),
          on
            ? h(
                'div',
                { class: 'lab-more' },
                h('p', null, s.what),
                h('p', null, h('b', null, 'Анимация. '), s.anim),
                h('p', null, h('b', null, 'Цена. '), s.cost),
                s.note ? h('p', { class: 'lab-note' }, s.note) : null,
              )
            : null,
        ),
      )
    })
    timeEl.innerHTML = ''
    for (const t of TIMES) {
      timeEl.append(
        h(
          'button',
          {
            class: 'seg-b' + (t.id === timeId ? ' on' : ''),
            type: 'button',
            onclick: () => {
              timeId = t.id
              cam = ''
              apply()
            },
          },
          t.name,
        ),
      )
    }
    viewEl.innerHTML = ''
    for (const [label, value] of [['Общий план', false], ['Крупно', true]] as const) {
      viewEl.append(
        h(
          'button',
          {
            class: 'seg-b' + (close === value ? ' on' : ''),
            type: 'button',
            onclick: () => {
              close = value
              cam = ''
              apply()
            },
          },
          label,
        ),
      )
    }
  }

  const stageBox = h('div', { class: 'lab-stage' }, stage3d.el, stage2d.el, tagEl)
  const panel = h(
    'aside',
    { class: 'lab-panel' },
    h(
      'header',
      { class: 'lab-head' },
      h('div', { class: 'kicker' }, 'Лаборатория стилей'),
      h('h1', null, 'Какой будет игра?'),
      h('p', null, 'Одна и та же сцена — улица имени товарища Губернского — в девяти манерах. Нажимайте на карточки; картинку можно двигать мышью или пальцем.'),
    ),
    h('div', { class: 'lab-controls' }, timeEl, viewEl, h('button', { class: 'btn btn-line', type: 'button', onclick: () => (stage3d.el.hidden ? stage2d : stage3d).fx('bow') }, 'Поклон «нимф»')),
    listEl,
    h(
      'footer',
      { class: 'lab-foot' },
      h('b', null, 'Чего здесь нет. '),
      'Живописных фонов «как на картине» и фотореализма: их нельзя собрать из кода, нужны изображения от художника или нейросети. Если выбор за ними — сцены, текст и вся игровая часть останутся те же, поменяется только источник картинок.',
      h('p', null, h('a', { href: './' }, '← вернуться в игру')),
    ),
  )
  root.append(h('div', { class: 'screen active lab' + (shot ? ' shot' : '') }, stageBox, panel))
  apply()
}
