// QR-код ссылки (SVG): чёрное на белом, с полем в 4 модуля — так его уверенно читает камера телефона.

import { encode } from 'uqr'

const NS = 'http://www.w3.org/2000/svg'

export function qrSvg(text: string, label: string): SVGSVGElement {
  // короткая ссылка — запас на ошибки побольше; длинная — код пореже
  const { data, size } = encode(text, { ecc: text.length > 700 ? 'L' : 'M', border: 4 })
  let d = ''
  for (let y = 0; y < size; y++) {
    let x = 0
    while (x < size) {
      if (!data[y][x]) {
        x++
        continue
      }
      let run = 1
      while (x + run < size && data[y][x + run]) run++
      d += `M${x} ${y}h${run}v1h-${run}z`
      x += run
    }
  }
  const svg = document.createElementNS(NS, 'svg')
  svg.setAttribute('viewBox', `0 0 ${size} ${size}`)
  svg.setAttribute('class', 'qr')
  svg.setAttribute('role', 'img')
  svg.setAttribute('aria-label', label)
  svg.setAttribute('shape-rendering', 'crispEdges')
  const bg = document.createElementNS(NS, 'rect')
  bg.setAttribute('width', String(size))
  bg.setAttribute('height', String(size))
  bg.setAttribute('fill', '#fff')
  const path = document.createElementNS(NS, 'path')
  path.setAttribute('d', d)
  path.setAttribute('fill', '#000')
  svg.append(bg, path)
  return svg
}
