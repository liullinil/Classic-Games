// Второстепенные лица главы XXX «В театре Колумба» и главные — в том виде, в каком они в ней.
// Главные — в art3d/cast.ts: Остап OSTAP_DANDY, Ипполит Матвеевич с «серебряным газончиком» IPPOLIT_LAWN / в шляпе
// IPPOLIT_LAWN_HAT (отныне «Киса»), гробовых дел мастер BEZENCHUK («Безенчук снял шапку»), монтёр MECHNIKOV.
// Колумбовцы вне сцены — такие же, как в главах XXXV–XXXVI (cast/ch35, cast/ch36): Агафья Тихоновна KOL_AGAFYA,
// режиссёр Ник. Сестрин KOL_SESTRIN, Симбиевич-Синдиевич KOL_SIMBIEVICH («Вымочив в пиве усы»), Подколесин KOL_ACTOR,
// звуковое оформление ZVUK (Галкин, Палкин, Малкин, Чалкин, Залкинд). Граф Буланов на козлах мусорной кареты —
// кучер конной базы МКХ EVPL_KUCHER (гл. XII: «Сейчас он служит кучером конной базы Московского коммунального
// хозяйства»).
//
// Где роман даёт примету — она и есть кукла («рубашку «ковбой»», «босыми ногами», «жирное лицо», «трико телесного
// цвета и мужском котелке», «одетый в барсову шкуру», «в камергерский мундир», «в костюме вагоновожатого», «шляпах»
// из «черного картона», «в форме гостиничных швейцаров», «в пестреньких кепках… галстуках «собачья радость» и
// ботиночках «джимми»», «осыпанные лиловой пудрой»); где нет — одеты по эпохе и по роду занятий.
// Накладки, которых нет у куклы (синяки на спине, пачка, пятна барсовой шкуры, цилиндры, зонтик, мачта), ставят сцены.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { OSTAP } from '../cast'

export { BEZENCHUK, IPPOLIT_LAWN, IPPOLIT_LAWN_HAT, MECHNIKOV, OSTAP, OSTAP_DANDY } from '../cast'
export { BARMAN } from './ch04'
export { EVPL_KUCHER } from './ch12'
export { IZVOZCHIK16, MILITSIONER, NOSILSHCHIK, PROHOZHIE } from './ch16'
export { STARUSHKA } from './ch20'
export { DAMA, DAMA2 } from './ch25'
export { KOL_ACTOR, KOL_AGAFYA, KOL_SESTRIN, KOL_SIMBIEVICH } from './ch35'
export { MUSICIAN, ZVUK } from './ch36'
export { DRIVER } from './ch38'

// ───────────── комната Иванопуло ─────────────

/**
 * «Великий комбинатор отдыхал, подложив под голову голубой жилет»: пиджак, жилет, кепка и шарф сняты — в жару он
 * в одной рубашке «ковбой» («в черную и красную клетку», гл. VI), в зелёных брюках, босиком («Неслышно ступая по
 * комнате босыми ногами»).
 */
export const OSTAP_COWBOY: DollLook = {
  ...OSTAP,
  id: 'c30-ostap-cowboy',
  outfit: { top: 'shirt', coat: '#8e2a24', shirt: '#2a1a18', buttons: '#1c1412', legs: '#4d6a3a', boots: OSTAP.skin, bootH: 0 },
  hat: undefined,
}

/**
 * «Остап стянул через голову рубашку «ковбой». Перед Кисой Воробьяниновым открылась обширная спина захолустного Антиноя,
 * спина очаровательной формы, но несколько грязноватая»: по пояс голый (корпус в цвет кожи, без ворота и планки),
 * зелёные брюки, босые ноги. Синяки «цифра восемь» и «буква Р» сцена кладёт накладкой между лопатками.
 */
export const OSTAP_BARE: DollLook = {
  ...OSTAP,
  id: 'c30-ostap-bare',
  outfit: { top: 'poddevka', coat: '#cf9f7e', buttons: '#cf9f7e', legs: '#4d6a3a', boots: OSTAP.skin, bootH: 0 },
  hat: undefined,
}

// ───────────── Тверская ─────────────

/**
 * «…молодые люди в пестреньких кепках, брюках-дудочках, галстуках «собачья радость» и ботиночках «джимми»»: узкие
 * пиджачки, яркие галстуки, остроносые светлые ботинки.
 */
