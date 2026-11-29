// Говорящие главы XIII «Дышите глубже: вы взволнованы!». Портреты-фотокарточки снимаются с кукол
// (лица — art3d/faces/ch13.ts). Ипполит Матвеевич — общий герой книги (art/portraits.ts).

import type { SpeakerDef } from '../../../../src/engine/types'

export const speakers: Record<string, SpeakerDef> = {
  polesov: { name: 'Виктор Михайлович Полесов' },
  treukhov: { name: 'Инженер Треухов' },
  gavrilin: { name: 'Гаврилин' },
  director: { name: 'Режиссер кинохроники' },
  driver: { name: 'Вагоновожатый' },
  loco: { name: 'Из паровозного брюха' },
  crowd: { name: 'С тротуара' },
  // общий герой книги; его лицо для фотокарточки задаёт глава, где он появляется впервые
  ostap: { name: 'Остап Бендер' },
}
