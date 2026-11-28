// Действующие лица и их портреты (поле 200×200).

import type { SpeakerDef } from '../../../src/engine/types'

export const speakers: Record<string, SpeakerDef> = {
  ipp: { name: 'Ипполит Матвеевич' },
  kl: { name: 'Клавдия Ивановна' },
  bez: { name: 'Безенчук' },
  nym: { name: 'Три «нимфа»' },
  groom: { name: 'Мужчина в пиджаке' },
  bride: { name: 'Девица' },
  kuz: { name: 'Мадам Кузнецова' },
  barber: { name: '«Пьер и Константин»' },
  prusis: { name: 'Палаточник Прусис' },
  town: { name: 'Горожане' },
  fire: { name: 'Пожарные' },
}