export const FRANT_A: DollLook = {
  id: 'c30-frant-a',
  h: 1.77,
  thin: 0.65,
  skin: '#e2bc9a',
  hair: { color: '#5a3e26', style: 'crop' },
  outfit: { top: 'jacket', coat: '#5a6a8a', shirt: '#f0ebde', tie: '#e0a020', legs: '#3c3c44', boots: '#c8783a', bootH: 0 },
  hat: { type: 'kepka', color: '#b8603a' },
}
export const FRANT_B: DollLook = {
  id: 'c30-frant-b',
  h: 1.73,
  thin: 0.6,
  skin: '#dfb898',
  hair: { color: '#2a1e16', style: 'crop' },
  outfit: { top: 'jacket', coat: '#7a5a3e', shirt: '#ece6d6', tie: '#c8321f', legs: '#2e2e34', boots: '#e2d2b0', bootH: 0 },
  hat: { type: 'kepka', color: '#5a8a5a' },
}
/** «…в фасонных пиджаках и брюках того покроя, который провинциалу может только присниться» — светлые широкие брюки, канотье. */
export const FRANT_C: DollLook = {
  id: 'c30-frant-c',
  h: 1.8,
  thin: 0.55,
  skin: '#e4c0a0',
  hair: { color: '#8a6a40', style: 'crop' },
  outfit: { top: 'jacket', coat: '#3e5a50', shirt: '#f2eee2', tie: '#2a3a6a', legs: '#d8c8a0', boots: '#e8e0d0', bootH: 0 },
  hat: { type: 'boater', color: '#e2cf96', band: '#1c1915' },
}

/** «Девушки, осыпанные лиловой пудрой, циркулировали между храмом МСПО и кооперативом «Коммунар»» — лиловый оттенок лица. */
export const LILOVAYA_A: DollLook = {
  id: 'c30-lilovaya-a',
  h: 1.6,
  female: true,
  thin: 0.45,
  skin: '#c8a0d0',
  pegTint: 0.42,
  hair: { color: '#2a1e16', style: 'crop' },
  outfit: { top: 'dress', coat: '#c8a4b0', legs: '#c8a4b0', boots: '#2a1e1a', bootH: 0 },
  hat: { type: 'cloche', color: '#4a3048', band: '#c8321f' },
}
export const LILOVAYA_B: DollLook = {
  id: 'c30-lilovaya-b',
  h: 1.63,
  female: true,
  thin: 0.4,
  skin: '#c4a2d2',
  pegTint: 0.4,
  hair: { color: '#a8743e', style: 'crop' },
  outfit: { top: 'dress', coat: '#8a9ab8', legs: '#8a9ab8', boots: '#1c1816', bootH: 0 },
  hat: { type: 'cloche', color: '#e2d6c0', band: '#6a4a8a' },
}

/** «Мороженщик катил свой зеленый сундук, полный майского грома»: белая куртка, белый фартук, белый картуз. */
export const MOROZHENSHCHIK: DollLook = {
  id: 'c30-morozh',
  h: 1.7,
  build: 1.04,
  belly: 0.35,
  skin: '#d8ac8a',
  face: { cheeks: 0.4 },
  hair: { color: '#5a4430', style: 'bowl' },
  stache: { color: '#4a3826', style: 'brush', size: 0.9 },
  outfit: { top: 'jacket', coat: '#ece8dc', shirt: '#ece8dc', apron: '#f4f0e6', buttons: '#bcb4a0', legs: '#3a3632', boots: '#1d1915', bootH: 0.28 },
  hat: { type: 'cap', color: '#ece8dc', band: '#d8d2c2' },
}

/** «Велосипедисты бесшумно летели со стадиона «Юных пионеров»»: светлая спортивная рубашка, бриджи, кепка. */
export const VELOSIPEDIST: DollLook = {
  id: 'c30-velo',
  h: 1.74,
  thin: 0.7,
  skin: '#dcb090',
  hair: { color: '#6a4a2a', style: 'crop' },
  outfit: { top: 'shirt', coat: '#ece6d4', belt: '#2a2420', legs: '#5a5446', boots: '#2a2018', bootH: 0.22 },
  hat: { type: 'kepka', color: '#7a7262' },
}

/** «В крохотных обжорочках на виду у всей улицы жарили шашлыки карские, кавказские и филейные»: шашлычник у мангала. */
export const SHASHLYCHNIK: DollLook = {
  id: 'c30-shashlychnik',
  h: 1.72,
  build: 1.06,
  skin: '#c89070',
  hair: { color: '#141210', style: 'crop' },
  stache: { color: '#141210', style: 'brush', size: 1.15 },
  outfit: { top: 'shirt', coat: '#e6e0d0', apron: '#f2ece0', belt: '#1c1915', legs: '#2a2826', boots: '#141210', bootH: 0.32 },
  hat: { type: 'papakha', color: '#2a2420' },
}

