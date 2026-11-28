// Заглушка для сцены, которая ещё не нарисована: держит договор со сценарием (виды и предметы).

import { C, text } from '../../../../src/art/kit'
import type { SceneDef } from '../../../../src/engine/types'

export function stub(id: string, title: string, views: string[], hot: string[]): SceneDef {
  const hotspots: SceneDef['hotspots'] = {}
  hot.forEach((h, i) => (hotspots[h] = [260 + (i % 5) * 270, 380 + Math.floor(i / 5) * 220]))
  const v: SceneDef['views'] = { wide: [0, 0, 1600, 1000] }
  views.forEach((name, i) => (v[name] = [80 + (i % 5) * 220, 150, 640, 640]))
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
