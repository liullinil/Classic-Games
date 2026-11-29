// Все плоские сцены книги — по файлу на сцену в art/scenes/ (подхватываются сами).
// Плоская сцена — запасной вариант для устройств без WebGL; она же держит договор со сценарием:
// имена видов камеры и предметов для осмотра (их сверяет scripts/check-story.mjs).

import type { SceneDef } from '../../../src/engine/types'

const files = import.meta.glob<Record<string, unknown>>(['./scenes/*.ts', '!./scenes/_stub.ts'], { eager: true })
const isScene = (v: unknown): v is SceneDef => !!v && typeof v === 'object' && 'svg' in v && 'views' in v

export const scenes: Record<string, SceneDef> = {}
for (const mod of Object.values(files)) for (const v of Object.values(mod)) if (isScene(v)) scenes[v.id] = v
