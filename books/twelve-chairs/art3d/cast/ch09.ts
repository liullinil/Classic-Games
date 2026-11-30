// Второстепенные герои главы IX «Где ваши локоны?» (главные — в art3d/cast.ts).
// Внешности — по тексту главы; где роман молчит, — по быту Старгорода 1927 года.

import type { DollLook } from '../../../../src/stage3d/doll-parts'

/**
 * «Сначала из-за угла показался стекольщик с ящиком бемского стекла и буханкой замазки медного цвета».
 * Рабочая блуза с ремешком, холщовый фартук, картуз; ящик со стеклом и замазка — в сцене.
 */
export const GLAZIER: DollLook = {
  id: 'glazier',
  h: 1.69,
  thin: 0.45,
  skin: '#d2a888',
  face: { age: 0.55 },
  hair: { color: '#6a5a44', style: 'bowl' },
  stache: { color: '#6a5a44', style: 'walrus', size: 0.85 },
  outfit: { top: 'shirt', coat: '#7d7868', belt: '#3a3028', apron: '#a89a7c', legs: '#4a463e', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'cap', color: '#3a3630', band: '#24211d' },
}

/**
 * «Выдвинулся из-за угла франт в замшевой кепке с кожаным желтым козырьком». Кепка — рыжеватой замши
 * (козырёк у кепки — того же цвета, темнее), узкие брюки в полоску, светлые ботинки, красный галстук.
 */
export const DANDY: DollLook = {
  id: 'dandy',
  h: 1.78,
  thin: 0.65,
  skin: '#dcb898',
  face: { age: 0.15, long: 1.06 },
  hair: { color: '#2a1e16', style: 'crop' },
  stache: { color: '#2a1e16', style: 'brush', size: 0.6 },
  outfit: { top: 'jacket', coat: '#8a7a62', shirt: '#efe8d8', tie: '#c8321f', buttons: '#2a2420', legs: '#5a5650', stripes: true, boots: '#d8c8a8', bootH: 0 },
  hat: { type: 'kepka', color: '#c9a050' },
}

/** «За ним выбежали дети, школьники первой ступени, с книжками в ремешках»: гимназическая шинелька, картузик. */
export const SCHOOLBOY: DollLook = {
  id: 'schoolboy',
  h: 1.3,
  build: 0.9,
  thin: 0.5,
  skin: '#dcb898',
  pegTint: 0.3,
  face: { age: 0 },
  hair: { color: '#6a4a2c', style: 'bowl' },
  outfit: { top: 'coat', coat: '#4a5058', len: 0.3, buttons: '#c9a24a', belt: '#2a2420', legs: '#3a3c40', boots: '#2a2018', bootH: 0.1 },
  hat: { type: 'cap', color: '#2c3038', band: '#20242a' },
}

/**
 * Пионерка: красная косынка и красный галстук (уцелевают в «тонированной фотографии»). Она же — среди
 * школьников первой ступени днём и в отряде пионеров вечером («с барабанным топаньем прошел отряд пионеров»).
 */
export const PIONEER_GIRL: DollLook = {
  id: 'pioneer-g',
  h: 1.28,
  female: true,
  skin: '#e0bea0',
  pegTint: 0.3,
  face: { age: 0 },
  hair: { color: '#5a4430', style: 'bun' },
  outfit: { top: 'dress', coat: '#3e4450', legs: '#3a2a26', boots: '#2a211b', bootH: 0, scarf: '#c8321f' },
  hat: { type: 'kerchief', color: '#c8321f' },
}

/** Пионер: белая рубашка с ремнём, красный галстук, короткие штаны в чулках. */
export const PIONEER_BOY: DollLook = {
  id: 'pioneer-b',
  h: 1.36,
  build: 0.92,
  skin: '#dcb898',
  pegTint: 0.3,
  face: { age: 0 },
  hair: { color: '#7a5634', style: 'bowl' },
  outfit: { top: 'shirt', coat: '#e8e2d2', belt: '#3a2a1c', legs: '#3a3c40', boots: '#2a2018', bootH: 0.08, scarf: '#c8321f' },
}

