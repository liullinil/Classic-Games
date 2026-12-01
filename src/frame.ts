/**
 * Дождаться следующего кадра. Во вкладке, где кадров нет (она в фоне или панель скрыта), requestAnimationFrame
 * молчит — и подготовка сцены встала бы до возвращения читателя. Поэтому рядом идёт таймер: кто первый, тот и будит.
 */
export function nextFrame(): Promise<void> {
  return new Promise((res) => {
    let done = false
    const go = () => {
      if (done) return
      done = true
      res()
    }
    requestAnimationFrame(go)
    setTimeout(go, 80)
  })
}

/** Пропустить n кадров (дать странице нарисовать полосу прогресса, надпись, затемнение). */
export async function frames(n = 1): Promise<void> {
  for (let i = 0; i < n; i++) await nextFrame()
}
