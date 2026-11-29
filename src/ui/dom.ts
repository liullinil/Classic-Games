// Маленькие помощники для работы с DOM — без фреймворков.

type Child = Node | string | number | null | undefined | false
type Props = Record<string, unknown>

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props?: Props | null,
  ...kids: (Child | Child[])[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag)
  if (props) {
    for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue
      if (k === 'class') el.className = String(v)
      else if (k === 'html') el.innerHTML = String(v)
      else if (k.startsWith('on') && typeof v === 'function') {
        el.addEventListener(k.slice(2).toLowerCase(), v as EventListener)
      } else el.setAttribute(k, v === true ? '' : String(v))
    }
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue
    el.append(kid instanceof Node ? kid : String(kid))
  }
  return el
}

export const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v))

/** Типографика: короткие предлоги и тире не отрываются от соседних слов. */
export function typo(text: string): string {
  return text
    .replace(/(^|[\s(«„])([А-Яа-яЁё]{1,2})\s+(?=\S)/g, '$1$2 ')
    .replace(/\s+—/g, ' —')
    .replace(/№\s+/g, '№ ')
}

/** Портреты-фотокарточки с лиц кукол (заполняются, когда куклы вылеплены). */
export const faces: Record<string, string> = {}

/** Портрет говорящего: фотокарточка, если она уже снята, иначе рисованный медальон. */
export function portraitHtml(id: string, svgInner?: string): string {
  if (faces[id]) return `<img src="${faces[id]}" alt="" draggable="false">`
  return svgInner ? portraitSvg(svgInner) : ''
}

/** Портрет-медальон: SVG-разметка героя в рамке 200×200. */
export function portraitSvg(inner: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" aria-hidden="true">${inner}</svg>`
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}