/** «Там старушки приголубливали красавицу и пили с ней чай во двориках, за круглыми столами»: вторая старушка — в чепце. */
export const STARUSHKA_CHAI: DollLook = {
  id: 'c30-starushka-chai',
  h: 1.5,
  female: true,
  belly: 0.5,
  skin: '#dcb8a0',
  face: { age: 1, cheeks: 0.4 },
  hair: { color: '#d8d4cc', style: 'bun' },
  outfit: { top: 'dress', coat: '#4a4a56', shawl: '#c8b89a', legs: '#3e3e48', boots: '#2a221c', bootH: 0 },
  hat: { type: 'bonnet', color: '#ece6d8' },
}

// ───────────── театр Колумба: вестибюль ─────────────

/**
 * Администратор Яков Менелаевич: «трудился, как грузчик. Светлый, брильянтовый пот орошал его жирное лицо»; «сказал
 * администратор, пожимая плечами». Тучный, в тёмном пиджаке нараспашку, жилет, галстук; пот — блёстками в сцене.
 */
export const MENELAEVICH: DollLook = {
  id: 'c30-menelaevich',
  h: 1.68,
  build: 1.18,
  belly: 1.0,
  skin: '#e2a88a',
  pegTint: 0.3,
  face: { cheeks: 1, double: 0.8, age: 0.45 },
  hair: { color: '#1e1814', style: 'thin' },
  brows: '#1e1814',
  outfit: { top: 'jacket', coat: '#33343a', vest: '#5a4a3a', shirt: '#efe8d8', tie: '#6a2a24', legs: '#33343a', boots: '#1d1915', bootH: 0 },
}
/** «…он видел в Таганской тюрьме в 1922 году, когда и сам сидел там по пустяковому делу» — без пиджака, рубаха навыпуск. */
export const MENELAEVICH_TAGAN: DollLook = {
  ...MENELAEVICH,
  id: 'c30-menelaevich-tagan',
  belly: 0.75,
  outfit: { top: 'shirt', coat: '#9a9488', belt: '#2a2420', legs: '#4a4640', boots: '#2a2420', bootH: 0 },
}
/** Остап в двадцать втором году — тот же зелёный костюм, шарф и штиблеты, только без жилета и кепки. */
export const OSTAP_1922: DollLook = { ...OSTAP, id: 'c30-ostap-1922' }

/** Кассирша за окошечком кассы: «перед окошечком кассы стояло человек пять скромно одетых людей». */
export const KASSIRSHA30: DollLook = {
  id: 'c30-kassirsha',
  h: 1.6,
  female: true,
  belly: 0.3,
  skin: '#e6bea0',
  face: { lips: '#a85a4a' },
  hair: { color: '#2a1e16', style: 'bun' },
  outfit: { top: 'dress', coat: '#e6e0d2', legs: '#4a4450', boots: '#2a2020', bootH: 0 },
}

// ───────────── театр Колумба: «Женитьба» ─────────────

/**
 * «Подколесин был наряжен в камергерский мундир»: тёмно-синий мундир с золотым шитьём (воротник — золотом), золотые
 * пуговицы, белые панталоны; в финале он же — «обратившийся в лакея» (салфетку и поднос даёт сцена).
 */
export const PODKOLESIN: DollLook = {
  id: 'c30-podkolesin',
  h: 1.8,
  thin: 0.4,
  skin: '#e2b494',
  hair: { color: '#6a4a30', style: 'crop' },
  outfit: { top: 'jacket', coat: '#1e2a48', fur: '#d0a640', buttons: '#e0b850', shirt: '#f2eee4', legs: '#ece6d6', boots: '#141210', bootH: 0.36 },
}

/**
 * «…Степан, стоящий тут же и одетый в барсову шкуру»; «ответил Степан, почесывая шкуру»; «Степан с усилием сделал стойку
 * на руках». Шкура — рыжая, пятна кладёт сцена; босой.
 */
export const STEPAN: DollLook = {
  id: 'c30-stepan',
  h: 1.76,
  build: 1.1,
  skin: '#d8a888',
  hair: { color: '#3a2a1c', style: 'bowl' },
  outfit: { top: 'poddevka', coat: '#c9984e', buttons: '#c9984e', legs: '#c9984e', boots: '#d8a888', bootH: 0 },
}

