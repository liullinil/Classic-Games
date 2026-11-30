// 2-й дом Старсобеса (бывший особняк Воробьянинова): улица Ленских событий, ворота со скамеечкой, двор, а в главе VIII —
// дом изнутри, в разрезе — плоский запасной вариант (объёмная сцена — art3d/sobes.ts и art3d/parts/starsobes.ts).

import { stub } from './_stub'

export const sobes = stub(
  'sobes',
  '2-й дом Старсобеса',
  [
    // улица и двор (глава V)
    'facade', 'sign', 'gate', 'bench', 'number', 'ostap', 'tikhon', 'street', 'door', 'yard', 'cellar', 'pass',
    // дом изнутри (глава VIII)
    'house', 'office', 'apart', 'dinner', 'hall', 'stairs', 'rings', 'oakdoor', 'circle', 'choir', 'kolya', 'harmonium',
    'band', 'slogan', 'front', 'orders', 'vision', 'bedroom', 'nogi', 'trunks', 'springs', 'spring2', 'spring3', 'doors',
    'kitchen', 'boiler', 'cook', 'barrel', 'ladder', 'corridor', 'eclair', 'attic', 'dining', 'slogans', 'yak', 'radio',
    'orphans', 'red', 'spot', 'search', 'girls', 'backdoor', 'alkhen', 'pasha', 'star1', 'star2', 'star3',
  ],
  ['sign', 'bench', 'number', 'rings', 'kolya', 'harmonium', 'slogan', 'orders', 'nogi', 'trunks', 'springs', 'boiler', 'eclair', 'slogans', 'barrel', 'spot'],
)
