// Куклы главы XXXV «И др.» (Волга у Чебоксар, Сталинград, Минеральные Воды, дачный поезд).
// Главные — в общих файлах: Ипполит Матвеевич в «рваном люстриновом пиджаке» — IPPOLIT_RAGGED (в лодке он без шляпы)
// и IPP_RAGGED_HAT (на берегу — с касторовой шляпой, cast/ch36.ts); Остап — OSTAP_DANDY (зелёный пиджак, голубой жилет,
// кремовая кепка), а с Минеральных Вод — пропылённый OSTAP_DUSTY (cast/ch36.ts): его «согнали с буферов вашего поезда
// в Тихорецкой», и он «три часа, как дурак», ждал «товарного поезда с пустыми нарзанными бутылками».
// Персицкий — PERSICK (кепка, жёлтые ботинки; «цейсовский бинокль» на ремешке даёт сцена); монтёр — MECHNIKOV.
// Здесь — новые лица: чуваши и черемисы чебоксарской пристани и базара, рыбак, купивший лодку, вахтенный дебаркадера;
// колумбовцы в дорожном платье (Агафья Тихоновна — с зелёным зонтиком «Я хочу Подколесина»), тиражные служащие,
// крючники, шофёр прокатного автомобиля, возницы фургонов, кассир сталинградского вокзала, дежурный в Минводах.

import type { DollLook } from '../../../../src/stage3d/doll-parts'

export { IPPOLIT_RAGGED, MECHNIKOV, OSTAP_DANDY, PERSICK } from '../cast'
export { IPP_RAGGED_HAT, KURORT_M, KURORT_W, OSTAP_DUSTY, VOZNICA, ZVUK } from './ch36'

// ───────────── Чебоксары: «можно видеть чувашей и черемис, выделяющихся своим внешним видом» ─────────────

/**
 * Рыбак-чуваш, купивший васюкинскую лодку за пять рублей: белая холщовая рубаха навыпуск с красной вышивкой и
 * пояском, онучи, лапти, войлочная шляпа.
 */
export const CHUVASH_FISHER: DollLook = {
  id: 'c35-chuvash-fisher',
  h: 1.7,
  build: 1.04,
  skin: '#c99a76',
  pegTint: 0.3,
  face: { age: 0.6 },
  hair: { color: '#5a4630', style: 'bowl' },
  beard: { color: '#6a5236', style: 'wild', size: 0.8 },
  outfit: { top: 'shirt', coat: '#ece6d6', kosovorotka: true, buttons: '#b8322a', belt: '#b8322a', legs: '#d8cfba', tied: true, boots: '#b8a074', bootH: 0.1 },
  hat: { type: 'felt', color: '#d8ccb0', band: '#5a4a3a' },
}

/** Чувашка: белое платье с красной вышивкой, вышитый передник, белое покрывало-сурпан на голове. */
export const CHUVASH_W: DollLook = {
  id: 'c35-chuvash-w',
  h: 1.6,
  female: true,
  belly: 0.15,
  skin: '#d4a684',
  pegTint: 0.3,
  hair: { color: '#2e221a', style: 'bun' },
  outfit: { top: 'dress', coat: '#efe9da', apron: '#b8322a', legs: '#efe9da', boots: '#b8a074', bootH: 0 },
  hat: { type: 'kerchief', color: '#f4efe2' },
}
/** Вторая чувашка — в тёмной безрукавке поверх белого платья, красный платок. */
export const CHUVASH_W2: DollLook = {
  id: 'c35-chuvash-w2',
  h: 1.56,
  female: true,
  belly: 0.3,
  skin: '#d0a07c',
  pegTint: 0.3,
  face: { age: 0.6 },
  hair: { color: '#3a2c20', style: 'bun' },
  outfit: { top: 'dress', coat: '#e6dfcc', shawl: '#2e2a30', apron: '#c8a050', legs: '#e6dfcc', boots: '#b8a074', bootH: 0 },
  hat: { type: 'kerchief', color: '#b8322a' },
}
/** Черемис (марийский мужик): белый долгий кафтан, красный кушак, белая войлочная шляпа, онучи и лапти. */
export const MARI_M: DollLook = {
  id: 'c35-mari-m',
  h: 1.68,
  thin: 0.4,
  skin: '#cfa07c',
  pegTint: 0.3,
  face: { age: 0.45 },
  hair: { color: '#7a6040', style: 'bowl' },
  stache: { color: '#7a6040', style: 'brush', size: 0.8 },
  outfit: { top: 'coat', coat: '#ece6d8', len: 0.28, sash: '#b8322a', legs: '#ddd4bf', tied: true, boots: '#b8a074', bootH: 0.1 },
  hat: { type: 'felt', color: '#ece6d6', band: '#2a2420' },
}
/** Черемиска: белый кафтан с вышивкой, кушак, высокий головной убор — белым платком. */
export const MARI_W: DollLook = {
  id: 'c35-mari-w',
  h: 1.58,
  female: true,
  skin: '#d6a888',
  pegTint: 0.3,
  hair: { color: '#2a2018', style: 'bun' },
  outfit: { top: 'dress', coat: '#efe9dc', sash: '#b8322a', apron: '#d8d0bc', legs: '#efe9dc', boots: '#b8a074', bootH: 0 },
  hat: { type: 'kerchief', color: '#ece6d8' },
}
/** Вахтенный дебаркадера: синяя куртка, фуражка речника. */
export const PIER_MAN: DollLook = {
  id: 'c35-pier',
  h: 1.74,
  belly: 0.3,
  skin: '#d6a888',
  face: { age: 0.55 },
  hair: { color: '#8a8478', style: 'crop' },
  stache: { color: '#9a948a', style: 'walrus', size: 0.95 },
  outfit: { top: 'jacket', coat: '#2e3646', shirt: '#e6e0d0', buttons: '#c9a24a', legs: '#2e3646', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'cap', color: '#1e2230', band: '#1e2230' },
}

