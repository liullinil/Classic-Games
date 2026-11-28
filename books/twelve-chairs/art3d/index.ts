// Объёмные версии сцен. Подгружаются отдельно от игры — только когда нужны.

import type { Scene3D } from '../../../src/stage3d/diorama'
import { street3d } from './street'

export const scenes3d: Record<string, Scene3D> = { street: street3d }
