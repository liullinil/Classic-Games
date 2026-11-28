// Общие графические заготовки: зерно бумаги и штриховки, на которые ссылаются сцены.

/** Зерно бумаги — рисуется один раз на холсте и кладётся фоном через CSS-переменные. */
export function makeGrain(): void {
  const tile = (size: number, alpha: number, density: number, seed: number): string => {
    const c = document.createElement('canvas')
    c.width = c.height = size
    const ctx = c.getContext('2d')
    if (!ctx) return 'none'
    const img = ctx.createImageData(size, size)
    let s = seed
    const rnd = () => {
      s = (s + 0x6d2b79f5) | 0
      let t = Math.imul(s ^ (s >>> 15), 1 | s)
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
    for (let i = 0; i < img.data.length; i += 4) {
      const v = rnd() < density ? rnd() : 0
      img.data[i] = 58
      img.data[i + 1] = 44
      img.data[i + 2] = 26
      img.data[i + 3] = Math.round(v * v * alpha * 255)
    }
    ctx.putImageData(img, 0, 0)
    return `url(${c.toDataURL('image/png')})`
  }
  const root = document.documentElement.style
  root.setProperty('--grain', tile(256, 0.5, 0.55, 11))
  root.setProperty('--grain-soft', tile(256, 0.13, 0.5, 23))
}

/** Штриховки и точки, общие для всех иллюстраций. */
export function installDefs(): void {
  const hatch = (id: string, color: string, step: number, width: number, angle: number) =>
    `<pattern id="${id}" width="${step}" height="${step}" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})">` +
    `<line x1="0" y1="0" x2="0" y2="${step}" stroke="${color}" stroke-width="${width}"/></pattern>`
  const dots = (id: string, color: string, step: number, r: number) =>
    `<pattern id="${id}" width="${step}" height="${step}" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">` +
    `<circle cx="${step / 2}" cy="${step / 2}" r="${r}" fill="${color}"/></pattern>`
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    hatch('hatch', '#1c1915', 9, 2.2, 40) +
    hatch('hatch-fine', '#1c1915', 6, 1.2, 40) +
    hatch('hatch-x', '#1c1915', 8, 1.6, -40) +
    hatch('hatch-paper', '#efe6d0', 9, 2.2, 40) +
    hatch('hatch-red', '#c8321f', 9, 2.4, 40) +
    dots('dots', '#1c1915', 10, 1.9) +
    dots('dots-paper', '#efe6d0', 10, 1.9) +
    dots('dots-fine', '#1c1915', 7, 1.1) +
    '</defs></svg>'
  document.body.insertAdjacentHTML('afterbegin', svg)
}
