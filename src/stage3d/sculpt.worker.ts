// Фоновый поток лепки: получает внешность куклы и часть, возвращает готовую сетку.

import { buildPart, type DollLook, type PartSpec } from './doll-parts'
import { polygonize } from './sculpt'

interface Job {
  id: number
  look: DollLook
  spec: PartSpec
}

const post = (self as unknown as { postMessage: (m: unknown, t: Transferable[]) => void }).postMessage.bind(self)

self.onmessage = (e: MessageEvent<Job>) => {
  const { id, look, spec } = e.data
  const part = buildPart(look, spec)
  const m = polygonize(part.clay, part.lo, part.hi, part.step)
  if (part.pivot) {
    const [px, py, pz] = part.pivot
    for (let i = 0; i < m.pos.length; i += 3) {
      m.pos[i] -= px
      m.pos[i + 1] -= py
      m.pos[i + 2] -= pz
    }
  }
  post({ id, key: spec.key, palette: part.clay.palette, ...m }, [m.pos.buffer, m.nor.buffer, m.col.buffer, m.pat.buffer, m.idx.buffer])
}
