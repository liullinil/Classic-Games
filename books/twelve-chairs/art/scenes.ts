// Все сцены книги.

import type { SceneDef } from '../../../src/engine/types'
import { bedroom } from './scenes/bedroom'
import { deathbed } from './scenes/deathbed'
import { garden } from './scenes/garden'
import { hall } from './scenes/hall'
import { memory } from './scenes/memory'
import { square } from './scenes/square'
import { street } from './scenes/street'
import { zags } from './scenes/zags'

export const scenes: Record<string, SceneDef> = { street, bedroom, zags, hall, deathbed, square, garden, memory }