// ───────────── «Скрябин» в Сталинграде: колумбовцы и тиражные служащие ─────────────

/** Агафья Тихоновна (Мура) — в дорожном платье и шляпке; зелёный зонтик «Я хочу Подколесина» — в руке (сцена). */
export const KOL_AGAFYA: DollLook = {
  id: 'c35-kol-agafya',
  h: 1.62,
  female: true,
  thin: 0.4,
  skin: '#e6c0a2',
  hair: { color: '#2a1e16', style: 'crop' },
  outfit: { top: 'dress', coat: '#d8c8a8', legs: '#d8c8a8', boots: '#2a2018', bootH: 0 },
  hat: { type: 'cloche', color: '#3e5a3a', band: '#c8321f' },
}
/** Режиссёр Ник. Сестрин — в толстовке, клетчатой кепке, с тростью; длинноволосый. */
export const KOL_SESTRIN: DollLook = {
  id: 'c35-kol-sestrin',
  h: 1.8,
  thin: 0.55,
  skin: '#dcb090',
  hair: { color: '#3a2a1e', style: 'long' },
  outfit: { top: 'shirt', coat: '#5a5a6a', belt: '#2a2420', legs: '#3a3a40', boots: '#1d1915', bootH: 0 },
  hat: { type: 'kepka', color: '#6a6458' },
}
/** Симбиевич-Синдиевич, «вещественное оформление»: усы, пиджак, мягкая шляпа. */
export const KOL_SIMBIEVICH: DollLook = {
  id: 'c35-kol-simbievich',
  h: 1.74,
  belly: 0.3,
  skin: '#d8ac8c',
  hair: { color: '#2a2018', style: 'crop' },
  stache: { color: '#1e1814', style: 'walrus', size: 1.05 },
  outfit: { top: 'jacket', coat: '#4a4038', shirt: '#e8e2d2', tie: '#6a2a24', legs: '#3a3632', boots: '#1d1915', bootH: 0 },
  hat: { type: 'felt', color: '#3a342c', band: '#1c1915' },
}
/** Актёр (Подколесин в «Женитьбе») — в светлом пиджаке и канотье. */
export const KOL_ACTOR: DollLook = {
  id: 'c35-kol-actor',
  h: 1.78,
  thin: 0.3,
  skin: '#e0b494',
  hair: { color: '#6a4a30', style: 'crop' },
  outfit: { top: 'jacket', coat: '#cfc4a8', shirt: '#f0ebde', tie: '#2a3a5a', legs: '#e6e0d0', boots: '#e8e0d0', bootH: 0 },
  hat: { type: 'boater', color: '#e2cf96', band: '#1c1915' },
}
/** Тиражный служащий: белая толстовка с пояском, светлая кепка, портфель. */
export const TIRAZH: DollLook = {
  id: 'c35-tirazh',
  h: 1.72,
  belly: 0.35,
  skin: '#dcb090',
  face: { age: 0.5 },
  hair: { color: '#5a4a3a', style: 'thin' },
  pince: '#9a9a96',
  outfit: { top: 'shirt', coat: '#ece8dc', belt: '#3a2e24', buttons: '#8a8476', legs: '#4a4842', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kepka', color: '#d8d0bc' },
}
/** Волжский крючник: рубаха навыпуск, жилетка, на спине — «подушка» под груз (сцена), картуз. */
export const KRYUCHNIK: DollLook = {
  id: 'c35-kryuchnik',
  h: 1.76,
  build: 1.1,
  skin: '#c89070',
  pegTint: 0.3,
  face: { age: 0.4 },
  hair: { color: '#6a4a30', style: 'bowl' },
  beard: { color: '#6a4a30', style: 'full', size: 0.75 },
  outfit: { top: 'shirt', coat: '#9a8a70', vest: '#3a3430', belt: '#2a2018', legs: '#4a4038', boots: '#1d1915', bootH: 0.32 },
  hat: { type: 'cap', color: '#2a2622', band: '#2a2622' },
}
/** Второй крючник — в тельняшке-фуфайке. */
export const KRYUCHNIK2: DollLook = {
  id: 'c35-kryuchnik2',
  h: 1.72,
  build: 1.08,
  skin: '#c8946e',
  pegTint: 0.3,
  hair: { color: '#2a2018', style: 'crop' },
  stache: { color: '#2a2018', style: 'walrus', size: 0.9 },
  outfit: { top: 'shirt', coat: '#3a4658', belt: '#2a2018', legs: '#3a3632', boots: '#1d1915', bootH: 0.32 },
  hat: { type: 'kepka', color: '#3a3630' },
}
/** Шофёр прокатного автомобиля: кожаная куртка и картуз, очки-консервы (сцена). */
export const SHOFER: DollLook = {
  id: 'c35-shofer',
  h: 1.74,
  skin: '#d8a888',
  hair: { color: '#3a2a1e', style: 'crop' },
  stache: { color: '#3a2a1e', style: 'brush', size: 0.8 },
  outfit: { top: 'jacket', coat: '#2a2420', buttons: '#5a4a3a', legs: '#2e2a26', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#2a2420', band: '#2a2420' },
}
/** Кассир сталинградского вокзала: тужурка, фуражка железнодорожника. */
export const KASSIR: DollLook = {
  id: 'c35-kassir',
  h: 1.7,
  belly: 0.3,
  skin: '#dcb090',
  face: { age: 0.6 },
  hair: { color: '#9a948a', style: 'thin' },
  pince: '#9a9a96',
  stache: { color: '#9a948a', style: 'brush', size: 0.9 },
  outfit: { top: 'jacket', coat: '#2e3440', shirt: '#e6e0d0', buttons: '#c9a24a', legs: '#2e3440', boots: '#1d1915', bootH: 0 },
  hat: { type: 'cap', color: '#2e3440', band: '#c8321f' },
}

// ───────────── Минеральные Воды ─────────────

/** Дежурный по станции «Минеральные Воды»: белый китель, красная фуражка. */
export const DEZHURNY: DollLook = {
  id: 'c35-dezhurny',
  h: 1.76,
  build: 1.02,
  skin: '#d6a684',
  face: { age: 0.5 },
  hair: { color: '#3a2a1e', style: 'crop' },
  stache: { color: '#2a1e16', style: 'walrus', size: 1.0 },
  outfit: { top: 'jacket', coat: '#f0ece2', buttons: '#c9a24a', legs: '#2e3440', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#c8321f', band: '#1c1a1e' },
}
/** Носильщик с бляхой: белый передник поверх рубахи, картуз. */
export const NOSILSHCHIK: DollLook = {
  id: 'c35-nosil',
  h: 1.72,
  build: 1.06,
  skin: '#c8946e',
  pegTint: 0.3,
  hair: { color: '#2a2018', style: 'crop' },
  stache: { color: '#2a2018', style: 'walrus', size: 1.0 },
  outfit: { top: 'shirt', coat: '#5a5448', apron: '#ece6d6', belt: '#2a2018', legs: '#3a3632', boots: '#1d1915', bootH: 0.3 },
  hat: { type: 'cap', color: '#2a2622', band: '#2a2622' },
}
