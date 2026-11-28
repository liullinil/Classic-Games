// Действующие лица в объёме: одна внешность на все сцены.

import { puppet, type Pose, type Puppet, type PuppetParts } from '../../../src/stage3d/figure'
import type { Kit, Opt } from '../../../src/stage3d/kit'

/**
 * Ипполит Матвеевич: рост 185, сухощав, седое каре, усы параллельно линии стола,
 * пенсне с золотой дужкой, лунный жилет, люстриновый пиджачок.
 */
export function ippolit(k: Kit, x: number, z: number, pose: Pose = {}, look: Partial<Puppet> & { hat2?: boolean } = {}, o: Opt = {}): PuppetParts {
  const { hat2, ...rest } = look
  return puppet(
    k,
    {
      h: 1.85,
      build: 0.92,
      coat: '#5f5a7c',
      coatLen: 0.3,
      front: '#cdd7e0',
      legs: '#45424c',
      boots: '#2e231c',
      skin: '#dcbb9c',
      hair: '#b9bfbf',
      hairStyle: 'bob',
      mustache: '#9da3a3',
      mustacheW: 1.5,
      glasses: 'pince',
      hat: hat2 ? 'bowler' : 'none',
      hatC: '#4a3f36',
      ...rest,
      pose,
    },
    x,
    z,
    o,
  )
}

/** Гробовых дел мастер Безенчук: комплекция мелкая, глаза жёлтые, как у кота, нос красный. */
export function bezenchuk(k: Kit, x: number, z: number, pose: Pose = {}, look: { tulup?: boolean; bare?: boolean } = {}, o: Opt = {}): PuppetParts {
  return puppet(
    k,
    {
      h: 1.56,
      build: look.tulup ? 1.08 : 0.9,
      coat: look.tulup ? '#a37c4c' : '#566069',
      coatLen: look.tulup ? 0.72 : 0.22,
      front: look.tulup ? '#e6d9bb' : '#7a3328',
      legs: '#2e2925',
      skin: '#d3a98a',
      hat: look.bare ? 'none' : 'cap',
      hatC: '#231e1b',
      hair: look.bare ? '#2a2420' : undefined,
      eyes: '#ffd21f',
      nose: '#c2523d',
      pose,
    },
    x,
    z,
    o,
  )
}

/** Один из трёх владельцев «Нимфы». */
export function nymph(k: Kit, x: number, z: number, pose: Pose = {}, o: Opt = {}): PuppetParts {
  return puppet(
    k,
    { h: 1.7, coat: '#27302d', coatLen: 0.82, legs: '#1c2220', hat: 'cap', hatC: '#161412', mustache: '#3a2a1e', mustacheW: 1.1, skin: '#d9b697', pose },
    x,
    z,
    o,
  )
}

/** Клавдия Ивановна: маленькая, в теле, усы — кисточки для бритья. */
export function klavdia(k: Kit, x: number, z: number, pose: Pose = {}, look: Partial<Puppet> = {}, o: Opt = {}): PuppetParts {
  return puppet(
    k,
    {
      h: 1.5,
      build: 1.15,
      belly: 0.7,
      coat: '#5b3f55',
      coatLen: 1,
      front: '#8a5a3c',
      legs: '#3a2a36',
      skin: '#dcb596',
      hat: 'bonnet',
      hatC: '#f1ebdc',
      mustache: '#8f8478',
      mustacheW: 0.9,
      ...look,
      pose,
    },
    x,
    z,
    o,
  )
}

/** Мадам Кузнецова, агрономша. */
export function kuznetsova(k: Kit, x: number, z: number, pose: Pose = {}, o: Opt = {}): PuppetParts {
  return puppet(
    k,
    { h: 1.62, build: 1.02, belly: 0.25, coat: '#8a5a52', coatLen: 1, front: '#e9e1cd', legs: '#3a2a26', skin: '#e2c0a2', hat: 'kerchief', hatC: '#3d5a6c', pose },
    x,
    z,
    o,
  )
}