/**
 * Кочкарев: «как видно — на верблюде, приехал Кочкарев»; во втором акте — «Кочкарев в балетных пачках» (пачку
 * сцена надевает поверх): полосатая фуфайка-тельник, чёрное трико.
 */
export const KOCHKAREV: DollLook = {
  id: 'c30-kochkarev',
  h: 1.74,
  build: 1.04,
  skin: '#dfb494',
  hair: { color: '#2a1e16', style: 'curls' },
  stache: { color: '#2a1e16', style: 'tufts', size: 0.9 },
  outfit: { top: 'shirt', coat: '#e8e2d2', shirt: '#1c2440', buttons: '#1c2440', legs: '#1c1a1e', boots: '#1c1a1e', bootH: 0 },
}

/**
 * Агафья Тихоновна на сцене: «Она была в трико телесного цвета и мужском котелке. Балансируя зеленым зонтиком
 * с надписью: «Я хочу Подколесина», она переступала по проволоке, и снизу всем были видны ее грязные подошвы».
 */
export const AGAFYA_TRIKO: DollLook = {
  id: 'c30-agafya-triko',
  h: 1.62,
  female: true,
  thin: 0.5,
  skin: '#e6c0a2',
  hair: { color: '#2a1e16', style: 'crop' },
  outfit: { top: 'poddevka', coat: '#e8c2a4', buttons: '#e8c2a4', legs: '#e8c2a4', boots: '#6a5a4a', bootH: 0 },
  hat: { type: 'bowler', color: '#161414' },
}

/** «…сваха в костюме вагоновожатого»: тёмная форменная тужурка до колен с медными пуговицами, фуражка с кантом. */
export const FEKLA: DollLook = {
  id: 'c30-fekla',
  h: 1.62,
  female: true,
  belly: 0.7,
  skin: '#e0b494',
  face: { cheeks: 0.7, age: 0.5 },
  hair: { color: '#4a3424', style: 'bun' },
  outfit: { top: 'coat', coat: '#2e3640', len: 0.62, buttons: '#c9a24a', legs: '#2e3640', boots: '#141210', bootH: 0 },
  hat: { type: 'cap', color: '#2a3038', band: '#c9a24a' },
}

/** «Под разноцветными прямоугольниками танцевали дамочки в больших, вырезанных из черного картона шляпах». */
export const DAMOCHKA: DollLook = {
  id: 'c30-damochka',
  h: 1.6,
  female: true,
  thin: 0.5,
  skin: '#ecc8aa',
  hair: { color: '#2a1e16', style: 'crop' },
  outfit: { top: 'dress', coat: '#e2c8c0', legs: '#e2c8c0', boots: '#1c1816', bootH: 0 },
  hat: { type: 'wide', color: '#121010' },
}

/** «С фонарями прошел отряд военных в форме гостиничных швейцаров»: долгополые ливреи с галуном, фуражки с золотым околышем. */
export const SHVEYTSAR: DollLook = {
  id: 'c30-shveytsar',
  h: 1.78,
  build: 1.08,
  skin: '#d8ac8c',
  hair: { color: '#3a2a1e', style: 'crop' },
  stache: { color: '#3a2a1e', style: 'walrus', size: 1.1 },
  outfit: { top: 'coat', coat: '#2a3a30', len: 0.6, fur: '#c9a24a', buttons: '#d8b048', legs: '#2a3a30', boots: '#141210', bootH: 0 },
  hat: { type: 'cap', color: '#2a3a30', band: '#d0a640' },
}

/** «…все четыре стула были вынесены на сцену неграми в цилиндрах»: чёрные фраки, белые манишки; цилиндры кладёт сцена. */
export const NEGR: DollLook = {
  id: 'c30-negr',
  h: 1.76,
  thin: 0.4,
  skin: '#3a2a22',
  pegTint: 0.82,
  hair: { color: '#141210', style: 'crop' },
  outfit: { top: 'jacket', coat: '#161416', shirt: '#f2eee4', tie: '#f2eee4', legs: '#161416', boots: '#141210', bootH: 0 },
}

