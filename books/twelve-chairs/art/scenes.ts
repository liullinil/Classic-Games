// Все сцены книги.

import type { SceneDef } from '../../../src/engine/types'
import { C, text } from '../../../src/art/kit'

/** Заглушка для сцен, которые ещё не нарисованы. */
function stub(id: string, title: string, hot: string[] = [], views: string[] = []): SceneDef {
  const hotspots: SceneDef['hotspots'] = {}
  hot.forEach((h, i) => (hotspots[h] = [240 + (i % 5) * 280, 380 + Math.floor(i / 5) * 220]))
  const v: SceneDef['views'] = { wide: [0, 0, 1600, 1000] }
  views.forEach((name, i) => (v[name] = [100 + (i % 4) * 340, 150, 700, 700]))
  return {
    id,
    title,
    size: [1600, 1000],
    svg:
      `<rect width="1600" height="1000" fill="${C.paper2}"/><rect y="700" width="1600" height="300" fill="${C.walnut}" opacity=".5"/>` +
      text(800, 520, title.toUpperCase(), { size: 60, fill: C.ink2, ls: 0.2 }),
    views: v,
    hotspots,
  }
}

export const scenes: Record<string, SceneDef> = {
  street: stub('street', 'Улица имени товарища Губернского', ['nymph', 'bezshop', 'barber', 'lot'], ['town', 'porch', 'bez', 'nymph', 'bezshop', 'barber', 'lot']),
  bedroom: stub('bedroom', 'Домик Ипполита Матвеевича', ['pincenez', 'trousers', 'vest', 'mirror'], ['kl', 'lamp', 'pincenez', 'trousers', 'vest', 'mirror']),
  zags: stub('zags', 'Загс', ['desk', 'books', 'witness', 'stamps', 'window', 'folder'], ['clock', 'couple', 'desk', 'window', 'door', 'bride', 'groom']),
  hall: stub('hall', 'Дома', [], ['kuz', 'fyodor', 'door']),
}
