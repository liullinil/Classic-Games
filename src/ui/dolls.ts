// Ателье кукол: ?dolls&cam=ipp-face&time=morning — куклы романа крупно, в манере «тонированной фотографии».

import { Diorama } from '../stage3d/diorama'
import { h } from './dom'

export async function dollsPage(root: HTMLElement, q: URLSearchParams): Promise<void> {
  root.innerHTML = ''
  const host = h('div', { style: 'position:absolute;inset:0;background:#14110e' })
  const info = h('div', { style: 'position:absolute;left:10px;bottom:8px;font:12px monospace;color:#fff8;z-index:3;pointer-events:none' })
  root.append(host, info)
  const parts = await import('../stage3d/doll-parts')
  const m = q.get('manner')
  if (m) parts.setManner(m as Parameters<typeof parts.setManner>[0])
  const { studio3d } = await import('../../books/twelve-chairs/art3d/studio')
  const dio = new Diorama(host)
  const t0 = performance.now()
  dio.load(studio3d)
  const ms = Math.round(performance.now() - t0)
  dio.setTime(q.get('time') ?? 'morning', true)
  dio.setView(q.get('cam') ?? 'all', true)
  if (q.has('debug')) info.textContent = `лепка и сборка: ${ms} мс`
  ;(window as unknown as { dio: Diorama }).dio = dio
}
