// Режим художника (только при разработке): показать одну сцену, портреты или афишу.
//   ?scene=street&time=morning&cam=bez&f=bez:door,nym:gate&hot=1&who=bez
//   ?portraits=1
//   ?cover=1

import type { BookDef, UIChoice } from '../engine/types'
import { h, portraitSvg } from './dom'
import { Stage } from './stage'

export function preview(root: HTMLElement, book: BookDef, q: URLSearchParams): void {
  root.innerHTML = ''
  if (q.has('portraits')) {
    const grid = h('div', { style: 'position:absolute;inset:0;overflow:auto;padding:24px;display:flex;flex-wrap:wrap;gap:22px;align-content:flex-start' })
    for (const [id, sp] of Object.entries(book.speakers)) {
      grid.append(
        h(
          'figure',
          { style: 'margin:0;width:220px' },
          h('div', {
            style: 'width:220px;height:220px;border:3px solid #1c1915;box-shadow:8px 8px 0 #c8321f;background:#efe6d0',
            html: sp.portrait ? portraitSvg(sp.portrait) : '',
          }),
          h('figcaption', { style: 'font:600 13px Oswald Variable,sans-serif;letter-spacing:.14em;text-transform:uppercase;margin-top:12px' }, `${sp.name} · ${id}`),
        ),
      )
    }
    root.append(grid)
    return
  }
  if (q.has('cover')) {
    root.append(
      h('div', {
        style: 'position:absolute;inset:0;display:grid;place-items:center;background:#c8321f',
        html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 760" style="height:96%">${book.cover}</svg>`,
      }),
    )
    return
  }
  const stage = new Stage(book, { flat: q.has('flat') })
  stage.el.style.cssText = 'position:absolute;inset:0'
  root.append(stage.el)
  const id = q.get('scene') ?? ''
  const flags: Record<string, string> = {}
  for (const pair of (q.get('f') ?? '').split(',').filter(Boolean)) {
    const [k, v] = pair.split(':')
    flags[k] = v ?? '1'
  }
  stage.apply({ scene: id, time: q.get('time'), cam: q.get('cam') ?? 'wide', flags, clock: q.get('clock') }, { instant: true })
  const def = book.scenes[id]
  if (def && q.has('hot')) {
    const list: UIChoice[] = Object.keys(def.hotspots).map((hot, index) => ({ index, text: hot, kind: 'hot', hot }))
    stage.setHotspots(list)
  }
  if (q.get('who')) stage.setSpeaker(q.get('who'))
  if (q.get('fx')) {
    const run = () => stage.fx(q.get('fx')!)
    run()
    window.setInterval(run, 4000)
  }
}