/** Жених-моряк: «На моряке была мачта с парусом» (мачту ставит сцена): синяя куртка, белые брюки, бескозырка-фуражка. */
export const MORYAK: DollLook = {
  id: 'c30-moryak',
  h: 1.74,
  build: 1.06,
  skin: '#d8a888',
  hair: { color: '#5a4430', style: 'crop' },
  stache: { color: '#5a4430', style: 'walrus', size: 1.0 },
  outfit: { top: 'jacket', coat: '#1e2848', buttons: '#c9a24a', shirt: '#efe8d8', legs: '#ece6d6', boots: '#141210', bootH: 0 },
  hat: { type: 'cap', color: '#ece6d6', band: '#141210' },
}

/** «Напрасно купец Стариков кричал, что его душат патент и уравнительный»: борода лопатой, поддёвка, картуз. */
export const STARIKOV: DollLook = {
  id: 'c30-starikov',
  h: 1.76,
  build: 1.12,
  belly: 0.8,
  skin: '#d4a284',
  face: { cheeks: 0.6, age: 0.5 },
  hair: { color: '#6a4a2a', style: 'bowl' },
  beard: { color: '#6a4a2a', style: 'spade', size: 1.1 },
  stache: { color: '#5a3e24', style: 'walrus', size: 0.9 },
  outfit: { top: 'poddevka', coat: '#3a3026', len: 0.9, sash: '#a8321f', legs: '#2a2420', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#1e1a16', band: '#141210' },
}

/** Дирижёр оркестра X. Иванова («Степан… сидел уже в оркестре и обнимал дирижера»): фрак, длинные волосы. */
export const DIRIZHER: DollLook = {
  id: 'c30-dirizher',
  h: 1.72,
  thin: 0.6,
  skin: '#dcb498',
  hair: { color: '#2a2420', style: 'long' },
  outfit: { top: 'jacket', coat: '#141214', shirt: '#f4f0e6', tie: '#141214', legs: '#141214', boots: '#0e0c0c', bootH: 0 },
}

// ───────────── Курский вокзал ─────────────

/** Кочкарев вне сцены: «Подколесин с Кочкаревым хлопнули по три рюмки» — серый пиджак, кепка, те же усы. */
export const KOL_KOCHKAREV: DollLook = {
  ...KOCHKAREV,
  id: 'c30-kol-kochkarev',
  outfit: { top: 'jacket', coat: '#6a6a66', shirt: '#e8e2d2', tie: '#8a2a24', legs: '#4a4a48', boots: '#2a2018', bootH: 0 },
  hat: { type: 'kepka', color: '#8a8478' },
}

/**
 * «Инструктор акробатики — Жоржетта Тираспольских»; «Подколесин с Кочкаревым… наперебой ухаживали за Жоржеттой
 * Тираспольских»: стриженая, в светлой блузке и короткой юбке, в берете.
 */
export const ZHORZHETTA: DollLook = {
  id: 'c30-zhorzhetta',
  h: 1.64,
  female: true,
  thin: 0.6,
  skin: '#e6c0a0',
  face: { lips: '#b0544a' },
  hair: { color: '#c0582a', style: 'crop' },
  outfit: { top: 'dress', coat: '#e8e0d0', belt: '#c8321f', legs: '#2a2a30', boots: '#1c1816', bootH: 0 },
  hat: { type: 'cloche', color: '#c8321f', band: '#8a1e16' },
}

/** «Автор спектакля и главный режиссер Ник. Сестрин прогуливался с женою по перрону» — жена: светлое пальто, шляпка. */
export const SESTRINA: DollLook = {
  id: 'c30-sestrina',
  h: 1.62,
  female: true,
  thin: 0.35,
  skin: '#e8c4a6',
  face: { lips: '#b06058' },
  hair: { color: '#6a4a30', style: 'bun' },
  outfit: { top: 'coat', coat: '#c8bca8', len: 0.6, fur: '#8a6a50', legs: '#c8bca8', boots: '#2a2020', bootH: 0 },
  hat: { type: 'cloche', color: '#5a4a5a', band: '#c8321f' },
}

/** Пассажир, высаженный «наемной машиной», — в летнем пальто и шляпе, с чемоданами (несут носильщики). */
export const PASSAZHIR: DollLook = {
  id: 'c30-passazhir',
  h: 1.76,
  build: 1.02,
  belly: 0.45,
  skin: '#e0b494',
  hair: { color: '#4a3a2a', style: 'thin' },
  stache: { color: '#4a3a2a', style: 'brush', size: 0.8 },
  outfit: { top: 'coat', coat: '#b8ac94', len: 0.26, buttons: '#5a4a3a', legs: '#5a5650', boots: '#2a2018', bootH: 0 },
  hat: { type: 'felt', color: '#8a7e6a', band: '#3a3028' },
}