/**
 * «Взвод красноармейцев в зимних шлемах»: шинель до пят, ремень, сапоги. Зимний шлем — «буденовка» с суконной
 * звездой — шьётся в самой сцене (у кукол такого убора нет).
 */
export const KRASNOARMEETS: DollLook = {
  id: 'krasnoarm',
  h: 1.74,
  build: 1.02,
  skin: '#d4ae8e',
  face: { age: 0.15 },
  outfit: { top: 'coat', coat: '#6e6a58', len: 0.72, belt: '#3a2a1c', buttons: '#3a3628', legs: '#4f4c3a', boots: '#1d1915', bootH: 0.34 },
}

/** «Засвистел милиционер»: тёмная гимнастёрка с ремнём, фуражка с красным околышем, сапоги. */
export const MILITSIONER: DollLook = {
  id: 'milits',
  h: 1.8,
  build: 1.05,
  skin: '#d4ae8e',
  face: { age: 0.3, jaw: 1.1 },
  stache: { color: '#3a2a1e', style: 'brush', size: 0.9 },
  outfit: { top: 'shirt', coat: '#2c2e36', buttons: '#c9a24a', belt: '#141210', legs: '#2c2e36', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#2c2e36', band: '#a8261a' },
}

/** «— Точить ножи, ножницы, бритвы править! — закричал вблизи баритональный бас»: дюжий бородач в фартуке. */
export const TOCHILSHCHIK: DollLook = {
  id: 'tochil',
  h: 1.82,
  build: 1.12,
  belly: 0.4,
  skin: '#cfa384',
  face: { age: 0.55, cheeks: 0.4, jaw: 1.15 },
  hair: { color: '#4a3a2a', style: 'bowl' },
  beard: { color: '#4a3a2a', style: 'full', size: 1.0 },
  stache: { color: '#4a3a2a', style: 'walrus', size: 1.0 },
  outfit: { top: 'jacket', coat: '#4a4238', kosovorotka: true, shirt: '#8a2c20', apron: '#5a4a3a', legs: '#3a342c', boots: '#1d1915', bootH: 0.32 },
  hat: { type: 'cap', color: '#2b2622' },
}

/** «И сейчас же донеслось тонкое эхо: — Паять, пачинять!..» — щуплый паренёк-лудильщик с жаровней. */
export const LUDILSHCHIK: DollLook = {
  id: 'ludil',
  h: 1.56,
  thin: 0.8,
  skin: '#c9a080',
  face: { age: 0.1 },
  hair: { color: '#2a2018', style: 'bowl' },
  outfit: { top: 'shirt', coat: '#5a5048', belt: '#2a2420', apron: '#3a3028', legs: '#3a342c', boots: '#2a2018', bootH: 0.2 },
  hat: { type: 'kepka', color: '#3a3630' },
}

/** «— Московская гайзета «Звестие», журнал «Смехач», «Красная нива»!..» — мальчишка-газетчик с сумкой. */
export const GAZETCHIK: DollLook = {
  id: 'gazet',
  h: 1.45,
  thin: 0.6,
  skin: '#d2a888',
  pegTint: 0.25,
  face: { age: 0.05 },
  hair: { color: '#8a6a44', style: 'bowl' },
  outfit: { top: 'coat', coat: '#6a5e4e', len: 0.3, belt: '#2a2420', legs: '#3d3a34', boots: '#3b2f25', bootH: 0.1 },
  hat: { type: 'kepka', color: '#4a4440' },
}

/**
 * Чистильщик на углу улицы Ленских событий и Ерофеевского переулка («Выдав чистильщику семь копеек»).
 * Роман его не описывает; по быту двадцатых — черноусый чистильщик в тёмной кепке и фартуке.
 */
export const CHISTILSHCHIK: DollLook = {
  id: 'chistil',
  h: 1.68,
  skin: '#c89a78',
  face: { age: 0.45, nose: { len: 1.25 } },
  hair: { color: '#141210', style: 'crop' },
  brows: '#141210',
  stache: { color: '#141210', style: 'walrus', size: 1.05 },
  outfit: { top: 'jacket', coat: '#3a3632', shirt: '#d8d0bc', apron: '#2a2622', legs: '#2e2c2a', boots: '#141210', bootH: 0 },
  hat: { type: 'kepka', color: '#1f1c1a' },
}
