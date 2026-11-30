// Гусище ночью (глава XI): насыпь с бетонным забором, паровоз, клуб, бараки, кооперативные дома, виадук —
// плоский запасной вариант (объёмная сцена — art3d/gusishche.ts). Глава XIV — утро: московский поезд над Гусищем,
// тачка с фисгармонией под насыпью, кресты церквей.

import { stub } from './_stub'

export const gusishche = stub(
  'gusishche',
  'Гусище',
  [
    'street', 'embankment', 'roofs', 'wagons', 'petard', 'barracks', 'coop', 'club', 'house', 'bridge', 'viaduct', 'cab', 'wheels', 'fence', 'ostap',
    // гл. XIV
    'mtrain', 'lean14', 'down14', 'tachka', 'crosses', 'buffers', 'ipp',
  ],
  ['fence', 'club', 'coop', 'tachka'],
)
