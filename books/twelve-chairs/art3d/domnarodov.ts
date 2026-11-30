// Коридоры и лестницы Дома народов (глава XXVIII «Курочка и тихоокеанский петушок»; дальше — глава XXIX: Ляпис
// ходит по редакциям ведомственных журналов на пятом этаже) — в объёме. Одно крыло огромного дома в разрезе, как
// кукольный домик: передней стены нет на всех пяти этажах, зритель смотрит из +Z в сторону −Z.
//
// «Коридоры Дома народов были так длинны и узки, что идущие по ним невольно ускоряли ход». Каждый этаж — коридор
// вдоль среза (паркет «трещал», масляные панели, двери с эмалированными табличками, «несветлые лампы»-плафоны,
// урны для окурков, «указующие персты, намалеванные трафаретом на стенах»); от него в глубину, на два десятка
// метров, уходят такие же коридоры с дверями по обе стороны — «Все лампы, все коридоры и все двери были одинаковы».
// Посередине — лестничная клетка: «внутренние железные лестницы» маршами, площадки, окна лестничной клетки
// и на каждом этаже — стеклянная дверь в правый коридор. Между дверями первого и второго этажей вдова
// просидела ночь («сидя на лестнице у запертой стеклянной двери в самой середине Дома народов»).
//
// Слева направо (x): левое крыло (−14 … −4) · лестничная клетка (−3.8 … 3.4) · правое крыло (3.6 … 14).
//   1-й этаж (y 0): слева — канцелярия с барьером («Барьеры в большом ходу в учреждениях»); справа — коридор,
//     поворот в глубину (r1) у самой стеклянной двери («пропал бы за поворотом») и окно в торце — с подоконника
//     Остап прыгает в сад.
//   2-й этаж (y 4.2): слева — стеклянная дверь в торце (туда — в крыло «Станка», табличка со стрелкой), длинный
//     коридор в глубину (ll: «поверните направо и идите опять прямо»), короткий — «угол двух коридоров» (j1),
//     уборная; справа — редакция «Науки и жизни», приоткрытая дверь, за ней машинистка «дошлепывала страницу».
//   3-й этаж (y 8.4): коридоры; справа — служащие, что ускоряют ход (отступление о прохожих).
//   4-й этаж (y 12.6): коридоры, поворот вглубь (r4).
//   5-й этаж (y 16.8): редакции ведомственных журналов (гл. XXIX): слева «Герасим и Муму», «Гигроскопический
//     вестник», «Будни морзиста»; справа «Кооперативная флейта», «Лес, как он есть», «Работник булки»,
//     «Капитанский мостик»; коридор вглубь (r5). Марш на чердак — дверь «ХОДА НЕТ». Здесь «сидя на пятом этаже»
//     бурчит Остап.
// Справа за торцом — «физкультурные сады»: трава, лужи «после ночного дождя», турник, брусья, «гигантские шаги».
// Спереди — улица; через дорогу — «улица закрытых дверей» отступления (видна только при флаге dveri):
//   жилой дом с заколоченным парадным подъездом и подворотней «черного хода», цирк с одиннадцатью дверьми
//   (открыта одна половинка), фойе театра с капельдинерами, забор стадиона с калиточкой и остановкой трамвая,
//   рогатка у развороченной панели, сквер с перевернутыми скамейками.
//
// Время: evening — «Занятия в Доме народов уже кончились» (сумерки, лампы не горят); night — «В коридорах
// зажглись несветлые лампы»; dawn — «Пепельное утро проникало сквозь окна лестничной клетки», в коридоре ещё
// горят плафоны; morning — «блистающие физкультурные сады»; day — улица отступления и утро гл. XXIX.
//
// Флаги. Кукла стоит там, куда её ставит флаг (по тому же этажу — идёт, по лестнице — идёт маршами); 0 — убрать:
//   gritsa  = follow | plead | corner | talk | go | turn | chase | wipe | search | scared | run | fast | lest2 | down |
//             back | sit | doze | glass | bang | hop | sob | boil | shout | lunge | out
//   persick = walk | stop | wc (уходит в уборную) | out (выходит из неё) | tell | dash (исчезает в коридоре j1)
//   ostap   = meet | away | flee | stairs (бегом маршами с 3-го на 5-й) | sit5 | far | come | scratch | turned | door |
//             arms | sing | cold | bye | run | sill | jump | garden
//   storozh = come | fine
//   mashinka = 1 — в приоткрытой двери 2-го этажа машинистка «дошлепывает страницу»;
//   pace    = 1…4 — служащие 3-го этажа: «чуть убыстренным шагом», «средняя рысь», «во весь дух», Нурми (с птицей);
//   urny = 1 — урны опрокидываются и катятся по коридору ll; vihr = 1 — «вихри и водовороты» в углах;
//   fort = 1 — «Хлопали растворившиеся форточки»;  door1 / door2 = open — стеклянные двери 1-го / 2-го этажа открыты;
//   breath = 1 — стекло двери 1-го этажа «затуманилось, пошло радужными пятнами»;
//   nadpis  = pryam | kosv — на дверях правого коридора 2-го этажа заградительные надписи (прямые / косвенные);
//   dveri   = podezd | verevka | circus | theatre | stadium | rogatka | skver | barrier — картины отступления;
//   verevka = grud | lod — веревка в подворотне на высоте груди / лодыжки;  vorota = lom — ворота стадиона проломлены;
//   skamejki = up — скамейки сквера поставлены на место (ночью на одной сидит гражданин);  listopad = 1 — «Вянет лист».
// Эффект: # fx: shake — «Стекла задрожали» (стеклянная дверь 1-го этажа).
// Виды: wide, etazhi (2-й и 5-й этажи — «отделенная от Остапа тремя этажами»), lestnica, prolety, lest2, lest, dver1,
//   dver2, dver, okno, svet, steklo, glass_w, glass_o, bashmaki (у ног Остапа), koridor1, konec, povorot, podokonnik,
//   pryzhok, sad, koridor2, ugol, yubka, ubornaya, persty, vihr, ll, vstrecha, dal, beg (пятится перед бегущей вдовой),
//   urny, fortochka, lampy, mashinka, koridor2r, nadpisi, nadpis1…3, pace, kancelyariya, barrier, barer, koridor3,
//   koridor4, etazh5, zhurnaly, zhurnaly2, gerasim, gigro, morzist,
//   flejta, les, bulka, most, cherdak, vypustil (сторож выпускает узницу); отступление: podezd, verevka, circus, korol,
//   osl, theatre, kapeld, stadium, kalitka, rogatka, skver, skameiki. Говорящие (gritsa, persick, ostap) — следуют за
//   куклой: сцена с живыми видами (liveViews), камера сама идёт за идущим.
// Глава XXIX («Автор «Гаврилиады»»): время day — утро и день.
//   zhurnaly = 1 — на месте задней стены коридора 5-го этажа (двери с табличками, как в гл. XXVIII) раскрыты сами
//     редакции (ROOMS5): «Герасим и Муму» — конторка Наперникова, «сильно увеличенный портрет Тургенева, в пенсне,
//     болотных сапогах и с двустволкой наперевес», рога, чучела бекаса и зайца; «Гигроскопический вестник» —
//     штангласы, аптекарские весы; «Будни морзиста» — телеграфный аппарат с лентой, азбука Морзе; справа —
//     столовая и «Работник булки» (караваи, баранки, мешок муки). «Кооперативная флейта» и «Лес, как он есть» —
//     двери в тёмном коридоре вглубь (r5).
//   lyapis  = ger0 | gig | gig_bal («отклонил корпус назад и певуче сказал») | gig_dekl | mor | mor_dekl | mor_spor |
//             ger | ger_dekl | ger_ok | stol | r5 (идёт из глубины коридора) | flejta | les | bulka | bulka_dekl |
//             bulka_spor | vniz (с 5-го этажа на 2-й маршами, камера spusk — следом); gig_st, mor_st, ger_st,
//             bulka_st — те же места без пути прихода (место с via при повторной постановке проходит путь заново);
//   naper = desk | talk;  konk = stand | talk;  gigro = desk | up | fingers («пошевелил пальцами») | take;
//   morz1 = desk | welcome | ask;  morz2 = key | ask;  flejta1, les1, les2 = door;  bulka1 = desk | cross.
//   Виды: zhurnaly, zhurnaly2, gerasim, vestnik, budni, stolovaya, bulka, kontorka, turgenev, bryuki, r5, flejta, les,
//   spusk; говорящие — lyapis, gigro, morzist, napernikov, konkurent (кадры заданы местами кукол).
// (Разработка: ?hotdbg — красные бусины меток; window.__dn — куклы и виды; window.__dnNoWalk = true — без хождения.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, planks, speckle, stains } from '../../../src/stage3d/textures'
import { BARYSHNYA, BRONEPOD, GRAZHDANIN, GRITSA, KAPELD, KURIER, OSTAP_DANDY, PERSICK, POMSCHET, POSETITEL, PROHOZHIY, SOTRUDNIK, STOROZH, TYPIST, ZHILEC } from './cast/ch28'
import { BULKA, FLEJTA, GIGRO, KONKURENT, LES, LES2, LYAPIS, MORZIST, NAPERNIKOV } from './cast/ch29'
import { arch, hole, rep, room, sash, slab, tm, wallX, wallZ } from './parts/cutaway'
import { benchTpl, bentChairTpl, deskTpl, inkstandTpl, officeMats, shelfTpl, stackTpl, stamp, tableTpl, typewriterTpl, urnTpl, type Build, type OfficeMats, type Place } from './parts/office'
import { rect, rod, soft, type P2 } from './parts/shapes'
import { SANS, SERIF, say, textTex } from './parts/stanok-paper'

const D2R = Math.PI / 180

// ───────────── размеры ─────────────

/** Высота коридоров, перекрытие, шаг этажей, число этажей. */
const H = 3.7
const SL = 0.5
const FL = H + SL
const NF = 5
/** Уровень пола этажа n (1…5). */
export const fy = (n: number) => (n - 1) * FL
/** Земля (сад, улица), потолок пятого этажа. */
const YG = -1.1
const YTOP = fy(NF) + H
/** Наружные стены, перегородки, задняя стена коридоров. */
const T = 0.6
const TP = 0.18
const TB = 0.3
/** Внутренние грани торцов дома. */
const XL = -14.0
const XR = 14.0
const XBL = XL - T
const XBR = XR + T
/** Срез (передний край), задняя стена коридоров вдоль среза, ось прохода. */
const ZF = 1.8
const ZR = -0.4
export const ZW = 0.7
/** Лестничная клетка: левая и правая перегородки (внутренние грани), задняя стена. */
const XS0 = -3.8
const XS1 = 3.4
const ZSB = -1.45
/** Края площадок: промежуточная слева (x ∈ [XS0, XML]), этажная справа (x ∈ [XFL, XS1]). */
const XML = -2.4
const XFL = 1.8
/** Марши: передний A (z ∈ [0.3, 1.7]) и задний B (z ∈ [−1.3, 0.1]); ступень. */
const ZA = 1.0
const ZB = -0.6
const RISE = 0.15
const TREAD = 0.3
const NSTEP = 14
/** Стеклянная дверь в правой перегородке. */
const SDOOR = { z0: -0.25, z1: 1.45, h: 2.6 }
/** Правая и левая половины коридоров. */
const WL = { x0: XL, x1: XS0 - TP }
const WR = { x0: XS1 + TP, x1: XR }
/** Окно в торце коридора (по z). */
const END_WIN = { z: ZW, w: 1.2, y0: 0.9, h: 2.3 }
/** Канцелярия 1-го этажа: задняя стена, барьер. */
const HALL_ZB = -5.0
const BARRIER_Z = -1.7

interface BranchCfg {
  floor: number
  x0: number
  x1: number
  z1: number
  end: 'window' | 'turnL' | 'turnR'
  /** Длина поворота вбок (м). */
  stub?: number
  plates: number[]
}
/** Коридоры вглубь: ll — «поверните направо и идите опять прямо», j1 — угол у уборной, r1 — «поворот» у двери. */
const BR = {
  ll: { floor: 2, x0: -12.6, x1: -10.4, z1: -26, end: 'window', plates: [0, 1, 3, 2, 4, 5, 7, 9] },
  j1: { floor: 2, x0: -8.4, x1: -6.2, z1: -11, end: 'turnL', stub: 1.35, plates: [2, 3, 1] },
  r1: { floor: 1, x0: 5.4, x1: 7.6, z1: -14, end: 'turnR', plates: [5, 6, 8, 10] },
  l3: { floor: 3, x0: -9.4, x1: -7.2, z1: -11, end: 'turnL', plates: [7, 9, 0] },
  r4: { floor: 4, x0: 8.2, x1: 10.4, z1: -11, end: 'turnR', plates: [22, 3, 1] },
  r5: { floor: 5, x0: 8.2, x1: 10.4, z1: -15, end: 'window', plates: [17, 20, 18] },
} satisfies Record<string, BranchCfg>
const LLX = (BR.ll.x0 + BR.ll.x1) / 2
const J1X = (BR.j1.x0 + BR.j1.x1) / 2

/** Двери уборной и машинистки (с проёмами), редакции журналов пятого этажа — для главы XXIX. */
const WC_X = -5.1
const TYPIST_X = 9.0
export const JOURNALS = {
  gerasim: -12.6,
  gigro: -10.0,
  morzist: -7.4,
  flejta: 5.0,
  les: 7.05,
  bulka: 11.6,
  most: 13.1,
}

// ───────────── таблички (атлас) ─────────────

/** Надписи на эмалированных табличках дверей, стрелки и заградительные надписи — один холст на всё. */
const PLATES: string[] = [
  'ПРЕЗИДИУМ', // 0
  'СЕКРЕТАРИАТ', // 1
  'МЕСТКОМ', // 2
  'ОРГОТДЕЛ', // 3
  'РЕДАКЦИЯ', // 4
  'КАНЦЕЛЯРИЯ', // 5
  'БУХГАЛТЕРИЯ', // 6
  'ПЛАНОВЫЙ ОТДЕЛ', // 7
  'АРХИВ', // 8
  'СТАТИСТИЧЕСКИЙ ОТДЕЛ', // 9
  'ЮРИСКОНСУЛЬТ', // 10
  'КАССА', // 11
  'УБОРНАЯ', // 12
  'РЕДАКЦИЯ ЖУРНАЛА|«НАУКА И ЖИЗНЬ»', // 13
  'РЕДАКЦИЯ ЖУРНАЛА|«ГЕРАСИМ И МУМУ»', // 14
  '«ГИГРОСКОПИЧЕСКИЙ|ВЕСТНИК»', // 15
  'РЕДАКЦИЯ ЖУРНАЛА|«БУДНИ МОРЗИСТА»', // 16
  '«КООПЕРАТИВНАЯ|ФЛЕЙТА»', // 17
  'ЖУРНАЛ|«ЛЕС, КАК ОН ЕСТЬ»', // 18
  'РЕДАКЦИЯ ЖУРНАЛА|«РАБОТНИК БУЛКИ»', // 19
  'ЖУРНАЛ|«КАПИТАНСКИЙ МОСТИК»', // 20
  'ЭКСПЕДИЦИЯ', // 21
  'ОБЩИЙ ОТДЕЛ', // 22
  'ХОДА НЕТ', // 23
  '← РЕДАКЦИЯ ГАЗЕТЫ «СТАНОК»', // 24
  'К ЛЕСТНИЦЕ →', // 25
  '!ВХОД ВОСПРЕЩАЕТСЯ', // 26
  '!ПОСТОРОННИМ ЛИЦАМ|ВХОД ВОСПРЕЩАЕТСЯ', // 27
  '!ХОДА НЕТ', // 28
  '!БЕЗ ДОКЛАДА|НЕ ВХОДИТЬ', // 29
  '!ПРИЕМА НЕТ', // 30
  '!СВОИМ ПОСЕЩЕНИЕМ ТЫ МЕШАЕШЬ|ЗАНЯТОМУ ЧЕЛОВЕКУ', // 31
]
const ACOLS = 2
const AROWS = 16

function atlasTex(): THREE.CanvasTexture {
  return textTex('dn-plates', 1024, 1024, (ctx, w, h) => {
    const cw = w / ACOLS
    const ch = h / AROWS
    PLATES.forEach((raw, i) => {
      const x = (i % ACOLS) * cw
      const y = Math.floor(i / ACOLS) * ch
      const placard = raw.startsWith('!')
      const lines = (placard ? raw.slice(1) : raw).split('|')
      ctx.save()
      ctx.translate(x, y)
      if (placard) {
        // картонка, надписанная от руки тушью и красным
        ctx.fillStyle = '#ece4cc'
        ctx.fillRect(0, 0, cw, ch)
        ctx.strokeStyle = '#2a2018'
        ctx.lineWidth = 3
        ctx.strokeRect(6, 5, cw - 12, ch - 10)
        lines.forEach((t, j) => say(ctx, t, cw / 2, ch / 2 + (j - (lines.length - 1) / 2) * (ch * 0.4), lines.length > 1 ? ch * 0.34 : ch * 0.52, cw - 34, { color: j === 0 && lines.length === 1 ? '#b8261c' : '#1d1813' }))
      } else {
        // эмаль: тёмно-синяя, белые буквы, кант
        const g = ctx.createLinearGradient(0, 0, 0, ch)
        g.addColorStop(0, '#22303e')
        g.addColorStop(1, '#16202a')
        ctx.fillStyle = g
        ctx.fillRect(0, 0, cw, ch)
        ctx.strokeStyle = '#d8d0b8'
        ctx.lineWidth = 3
        ctx.strokeRect(5, 5, cw - 10, ch - 10)
        lines.forEach((t, j) => say(ctx, t, cw / 2, ch / 2 + 1 + (j - (lines.length - 1) / 2) * (ch * 0.38), lines.length > 1 ? ch * 0.32 : ch * 0.48, cw - 36, { color: '#ece6d4' }))
      }
      ctx.restore()
    })
  })
}

/** Плоскость с куском атласа (номер ячейки). */
function plateGeo(w: number, h: number, slot: number): THREE.PlaneGeometry {
  const g = new THREE.PlaneGeometry(w, h)
  const uv = g.attributes.uv as THREE.BufferAttribute
  const u0 = (slot % ACOLS) / ACOLS
  const v1 = 1 - Math.floor(slot / ACOLS) / AROWS
  for (let i = 0; i < uv.count; i++) uv.setXY(i, u0 + (uv.getX(i) * 0.98 + 0.01) / ACOLS, v1 - (1 - (uv.getY(i) * 0.96 + 0.02)) / AROWS)
  uv.needsUpdate = true
  return g
}

// ───────────── фактуры ─────────────

/** Паркет коридоров «ёлочкой» — «Трещал паркет». */
function parquetTex(): THREE.CanvasTexture {
  return canvasTex('dn-parquet', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a5434'
    ctx.fillRect(0, 0, w, h)
    const L = 64
    const W = 16
    for (let row = -1; row < h / W + 2; row++)
      for (let col = -1; col < w / L + 2; col++)
        for (const side of [0, 1]) {
          ctx.save()
          ctx.translate(col * L + (side ? L / 2 : 0), row * W * 2 + (side ? W : 0))
          ctx.rotate(side ? -Math.PI / 4 : Math.PI / 4)
          const k = 0.78 + rnd() * 0.34
          ctx.fillStyle = `rgb(${Math.round(150 * k)},${Math.round(100 * k)},${Math.round(58 * k)})`
          ctx.fillRect(0, 0, L * 0.72, W)
          ctx.strokeStyle = 'rgba(36,20,8,0.5)'
          ctx.lineWidth = 0.8
          ctx.strokeRect(0, 0, L * 0.72, W)
          ctx.restore()
        }
    // вытертая дорожка посередине
    const g = ctx.createLinearGradient(0, 0, w, 0)
    g.addColorStop(0, 'rgba(0,0,0,0)')
    g.addColorStop(0.5, 'rgba(220,190,150,0.12)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 8, 0.12, 0.6)
  })
}

/** Масляная панель коридоров: бурая с зеленцой, поверху тёмный бордюр. */
function dadoTex(): THREE.CanvasTexture {
  return canvasTex('dn-dado', 256, 256, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#5c6450')
    g.addColorStop(1, '#4a5040')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 80; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '255,250,230' : '20,24,16'},${0.03 + rnd() * 0.04})`
      ctx.fillRect(rnd() * w, rnd() * h, 30 + rnd() * 90, 2 + rnd() * 3)
    }
    stains(ctx, w, h, rnd, 7, 0.12, 0.4)
    ctx.fillStyle = '#2a2e24'
    ctx.fillRect(0, 0, w, 12)
    ctx.fillStyle = 'rgba(232,226,206,0.5)'
    ctx.fillRect(0, 14, w, 3)
    speckle(ctx, w, h, rnd, 1800, 0.08)
  })
}

/** Метлахская плитка лестничных площадок. */
function tileTex(): THREE.CanvasTexture {
  return canvasTex('dn-tile', 256, 256, (ctx, w, h, rnd) => {
    const s = 32
    for (let y = 0; y < h; y += s)
      for (let x = 0; x < w; x += s) {
        const dark = ((x + y) / s) % 2 === 1
        const k = 0.9 + rnd() * 0.15
        ctx.fillStyle = dark ? `rgb(${Math.round(110 * k)},${Math.round(58 * k)},${Math.round(44 * k)})` : `rgb(${Math.round(196 * k)},${Math.round(182 * k)},${Math.round(156 * k)})`
        ctx.fillRect(x, y, s, s)
      }
    ctx.strokeStyle = 'rgba(40,30,24,0.45)'
    ctx.lineWidth = 1.5
    for (let i = 0; i <= w; i += s) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, h)
      ctx.moveTo(0, i)
      ctx.lineTo(w, i)
      ctx.stroke()
    }
    stains(ctx, w, h, rnd, 10, 0.16, 0.4)
    speckle(ctx, w, h, rnd, 3000, 0.1)
  })
}

/** Трафаретный «указующий перст» (mirror — пальцем влево). */
function fingerTex(mirror: boolean): THREE.CanvasTexture {
  return canvasTex(mirror ? 'dn-finger-l' : 'dn-finger-r', 256, 96, (ctx, w) => {
    ctx.clearRect(0, 0, w, 96)
    ctx.save()
    if (mirror) {
      ctx.translate(w, 0)
      ctx.scale(-1, 1)
    }
    ctx.fillStyle = 'rgba(30,26,22,0.88)'
    ctx.beginPath()
    ctx.moveTo(20, 30)
    ctx.lineTo(120, 30)
    ctx.quadraticCurveTo(130, 24, 236, 34)
    ctx.quadraticCurveTo(250, 42, 236, 52)
    ctx.lineTo(130, 54)
    ctx.quadraticCurveTo(140, 64, 128, 70)
    ctx.quadraticCurveTo(140, 80, 120, 84)
    ctx.lineTo(70, 84)
    ctx.quadraticCurveTo(40, 84, 20, 70)
    ctx.closePath()
    ctx.fill()
    // манжета и перемычки трафарета
    ctx.fillRect(4, 26, 12, 62)
    ctx.clearRect(60, 30, 4, 54)
    ctx.clearRect(126, 40, 60, 3)
    ctx.clearRect(16, 26, 4, 62)
    ctx.restore()
  })
}

/** Дыхание на стекле: туман с радужными пятнами («В тумане и радугах сияли голубые и малиновые призраки»). */
function fogTex(): THREE.CanvasTexture {
  return canvasTex('dn-fog', 256, 256, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    const g = ctx.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, w / 2)
    g.addColorStop(0, 'rgba(236,236,228,0.82)')
    g.addColorStop(0.55, 'rgba(226,228,222,0.6)')
    g.addColorStop(1, 'rgba(220,222,216,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // радужные кольца — тонкая плёнка
    for (let i = 0; i < 9; i++) {
      const r = 26 + i * 10 + rnd() * 4
      ctx.strokeStyle = `hsla(${(i * 47 + 190) % 360}, 70%, 62%, 0.22)`
      ctx.lineWidth = 5
      ctx.beginPath()
      ctx.ellipse(w / 2 + (rnd() - 0.5) * 10, h / 2 + (rnd() - 0.5) * 10, r, r * 0.86, rnd(), 0, Math.PI * 2)
      ctx.stroke()
    }
    // капельки
    for (let i = 0; i < 140; i++) {
      const a = rnd() * Math.PI * 2
      const r = rnd() * w * 0.42
      ctx.fillStyle = `rgba(255,255,255,${0.15 + rnd() * 0.3})`
      ctx.beginPath()
      ctx.arc(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r, 0.6 + rnd() * 1.6, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Окна противоположного флигеля во дворе-колодце и за деревьями сада. */
function wellTex(): THREE.CanvasTexture {
  return canvasTex('dn-well', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9c8e76'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 18, 0.2, 0.3)
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++) {
        const x = 30 + c * 124
        const y = 40 + r * 124
        ctx.fillStyle = '#d8ccb0'
        ctx.fillRect(x - 6, y - 6, 72, 92)
        ctx.fillStyle = rnd() < 0.2 ? '#6a5a40' : '#2a2c30'
        ctx.fillRect(x, y, 60, 80)
        ctx.fillStyle = '#d8ccb0'
        ctx.fillRect(x + 28, y, 4, 80)
        ctx.fillRect(x, y + 26, 60, 4)
      }
    speckle(ctx, w, h, rnd, 6000, 0.1)
  })
}

/** Окно снаружи (фальшивое: тёмное стекло в переплёте) — для торцевой стены, что смотрит в сад. */
function blindWinTex(): THREE.CanvasTexture {
  return canvasTex('dn-blindwin', 64, 128, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, '#5a6066')
    g.addColorStop(0.5, '#2a2e32')
    g.addColorStop(1, '#3a4044')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(232,226,210,0.7)'
    if (rnd() < 2) ctx.fillRect(0, 0, w * 0.3, h)
    ctx.fillStyle = '#e6e0d0'
    ctx.fillRect(w / 2 - 2, 0, 4, h)
    ctx.fillRect(0, h * 0.36, w, 4)
    ctx.fillStyle = 'rgba(255,255,255,0.12)'
    ctx.beginPath()
    ctx.moveTo(0, h * 0.2)
    ctx.lineTo(w * 0.5, 0)
    ctx.lineTo(w * 0.8, 0)
    ctx.lineTo(0, h * 0.5)
    ctx.fill()
  })
}

/** Мокрая трава сада. */
function grassTex(): THREE.CanvasTexture {
  return canvasTex('dn-grass', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4e5c32'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 1000; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '34,44,20' : '120,136,72'},${0.15 + rnd() * 0.25})`
      ctx.fillRect(rnd() * w, rnd() * h, 2, 4 + rnd() * 5)
    }
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = 'rgba(120,110,80,0.22)'
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 10 + rnd() * 30, 6 + rnd() * 16, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Песок дорожек, тёмный от дождя. */
function sandTex(): THREE.CanvasTexture {
  return canvasTex('dn-sand', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#a8946c'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '90,76,52' : '200,186,150'},${0.08 + rnd() * 0.12})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 20 + rnd() * 50, 10 + rnd() * 30, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 6000, 0.14)
  })
}

/** Булыжник мостовой. */
function cobbleTex(): THREE.CanvasTexture {
  return canvasTex('dn-cobble', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#46423a'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 20)
      for (let x = (y / 20) % 2 ? 10 : 0; x < w; x += 22) {
        const k = 0.7 + rnd() * 0.5
        ctx.fillStyle = `rgb(${Math.round(118 * k)},${Math.round(112 * k)},${Math.round(100 * k)})`
        ctx.beginPath()
        ctx.ellipse(x + 10, y + 10, 9 + rnd() * 2, 8, rnd(), 0, Math.PI * 2)
        ctx.fill()
      }
    speckle(ctx, w, h, rnd, 3000, 0.12)
  })
}

/** Вывески и афиши улицы отступления. */
function bigSignTex(key: string, text: string, o: { bg: string; fg: string; frame?: string; w?: number; h?: number; font?: string }): THREE.CanvasTexture {
  return textTex(key, o.w ?? 1024, o.h ?? 192, (ctx, w, h) => {
    ctx.fillStyle = o.bg
    ctx.fillRect(0, 0, w, h)
    if (o.frame) {
      ctx.strokeStyle = o.frame
      ctx.lineWidth = 8
      ctx.strokeRect(10, 10, w - 20, h - 20)
    }
    say(ctx, text, w / 2, h / 2 + 4, h * 0.62, w - 80, { color: o.fg, font: o.font ?? SANS })
  })
}

/** Цирковые афиши: «король воздуха» на трапеции и «ученый ослик». */
function posterTex(kind: 'korol' | 'osl'): THREE.CanvasTexture {
  return textTex(`dn-poster-${kind}`, 512, 256, (ctx, w, h) => {
    ctx.fillStyle = kind === 'korol' ? '#e8d8b0' : '#efe2c0'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#b8261c'
    ctx.lineWidth = 10
    ctx.strokeRect(8, 8, w - 16, h - 16)
    ctx.fillStyle = '#1d1813'
    if (kind === 'korol') {
      say(ctx, 'КОРОЛЬ ВОЗДУХА', w / 2, 46, 44, w - 60, { color: '#b8261c' })
      // трапеция и гимнаст
      ctx.strokeStyle = '#1d1813'
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.moveTo(190, 76)
      ctx.lineTo(200, 150)
      ctx.moveTo(322, 76)
      ctx.lineTo(312, 150)
      ctx.moveTo(196, 150)
      ctx.lineTo(316, 150)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(256, 174, 13, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillRect(248, 186, 16, 40)
      ctx.lineWidth = 7
      ctx.beginPath()
      ctx.moveTo(250, 192)
      ctx.lineTo(214, 152)
      ctx.moveTo(262, 192)
      ctx.lineTo(298, 152)
      ctx.moveTo(252, 224)
      ctx.lineTo(236, 246)
      ctx.moveTo(260, 224)
      ctx.lineTo(284, 240)
      ctx.stroke()
    } else {
      say(ctx, 'УЧЕНЫЙ ОСЛИК', w / 2, 46, 44, w - 60, { color: '#b8261c' })
      // ослик: туловище, ноги, голова с длинными ушами
      ctx.beginPath()
      ctx.ellipse(250, 170, 74, 34, 0, 0, Math.PI * 2)
      ctx.fill()
      for (const x of [196, 222, 282, 304]) ctx.fillRect(x, 186, 12, 52)
      ctx.beginPath()
      ctx.ellipse(340, 128, 22, 34, -0.6, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.ellipse(340, 92, 6, 26, -0.2, 0, Math.PI * 2)
      ctx.ellipse(356, 96, 6, 24, 0.3, 0, Math.PI * 2)
      ctx.fill()
      ctx.lineWidth = 4
      ctx.strokeStyle = '#1d1813'
      ctx.beginPath()
      ctx.moveTo(176, 160)
      ctx.quadraticCurveTo(160, 176, 168, 200)
      ctx.stroke()
      say(ctx, 'СЧИТАЕТ ДО ДЕСЯТИ', w / 2, 236, 22, w - 80, { color: '#1d1813', font: SERIF, weight: 400, italic: true })
    }
  })
}

/** Красно-белые полосы рогатки. */
function stripesTex(): THREE.CanvasTexture {
  return canvasTex('dn-stripes', 256, 32, (ctx, w, h) => {
    ctx.fillStyle = '#ece6d6'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#b8261c'
    for (let x = -h; x < w + h; x += 48) {
      ctx.beginPath()
      ctx.moveTo(x, h)
      ctx.lineTo(x + 24, h)
      ctx.lineTo(x + 24 + h, 0)
      ctx.lineTo(x + h, 0)
      ctx.fill()
    }
  })
}

/** Мраморные шашки фойе театра. */
function checkerTex(): THREE.CanvasTexture {
  return canvasTex('dn-checker', 256, 256, (ctx, w, h, rnd) => {
    const s = 64
    for (let y = 0; y < h; y += s)
      for (let x = 0; x < w; x += s) {
        ctx.fillStyle = ((x + y) / s) % 2 ? '#2a2624' : '#d8d0c0'
        ctx.fillRect(x, y, s, s)
      }
    stains(ctx, w, h, rnd, 8, 0.12, 0.6)
  })
}

// ───────────── материалы ─────────────

interface Mats {
  core: THREE.MeshStandardMaterial
  wall: THREE.MeshStandardMaterial
  ceil: THREE.MeshStandardMaterial
  dado: THREE.MeshStandardMaterial
  base: THREE.MeshStandardMaterial
  parquet: THREE.MeshStandardMaterial
  tile: THREE.MeshStandardMaterial
  facade: THREE.MeshStandardMaterial
  granite: THREE.MeshStandardMaterial
  stone: THREE.MeshStandardMaterial
  casing: THREE.MeshStandardMaterial
  door: THREE.MeshStandardMaterial
  doorD: THREE.MeshStandardMaterial
  oak: THREE.MeshStandardMaterial
  iron: THREE.MeshStandardMaterial
  ironD: THREE.MeshStandardMaterial
  rail: THREE.MeshStandardMaterial
  brass: THREE.MeshStandardMaterial
  frame: THREE.MeshStandardMaterial
  glass: THREE.MeshStandardMaterial
  globe: THREE.MeshStandardMaterial
  plates: THREE.MeshStandardMaterial
  fingerR: THREE.MeshStandardMaterial
  fingerL: THREE.MeshStandardMaterial
  well: THREE.MeshStandardMaterial
  blind: THREE.MeshStandardMaterial
  dark: THREE.MeshStandardMaterial
  red: THREE.MeshStandardMaterial
}

function mats(k: Kit): Mats {
  return {
    core: k.mat('#b2a488', { rough: 0.95 }),
    wall: tm(k, rep(plaster('#dcd2ba', { worn: 0.3, key: 'dn-wall' }), 1 / 3), { rough: 0.95 }),
    ceil: tm(k, rep(plaster('#e6dfcc', { worn: 0.12, key: 'dn-ceil' }), 1 / 4), { rough: 1 }),
    dado: tm(k, dadoTex(), { rough: 0.45 }),
    base: k.mat('#33251a', { rough: 0.6 }),
    parquet: tm(k, rep(parquetTex(), 1 / 1.4), { rough: 0.42 }),
    tile: tm(k, rep(tileTex(), 1 / 1.6), { rough: 0.5 }),
    facade: tm(k, rep(plaster('#c4a26c', { worn: 0.45, key: 'dn-facade' }), 1 / 5), { rough: 0.95 }),
    granite: k.mat('#5e5854', { rough: 0.85 }),
    stone: k.mat('#e0d8c6', { rough: 0.8 }),
    casing: k.mat('#e0d8c4', { rough: 0.6 }),
    door: k.mat('#6a4a30', { rough: 0.5 }),
    doorD: k.mat('#57391f', { rough: 0.5 }),
    oak: k.mat('#4a3424', { rough: 0.55 }),
    iron: k.mat('#2c2a28', { rough: 0.5, metal: 0.5 }),
    ironD: k.mat('#3a3632', { rough: 0.7, metal: 0.3 }),
    rail: k.mat('#3e2a1a', { rough: 0.4 }),
    brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }),
    frame: k.mat('#e6e0d0', { rough: 0.55 }),
    glass: new THREE.MeshStandardMaterial({ color: '#d4e0de', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }),
    globe: k.mat('#f0ece0', { rough: 0.25, emissive: '#ffd890', emissiveIntensity: 0 }),
    plates: k.mat('#ffffff', { map: atlasTex(), rough: 0.3 }),
    fingerR: new THREE.MeshStandardMaterial({ map: fingerTex(false), alphaTest: 0.4, roughness: 0.9 }),
    fingerL: new THREE.MeshStandardMaterial({ map: fingerTex(true), alphaTest: 0.4, roughness: 0.9 }),
    well: tm(k, wellTex(), { rough: 0.95 }),
    blind: tm(k, blindWinTex(), { rough: 0.2, metal: 0.2 }),
    dark: k.mat('#141210', { rough: 1 }),
    red: k.mat('#b8261c', { rough: 0.5 }),
  }
}

// ───────────── накопители: двери, лампы, урны, таблички, персты ─────────────

interface Acc {
  doors: Place[]
  lamps: Place[]
  urns: Place[]
  /** Таблички: ячейка атласа, место, поворот. */
  plates: { slot: number; x: number; y: number; z: number; ry: number; w?: number; h?: number }[]
  fingers: { left: boolean; x: number; y: number; z: number; ry: number }[]
  /** Таблички-«заградительные надписи» по флагу nadpis: на каких дверях. */
  nadpis: { slot: number; x: number; y: number; z: number; ry: number; kind: 'pryam' | 'kosv' }[]
}

/** Дверь конторы: наличник, филёнчатое полотно, медная ручка. Лицом к +Z, начало — на грани стены. */
function doorTpl(M: Mats): Build {
  return (g, k) => {
    const W = 0.9
    const Hd = 2.15
    for (const s of [-1, 1]) k.box(0.09, Hd + 0.09, 0.05, M.casing, s * (W / 2 + 0.045), 0, 0.025, { parent: g })
    k.box(W + 0.18, 0.09, 0.05, M.casing, 0, Hd, 0.025, { parent: g })
    k.box(W - 0.02, Hd - 0.01, 0.04, M.door, 0, 0, 0.02, { parent: g })
    k.box(W - 0.26, 0.82, 0.012, M.doorD, 0, 0.16, 0.046, { parent: g, cast: false })
    k.box(W - 0.26, 0.86, 0.012, M.doorD, 0, 1.16, 0.046, { parent: g, cast: false })
    k.ball(0.028, M.brass, W / 2 - 0.1, 1.0, 0.07, { parent: g, seg: 8, cast: false })
    k.box(0.04, 0.12, 0.006, M.brass, W / 2 - 0.1, 0.86, 0.043, { parent: g, cast: false })
  }
}

/** Плафон на штанге (y = 0 — потолок). */
function lampTpl(M: Mats): Build {
  return (g, k) => {
    k.cyl(0.05, 0.05, 0.02, M.iron, 0, -0.02, 0, { parent: g, seg: 10, cast: false })
    rod(k, [0, -0.02, 0], [0, -0.44, 0], 0.008, M.iron, g, 5)
    k.cyl(0.06, 0.07, 0.04, M.brass, 0, -0.48, 0, { parent: g, seg: 10, cast: false })
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 10), M.globe)
    globe.position.set(0, -0.6, 0)
    g.add(globe)
  }
}

/** Окно торца в разрезе: рама, переплёт, стекло, подоконник; форточка — отдельно (хлопает). */
function endWindow(k: Kit, M: Mats, xMid: number, y: number, z: number, dir: 1 | -1): THREE.Group {
  const g = k.group(xMid, y, z, { ry: dir * 90 })
  const st = k.group(0, 0, 0, { parent: g })
  const { w, h } = END_WIN
  const b = 0.06
  k.box(w, b, 0.08, M.frame, 0, 0, 0, { parent: st })
  k.box(w, b, 0.08, M.frame, 0, h - b, 0, { parent: st })
  for (const s of [-1, 1]) k.box(b, h, 0.08, M.frame, s * (w / 2 - b / 2), 0, 0, { parent: st })
  k.box(b * 0.6, h, 0.05, M.frame, 0, 0, 0, { parent: st })
  k.box(w, b * 0.6, 0.05, M.frame, 0, h * 0.68, 0, { parent: st })
  // подоконник — внутрь (к коридору)
  k.box(w + 0.16, 0.05, T * 0.5 + 0.1, M.frame, 0, -0.05, (T * 0.5 + 0.1) / 2 - 0.02, { parent: st })
  k.bake(st)
  const gl = k.plane(w - 0.02, h - 0.02, M.glass, 0, h / 2, -0.012, { parent: g })
  gl.renderOrder = 2
  // форточка: верхняя левая створка, петли у левого края
  const fort = k.group(-w / 2 + b, h * 0.68 + b * 0.3, 0.03, { parent: g })
  const fw = w / 2 - b * 1.3
  const fh = h * 0.32 - b * 1.3
  k.box(fw, 0.035, 0.035, M.frame, fw / 2, 0, 0, { parent: fort })
  k.box(fw, 0.035, 0.035, M.frame, fw / 2, fh - 0.035, 0, { parent: fort })
  k.box(0.035, fh, 0.035, M.frame, fw - 0.0175, 0, 0, { parent: fort })
  const fg = k.plane(fw - 0.04, fh - 0.04, M.glass, fw / 2, fh / 2, 0.005, { parent: fort })
  fg.renderOrder = 2
  return fort
}

// ───────────── оболочка ─────────────

/** Перекрытия, перегородки лестничной клетки, её задняя стена, торцы дома, цоколь, карниз. */
function shell(k: Kit, M: Mats): void {
  const g = k.group()
  // перекрытия под коридорами (срез — их торец), под канцелярией глубже
  const cores = (x0: number, x1: number, z0: number, y0: number, y1: number) => k.box(x1 - x0, y1 - y0, ZF - z0, M.core, (x0 + x1) / 2, y0, (z0 + ZF) / 2, { parent: g })
  for (let n = 1; n <= NF + 1; n++) {
    const y0 = n === 1 ? YG : fy(n - 1) + H
    const y1 = n === NF + 1 ? YTOP + 0.45 : fy(n) - 0.03
    cores(XL, WL.x1, n <= 2 ? HALL_ZB - TB : ZR - TB, y0, y1)
    cores(WR.x0, XR, ZR - TB, y0, y1)
  }
  // торцы дома: снаружи — штукатурка фасада; окна в торцах коридоров (на 2-м этаже слева — дверь в крыло «Станка»)
  const winHole = (n: number) => hole(END_WIN.z - END_WIN.w / 2, fy(n) + END_WIN.y0, END_WIN.w, END_WIN.h)
  const leftHoles = [1, 3, 4, 5].map(winHole)
  leftHoles.push(hole(0.0, fy(2), 1.4, 2.6))
  wallZ(k, XBL, T, -27.0, ZF, YG, YTOP + 0.45, M.facade, leftHoles, g)
  wallZ(k, XR, T, -27.0, ZF, YG, YTOP + 0.45, M.facade, [1, 2, 3, 4, 5].map(winHole), g)
  // перегородки лестничной клетки: правая — с дверьми на каждом этаже
  wallZ(k, XS0 - TP, TP, ZSB, ZF, YG, YTOP + 0.7, M.wall, [], g)
  const doorHoles = [1, 2, 3, 4, 5].map((n) => hole(SDOOR.z0, fy(n), SDOOR.z1 - SDOOR.z0, SDOOR.h))
  wallZ(k, XS1, TP, ZSB, ZF, YG, YTOP + 0.7, M.wall, doorHoles, g)
  // задняя стена лестничной клетки с окнами: у этажной площадки и над промежуточной
  const swin: P2[][] = []
  for (let n = 1; n <= NF; n++) {
    swin.push(hole(2.1, fy(n) + 0.9, 1.0, 2.0))
    const y0 = fy(n) + 2.1 + 0.7
    swin.push(hole(-3.6, y0, 1.0, Math.min(1.8, YTOP + 0.45 - y0)))
  }
  wallX(k, XS0 - TP, XS1 + TP, ZSB, T, YG, YTOP + 0.7, M.wall, swin, g)
  // канцелярия 1-го этажа глубже клетки: правая стена за лестницей
  wallZ(k, XS0 - TP, TP, HALL_ZB - TB, ZSB - T, 0, H, M.wall, [], g)
  // цоколь
  k.box(XBR - XBL + 0.04, -YG - 0.03, 0.5, M.granite, 0, YG, ZF - 0.23, { parent: g })
  // карниз над срезом и кровля
  k.box(XBR - XBL + 0.7, 0.32, 0.9, M.stone, 0, YTOP + 0.45, ZF - 0.3, { parent: g })
  k.box(XBR - XBL + 1.0, 0.12, 1.1, M.stone, 0, YTOP + 0.77, ZF - 0.32, { parent: g })
  k.box(XBR - XBL, 2.2, 25, k.mat('#4a5250', { rough: 0.6, metal: 0.2 }), 0, YTOP + 0.45, ZSB - T - 12.5, { parent: g, cast: false })
  k.bake(g)
}

/** Отделка коридора вдоль среза: пол, потолок, задняя стена с проёмами, панели, двери, лампы, таблички. */
interface WingCfg {
  floor: number
  x0: number
  x1: number
  mouths: BranchCfg[]
  special: number[]
  plates: number[]
  ends: ['side' | 'part' | 'glass', 'side' | 'part' | 'glass']
  urns?: number[]
  fingers?: { x: number; left: boolean }[]
  nadpis?: { x: number; slot: number; kind: 'pryam' | 'kosv' }[]
  doors?: number[]
  /** Что строить: back — только заднюю стену с панелями, дверями и табличками; rest — всё, кроме неё. */
  part?: 'back' | 'rest'
}

function trimX(k: Kit, M: Mats, g: THREE.Object3D, xa: number, xb: number, zf: number, y: number, dir: 1 | -1): void {
  if (xb - xa < 0.05) return
  const c = (xa + xb) / 2
  k.box(xb - xa, 1.2, 0.012, M.dado, c, y, zf + dir * 0.012, { parent: g, cast: false })
  k.box(xb - xa, 0.14, 0.03, M.base, c, y, zf + dir * 0.021, { parent: g, cast: false })
}

function trimZ(k: Kit, M: Mats, g: THREE.Object3D, za: number, zb: number, xf: number, y: number, dir: 1 | -1): void {
  if (zb - za < 0.05) return
  const c = (za + zb) / 2
  k.box(0.012, 1.2, zb - za, M.dado, xf + dir * 0.012, y, c, { parent: g, cast: false })
  k.box(0.03, 0.14, zb - za, M.base, xf + dir * 0.021, y, c, { parent: g, cast: false })
}

function wing(k: Kit, M: Mats, A: Acc, c: WingCfg, g: THREE.Object3D): void {
  const Y = fy(c.floor)
  const back = c.part !== 'rest'
  const rest = c.part !== 'back'
  if (rest) {
    slab(k, c.x0, c.x1, ZR, ZF, Y, 0.03, M.parquet, g)
    slab(k, c.x0, c.x1, ZR, ZF, Y + H - 0.03, 0.03, M.ceil, g, true)
  }
  if (back) wingBack(k, M, A, c, g, Y)
  if (!rest) return
  // торцы: перегородка клетки, наружная стена (с окном или дверью)
  wingEnds(k, M, c, g, Y)
  // лампы
  for (let lx = c.x0 + 1.6; lx < c.x1 - 0.8; lx += 3.3) A.lamps.push({ x: lx, y: Y + H, z: ZW })
  for (const ux of c.urns ?? []) A.urns.push({ x: ux, y: Y, z: ZR + 0.32 })
}

/** Задняя стена коридора вдоль среза: куски между устьями, панели, двери с табличками, персты, надписи. */
function wingBack(k: Kit, M: Mats, A: Acc, c: WingCfg, g: THREE.Object3D, Y: number): void {
  // задняя стена — кусками между устьями коридоров (над устьем — перемычка): проём до пола дал бы
  // в толще стены грань порога вровень с паркетом коридора вглубь
  const holes = c.special.map((x) => hole(x - 0.45, Y, 0.9, 2.2))
  const seg = (a: number, b: number) => {
    if (b - a > 0.01) wallX(k, a, b, ZR, TB, Y, Y + H, M.wall, holes.filter((h) => h[0][0] >= a && h[1][0] <= b), g)
  }
  let xa = c.x0
  for (const b of [...c.mouths].sort((p, q) => p.x0 - q.x0)) {
    seg(xa, b.x0)
    wallX(k, b.x0, b.x1, ZR, TB, Y + H - 0.4, Y + H, M.wall, [], g)
    xa = b.x1
  }
  seg(xa, c.x1)
  // панели по задней стене, кроме проёмов
  const gaps = [...c.mouths.map((b) => [b.x0, b.x1] as P2), ...c.special.map((x) => [x - 0.45, x + 0.45] as P2)].sort((a, b) => a[0] - b[0])
  let x = c.x0
  for (const [a, b] of gaps) {
    trimX(k, M, g, x, a, ZR, Y, 1)
    x = b
  }
  trimX(k, M, g, x, c.x1, ZR, Y, 1)
  // двери: шаг 1,9 м, мимо проёмов, торцевых окон и особых дверей
  const busy = (dx: number) =>
    c.mouths.some((b) => dx > b.x0 - 0.75 && dx < b.x1 + 0.75) || c.special.some((s) => Math.abs(dx - s) < 1.05) || dx < c.x0 + 0.75 || dx > c.x1 - 0.75
  const doorXs = c.doors ?? []
  if (!c.doors) for (let dx = c.x0 + 1.0; dx < c.x1 - 0.6; dx += 1.9) if (!busy(dx)) doorXs.push(dx)
  doorXs.forEach((dx, i) => {
    A.doors.push({ x: dx, y: Y, z: ZR, turn: 0 })
    A.plates.push({ slot: c.plates[i % c.plates.length], x: dx, y: Y + 2.42, z: ZR + 0.012, ry: 0 })
  })
  for (const f of c.fingers ?? []) A.fingers.push({ left: f.left, x: f.x, y: Y + 1.62, z: ZR + 0.005, ry: 0 })
  for (const n of c.nadpis ?? []) A.nadpis.push({ slot: n.slot, x: n.x, y: Y + 1.55, z: ZR + 0.064, ry: 0, kind: n.kind })
}

/** Торцы коридора: у клетки — панели (у правой перегородки — по обе стороны стеклянной двери), у наружной стены — обшивка с окном или дверью. */
function wingEnds(k: Kit, M: Mats, c: WingCfg, g: THREE.Object3D, Y: number): void {
  c.ends.forEach((e, i) => {
    const xf = i === 0 ? c.x0 : c.x1
    const dir = i === 0 ? 1 : -1
    if (e === 'part' && xf === WR.x0) {
      trimZ(k, M, g, ZR, SDOOR.z0, xf, Y, dir)
      trimZ(k, M, g, SDOOR.z1, ZF, xf, Y, dir)
    } else if (e === 'part') trimZ(k, M, g, ZR, ZF, xf, Y, dir)
    else {
      const wz0 = e === 'glass' ? 0.0 : END_WIN.z - END_WIN.w / 2
      const wz1 = e === 'glass' ? 1.4 : END_WIN.z + END_WIN.w / 2
      const lining = [e === 'glass' ? hole(wz0, Y, wz1 - wz0, 2.6) : hole(wz0, Y + END_WIN.y0, wz1 - wz0, END_WIN.h)]
      wallZ(k, i === 0 ? xf + 0.006 : xf - 0.026, 0.02, ZR, ZF, Y, Y + H, M.wall, lining, g, false)
      const lf = xf + dir * 0.026
      trimZ(k, M, g, ZR, wz0, lf, Y, dir)
      trimZ(k, M, g, wz1, ZF, lf, Y, dir)
    }
  })
}

/** Коридор вглубь: стены с дверями по обе стороны, лампы, конец — окно или поворот. */
function branch(k: Kit, M: Mats, A: Acc, b: BranchCfg, g: THREE.Object3D): THREE.Group | null {
  const Y = fy(b.floor)
  const z0 = ZR
  const turn = b.end === 'turnL' || b.end === 'turnR'
  slab(k, b.x0, b.x1, b.z1, z0, Y, 0.03, M.parquet, g)
  slab(k, b.x0, b.x1, b.z1, z0, Y + H - 0.03, 0.03, M.ceil, g, true)
  // боковые стены; где поворот — угловой столб, перемычка и стена дальше (без проёма до пола)
  const side = (xw: number, open: boolean) => {
    if (!open) return void wallZ(k, xw, TP, b.z1 - TP, z0 - TB, Y, Y + H, M.wall, [], g)
    wallZ(k, xw, TP, b.z1 - TP, b.z1, Y, Y + H, M.wall, [], g)
    wallZ(k, xw, TP, b.z1, b.z1 + 2.2, Y + H - 0.4, Y + H, M.wall, [], g)
    wallZ(k, xw, TP, b.z1 + 2.2, z0 - TB, Y, Y + H, M.wall, [], g)
  }
  side(b.x0 - TP, b.end === 'turnL')
  side(b.x1, b.end === 'turnR')
  const endHoles = b.end === 'window' ? [hole((b.x0 + b.x1) / 2 - 0.6, Y + 0.9, 1.2, 2.3)] : []
  wallX(k, b.x0 - TP, b.x1 + TP, b.z1, TP, Y, Y + H, M.wall, endHoles, g)
  // панели
  const zOpen = turn ? b.z1 + 2.2 : b.z1
  trimZ(k, M, g, b.end === 'turnL' ? zOpen : b.z1, z0 - TB, b.x0, Y, 1)
  trimZ(k, M, g, b.end === 'turnR' ? zOpen : b.z1, z0 - TB, b.x1, Y, -1)
  trimX(k, M, g, b.x0, b.x1, b.z1, Y, 1)
  let fort: THREE.Group | null = null
  if (b.end === 'window') {
    // окно в конце коридора: стекло, переплёт, форточка — и тёмный двор за ним
    const wg = k.group((b.x0 + b.x1) / 2, Y + 0.9, b.z1 - TP / 2, { parent: k.root })
    const w = 1.2
    const h = 2.3
    k.box(w, 0.06, 0.08, M.frame, 0, 0, 0, { parent: wg })
    k.box(w, 0.06, 0.08, M.frame, 0, h - 0.06, 0, { parent: wg })
    for (const s of [-1, 1]) k.box(0.06, h, 0.08, M.frame, s * (w / 2 - 0.03), 0, 0, { parent: wg })
    k.box(0.036, h, 0.05, M.frame, 0, 0, 0, { parent: wg })
    k.box(w, 0.036, 0.05, M.frame, 0, h * 0.68, 0, { parent: wg })
    const gl = k.plane(w - 0.02, h - 0.02, M.glass, 0, h / 2, -0.01, { parent: wg })
    gl.renderOrder = 2
    k.box(w + 0.16, 0.05, TP + 0.16, M.frame, 0, -0.05, 0.06, { parent: wg })
    fort = k.group(-w / 2 + 0.06, h * 0.68 + 0.02, 0.05, { parent: wg })
    const fw = w / 2 - 0.08
    const fh = h * 0.32 - 0.08
    k.box(fw, 0.035, 0.035, M.frame, fw / 2, 0, 0, { parent: fort })
    k.box(fw, 0.035, 0.035, M.frame, fw / 2, fh - 0.035, 0, { parent: fort })
    k.box(0.035, fh, 0.035, M.frame, fw - 0.0175, 0, 0, { parent: fort })
    const fg = k.plane(fw - 0.04, fh - 0.04, M.glass, fw / 2, fh / 2, 0.005, { parent: fort })
    fg.renderOrder = 2
    // за окном — флигель напротив
    k.plane(10, 9, M.well, (b.x0 + b.x1) / 2, Y + 1.5, b.z1 - 7, { parent: g })
  } else {
    // поворот: короткий коридор вбок, в конце — дверь
    const L = b.end === 'turnL'
    const inner = L ? b.x0 : b.x1
    const outer = L ? b.x0 - TP : b.x1 + TP
    const far = L ? outer - (b.stub ?? 3.2) : outer + (b.stub ?? 3.2)
    const fa = Math.min(inner, far)
    const fb = Math.max(inner, far)
    const wa = Math.min(outer, far)
    const wb = Math.max(outer, far)
    slab(k, fa, fb, b.z1, b.z1 + 2.2, Y, 0.03, M.parquet, g)
    slab(k, fa, fb, b.z1, b.z1 + 2.2, Y + H - 0.03, 0.03, M.ceil, g, true)
    wallX(k, wa, wb, b.z1, TP, Y, Y + H, M.wall, [], g)
    wallX(k, wa, wb, b.z1 + 2.2 + TP, TP, Y, Y + H, M.wall, [], g)
    wallZ(k, L ? far - TP : far, TP, b.z1 - TP, b.z1 + 2.2 + TP, Y, Y + H, M.wall, [], g)
    trimX(k, M, g, wa, wb, b.z1, Y, 1)
    trimX(k, M, g, wa, wb, b.z1 + 2.2, Y, -1)
    A.doors.push({ x: far, y: Y, z: b.z1 + 1.1, turn: L ? 90 : -90 })
    A.lamps.push({ x: (wa + wb) / 2, y: Y + H, z: b.z1 + 1.1 })
  }
  // двери по обе стороны: шаг 3 м
  let i = 0
  for (let dz = z0 - TB - 1.5; dz > b.z1 + (turn ? 2.9 : 0.9); dz -= 3.0) {
    for (const side of [0, 1]) {
      const left = side === 0
      const xf = left ? b.x0 : b.x1
      const slot = b.plates[i++ % b.plates.length]
      A.doors.push({ x: xf, y: Y, z: dz + (left ? 0 : 0.35), turn: left ? 90 : -90 })
      A.plates.push({ slot, x: xf + (left ? 0.012 : -0.012), y: Y + 2.42, z: dz + (left ? 0 : 0.35), ry: left ? 90 : -90 })
    }
  }
  for (let lz = z0 - 1.6; lz > b.z1 + 0.6; lz -= 4.0) A.lamps.push({ x: (b.x0 + b.x1) / 2, y: Y + H, z: lz })
  return fort
}

// ───────────── лестничная клетка ─────────────

/** Железный марш: 14 ступеней, косоуры, балясины и поручень с внутренней стороны (z = −0.7). Поднимается к −X. */
function flightTpl(M: Mats): Build {
  return (g, k) => {
    for (let i = 1; i <= NSTEP; i++) {
      const xc = -TREAD * (i - 0.5)
      k.box(TREAD + 0.02, 0.04, 1.36, M.iron, xc, RISE * i - 0.04, 0, { parent: g })
      k.box(0.016, RISE - 0.04, 1.3, M.ironD, -TREAD * (i - 1) - 0.012, RISE * (i - 1), 0, { parent: g, cast: false })
    }
    const L = Math.hypot(TREAD * NSTEP, RISE * NSTEP)
    const ang = Math.atan2(RISE * NSTEP, TREAD * NSTEP)
    {
      const st = k.box(L, 0.24, 0.04, M.iron, 0, 0, 0, { parent: g })
      st.geometry.translate(0, -0.12, 0)
      st.position.set(-TREAD * NSTEP / 2, RISE * NSTEP / 2 - 0.02, -0.7)
      st.rotation.z = -ang
    }
    // балясины и поручень
    for (let i = 1; i <= NSTEP; i += 1) {
      const xc = -TREAD * (i - 0.5)
      rod(k, [xc, RISE * i, -0.66], [xc, RISE * i + 0.88, -0.66], 0.009, M.iron, g, 5)
    }
    rod(k, [0.15, 0.95, -0.66], [-TREAD * NSTEP - 0.15, RISE * NSTEP + 0.95, -0.66], 0.028, M.rail, g, 8)
  }
}

interface Door2 {
  g: THREE.Group
  leaves: [THREE.Group, THREE.Group]
}

/** Стеклянная двустворчатая дверь в правой перегородке клетки (y — пол этажа). */
function glassDoor(k: Kit, M: Mats, y: number): Door2 {
  const xm = XS1 + TP / 2
  const g = k.group(xm, y, 0)
  const lw = (SDOOR.z1 - SDOOR.z0) / 2
  const mk = (z: number, s: 1 | -1) => {
    const lf = k.group(0, 0, z, { parent: g })
    const c = (s * lw) / 2
    k.box(0.05, 0.12, lw - 0.02, M.oak, 0, 0, c, { parent: lf })
    k.box(0.05, 0.1, lw - 0.02, M.oak, 0, SDOOR.h - 0.12, c, { parent: lf })
    k.box(0.05, 0.62, lw - 0.02, M.oak, 0, 0.1, c, { parent: lf })
    for (const e of [-1, 1]) k.box(0.05, SDOOR.h - 0.02, 0.06, M.oak, 0, 0, c + e * (lw / 2 - 0.04), { parent: lf })
    k.box(0.05, 0.05, lw - 0.02, M.oak, 0, 1.78, c, { parent: lf })
    const gl = k.plane(lw - 0.1, SDOOR.h - 0.84, M.glass, 0, 0.72 + (SDOOR.h - 0.84) / 2, c, { parent: lf, ry: 90 })
    gl.renderOrder = 2
    for (const sx of [-1, 1]) k.cyl(0.012, 0.012, 0.26, M.brass, sx * 0.045, 0.92, c + s * (lw / 2 - 0.12), { parent: lf, seg: 6, cast: false })
    return lf
  }
  return { g, leaves: [mk(SDOOR.z0, 1), mk(SDOOR.z1, -1)] }
}

interface Stair {
  door1: Door2
  door2: Door2
  fog: THREE.Mesh
}

function stairwell(k: Kit, M: Mats, A: Acc): Stair {
  const g = k.group()
  // 1-й этаж — пол клетки во всю ширину
  slab(k, XS0, XS1, ZSB, ZF, 0, 0.03, M.tile, g)
  for (let n = 2; n <= NF; n++) {
    const Y = fy(n)
    slab(k, XFL, XS1, ZSB, ZF, Y, 0.03, M.tile, g)
    k.box(XS1 - XFL, 0.22, ZF - ZSB, M.ironD, (XFL + XS1) / 2, Y - 0.25, (ZSB + ZF) / 2, { parent: g })
  }
  for (let n = 1; n <= NF; n++) {
    const Y = fy(n) + 2.1
    slab(k, XS0, XML, ZSB, ZF, Y, 0.03, M.tile, g)
    k.box(XML - XS0, 0.22, ZF - ZSB, M.ironD, (XS0 + XML) / 2, Y - 0.25, (ZSB + ZF) / 2, { parent: g })
  }
  slab(k, XS0, XS1, ZSB, ZF, YTOP + 0.7, 0.03, M.ceil, g, true)
  // стены клетки изнутри — панели у площадок
  for (let n = 1; n <= NF; n++) {
    trimX(k, M, g, XFL, XS1, ZSB, fy(n), 1)
    trimX(k, M, g, XS0, XML, ZSB, fy(n) + 2.1, 1)
  }
  // окна клетки
  for (let n = 1; n <= NF; n++) {
    sash(k, 2.6, fy(n) + 0.9, 1.0, 2.0, ZSB, T, M.frame, M.glass, g)
    const y0 = fy(n) + 2.8
    sash(k, -3.1, y0, 1.0, Math.min(1.8, YTOP + 0.45 - y0), ZSB, T, M.frame, M.glass, g)
  }
  // двор-колодец за окнами клетки
  slab(k, -4.6, 4.6, -9.4, ZSB - T, YG, 0.1, k.mat('#5a564c', { rough: 1 }), g)
  k.plane(9.2, 24, M.well, 0, YG + 12, -9.4, { parent: g })
  k.plane(7.1, 24, M.well, -4.6, YG + 12, -5.85, { parent: g, ry: 90 })
  k.plane(7.1, 24, M.well, 4.6, YG + 12, -5.85, { parent: g, ry: -90 })
  // дверь на чердак над промежуточной площадкой пятого этажа
  const ad = k.group(-3.1, fy(5) + 2.1, ZSB, { parent: g })
  k.box(0.86, 1.95, 0.05, M.doorD, 0, 0, 0.026, { parent: ad })
  for (const s of [-1, 1]) k.box(0.08, 2.0, 0.05, M.casing, s * 0.47, 0, 0.03, { parent: ad })
  A.plates.push({ slot: 23, x: -3.1, y: fy(5) + 2.1 + 1.55, z: ZSB + 0.06, ry: 0, w: 0.56, h: 0.07 })
  k.bake(g)
  // марши — копиями
  const fl: Place[] = []
  for (let n = 1; n < NF; n++) {
    fl.push({ x: XFL, y: fy(n), z: ZA, turn: 0 })
    fl.push({ x: XML, y: fy(n) + 2.1, z: ZB, turn: 180 })
  }
  fl.push({ x: XFL, y: fy(NF), z: ZA, turn: 0 })
  stamp(k, 'dn-flight', flightTpl(M), fl, k.root)
  // стеклянные двери; на 3–5 этажах распахнуты
  const doors = [1, 2, 3, 4, 5].map((n) => glassDoor(k, M, fy(n)))
  for (const d of doors.slice(2)) {
    d.leaves[0].rotation.y = -1.25
    d.leaves[1].rotation.y = 1.25
  }
  // туман от дыхания — на левой створке двери 1-го этажа, со стороны площадки
  const fog = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshStandardMaterial({ map: fogTex(), transparent: true, depthWrite: false, roughness: 0.4 }))
  fog.position.set(-0.034, 1.52, 0.45)
  fog.rotation.y = -Math.PI / 2
  fog.renderOrder = 3
  fog.visible = false
  doors[0].leaves[0].add(fog)
  // лампочка в клетке (не горит: «Там было темно»)
  rod(k, [-0.3, YTOP + 0.7, 0.2], [-0.3, YTOP - 0.3, 0.2], 0.006, M.iron, k.root, 4)
  return { door1: doors[0], door2: doors[1], fog }
}

// ───────────── особые комнаты ─────────────

interface Leaf {
  pivot: THREE.Group
}

/** Дверь с проёмом (уборная, машинистка): полотно на петлях у левого косяка, открывается внутрь. */
function hingedDoor(k: Kit, M: Mats, x: number, y: number, slot: number, A: Acc): Leaf {
  const W = 0.88
  const g = k.group(x, y, ZR)
  for (const s of [-1, 1]) k.box(0.09, 2.29, 0.05, M.casing, s * (0.45 + 0.045), 0, 0.025, { parent: g })
  k.box(1.08, 0.09, 0.05, M.casing, 0, 2.2, 0.025, { parent: g })
  const pivot = k.group(-W / 2, 0, -0.04, { parent: g })
  k.box(W, 2.18, 0.04, M.door, W / 2, 0, 0, { parent: pivot })
  k.box(W - 0.26, 0.82, 0.012, M.doorD, W / 2, 0.16, 0.026, { parent: pivot, cast: false })
  k.box(W - 0.26, 0.86, 0.012, M.doorD, W / 2, 1.16, 0.026, { parent: pivot, cast: false })
  k.ball(0.028, M.brass, W - 0.1, 1.0, 0.05, { parent: pivot, seg: 8, cast: false })
  A.plates.push({ slot, x, y: y + 2.42, z: ZR + 0.012, ry: 0 })
  return { pivot }
}

/** Уборная 2-го этажа: дверь и тёмная каморка с кафелем. */
function wcRoom(k: Kit, M: Mats, A: Acc): Leaf {
  const Y = fy(2)
  const g = k.group()
  const x0 = WC_X - 0.8
  const x1 = WC_X + 0.8
  const zb = -2.2
  const tile = k.mat('#d8d6cc', { rough: 0.3 })
  slab(k, x0, x1, zb, ZR - TB, Y, 0.03, M.tile, g)
  slab(k, x0, x1, zb, ZR - TB, Y + H - 0.03, 0.03, M.ceil, g, true)
  wallX(k, x0 - 0.1, x1 + 0.1, zb, 0.1, Y, Y + H, tile, [], g)
  wallZ(k, x0 - 0.1, 0.1, zb, ZR - TB, Y, Y + H, tile, [], g)
  wallZ(k, x1, 0.1, zb, ZR - TB, Y, Y + H, tile, [], g)
  k.bake(g)
  return hingedDoor(k, M, WC_X, Y, 12, A)
}

/** Комнатка машинистки 2-го этажа: стол, «Ундервуд», лампа под зелёным абажуром; дверь приоткрыта. */
function typistRoom(k: Kit, M: Mats, O: OfficeMats, A: Acc): { leaf: Leaf; bulb: THREE.MeshStandardMaterial } {
  const Y = fy(2)
  const g = k.group()
  const x0 = TYPIST_X - 1.4
  const x1 = TYPIST_X + 1.4
  const zb = -3.6
  slab(k, x0, x1, zb, ZR - TB, Y, 0.03, M.parquet, g)
  slab(k, x0, x1, zb, ZR - TB, Y + H - 0.03, 0.03, M.ceil, g, true)
  wallX(k, x0 - 0.1, x1 + 0.1, zb, 0.1, Y, Y + H, M.wall, [], g)
  wallZ(k, x0 - 0.1, 0.1, zb, ZR - TB, Y, Y + H, M.wall, [], g)
  wallZ(k, x1, 0.1, zb, ZR - TB, Y, Y + H, M.wall, [], g)
  trimX(k, M, g, x0, x1, zb, Y, 1)
  k.bake(g)
  stamp(k, 'dn-desk11', deskTpl(O, 1.1, 0.62), [{ x: TYPIST_X, y: Y, z: -2.55 }], k.root)
  stamp(k, 'dn-typew', typewriterTpl(O), [{ x: TYPIST_X, y: Y + 0.77, z: -2.6 }], k.root)
  stamp(k, 'dn-chair-t', bentChairTpl(O), [{ x: TYPIST_X, y: Y, z: -3.15 }], k.root)
  stamp(k, 'dn-stack-t', stackTpl(O), [{ x: TYPIST_X + 0.38, y: Y + 0.77, z: -2.5, turn: 10 }], k.root)
  stamp(k, 'dn-shelf-t', shelfTpl(O, 1.0, 2.0), [{ x: x0 + 0.25, y: Y, z: -2.2, turn: 90 }], k.root)
  // настольная лампа
  const lamp = k.group(TYPIST_X - 0.4, Y + 0.77, -2.7)
  k.cyl(0.07, 0.08, 0.03, O.brass, 0, 0, 0, { parent: lamp, seg: 12 })
  rod(k, [0, 0.03, 0], [0, 0.36, 0.04], 0.008, O.brass, lamp, 6)
  k.cyl(0.04, 0.13, 0.12, k.mat('#2e5a3e', { rough: 0.4 }), 0, 0.32, 0.06, { parent: lamp, seg: 14 })
  const bulb = k.mat('#fff4d0', { emissive: '#ffd48a', emissiveIntensity: 1.2, rough: 0.3 })
  k.ball(0.03, bulb, 0, 0.33, 0.06, { parent: lamp, seg: 8, cast: false })
  const leaf = hingedDoor(k, M, TYPIST_X, Y, 22, A)
  leaf.pivot.rotation.y = 1.15
  return { leaf, bulb }
}

/** Канцелярия 1-го этажа с барьером: «Ими преграждается доступ к нужному сотруднику». */
function hall(k: Kit, M: Mats, O: OfficeMats, A: Acc): void {
  const g = k.group()
  const x0 = WL.x0
  const x1 = WL.x1
  slab(k, x0, x1, HALL_ZB, ZF, 0, 0.03, M.parquet, g)
  slab(k, x0, x1, HALL_ZB, ZF, H - 0.03, 0.03, M.ceil, g, true)
  wallX(k, x0, x1, HALL_ZB, TB, 0, H, M.wall, [], g)
  trimX(k, M, g, x0, x1, HALL_ZB, 0, 1)
  wallZ(k, x0 + 0.006, 0.02, HALL_ZB, ZF, 0, H, M.wall, [hole(END_WIN.z - END_WIN.w / 2, END_WIN.y0, END_WIN.w, END_WIN.h)], g, false)
  trimZ(k, M, g, HALL_ZB, END_WIN.z - END_WIN.w / 2, x0 + 0.026, 0, 1)
  trimZ(k, M, g, END_WIN.z + END_WIN.w / 2, ZF, x0 + 0.026, 0, 1)
  wallZ(k, x1 - 0.026, 0.02, HALL_ZB, ZF, 0, H, M.wall, [], g, false)
  trimZ(k, M, g, HALL_ZB, ZF, x1 - 0.026, 0, -1)
  // барьер: тумбы, балясины, поручень, калитка
  const bx0 = x0 + 0.6
  const bx1 = x1 - 0.6
  k.box(bx1 - bx0, 0.12, 0.1, O.woodD, (bx0 + bx1) / 2, 0, BARRIER_Z, { parent: g })
  k.box(bx1 - bx0 + 0.06, 0.05, 0.22, O.wood, (bx0 + bx1) / 2, 1.02, BARRIER_Z, { parent: g })
  for (let bx = bx0; bx <= bx1 + 0.01; bx += 0.18) k.cyl(0.022, 0.026, 0.9, O.wood, bx, 0.12, BARRIER_Z, { parent: g, seg: 6 })
  for (const px of [bx0, (bx0 + bx1) / 2 - 0.5, (bx0 + bx1) / 2 + 0.5, bx1]) k.box(0.14, 1.1, 0.14, O.woodD, px, 0, BARRIER_Z, { parent: g })
  // часы, плакат, полки
  k.cyl(0.24, 0.24, 0.06, O.woodD, -9.0, 2.75, HALL_ZB + 0.04, { parent: g, rx: 90, seg: 20 })
  k.bake(g)
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.2, 24), k.mat('#efe8d6', { rough: 0.6 }))
  face.position.set(-9.0, 2.75, HALL_ZB + 0.075)
  k.root.add(face)
  stamp(k, 'dn-desk-h', deskTpl(O), [-11.8, -9.0, -6.2].map((x) => ({ x, y: 0, z: -3.3 })), k.root)
  stamp(k, 'dn-chair-h', bentChairTpl(O), [-11.8, -9.0, -6.2].map((x) => ({ x, y: 0, z: -3.95 })), k.root)
  stamp(k, 'dn-ink-h', inkstandTpl(O), [-11.8, -9.0, -6.2].map((x) => ({ x: x - 0.2, y: 0.77, z: -3.45, turn: 180 })), k.root)
  stamp(k, 'dn-stack-h', stackTpl(O), [-11.8, -9.0, -6.2].map((x, i) => ({ x: x + 0.35, y: 0.77, z: -3.2, turn: i * 9 })), k.root)
  stamp(k, 'dn-shelf-h', shelfTpl(O), [-13.0, -5.0].map((x) => ({ x, y: 0, z: HALL_ZB + 0.25 })), k.root)
  stamp(k, 'dn-bench-h', benchTpl(O, 1.8), [{ x: -12.0, y: 0, z: 1.0, turn: 180 }, { x: -6.0, y: 0, z: 1.0, turn: 180 }], k.root)
  A.doors.push({ x: -10.4, y: 0, z: HALL_ZB, turn: 0 }, { x: -7.6, y: 0, z: HALL_ZB, turn: 0 })
  A.plates.push({ slot: 0, x: -10.4, y: 2.42, z: HALL_ZB + 0.012, ry: 0 }, { slot: 1, x: -7.6, y: 2.42, z: HALL_ZB + 0.012, ry: 0 })
  for (const lx of [-11.8, -9.0, -6.2]) A.lamps.push({ x: lx, y: H, z: -1.0 })
}

// ───────────── сад и улица ─────────────

function tree(k: Kit, g: THREE.Object3D, x: number, z: number, h: number, bark: THREE.Material, leaf: THREE.Material, seed: number): void {
  k.cyl(0.012 * h, 0.02 * h, h * 0.55, bark, x, YG, z, { parent: g, seg: 7 })
  for (let i = 0; i < 4; i++) {
    const a = seed + i * 2.4
    const r = h * (0.18 + ((i * 37 + seed * 11) % 7) * 0.012)
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 2), leaf)
    m.position.set(x + Math.cos(a) * h * 0.1, YG + h * (0.62 + (i % 2) * 0.12), z + Math.sin(a) * h * 0.1)
    m.scale.set(1, 0.85, 1)
    m.castShadow = true
    m.receiveShadow = true
    g.add(m)
  }
}

/** «Физкультурные сады» за торцом: мокрая трава, дорожки, лужи, турник, брусья, «гигантские шаги». */
function garden(k: Kit, M: Mats): void {
  const g = k.group()
  const grass = tm(k, rep(grassTex(), 1 / 4), { rough: 0.7 })
  const sand = tm(k, rep(sandTex(), 1 / 3), { rough: 0.75 })
  slab(k, XBR, 48, -34, ZF, YG, 0.2, grass, g)
  slab(k, -48, XBL, -34, ZF, YG, 0.2, sand, g)
  slab(k, XBR, 48, -1.0, 0.8, YG + 0.005, 0.02, sand, g)
  slab(k, 19.0, 21.0, -30, -1.0, YG + 0.005, 0.02, sand, g)
  // площадка со снарядами
  slab(k, 22, 32, -12, -3, YG + 0.005, 0.02, sand, g)
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.4 })
  const wood = k.mat('#6a5034', { rough: 0.7 })
  // турник
  for (const x of [23.5, 25.7]) k.cyl(0.05, 0.06, 2.5, wood, x, YG, -9.5, { parent: g, seg: 8 })
  rod(k, [23.5, YG + 2.35, -9.5], [25.7, YG + 2.35, -9.5], 0.02, iron, g, 8)
  // брусья
  for (const x of [27.0, 28.6]) for (const z of [-5.0, -5.5]) k.cyl(0.04, 0.05, 1.35, wood, x, YG, z, { parent: g, seg: 8 })
  for (const z of [-5.0, -5.5]) rod(k, [26.8, YG + 1.4, z], [28.8, YG + 1.4, z], 0.03, wood, g, 8)
  // «гигантские шаги»: столб с вертушкой и верёвками
  k.cyl(0.09, 0.12, 4.6, wood, 30.0, YG, -9.0, { parent: g, seg: 10 })
  k.cyl(0.2, 0.2, 0.12, iron, 30.0, YG + 4.5, -9.0, { parent: g, seg: 12 })
  const rope = k.mat('#c8b890', { rough: 1 })
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.3
    rod(k, [30.0 + Math.cos(a) * 0.2, YG + 4.5, -9.0 + Math.sin(a) * 0.2], [30.0 + Math.cos(a) * 1.6, YG + 0.5, -9.0 + Math.sin(a) * 1.6], 0.012, rope, g, 4)
  }
  // скамейки и деревья
  const bark = k.mat('#4a3a2c', { rough: 1 })
  const leaf = k.mat('#465630', { rough: 0.8, flat: true })
  const leaf2 = k.mat('#5a6634', { rough: 0.8, flat: true })
  const trees: [number, number, number][] = [
    [18.0, -6.0, 10],
    [17.5, -15, 11],
    [24.0, -16, 10.5],
    [32.5, -2.5, 9.5],
    [34.0, -14, 11],
    [23.5, -27, 9],
    [27.0, -22, 12],
    [38.0, -7.0, 11],
    [40.0, 2.0, 8.5],
  ]
  trees.forEach(([x, z, h], i) => tree(k, g, x, z, h, bark, i % 2 ? leaf : leaf2, i * 1.7))
  // за садом — флигель
  k.plane(40, 16, M.well, 30, YG + 8, -33.5, { parent: g })
  k.bake(g)
  // лужи «после ночного дождя»
  for (const [x, z, rx, rz] of [
    [16.6, 0.0, 0.55, 0.3],
    [20.1, -4.6, 0.35, 0.7],
    [25.5, -6.6, 0.7, 0.35],
    [29.0, -0.6, 0.45, 0.25],
  ])
    k.puddle(x, z, rx, rz, YG + 0.012)
  // фальшивые окна торца, что смотрит в сад
  const bw: Place[] = []
  for (let n = 1; n <= NF; n++) for (const z of [-3.2, -7.2, -11.2, -15.2, -19.2, -23.2]) bw.push({ x: XBR + 0.012, y: fy(n) + 0.9, z, turn: 90 })
  stamp(
    k,
    'dn-blindwin',
    (gg, kk) => {
      kk.plane(1.2, 2.3, M.blind, 0, 1.15, 0, { parent: gg })
      kk.box(1.36, 0.06, 0.12, M.stone, 0, -0.06, 0.04, { parent: gg })
      for (const s of [-1, 1]) kk.box(0.08, 2.4, 0.03, M.stone, s * 0.64, -0.03, 0.012, { parent: gg })
      kk.box(1.44, 0.12, 0.05, M.stone, 0, 2.34, 0.02, { parent: gg })
    },
    bw,
    k.root,
    { cast: false },
  )
}

function street(k: Kit, M: Mats): void {
  const g = k.group()
  const walk = tm(k, rep(plaster('#9e968a', { worn: 0.5, key: 'dn-walk' }), 1 / 2.5), { rough: 0.8 })
  const cobble = tm(k, rep(cobbleTex(), 1 / 1.6), { rough: 0.75 })
  slab(k, -48, 48, ZF, 4.8, YG, 0.2, walk, g)
  k.box(96, 0.22, 0.25, k.mat('#8a8478', { rough: 0.9 }), 0, YG - 0.12, 4.9, { parent: g, cast: false })
  slab(k, -48, 48, 5.0, 12.4, YG - 0.12, 0.2, cobble, g)
  k.box(96, 0.22, 0.25, k.mat('#8a8478', { rough: 0.9 }), 0, YG - 0.12, 12.5, { parent: g, cast: false })
  slab(k, -48, 48, 12.6, 44, YG, 0.2, walk, g)
  k.bake(g)
  for (const [x, z, rx, rz] of [
    [-6, 8.0, 1.4, 0.6],
    [9, 10.5, 0.9, 0.5],
    [-20, 6.5, 0.7, 0.4],
  ])
    k.puddle(x, z, rx, rz, YG + 0.09)
  void M
}

// ───────────── улица закрытых дверей (отступление) ─────────────

/** Лицо фасадов улицы напротив (смотрят на −Z). */
const ZV = 26.0

/** Простые куколки толпы (силуэт кегли): копиями, с покачиванием. */
interface Crowd {
  g: THREE.Group
  ims: THREE.InstancedMesh[]
  spots: { x: number; z: number; turn: number; s: number; ph: number }[]
  y: number
}

function crowd(k: Kit, spots: { x: number; z: number; turn?: number; s?: number }[], y: number, parent: THREE.Object3D, seed = 1): Crowd {
  const g = k.group(0, 0, 0, { parent })
  const body = new THREE.LatheGeometry(
    [
      [0, 0],
      [0.17, 0],
      [0.18, 0.06],
      [0.165, 0.7],
      [0.16, 1.08],
      [0.19, 1.22],
      [0.19, 1.3],
      [0.12, 1.38],
      [0.05, 1.41],
      [0, 1.41],
    ].map(([r, h]) => new THREE.Vector2(r, h)),
    12,
  )
  const head = new THREE.SphereGeometry(0.115, 12, 9)
  head.translate(0, 1.53, 0)
  const cap = new THREE.CylinderGeometry(0.12, 0.13, 0.07, 12)
  cap.translate(0, 1.63, 0)
  const coats = ['#4a4640', '#5c5448', '#6a5a46', '#3a3a3e', '#7a6a52', '#4e5a5a', '#6e3a2e', '#8a8070']
  const wood = new THREE.MeshStandardMaterial({ color: '#d8b48a', roughness: 0.6 })
  const cloth = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 })
  const capM = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.8 })
  const n = spots.length
  const ims = [new THREE.InstancedMesh(body, cloth, n), new THREE.InstancedMesh(head, wood, n), new THREE.InstancedMesh(cap, capM, n)]
  const col = new THREE.Color()
  let s = seed * 9301
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  const sp = spots.map((p) => ({ x: p.x, z: p.z, turn: p.turn ?? 0, s: p.s ?? 0.92 + rnd() * 0.14, ph: rnd() * 6.28 }))
  sp.forEach((_, i) => {
    ims[0].setColorAt(i, col.set(coats[Math.floor(rnd() * coats.length)]))
    ims[2].setColorAt(i, col.set(rnd() < 0.5 ? '#2a2622' : rnd() < 0.5 ? '#8a8070' : '#c8321f'))
  })
  for (const im of ims) {
    im.castShadow = true
    im.receiveShadow = true
    g.add(im)
  }
  const c: Crowd = { g, ims, spots: sp, y }
  crowdPose(c, 0)
  return c
}

const _m4 = new THREE.Matrix4()
const _q = new THREE.Quaternion()
const _e = new THREE.Euler()
const _v = new THREE.Vector3()
const _s3 = new THREE.Vector3()
function crowdPose(c: Crowd, t: number): void {
  c.spots.forEach((p, i) => {
    const bob = Math.max(0, Math.sin(t * 5 + p.ph)) * 0.03
    _e.set(Math.sin(t * 2.3 + p.ph) * 0.04, (p.turn * Math.PI) / 180 + Math.sin(t * 0.7 + p.ph) * 0.12, Math.sin(t * 1.9 + p.ph * 2) * 0.05)
    _q.setFromEuler(_e)
    _m4.compose(_v.set(p.x, c.y + bob, p.z), _q, _s3.setScalar(p.s))
    for (const im of c.ims) im.setMatrixAt(i, _m4)
  })
  for (const im of c.ims) {
    im.instanceMatrix.needsUpdate = true
    im.computeBoundingSphere()
  }
}

interface Vign {
  groups: Record<string, THREE.Group>
  crowds: Crowd[]
  rope: THREE.Mesh
  benchesDown: THREE.Group
  benchesUp: THREE.Group
  gateBroken: THREE.Group
  gateWhole: THREE.Group
  leaves: THREE.Mesh[]
  lampGlow: THREE.MeshStandardMaterial
  treeAutumn: THREE.Mesh[]
}

/** Фасад-стенка улицы напротив: прямоугольник с проёмами, лицом к −Z (передняя грань — z = ZV). */
function facadeWall(k: Kit, m: THREE.Material, x0: number, w: number, h: number, holes: P2[][], g: THREE.Object3D, d = 0.5): void {
  k.extrude(rect(x0, YG, w, h), d, m, 0, 0, ZV + d, { holes, parent: g })
}

function vignettes(k: Kit, M: Mats, O: OfficeMats): Vign {
  const groups: Record<string, THREE.Group> = {}
  const crowds: Crowd[] = []
  const back = (x: number, z: number, w: number, d: number, h: number, m: THREE.Material, g: THREE.Object3D) => k.box(w, h, d, m, x, YG, z, { parent: g })
  const darkGlass = k.mat('#24282c', { rough: 0.15, metal: 0.3 })
  const dark = M.dark

  // ── жилой дом: парадный подъезд, заколоченный изнутри, и подворотня черного хода ──
  const pod = k.group()
  {
    const fac = tm(k, rep(plaster('#c2a698', { worn: 0.5, key: 'dn-house' }), 1 / 4), { rough: 0.95 })
    const x0 = -23.5
    const W = 10.5
    const winX = [-22.2, -20.6, -16.0, -14.4]
    const holes: P2[][] = []
    for (const fl of [0, 1, 2]) for (const wx of winX) if (fl > 0 || wx < -18) holes.push(hole(wx - 0.5, YG + 1.2 + fl * 3.6, 1.0, 1.9))
    holes.push(hole(-19.6, YG + 0.35, 1.6, 3.0))
    holes.push(arch(-16.4, YG, 2.4, 3.4))
    facadeWall(k, fac, x0, W, 11.2, holes, pod)
    for (const fl of [0, 1, 2])
      for (const wx of winX) {
        if (fl === 0 && wx > -18) continue
        const y = YG + 1.2 + fl * 3.6
        k.plane(0.98, 1.88, darkGlass, wx, y + 0.95, ZV + 0.3, { parent: pod, ry: 180 })
        k.box(1.0, 0.06, 0.06, M.frame, wx, y + 0.62, ZV + 0.28, { parent: pod, cast: false })
        k.box(0.06, 1.9, 0.06, M.frame, wx, y, ZV + 0.28, { parent: pod, cast: false })
        k.box(1.2, 0.06, 0.3, M.stone, wx, y - 0.06, ZV - 0.05, { parent: pod })
      }
    // парадная дверь: дуб, стёкла, за стёклами — доски крест-накрест («заколочены изнутри досками»)
    for (const s of [-1, 1]) {
      const cx = -18.8 + s * 0.4
      k.box(0.78, 1.05, 0.06, M.oak, cx, YG + 0.35, ZV + 0.32, { parent: pod })
      for (const e of [-1, 1]) k.box(0.09, 2.95, 0.06, M.oak, cx + e * 0.345, YG + 0.35, ZV + 0.32, { parent: pod })
      k.box(0.78, 0.14, 0.06, M.oak, cx, YG + 3.16, ZV + 0.32, { parent: pod })
    }
    const board = tm(k, planks('#c8ac80', { n: 1, worn: 0.5, key: 'dn-board' }), { rough: 0.9 })
    for (const [y, rz] of [
      [YG + 1.75, 18],
      [YG + 1.75, -18],
      [YG + 2.6, 0],
      [YG + 2.95, 10],
    ])
      k.box(1.62, 0.2, 0.03, board, -18.8, y, ZV + 0.4, { parent: pod, rz })
    k.plane(1.6, 3.0, dark, -18.8, YG + 1.85, ZV + 0.48, { parent: pod, ry: 180 })
    // козырёк на кронштейнах, ступени
    k.box(2.6, 0.12, 1.1, M.ironD, -18.8, YG + 3.65, ZV - 0.55, { parent: pod })
    for (const s of [-1, 1]) rod(k, [-18.8 + s * 1.1, YG + 3.0, ZV], [-18.8 + s * 1.1, YG + 3.66, ZV - 0.95], 0.025, M.iron, pod, 5)
    k.box(2.4, 0.15, 0.9, M.granite, -18.8, YG, ZV - 0.45, { parent: pod })
    // подворотня: тёмный проезд, в глубине — светлый двор
    back(-15.2, ZV + 2.5, 2.4, 4.0, 0.01, k.mat('#4a4640', { rough: 1 }), pod)
    k.plane(2.4, 3.4, k.mat('#c8c0a8', { rough: 1 }), -15.2, YG + 1.7, ZV + 4.4, { parent: pod, ry: 180 })
    for (const s of [-1, 1]) k.plane(4.0, 3.4, dark, -15.2 + s * 1.2, YG + 1.7, ZV + 2.4, { parent: pod, ry: s * -90 })
    k.plane(2.4, 4.0, dark, -15.2, YG + 3.4, ZV + 2.4, { parent: pod, rx: 90 })
    // карниз и соседние дома — фоном
    k.box(W + 0.4, 0.3, 0.5, M.stone, x0 + W / 2, YG + 11.2, ZV + 0.1, { parent: pod })
    back(-29, ZV + 3.0, 11, 5, 13, tm(k, rep(plaster('#a8a090', { worn: 0.6, key: 'dn-house2' }), 1 / 4), { rough: 1 }), pod)
  }
  k.bake(pod)
  for (const s of [-1, 1]) {
    const gl = k.plane(0.6, 1.7, M.glass, -18.8 + s * 0.4, YG + 2.3, ZV + 0.3, { parent: pod, ry: 180 })
    gl.renderOrder = 2
  }
  // веревка в подворотне
  const rope = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-16.38, 0, ZV + 0.15), new THREE.Vector3(-15.2, -0.05, ZV + 0.15), new THREE.Vector3(-14.02, 0, ZV + 0.15)]), 12, 0.012, 5), k.mat('#c8b48a', { rough: 1 }))
  rope.castShadow = true
  pod.add(rope)
  groups.podezd = pod

  // ── цирк: одиннадцать дверей, открыта одна половинка ──
  const cir = k.group()
  {
    const fac = tm(k, rep(plaster('#d4c6a8', { worn: 0.35, key: 'dn-circus' }), 1 / 4), { rough: 0.9 })
    const holes: P2[][] = []
    const dx = (i: number) => -11.6 + i * 1.08
    for (let i = 0; i < 11; i++) holes.push(arch(dx(i) - 0.43, YG + 0.15, 0.86, 2.6))
    facadeWall(k, fac, -12.4, 12.6, 6.2, holes, cir)
    // барабан и купол над входами
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 6.2, 3.0, 40, 1, true, -Math.PI / 2, Math.PI), fac)
    drum.position.set(-6.1, YG + 7.7, ZV + 6.3)
    drum.rotation.y = Math.PI
    cir.add(drum)
    const dome = new THREE.Mesh(new THREE.SphereGeometry(6.4, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), k.mat('#6a7270', { rough: 0.5, metal: 0.3 }))
    dome.position.set(-6.1, YG + 9.2, ZV + 6.3)
    dome.scale.set(1, 0.45, 1)
    cir.add(dome)
    k.cyl(6.3, 6.3, 0.2, M.stone, -6.1, YG + 6.2, ZV + 6.3, { parent: cir, seg: 40 })
    for (let i = 0; i < 11; i++) {
      const x = dx(i)
      if (i === 6) {
        // одна половинка открыта
        k.box(0.42, 2.4, 0.05, M.door, x + 0.21, YG + 0.15, ZV + 0.32, { parent: cir })
        const lf = k.box(0.42, 2.4, 0.05, M.door, 0, YG + 0.15, 0, { parent: cir })
        lf.geometry.translate(0.21, 0, 0)
        lf.position.set(x - 0.42, YG + 0.15, ZV + 0.3)
        lf.rotation.y = 1.9
        k.plane(0.42, 2.5, dark, x - 0.21, YG + 1.4, ZV + 0.45, { parent: cir, ry: 180 })
      } else {
        k.box(0.84, 2.4, 0.05, M.door, x, YG + 0.15, ZV + 0.32, { parent: cir })
        // засов и замок
        k.box(0.9, 0.08, 0.04, M.iron, x, YG + 1.25, ZV + 0.27, { parent: cir, cast: false })
        k.box(0.08, 0.12, 0.05, M.brass, x + 0.1, YG + 1.15, ZV + 0.24, { parent: cir, cast: false })
      }
    }
    k.plane(5.8, 1.1, k.mat('#ffffff', { map: bigSignTex('dn-sign-circus', 'ЦИРК', { bg: '#efe4c8', fg: '#b8261c', frame: '#1d1813' }), rough: 0.6 }), -6.1, YG + 4.9, ZV - 0.01, { parent: cir, ry: 180 })
    k.plane(2.3, 1.15, k.mat('#ffffff', { map: posterTex('korol'), rough: 0.8 }), -10.0, YG + 3.45, ZV - 0.01, { parent: cir, ry: 180 })
    k.plane(2.3, 1.15, k.mat('#ffffff', { map: posterTex('osl'), rough: 0.8 }), -2.2, YG + 3.45, ZV - 0.01, { parent: cir, ry: 180 })
    // флажки на куполе
    for (const fx of [-9.5, -6.1, -2.7]) {
      rod(k, [fx, YG + 9.0, ZV + 3.0], [fx, YG + 11.5, ZV + 3.0], 0.03, M.iron, cir, 5)
      k.plane(0.9, 0.5, M.red, fx - 0.45, YG + 11.2, ZV + 3.0, { parent: cir, ry: 180 })
    }
  }
  k.bake(cir)
  // толпа воронкой к единственной половинке
  {
    const pts: { x: number; z: number; turn: number }[] = []
    const door = -11.6 + 6 * 1.08 - 0.21
    for (let i = 0; i < 34; i++) {
      const row = Math.floor(Math.sqrt(i * 2.2))
      const spread = 0.5 + row * 0.75
      const x = door + (((i * 0.618) % 1) - 0.5) * 2 * spread
      const z = ZV - 0.5 - row * 0.55 - ((i * 0.37) % 1) * 0.2
      pts.push({ x, z, turn: (door - x) * 6 })
    }
    crowds.push(crowd(k, pts, YG, cir, 3))
  }
  groups.circus = cir

  // ── фойе театра: заветные двери, закрытые еще при Павле Первом; капельдинеры живым барьером ──
  const tea = k.group()
  {
    const z1 = ZV + 6.5
    const marble = tm(k, rep(checkerTex(), 1 / 1.6), { rough: 0.3 })
    slab(k, 0.6, 11.4, ZV - 0.4, z1, YG + 0.02, 0.06, marble, tea)
    const wallT = tm(k, rep(plaster('#d8c8a0', { worn: 0.2, key: 'dn-teatr' }), 1 / 3), { rough: 0.8 })
    const holes: P2[][] = [3.2, 6.0, 8.8].map((x) => hole(x - 0.8, YG + 0.08, 1.6, 3.4))
    wallX(k, 0.6, 11.4, z1 + 0.4, 0.4, YG, YG + 6.5, wallT, holes, tea)
    // стены по бокам и потолок с люстрой
    wallZ(k, 0.2, 0.4, ZV - 0.4, z1 + 0.4, YG, YG + 6.5, wallT, [], tea)
    wallZ(k, 11.4, 0.4, ZV - 0.4, z1 + 0.4, YG, YG + 6.5, wallT, [], tea)
    slab(k, 0.6, 11.4, ZV - 0.4, z1, YG + 6.5, 0.2, k.mat('#e8dcc0', { rough: 0.9 }), tea, true)
    for (const x of [3.2, 6.0, 8.8]) {
      for (const s of [-1, 1]) k.box(0.76, 3.3, 0.08, M.oak, x + s * 0.4, YG + 0.08, z1 + 0.26, { parent: tea })
      k.box(1.9, 0.3, 0.16, M.brass, x, YG + 3.5, z1 - 0.06, { parent: tea, cast: false })
      // ржавый висячий замок
      k.box(0.12, 0.16, 0.06, M.ironD, x, YG + 1.45, z1 + 0.19, { parent: tea, cast: false })
      k.plane(0.9, 0.24, k.mat('#ffffff', { map: bigSignTex('dn-vyhod', 'ВЫХОД', { bg: '#1d1813', fg: '#c8321f', w: 512, h: 128 }), rough: 0.5 }), x, YG + 3.95, z1 - 0.15, { parent: tea, ry: 180 })
    }
    for (const x of [1.6, 4.6, 7.4, 10.4]) k.cyl(0.24, 0.27, 6.4, wallT, x, YG + 0.08, z1 - 0.4, { parent: tea, seg: 16 })
    const glow = k.mat('#fff4d8', { emissive: '#ffd890', emissiveIntensity: 0.8, rough: 0.3 })
    k.ball(0.5, M.brass, 6.0, YG + 5.6, ZV + 3.0, { parent: tea, seg: 12, scale: [1, 0.6, 1] })
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      k.ball(0.08, glow, 6.0 + Math.cos(a) * 0.7, YG + 5.45, ZV + 3.0 + Math.sin(a) * 0.7, { parent: tea, seg: 8, cast: false })
    }
    k.plane(4.4, 0.8, k.mat('#ffffff', { map: bigSignTex('dn-sign-teatr', 'ТЕАТР', { bg: '#2a2420', fg: '#efe4c8' }), rough: 0.6 }), 6.0, YG + 5.0, z1 - 0.21, { parent: tea, ry: 180 })
  }
  k.bake(tea)
  {
    const pts: { x: number; z: number; turn: number }[] = []
    for (let i = 0; i < 26; i++) pts.push({ x: 1.8 + ((i * 0.618 * 9.4) % 8.6), z: ZV + 0.9 + ((i * 0.41) % 1) * 2.6, turn: (((i * 0.7) % 1) - 0.5) * 30 })
    crowds.push(crowd(k, pts, YG + 0.06, tea, 7))
  }
  groups.theatre = tea

  // ── стадион: заборы, ворота заперты, открыта только калиточка; остановка трамвая ──
  const sta = k.group()
  const fence = tm(k, rep(planks('#7a6448', { dir: 'v', n: 12, worn: 0.5, key: 'dn-fence' }), 1 / 2, 1 / 3), { rough: 0.95 })
  const gates = [14.0, 17.8, 21.6]
  {
    const holes: P2[][] = [...gates.map((x) => hole(x - 1.4, YG, 2.8, 2.9)), hole(23.6 - 0.4, YG, 0.8, 2.1)]
    facadeWall(k, fence, 12.0, 12.6, 3.2, holes, sta, 0.12)
    // трибуны за забором
    for (let r = 0; r < 6; r++) k.box(12.2, 0.4, 0.8, k.mat('#8a7a60', { rough: 0.9 }), 18.1, YG + 2.4 + r * 0.55, ZV + 1.4 + r * 0.8, { parent: sta })
    k.box(12.4, 4.0, 0.3, k.mat('#6a5a46', { rough: 0.9 }), 18.1, YG + 2.4, ZV + 6.4, { parent: sta })
    for (const fx of [13.0, 18.1, 23.2]) {
      rod(k, [fx, YG + 5.6, ZV + 6.3], [fx, YG + 9.0, ZV + 6.3], 0.035, M.iron, sta, 5)
      k.plane(1.1, 0.6, M.red, fx - 0.55, YG + 8.6, ZV + 6.28, { parent: sta, ry: 180 })
    }
    k.plane(3.6, 0.7, k.mat('#ffffff', { map: bigSignTex('dn-sign-stadion', 'СТАДИОН', { bg: '#efe4c8', fg: '#1d1813', frame: '#b8261c' }), rough: 0.6 }), 17.8, YG + 3.6, ZV - 0.02, { parent: sta, ry: 180 })
    rod(k, [16.2, YG + 2.9, ZV + 0.05], [16.2, YG + 3.6, ZV + 0.05], 0.03, M.iron, sta, 5)
    rod(k, [19.4, YG + 2.9, ZV + 0.05], [19.4, YG + 3.6, ZV + 0.05], 0.03, M.iron, sta, 5)
    for (const x of [gates[0], gates[2]]) {
      for (const s of [-1, 1]) k.box(1.38, 2.85, 0.08, fence, x + s * 0.7, YG + 0.02, ZV + 0.06, { parent: sta })
      k.box(2.9, 0.12, 0.06, M.ironD, x, YG + 1.4, ZV - 0.02, { parent: sta, cast: false })
      k.box(0.16, 0.22, 0.08, M.brass, x, YG + 1.28, ZV - 0.06, { parent: sta, cast: false })
    }
    // калиточка — открыта
    const wk = k.box(0.76, 2.0, 0.06, fence, 0, 0, 0, { parent: sta })
    wk.geometry.translate(0.38, 0, 0)
    wk.position.set(23.2, YG + 0.05, ZV + 0.06)
    wk.rotation.y = -1.6
    // трамвайная остановка
    rod(k, [21.4, YG, ZV - 3.0], [21.4, YG + 3.0, ZV - 3.0], 0.04, M.iron, sta, 6)
    k.plane(1.1, 0.4, k.mat('#ffffff', { map: bigSignTex('dn-tram', 'ТРАМВАЙ', { bg: '#e8dcc0', fg: '#b8261c', frame: '#1d1813', w: 512, h: 192 }), rough: 0.6 }), 21.4, YG + 2.85, ZV - 3.03, { parent: sta, ry: 180 })
  }
  k.bake(sta)
  // средние ворота: целые (заперты, после починки — свежие доски и новый замок) или проломленные
  const gateWhole = k.group(0, 0, 0, { parent: sta })
  const gateBroken = k.group(0, 0, 0, { parent: sta })
  {
    const x = gates[1]
    for (const s of [-1, 1]) k.box(1.38, 2.85, 0.08, fence, x + s * 0.7, YG + 0.02, ZV + 0.06, { parent: gateWhole })
    k.box(2.9, 0.12, 0.06, M.ironD, x, YG + 1.4, ZV - 0.02, { parent: gateWhole, cast: false })
    k.box(0.2, 0.26, 0.09, M.brass, x, YG + 1.26, ZV - 0.07, { parent: gateWhole, cast: false })
    const l1 = k.box(1.38, 2.85, 0.08, fence, 0, 0, 0, { parent: gateBroken })
    l1.geometry.translate(0.69, 0, 0)
    l1.position.set(x - 1.4, YG + 0.05, ZV + 0.06)
    l1.rotation.set(0, 0.9, 0.12)
    const l2 = k.box(1.38, 2.85, 0.08, fence, 0, 0, 0, { parent: gateBroken })
    l2.position.set(x + 0.7, YG + 0.02, ZV + 0.5)
    l2.rotation.set(-1.25, 0.2, 0.1)
  }
  {
    const pts: { x: number; z: number; turn: number }[] = []
    for (let i = 0; i < 7; i++) pts.push({ x: 23.6 - i * 0.12, z: ZV - 0.4 - i * 0.48, turn: 180 - i * 8 })
    for (let i = 0; i < 14; i++) pts.push({ x: 20.2 + ((i * 0.618 * 3.1) % 2.6), z: ZV - 2.6 - ((i * 0.37) % 1) * 1.6, turn: 160 + (((i * 0.53) % 1) - 0.5) * 60 })
    crowds.push(crowd(k, pts, YG, sta, 11))
  }
  groups.stadium = sta

  // ── сквер: ограда без ворот, перевернутые скамейки, фонарь ──
  const skv = k.group()
  const benchesDown = k.group(0, 0, 0, { parent: skv })
  const benchesUp = k.group(0, 0, 0, { parent: skv })
  let lampGlow: THREE.MeshStandardMaterial
  const treeAutumn: THREE.Mesh[] = []
  {
    const grass = tm(k, rep(grassTex(), 1 / 4), { rough: 0.8 })
    slab(k, 24.6, 34, ZV, ZV + 8, YG + 0.04, 0.05, grass, skv)
    slab(k, 28.4, 29.8, ZV, ZV + 8, YG + 0.05, 0.02, tm(k, rep(sandTex(), 1 / 3), { rough: 0.8 }), skv)
    for (let x = 24.8; x <= 33.8; x += 0.22) if (x < 28.3 || x > 29.9) rod(k, [x, YG + 0.04, ZV + 0.1], [x, YG + 0.95, ZV + 0.1], 0.012, M.iron, skv, 4)
    for (const [a, b] of [
      [24.8, 28.3],
      [29.9, 33.8],
    ]) {
      rod(k, [a, YG + 0.9, ZV + 0.1], [b, YG + 0.9, ZV + 0.1], 0.018, M.iron, skv, 5)
      rod(k, [a, YG + 0.25, ZV + 0.1], [b, YG + 0.25, ZV + 0.1], 0.018, M.iron, skv, 5)
    }
    for (const x of [28.2, 30.0]) {
      k.box(0.36, 1.3, 0.36, M.stone, x, YG, ZV + 0.1, { parent: skv })
      k.ball(0.2, M.stone, x, YG + 1.45, ZV + 0.1, { parent: skv, seg: 10 })
    }
    const bark = k.mat('#4a3a2c', { rough: 1 })
    const leafA = k.mat('#8a7a34', { rough: 0.8, flat: true })
    tree(k, skv, 26.2, ZV + 2.4, 8, bark, leafA, 2)
    tree(k, skv, 32.4, ZV + 3.6, 9, bark, k.mat('#5a6634', { rough: 0.8, flat: true }), 5)
    // фонарь
    rod(k, [30.6, YG, ZV + 1.0], [30.6, YG + 3.6, ZV + 1.0], 0.05, M.iron, skv, 8)
    lampGlow = k.mat('#fff2d0', { emissive: '#ffcf80', emissiveIntensity: 0, rough: 0.3 })
    k.ball(0.22, lampGlow, 30.6, YG + 3.8, ZV + 1.0, { parent: skv, seg: 12, cast: false })
  }
  k.bake(skv)
  stamp(k, 'dn-bench-skv', benchTpl(O, 1.6), [{ x: 26.4, y: YG + 0.04, z: ZV + 4.6, turn: 180 }, { x: 32.2, y: YG + 0.04, z: ZV + 5.6, turn: 180 }], skv)
  // скамейки в проходе: одна на спинке, другая вверх ногами
  {
    const b1 = k.group(28.75, YG + 0.4, ZV - 0.3, { parent: benchesDown })
    benchTpl(O, 1.6)(b1, k)
    b1.rotation.set(Math.PI / 2, 0, 0)
    const b2 = k.group(29.4, YG + 0.72, ZV + 0.6, { parent: benchesDown })
    benchTpl(O, 1.6)(b2, k)
    b2.rotation.set(0, 0.25, Math.PI)
    const b3 = k.group(29.1, YG + 0.05, ZV + 2.6, { parent: benchesUp, ry: 180 })
    benchTpl(O, 1.6)(b3, k)
  }
  benchesUp.visible = false
  groups.skver = skv

  // ── рогатка у развороченной панели ──
  const rog = k.group()
  {
    const pit = k.mat('#3e362c', { rough: 1 })
    k.box(2.2, 0.02, 1.6, pit, 24.6, YG + 0.012, ZV - 1.4, { parent: rog, cast: false })
    const sandM = tm(k, rep(sandTex(), 1 / 2), { rough: 1 })
    const pile = new THREE.Mesh(new THREE.ConeGeometry(0.7, 0.55, 12), sandM)
    pile.position.set(25.9, YG + 0.27, ZV - 0.8)
    pile.castShadow = pile.receiveShadow = true
    rog.add(pile)
    for (let i = 0; i < 5; i++) k.box(0.4, 0.08, 0.4, M.granite, 23.3 + (i % 3) * 0.42, YG + Math.floor(i / 3) * 0.08, ZV - 0.5, { parent: rog, ry: i * 7 })
    const stripes = tm(k, stripesTex(), { rough: 0.6 })
    const wood = k.mat('#5a4a36', { rough: 0.8 })
    for (const x of [23.5, 25.7])
      for (const s of [-1, 1]) {
        const leg = k.box(0.06, 1.15, 0.06, wood, 0, 0, 0, { parent: rog })
        leg.position.set(x, YG, ZV - 2.2 + s * 0.2)
        leg.rotation.x = s * 0.32
      }
    k.box(2.6, 0.2, 0.05, stripes, 24.6, YG + 0.95, ZV - 2.22, { parent: rog })
    k.box(2.6, 0.16, 0.05, stripes, 24.6, YG + 0.4, ZV - 2.22, { parent: rog })
  }
  k.bake(rog)
  groups.rogatka = rog
  // листопад
  const leaves: THREE.Mesh[] = []
  const leafM = new THREE.MeshStandardMaterial({ color: '#b8862a', roughness: 0.8, side: THREE.DoubleSide })
  for (let i = 0; i < 18; i++) {
    const lf = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.07), leafM)
    lf.userData.seed = i * 0.73
    lf.visible = false
    k.root.add(lf)
    leaves.push(lf)
  }
  void treeAutumn
  return { groups, crowds, rope, benchesDown, benchesUp, gateBroken, gateWhole, leaves, lampGlow: lampGlow!, treeAutumn }
}

// ───────────── гл. XXIX: редакции ведомственных журналов на пятом этаже ─────────────
//
// По флагу zhurnaly = 1 задняя стена коридора 5-го этажа (двери с табличками) уступает место самим редакциям —
// как у «Станка», кукольный домик раскрыт: над проёмами — балка с эмалированными табличками, между комнатами —
// пилястры. Слева: «Герасим и Муму» (конторка Наперникова, «сильно увеличенный портрет Тургенева, в пенсне,
// болотных сапогах и с двустволкой наперевес», рога, чучела бекаса и зайца), «Гигроскопический вестник» (аптекарские
// штангласы, весы, обложка журнала), «Будни морзиста» (телеграфный аппарат с лентой, азбука Морзе на стене).
// Справа: столовая («После завтрака в столовой») и «Работник булки» (караваи, баранки, мешок муки). «Кооперативная
// флейта» и «Лес, как он есть» — двери в тёмном коридоре вглубь (r5): «Белые брюки мелькали в темноте коридоров».

/** Задняя стена комнат за коридором 5-го этажа (внутренняя грань). */
const RZB = -4.4
/** Комнаты 5-го этажа: границы по x (внутренние грани перегородок) и табличка на балке (ячейка атласа). */
export const ROOMS5 = {
  ger: { x0: -14.0, x1: -11.12, slot: 14 },
  gig: { x0: -10.96, x1: -8.08, slot: 15 },
  mor: { x0: -7.92, x1: -4.78, slot: 16 },
  stol: { x0: 4.78, x1: 8.02, slot: -1 },
  bul: { x0: 10.58, x1: 14.0, slot: 19 },
}
type Room5 = keyof typeof ROOMS5
/** Окна в задней стене комнат (оси по x). */
const WINS5: Record<Room5, number[]> = { ger: [-13.08], gig: [-9.23], mor: [-7.0], stol: [7.35], bul: [11.3] }
const rmid = (id: Room5) => (ROOMS5[id].x0 + ROOMS5[id].x1) / 2
/** Конторка Наперникова, стол «Гигроскопического вестника», столы «Будней морзиста», «Булки»; столики столовой. */
const KONTORKA = { x: -13.2, z: -2.7 }
const GIG_DESK = { x: -9.62, z: -3.05 }
const MOR_DESK = { x: -6.95, z: -3.15 }
const TELEGRAF = { x: -5.2, z: -2.85 }
const BUL_DESK = { x: 12.65, z: -3.05 }
const STOL_T: P2[] = [
  [5.75, -2.75],
  [7.25, -2.05],
]
/** Портрет Тургенева на задней стене «Герасима и Муму». */
const TURGENEV: V3 = [-11.98, fy(5) + 1.92, RZB + 0.06]

// ── холст декораций: портрет, обложки, плакаты, азбука, меню — один материал на всё ──

type Cell = [number, number, number, number]
const DC: Record<string, Cell> = {
  turgenev: [0, 0, 256, 512],
  gercover: [256, 0, 512, 256],
  gigcover: [512, 0, 768, 256],
  morse: [768, 0, 1024, 384],
  bulka: [256, 256, 512, 512],
  ducks: [512, 256, 768, 448],
  menu: [0, 512, 256, 768],
  hleb: [256, 512, 512, 768],
  svyaz: [512, 448, 768, 640],
  stolovaya: [768, 384, 1024, 448],
  vata: [768, 448, 1024, 640],
  jar: [512, 640, 640, 704],
}

function decorTex(): THREE.CanvasTexture {
  return textTex('dn29-decor', 1024, 1024, (ctx) => {
    const cell = (c: Cell, draw: (w: number, h: number) => void) => {
      ctx.save()
      ctx.translate(c[0], c[1])
      ctx.beginPath()
      ctx.rect(0, 0, c[2] - c[0], c[3] - c[1])
      ctx.clip()
      draw(c[2] - c[0], c[3] - c[1])
      ctx.restore()
    }
    const INK = '#1d1813'
    const RED = '#b8261c'
    // ── «сильно увеличенный портрет Тургенева, в пенсне, болотных сапогах и с двустволкой наперевес» ──
    cell(DC.turgenev, (w, h) => {
      const g = ctx.createRadialGradient(w / 2, h * 0.4, 20, w / 2, h * 0.45, h * 0.6)
      g.addColorStop(0, '#9a8a6e')
      g.addColorStop(1, '#4a3e2c')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
      // пол фотографа и тень
      ctx.fillStyle = 'rgba(40,30,20,0.35)'
      ctx.beginPath()
      ctx.ellipse(w / 2, h * 0.93, 80, 14, 0, 0, Math.PI * 2)
      ctx.fill()
      const cx = w / 2
      // болотные сапоги — выше колен
      ctx.fillStyle = '#1e1a16'
      ctx.beginPath()
      ctx.moveTo(cx - 34, h * 0.6)
      ctx.lineTo(cx - 6, h * 0.6)
      ctx.lineTo(cx - 8, h * 0.91)
      ctx.lineTo(cx - 44, h * 0.93)
      ctx.lineTo(cx - 36, h * 0.9)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(cx + 6, h * 0.6)
      ctx.lineTo(cx + 34, h * 0.6)
      ctx.lineTo(cx + 36, h * 0.9)
      ctx.lineTo(cx + 46, h * 0.93)
      ctx.lineTo(cx + 8, h * 0.91)
      ctx.closePath()
      ctx.fill()
      ctx.strokeStyle = 'rgba(200,190,170,0.35)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(cx - 34, h * 0.62)
      ctx.lineTo(cx - 6, h * 0.62)
      ctx.moveTo(cx + 6, h * 0.62)
      ctx.lineTo(cx + 34, h * 0.62)
      ctx.stroke()
      // охотничья куртка, пояс с патронташем, ягдташ на боку
      ctx.fillStyle = '#4a4434'
      ctx.beginPath()
      ctx.moveTo(cx - 46, h * 0.26)
      ctx.lineTo(cx + 46, h * 0.26)
      ctx.lineTo(cx + 44, h * 0.62)
      ctx.lineTo(cx - 44, h * 0.62)
      ctx.closePath()
      ctx.fill()
      ctx.fillStyle = '#2a2218'
      ctx.fillRect(cx - 46, h * 0.46, 92, 10)
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = '#b89a5a'
        ctx.fillRect(cx - 40 + i * 10, h * 0.462, 4, 8)
      }
      ctx.fillStyle = '#5a4a30'
      ctx.beginPath()
      ctx.ellipse(cx + 50, h * 0.55, 16, 24, 0.2, 0, Math.PI * 2)
      ctx.fill()
      // руки и двустволка наперевес — поперёк груди
      ctx.save()
      ctx.translate(cx, h * 0.38)
      ctx.rotate(-0.42)
      ctx.fillStyle = '#3a2a1a'
      ctx.fillRect(-92, -5, 70, 12)
      ctx.fillStyle = '#20201e'
      ctx.fillRect(-26, -4, 128, 5)
      ctx.fillRect(-26, 2, 128, 4)
      ctx.restore()
      ctx.fillStyle = '#d8b494'
      ctx.beginPath()
      ctx.arc(cx - 30, h * 0.415, 9, 0, Math.PI * 2)
      ctx.arc(cx + 28, h * 0.345, 9, 0, Math.PI * 2)
      ctx.fill()
      // голова: седые волосы, окладистая седая борода, пенсне
      ctx.fillStyle = '#d8b494'
      ctx.beginPath()
      ctx.ellipse(cx, h * 0.17, 22, 27, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#e8e4da'
      ctx.beginPath()
      ctx.ellipse(cx, h * 0.135, 27, 20, 0, Math.PI, 0)
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(cx - 22, h * 0.18)
      ctx.quadraticCurveTo(cx - 26, h * 0.27, cx, h * 0.29)
      ctx.quadraticCurveTo(cx + 26, h * 0.27, cx + 22, h * 0.18)
      ctx.quadraticCurveTo(cx, h * 0.215, cx - 22, h * 0.18)
      ctx.fill()
      ctx.strokeStyle = '#1d1813'
      ctx.lineWidth = 1.6
      ctx.beginPath()
      ctx.arc(cx - 8, h * 0.165, 5, 0, Math.PI * 2)
      ctx.moveTo(cx + 13, h * 0.165)
      ctx.arc(cx + 8, h * 0.165, 5, 0, Math.PI * 2)
      ctx.moveTo(cx - 3, h * 0.165)
      ctx.lineTo(cx + 3, h * 0.165)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(cx + 13, h * 0.17)
      ctx.quadraticCurveTo(cx + 26, h * 0.22, cx + 20, h * 0.27)
      ctx.stroke()
      // паспарту фотографа и подпись
      ctx.strokeStyle = 'rgba(236,226,200,0.6)'
      ctx.lineWidth = 6
      ctx.strokeRect(6, 6, w - 12, h - 12)
      say(ctx, 'И. С. ТУРГЕНЕВ', w / 2, h - 22, 18, w - 40, { color: '#ece2c6', font: SERIF })
    })
    // ── обложка «Герасима и Муму»: сеттер делает стойку, над ним — бекас ──
    cell(DC.gercover, (w, h) => {
      ctx.fillStyle = '#d8ccae'
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = '#3e5a3e'
      ctx.fillRect(0, 0, w, 64)
      say(ctx, 'ГЕРАСИМ и МУМУ', w / 2, 28, 30, w - 24, { color: '#ece2c6' })
      say(ctx, 'ЕЖЕМЕСЯЧНЫЙ ОХОТНИЧИЙ ЖУРНАЛ', w / 2, 52, 13, w - 30, { color: '#ece2c6' })
      ctx.fillStyle = INK
      // собака
      ctx.beginPath()
      ctx.ellipse(118, 178, 52, 18, -0.05, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.ellipse(176, 160, 16, 12, -0.3, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillRect(186, 158, 22, 8)
      for (const x of [76, 92, 140, 156]) ctx.fillRect(x, 186, 7, 36)
      ctx.beginPath()
      ctx.moveTo(66, 172)
      ctx.lineTo(28, 150)
      ctx.lineTo(30, 158)
      ctx.lineTo(66, 182)
      ctx.fill()
      // бекас в осоке
      ctx.beginPath()
      ctx.ellipse(208, 106, 14, 8, 0.2, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillRect(220, 104, 24, 2)
      ctx.strokeStyle = '#3e5a3e'
      ctx.lineWidth = 2
      for (let i = 0; i < 9; i++) {
        ctx.beginPath()
        ctx.moveTo(190 + i * 6, 236)
        ctx.quadraticCurveTo(196 + i * 6, 190, 186 + i * 7, 150 + (i % 3) * 10)
        ctx.stroke()
      }
      say(ctx, '№ 7 · 1927', w / 2, h - 16, 14, w - 40, { color: INK, font: SERIF, weight: 400 })
    })
    // ── обложка «Гигроскопического вестника»: ступка с пестиком, крест ──
    cell(DC.gigcover, (w, h) => {
      ctx.fillStyle = '#e6e0d0'
      ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = INK
      ctx.lineWidth = 4
      ctx.strokeRect(8, 8, w - 16, h - 16)
      say(ctx, 'ГИГРОСКОПИЧЕСКИЙ', w / 2, 36, 26, w - 30, { color: INK })
      say(ctx, 'ВЕСТНИК', w / 2, 66, 34, w - 40, { color: RED })
      say(ctx, 'ЕЖЕНЕДЕЛЬНЫЙ ОРГАН РАБОТНИКОВ ФАРМАЦИИ', w / 2, 92, 11, w - 30, { color: INK })
      ctx.fillStyle = INK
      ctx.beginPath()
      ctx.moveTo(84, 140)
      ctx.lineTo(172, 140)
      ctx.quadraticCurveTo(168, 210, 128, 214)
      ctx.quadraticCurveTo(88, 210, 84, 140)
      ctx.fill()
      ctx.save()
      ctx.translate(150, 128)
      ctx.rotate(0.6)
      ctx.fillRect(-6, -50, 12, 70)
      ctx.restore()
      ctx.fillStyle = RED
      ctx.fillRect(194, 120, 34, 10)
      ctx.fillRect(206, 108, 10, 34)
    })
    // ── азбука Морзе ──
    cell(DC.morse, (w, h) => {
      ctx.fillStyle = '#ece4cc'
      ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = INK
      ctx.lineWidth = 3
      ctx.strokeRect(6, 6, w - 12, h - 12)
      say(ctx, 'АЗБУКА МОРЗЕ', w / 2, 28, 26, w - 30, { color: RED })
      const codes: [string, string][] = [
        ['А', '.-'], ['Б', '-...'], ['В', '.--'], ['Г', '--.'], ['Д', '-..'], ['Е', '.'], ['Ж', '...-'], ['З', '--..'],
        ['И', '..'], ['Й', '.---'], ['К', '-.-'], ['Л', '.-..'], ['М', '--'], ['Н', '-.'], ['О', '---'], ['П', '.--.'],
        ['Р', '.-.'], ['С', '...'], ['Т', '-'], ['У', '..-'], ['Ф', '..-.'], ['Х', '....'], ['Ц', '-.-.'], ['Ч', '---.'],
        ['Ш', '----'], ['Щ', '--.-'], ['Ы', '-.--'], ['Ь', '-..-'], ['Э', '..-..'], ['Ю', '..--'], ['Я', '.-.-'],
      ]
      codes.forEach(([ch, code], i) => {
        const col = i < 16 ? 0 : 1
        const row = i % 16
        const x = 20 + col * 122
        const y = 60 + row * 19.5
        say(ctx, ch, x + 8, y, 16, 20, { color: INK, font: SERIF })
        let px = x + 26
        ctx.fillStyle = INK
        for (const c of code) {
          if (c === '.') {
            ctx.beginPath()
            ctx.arc(px + 3, y, 3, 0, Math.PI * 2)
            ctx.fill()
            px += 10
          } else {
            ctx.fillRect(px, y - 2.5, 14, 5)
            px += 19
          }
        }
      })
    })
    // ── обложка «Работника булки»: каравай и колосья ──
    cell(DC.bulka, (w, h) => {
      ctx.fillStyle = '#e8dcc0'
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = '#6a4a2a'
      ctx.fillRect(0, 0, w, 70)
      say(ctx, 'РАБОТНИК', w / 2, 24, 26, w - 30, { color: '#ece2c6' })
      say(ctx, 'БУЛКИ', w / 2, 52, 30, w - 40, { color: '#ece2c6' })
      ctx.fillStyle = '#b8823e'
      ctx.beginPath()
      ctx.ellipse(w / 2, 170, 78, 42, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = '#6a4a2a'
      ctx.lineWidth = 4
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath()
        ctx.moveTo(w / 2 + i * 26 - 10, 146)
        ctx.lineTo(w / 2 + i * 26 + 10, 194)
        ctx.stroke()
      }
      ctx.strokeStyle = '#b89a4a'
      ctx.lineWidth = 3
      for (const s of [-1, 1]) {
        ctx.beginPath()
        ctx.moveTo(w / 2 + s * 100, 236)
        ctx.quadraticCurveTo(w / 2 + s * 112, 160, w / 2 + s * 96, 96)
        ctx.stroke()
        for (let j = 0; j < 6; j++) {
          ctx.beginPath()
          ctx.ellipse(w / 2 + s * (98 + (j % 2) * 8), 104 + j * 14, 4, 8, s * 0.5, 0, Math.PI * 2)
          ctx.stroke()
        }
      }
    })
    // ── картинка охотника: утки над камышом ──
    cell(DC.ducks, (w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, '#c8c4b0')
      g.addColorStop(1, '#8a8a70')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = INK
      for (const [x, y, s] of [
        [60, 60, 1],
        [110, 44, 0.9],
        [160, 70, 1.1],
        [200, 40, 0.8],
      ]) {
        ctx.beginPath()
        ctx.moveTo(x - 22 * s, y)
        ctx.quadraticCurveTo(x - 8 * s, y - 14 * s, x, y)
        ctx.quadraticCurveTo(x + 8 * s, y - 14 * s, x + 22 * s, y)
        ctx.quadraticCurveTo(x, y + 6 * s, x - 22 * s, y)
        ctx.fill()
      }
      ctx.strokeStyle = '#3e4a2e'
      ctx.lineWidth = 3
      for (let i = 0; i < 30; i++) {
        ctx.beginPath()
        ctx.moveTo(i * 9, h)
        ctx.quadraticCurveTo(i * 9 + 4, h - 50, i * 9 - 6, h - 70 - (i % 4) * 12)
        ctx.stroke()
      }
    })
    // ── меню столовой ──
    cell(DC.menu, (w, h) => {
      ctx.fillStyle = '#23241f'
      ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = 'rgba(236,230,212,0.7)'
      ctx.lineWidth = 3
      ctx.strokeRect(10, 10, w - 20, h - 20)
      say(ctx, 'ЗАВТРАК', w / 2, 36, 28, w - 40, { color: '#ece6d4' })
      ;['Щи суточные', 'Каша гречневая', 'Котлеты', 'Кисель', 'Чай'].forEach((t, i) => say(ctx, t, 26, 82 + i * 32, 20, w - 60, { color: '#e8e2cc', font: SERIF, weight: 400, align: 'left' }))
    })
    // ── плакат хлебопеков: «ХЛЕБ — ВСЕМУ ГОЛОВА» ──
    cell(DC.hleb, (w, h) => {
      ctx.fillStyle = '#ece4cc'
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = RED
      ctx.fillRect(0, 0, w, 10)
      ctx.fillRect(0, h - 10, w, 10)
      say(ctx, 'ХЛЕБ —', w / 2, 46, 40, w - 40, { color: INK })
      say(ctx, 'ВСЕМУ ГОЛОВА', w / 2, 92, 32, w - 30, { color: RED })
      ctx.fillStyle = '#b8823e'
      for (let i = 0; i < 3; i++) {
        ctx.beginPath()
        ctx.ellipse(60 + i * 68, 180, 28, 46, 0, 0, Math.PI * 2)
        ctx.fill()
      }
    })
    // ── плакат связистов: столбы и провода ──
    cell(DC.svyaz, (w, h) => {
      ctx.fillStyle = '#e6dcc4'
      ctx.fillRect(0, 0, w, h)
      say(ctx, 'БУДНИ МОРЗИСТА', w / 2, 26, 24, w - 30, { color: RED })
      ctx.strokeStyle = INK
      ctx.lineWidth = 4
      for (let i = 0; i < 4; i++) {
        const x = 30 + i * 66
        ctx.beginPath()
        ctx.moveTo(x, h - 10)
        ctx.lineTo(x + 4, 60)
        ctx.moveTo(x - 14, 72)
        ctx.lineTo(x + 22, 72)
        ctx.stroke()
      }
      ctx.lineWidth = 1.5
      for (const y of [72, 84]) {
        ctx.beginPath()
        ctx.moveTo(0, y + 6)
        for (let i = 0; i < 5; i++) ctx.quadraticCurveTo(i * 66 + 2, y + 18, i * 66 + 34, y)
        ctx.stroke()
      }
    })
    // ── табличка «СТОЛОВАЯ» ──
    cell(DC.stolovaya, (w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, '#22303e')
      g.addColorStop(1, '#16202a')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = '#d8d0b8'
      ctx.lineWidth = 3
      ctx.strokeRect(5, 5, w - 10, h - 10)
      say(ctx, 'СТОЛОВАЯ', w / 2, h / 2 + 1, h * 0.5, w - 30, { color: '#ece6d4' })
    })
    // ── пачка гигроскопической ваты ──
    cell(DC.vata, (w, h) => {
      ctx.fillStyle = '#2e4a6a'
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = '#ece6d4'
      ctx.fillRect(16, 16, w - 32, h - 32)
      say(ctx, 'ВАТА', w / 2, 60, 46, w - 60, { color: '#2e4a6a' })
      say(ctx, 'ГИГРОСКОПИЧЕСКАЯ', w / 2, 106, 22, w - 50, { color: INK })
      ctx.fillStyle = RED
      ctx.fillRect(w / 2 - 30, 128, 60, 16)
      ctx.fillRect(w / 2 - 8, 120, 16, 32)
      say(ctx, 'ГОСМЕДТОРГПРОМ', w / 2, 168, 16, w - 60, { color: INK })
    })
    // ── ярлык штангласа ──
    cell(DC.jar, (w, h) => {
      ctx.fillStyle = '#ece6d4'
      ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = INK
      ctx.lineWidth = 2
      ctx.strokeRect(3, 3, w - 6, h - 6)
      say(ctx, 'Tinct. Jodi', w / 2, h / 2, 22, w - 16, { color: INK, font: SERIF, italic: true, weight: 400 })
    })
  })
}

/** Фарфор тарелок окна раздачи. */
function china0(k: Kit): THREE.MeshStandardMaterial {
  return k.mat('#f2eee4', { rough: 0.25 })
}

/** Плоскость с куском холста декораций (лицом к +Z до поворота). */
function decal(m: THREE.Material, c: Cell, w: number, h: number): THREE.Mesh {
  const g = new THREE.PlaneGeometry(w, h)
  const uv = g.attributes.uv as THREE.BufferAttribute
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (c[0] + uv.getX(i) * (c[2] - c[0])) / 1024, 1 - (c[3] - uv.getY(i) * (c[3] - c[1])) / 1024)
  uv.needsUpdate = true
  const mesh = new THREE.Mesh(g, m)
  mesh.receiveShadow = true
  return mesh
}

/** Картинка в раме на стене: рама брусками, картинка с холста декораций. ry: 0 — задняя стена, 90 — левая, −90 — правая. */
function framed(k: Kit, g: THREE.Object3D, dm: THREE.Material, frame: THREE.Material, c: Cell, w: number, h: number, x: number, y: number, z: number, ry = 0, b = 0.04): void {
  const p = k.group(x, y, z, { parent: g, ry })
  k.box(w + b * 2, b, 0.03, frame, 0, -h / 2 - b, 0.015, { parent: p, cast: false })
  k.box(w + b * 2, b, 0.03, frame, 0, h / 2, 0.015, { parent: p, cast: false })
  for (const s of [-1, 1]) k.box(b, h, 0.03, frame, s * (w / 2 + b / 2), -h / 2, 0.015, { parent: p, cast: false })
  const d = decal(dm, c, w, h)
  d.position.set(0, 0, 0.012)
  p.add(d)
}

/** Конторка — высокий стол с покатой крышкой, за ней высокий табурет (сидят с −Z). */
function kontorkaTpl(O: OfficeMats): Build {
  return (g) => {
    const add = (w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number, rx = 0) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)
      b.position.set(x, y + h / 2, z)
      b.rotation.x = rx
      b.castShadow = b.receiveShadow = true
      g.add(b)
    }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(0.05, 1.02, 0.05, O.woodD, sx * 0.42, 0, sz * 0.26)
    add(0.94, 0.5, 0.03, O.wood, 0, 0.55, 0.27)
    add(0.94, 0.04, 0.6, O.woodD, 0, 0.3, 0)
    add(0.96, 0.03, 0.62, O.wood, 0, 1.08, 0.0, 14 * D2R)
    add(0.96, 0.05, 0.1, O.woodD, 0, 1.12, 0.3)
    add(0.82, 0.02, 0.5, O.paper, 0, 1.11, -0.02, 14 * D2R)
    // высокий табурет
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.78, 6), O.woodD)
      leg.position.set(Math.sin(a) * 0.14, 0.39, -0.6 + Math.cos(a) * 0.14)
      leg.rotation.set(Math.cos(a) * 0.08, 0, -Math.sin(a) * 0.08)
      leg.castShadow = true
      g.add(leg)
    }
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.04, 18), O.wood)
    seat.position.set(0, 0.78, -0.6)
    seat.castShadow = true
    g.add(seat)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.01, 6, 16), O.woodD)
    ring.rotation.x = Math.PI / 2
    ring.position.set(0, 0.32, -0.6)
    g.add(ring)
  }
}

/** Штанглас: стекло, тёмная крышка, ярлык. */
function jarTpl(dm: THREE.Material): Build {
  return (g, k) => {
    k.cyl(0.05, 0.05, 0.18, k.mat('#5a4a32', { rough: 0.2, metal: 0.1 }), 0, 0, 0, { parent: g, seg: 12 })
    k.cyl(0.03, 0.03, 0.03, k.mat('#5a4a32', { rough: 0.2 }), 0, 0.18, 0, { parent: g, seg: 10 })
    k.ball(0.036, k.mat('#1d1813', { rough: 0.3 }), 0, 0.225, 0, { parent: g, seg: 10, scale: [1, 0.7, 1] })
    const lab = decal(dm, DC.jar, 0.07, 0.035)
    lab.position.set(0, 0.09, 0.0505)
    g.add(lab)
  }
}

interface Redakcii {
  group: THREE.Group
  tape: THREE.Mesh
  bulbs: THREE.MeshStandardMaterial
}

/** Раскрытый 5-й этаж: редакции за коридором (флаг zhurnaly). */
function redakcii(k: Kit, M: Mats, O: OfficeMats): Redakcii {
  const Y = fy(5)
  const R = k.group()
  const S = k.group(0, 0, 0, { parent: R })
  const dm = k.mat('#ffffff', { map: decorTex(), rough: 0.75 })
  const frameM = k.mat('#4a3424', { rough: 0.5 })
  const gilt = k.mat('#b89a5a', { rough: 0.35, metal: 0.6 })
  // комнаты: обшивка, пол, потолок, панели; задние стены с окнами во двор; перегородки
  for (const id of Object.keys(ROOMS5) as Room5[]) {
    const r = ROOMS5[id]
    const xs = WINS5[id]
    const back = xs.map((x) => hole(x - 0.55, Y + 0.95, 1.1, 2.1))
    wallX(k, r.x0 - TP, r.x1 + TP, RZB, TB, Y, Y + H, M.wall, back, S)
    room(k, { x0: r.x0, x1: r.x1, y0: Y, y1: Y + H, zb: RZB, zf: ZR, wall: M.wall, floor: M.parquet, ceil: M.ceil, back, dado: { h: 1.2, m: M.dado }, base: M.base }, S)
    for (const x of xs) sash(k, x, Y + 0.95, 1.1, 2.1, RZB, TB, M.frame, M.glass, S)
  }
  // перегородки между комнатами и глухие простенки у лестничной клетки
  for (const x of [ROOMS5.ger.x1, ROOMS5.gig.x1]) wallZ(k, x, TP, RZB - TB, ZR, Y, Y + H, M.wall, [], S)
  for (const [a, b] of [
    [ROOMS5.mor.x1, WL.x1],
    [WR.x0, ROOMS5.stol.x0],
  ]) {
    k.box(b - a, H, ZR - (RZB - TB), M.wall, (a + b) / 2, Y, (ZR + RZB - TB) / 2, { parent: S })
    trimX(k, M, S, a, b, ZR, Y, 1)
  }
  // балка над проёмами, пилястры — торцы перегородок, пороги
  for (const [a, b] of [
    [WL.x0, WL.x1],
    [WR.x0, WR.x1],
  ]) {
    k.box(b - a, 0.42, TB + 0.04, M.wall, (a + b) / 2, Y + H - 0.42, ZR - TB / 2 + 0.02, { parent: S })
    k.box(b - a, 0.05, 0.06, M.casing, (a + b) / 2, Y + H - 0.47, ZR + 0.01, { parent: S, cast: false })
  }
  for (const x of [ROOMS5.ger.x1 + TP / 2, ROOMS5.gig.x1 + TP / 2, ROOMS5.mor.x1, ROOMS5.stol.x0, BR.r5.x0 - TP / 2, BR.r5.x1 + TP / 2])
    k.box(TP + 0.12, H - 0.47, 0.05, M.casing, x, Y, ZR + 0.025, { parent: S })
  // стены коридора вглубь (r5) кончаются у прежней задней стены — до линии комнат их доводят простенки
  for (const x of [BR.r5.x0 - TP / 2, BR.r5.x1 + TP / 2]) k.box(TP, H - 0.42, ZR - (ZR - TB) - 0.005, M.wall, x, Y, ZR - TB / 2 - 0.0025, { parent: S })
  for (const id of Object.keys(ROOMS5) as Room5[]) {
    const r = ROOMS5[id]
    k.box(r.x1 - r.x0 - 0.04, 0.016, 0.14, M.oak, (r.x0 + r.x1) / 2, Y, ZR - 0.05, { parent: S, cast: false })
  }
  // за окнами — флигель напротив
  // (справа — двумя кусками: посередине уходит вглубь коридор r5)
  k.plane(9.6, 6, M.well, -9.6, Y + 2.6, -10.5, { parent: S })
  k.plane(3.2, 6, M.well, 6.4, Y + 2.6, -10.5, { parent: S })
  k.plane(3.4, 6, M.well, 12.3, Y + 2.6, -10.5, { parent: S })

  // ── «Герасим и Муму» ──
  {
    const r = ROOMS5.ger
    framed(k, S, dm, gilt, DC.turgenev, 0.74, 1.48, TURGENEV[0], TURGENEV[1], RZB + 0.03, 0, 0.06)
    framed(k, S, dm, frameM, DC.gercover, 0.42, 0.42, r.x0 + 0.03, Y + 1.85, -1.55, 90)
    framed(k, S, dm, frameM, DC.ducks, 0.6, 0.45, r.x1 - 0.03, Y + 1.95, -2.2, -90)
    // оленьи рога над окном
    const ant = k.group(r.x0 + 0.03, Y + 2.85, -3.0, { parent: S, ry: 90 })
    k.box(0.2, 0.26, 0.03, frameM, 0, -0.13, 0.015, { parent: ant })
    for (const s of [-1, 1]) {
      rod(k, [0, 0.02, 0.05], [s * 0.26, 0.34, 0.14], 0.016, M.casing, ant, 6)
      rod(k, [s * 0.12, 0.16, 0.09], [s * 0.2, 0.36, 0.06], 0.01, M.casing, ant, 5)
      rod(k, [s * 0.2, 0.26, 0.12], [s * 0.36, 0.38, 0.1], 0.01, M.casing, ant, 5)
    }
  }
  stamp(k, 'dn29-kontorka', kontorkaTpl(O), [{ x: KONTORKA.x, y: Y, z: KONTORKA.z }], R)
  stamp(k, 'dn29-shelf', shelfTpl(O, 1.0, 2.0, 0.36, 5), [{ x: ROOMS5.ger.x1 - 0.22, y: Y, z: -3.45, turn: -90 }], R)
  // стулья редакторов и телеграфиста
  stamp(k, 'dn29-chair', bentChairTpl(O), [
    { x: GIG_DESK.x, y: Y, z: GIG_DESK.z - 0.62 },
    { x: MOR_DESK.x, y: Y, z: MOR_DESK.z - 0.62 },
    { x: BUL_DESK.x, y: Y, z: BUL_DESK.z - 0.62 },
    { x: TELEGRAF.x - 0.62, y: Y, z: TELEGRAF.z, turn: 90 },
    ...STOL_T.flatMap(([x, z]) => [
      { x, y: Y, z: z - 0.55, turn: 0 },
      { x: x + 0.55, y: Y, z, turn: -90 },
    ]),
  ], R)
  // чучела на шкафу: бекас на подставке и заяц
  {
    const top = Y + 2.0
    const sx = ROOMS5.ger.x1 - 0.22
    const brown = k.mat('#6a5034', { rough: 0.9 })
    const stand = k.group(sx, top, -3.7, { parent: S, ry: -60 })
    k.box(0.16, 0.03, 0.1, frameM, 0, 0, 0, { parent: stand })
    rod(k, [0, 0.03, 0], [0, 0.11, 0], 0.006, M.iron, stand, 4)
    k.ball(0.05, brown, 0, 0.14, 0, { parent: stand, seg: 10, scale: [1.5, 0.9, 1] })
    k.ball(0.026, brown, 0.07, 0.17, 0, { parent: stand, seg: 8 })
    rod(k, [0.09, 0.17, 0], [0.19, 0.15, 0], 0.004, k.mat('#3a2a1a', { rough: 0.6 }), stand, 4)
    const hare = k.group(sx, top, -3.25, { parent: S, ry: -100 })
    const grey = k.mat('#8a8070', { rough: 1 })
    k.ball(0.09, grey, 0, 0.08, 0, { parent: hare, seg: 10, scale: [1.4, 0.95, 1] })
    k.ball(0.05, grey, 0.13, 0.15, 0, { parent: hare, seg: 10 })
    for (const s of [-1, 1]) k.ball(0.016, grey, 0.13, 0.25, s * 0.02, { parent: hare, seg: 6, scale: [0.8, 4, 0.8] })
  }

  // ── «Гигроскопический вестник» ──
  stamp(k, 'dn29-desk', deskTpl(O, 1.3, 0.7), [{ x: GIG_DESK.x, y: Y, z: GIG_DESK.z }, { x: MOR_DESK.x, y: Y, z: MOR_DESK.z }, { x: BUL_DESK.x, y: Y, z: BUL_DESK.z }], R)
  stamp(k, 'dn29-ink', inkstandTpl(O), [GIG_DESK, MOR_DESK, BUL_DESK].map((d) => ({ x: d.x - 0.32, y: Y + 0.77, z: d.z - 0.15, turn: 180 })), R)
  stamp(k, 'dn29-stack', stackTpl(O), [GIG_DESK, MOR_DESK, BUL_DESK].map((d, i) => ({ x: d.x + 0.35, y: Y + 0.77, z: d.z + 0.05, turn: i * 23 - 10 })), R)
  {
    const r = ROOMS5.gig
    framed(k, S, dm, frameM, DC.gigcover, 0.5, 0.5, r.x0 + 0.03, Y + 1.85, -2.3, 90)
    framed(k, S, dm, frameM, DC.vata, 0.46, 0.4, r.x0 + 0.03, Y + 1.8, -3.5, 90)
    // полка со штангласами на правой стене
    k.box(0.26, 0.03, 1.3, M.oak, r.x1 - 0.14, Y + 1.55, -3.1, { parent: S })
    k.box(0.26, 0.03, 1.3, M.oak, r.x1 - 0.14, Y + 1.95, -3.1, { parent: S })
    // аптекарские весы на столе
    const sc = k.group(GIG_DESK.x - 0.45, Y + 0.77, GIG_DESK.z + 0.12, { parent: S })
    k.box(0.22, 0.03, 0.1, M.oak, 0, 0, 0, { parent: sc })
    rod(k, [0, 0.03, 0], [0, 0.26, 0], 0.006, M.brass, sc, 5)
    rod(k, [-0.12, 0.26, 0], [0.12, 0.26, 0], 0.004, M.brass, sc, 4)
    for (const s of [-1, 1]) {
      rod(k, [s * 0.12, 0.26, 0], [s * 0.12, 0.13, 0], 0.002, M.brass, sc, 3)
      k.cyl(0.04, 0.03, 0.012, M.brass, s * 0.12, 0.12, 0, { parent: sc, seg: 12 })
    }
  }
  const jars: Place[] = []
  for (const y of [Y + 1.58, Y + 1.98]) for (let i = 0; i < 6; i++) jars.push({ x: ROOMS5.gig.x1 - 0.14, y, z: -2.6 - i * 0.2, turn: -90 })
  stamp(k, 'dn29-jar', jarTpl(dm), jars, R)

  // ── «Будни морзиста» ──
  {
    const r = ROOMS5.mor
    framed(k, S, dm, frameM, DC.morse, 0.6, 0.9, rmid('mor') + 0.05, Y + 1.95, RZB + 0.03, 0)
    framed(k, S, dm, frameM, DC.svyaz, 0.55, 0.42, r.x0 + 0.03, Y + 1.9, -2.4, 90)
  }
  stamp(k, 'dn29-ttable', tableTpl(O, 0.9, 0.6, 0.74), [{ x: TELEGRAF.x, y: Y, z: TELEGRAF.z, turn: -90 }], R)
  // телеграфный аппарат Морзе: ключ, катушка с лентой, лента змейкой на пол
  const tg = k.group(TELEGRAF.x, Y + 0.74, TELEGRAF.z, { parent: S, ry: -90 })
  k.box(0.36, 0.08, 0.22, M.oak, 0, 0, 0.0, { parent: tg })
  k.box(0.3, 0.12, 0.16, k.mat('#2a2826', { rough: 0.4, metal: 0.4 }), 0, 0.08, 0.0, { parent: tg })
  k.cyl(0.05, 0.05, 0.03, M.brass, 0.12, 0.2, 0.0, { parent: tg, rx: 90, seg: 14 })
  k.cyl(0.07, 0.07, 0.02, k.mat('#ece6d4', { rough: 0.9 }), -0.12, 0.22, 0.0, { parent: tg, rx: 90, seg: 16 })
  const key = k.group(0.0, 0.0, 0.22, { parent: tg })
  k.box(0.12, 0.012, 0.03, M.oak, 0, 0, 0, { parent: key })
  rod(k, [0, 0.012, -0.04], [0, 0.03, 0.05], 0.004, M.brass, key, 4)
  k.ball(0.014, k.mat('#1d1813', { rough: 0.4 }), 0, 0.03, 0.055, { parent: key, seg: 8 })
  const tapeM = k.mat('#ece6d4', { rough: 0.9, side: THREE.DoubleSide })
  const tapePts: V3[] = []
  for (let i = 0; i <= 24; i++) {
    const t = i / 24
    tapePts.push([TELEGRAF.x + 0.02 + Math.sin(t * 7) * 0.12, Y + 0.95 - Math.min(0.94, t * 2.2), TELEGRAF.z + 0.12 + t * 0.75])
  }
  const tape = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tapePts.map((p) => new THREE.Vector3(...p))), 48, 0.012, 3), tapeM)
  tape.castShadow = true
  R.add(tape)

  // ── столовая ──
  {
    const r = ROOMS5.stol
    framed(k, S, dm, frameM, DC.menu, 0.5, 0.5, r.x0 + 0.03, Y + 1.75, -2.6, 90)
    framed(k, S, dm, frameM, DC.hleb, 0.42, 0.42, r.x1 - 0.03, Y + 1.85, -2.6, -90)
    // окно раздачи в задней стене
    k.box(1.2, 0.05, 0.32, M.oak, rmid('stol') - 0.2, Y + 1.0, RZB + 0.16, { parent: S })
    for (let i = 0; i < 4; i++) k.cyl(0.08, 0.06, 0.02, china0(k), rmid('stol') - 0.55 + i * 0.24, Y + 1.05, RZB + 0.18, { parent: S, seg: 14, cast: false })
  }
  stamp(k, 'dn29-stol', tableTpl(O, 0.8, 0.8, 0.74, k.mat('#e8e2d2', { rough: 0.5 })), STOL_T.map(([x, z]) => ({ x, y: Y, z })), R)
  const china = k.mat('#f2eee4', { rough: 0.25 })
  for (const [x, z] of STOL_T) {
    k.cyl(0.1, 0.08, 0.015, china, x - 0.12, Y + 0.74, z - 0.12, { parent: S, seg: 16, cast: false })
    k.cyl(0.045, 0.04, 0.09, M.glass, x + 0.18, Y + 0.74, z + 0.05, { parent: R, seg: 10 })
  }

  // ── «Работник булки» ──
  {
    const r = ROOMS5.bul
    framed(k, S, dm, frameM, DC.bulka, 0.5, 0.5, rmid('bul') + 0.4, Y + 1.95, RZB + 0.03, 0)
    framed(k, S, dm, frameM, DC.hleb, 0.42, 0.42, r.x0 + 0.03, Y + 1.85, -2.5, 90)
    const crust = k.mat('#b8823e', { rough: 0.75 })
    const crustD = k.mat('#8a5a2a', { rough: 0.75 })
    // каравай и булка на столе, мешок муки, баранки на шнурке
    k.ball(0.13, crust, BUL_DESK.x - 0.35, Y + 0.8, BUL_DESK.z + 0.1, { parent: S, seg: 14, scale: [1, 0.55, 1] })
    k.ball(0.07, crustD, BUL_DESK.x - 0.12, Y + 0.8, BUL_DESK.z + 0.18, { parent: S, seg: 12, scale: [1.6, 0.6, 0.9] })
    soft(k, 0.5, 0.66, 0.4, 0.16, k.mat('#d8d0bc', { rough: 1 }), r.x1 - 0.4, Y, -3.85, S)
    const bag = k.group(r.x0 + 0.06, Y + 2.15, -3.4, { parent: S })
    rod(k, [0, 0, 0], [0, -0.55, 0], 0.004, k.mat('#8a7450', { rough: 1 }), bag, 3)
    for (let i = 0; i < 7; i++) {
      const b = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.018, 6, 12), crust)
      b.position.set(0.02, -0.12 - i * 0.06, (i % 2) * 0.01)
      b.rotation.set(Math.PI / 2, 0.3 * i, 0)
      b.castShadow = true
      bag.add(b)
    }
  }
  // на полках «Работника булки» — образцы караваев: три доски на кронштейнах по правой стене
  for (const y of [Y + 0.6, Y + 1.0, Y + 1.4]) {
    k.box(0.3, 0.03, 1.1, M.oak, ROOMS5.bul.x1 - 0.17, y - 0.03, -1.6, { parent: S })
    for (const z of [-2.05, -1.15]) k.box(0.22, 0.12, 0.03, M.oak, ROOMS5.bul.x1 - 0.13, y - 0.15, z, { parent: S, cast: false })
  }
  const loaves: Place[] = []
  for (const y of [Y + 0.6, Y + 1.0, Y + 1.4]) for (let i = 0; i < 3; i++) loaves.push({ x: ROOMS5.bul.x1 - 0.18, y, z: -1.25 - i * 0.35, turn: i * 40 })
  stamp(
    k,
    'dn29-loaf',
    (g, kk) => {
      kk.ball(0.1, kk.mat('#b8823e', { rough: 0.75 }), 0, 0.05, 0, { parent: g, seg: 12, scale: [1.4, 0.55, 0.9] })
    },
    loaves,
    R,
  )

  // ── таблички на балке и лампы-«тарелки» над столами ──
  const P = k.group(0, 0, 0, { parent: R })
  for (const id of Object.keys(ROOMS5) as Room5[]) {
    const r = ROOMS5[id]
    const m = r.slot >= 0 ? new THREE.Mesh(plateGeo(1.1, 0.14, r.slot), M.plates) : decal(dm, DC.stolovaya, 0.9, 0.12)
    m.position.set((r.x0 + r.x1) / 2, Y + H - 0.21, ZR + 0.046)
    P.add(m)
  }
  const bulbs = k.mat('#f0ece0', { rough: 0.25, emissive: '#ffd890', emissiveIntensity: 0 })
  for (const id of Object.keys(ROOMS5) as Room5[]) {
    const x = rmid(id)
    rod(k, [x, Y + H - 0.03, -2.6], [x, Y + H - 0.75, -2.6], 0.006, M.iron, S, 4)
    k.cyl(0.04, 0.22, 0.12, k.mat('#3e5a44', { rough: 0.5 }), x, Y + H - 0.88, -2.6, { parent: S, seg: 14 })
    k.ball(0.05, bulbs, x, Y + H - 0.86, -2.6, { parent: S, seg: 8, cast: false })
  }
  k.bake(S)
  k.bake(P)
  k.when((f) => f.zhurnaly === '1', R)
  return { group: R, tape, bulbs }
}

// ───────────── люди ─────────────

type Act =
  | ''
  | 'shake'
  | 'plead'
  | 'argue'
  | 'cheer'
  | 'point'
  | 'wipe'
  | 'look'
  | 'pull'
  | 'sigh'
  | 'doze'
  | 'bang'
  | 'hop'
  | 'sob'
  | 'boil'
  | 'shout'
  | 'dust'
  | 'scratch'
  | 'sing'
  | 'wave'
  | 'grumble'
  | 'yawn'
  | 'wag'
  | 'type'
  | 'write'
  | 'wander'
  | 'startle'
  | 'press'
  | 'think'
  | 'declaim'
  | 'fingers'
  | 'tap'
  | 'eat'
  | 'nod'

interface Spot {
  x: number
  y: number
  z: number
  turn: number
  pose?: Pose
  act?: Act
  /** Откуда войти, если кукла не была видна. */
  from?: V3
  /** Путь сюда (точки с уровнем пола: марши лестницы — наклонно). */
  via?: V3[]
  speed?: number
  /** Войти заново из from (монтажный стык: героиня уже в другом крыле). */
  fresh?: boolean
  /** Сразу на месте. */
  snap?: boolean
  /** По приходе — скрыться (за дверью, в глубине коридора). */
  vanish?: boolean
  /** Дверь уборной: открыть при входе / выходе. */
  wc?: boolean
  /** Кадр говорящего: вид или имя вида. */
  frame?: View3D | string
  /** Точки, между которыми бродит (act wander). */
  wander?: P2[]
}

interface Actor {
  id: string
  look: typeof GRITSA
  talk?: string
  spots: Record<string, Spot>
  /** Место по флагам, если флага с именем куклы нет. */
  auto?: (f: Flags) => string
}

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SIT: Pose = { sit: true, seat: 0.45, legL: [88, 6, 86, 0], legR: [88, 6, 86, 0], armL: ARMS.lap, armR: ARMS.lap, lean: 0, twist: 0, bow: 0, head: [0, 0, 0] }
const GLASS_ARM: Arm = [104, 18, 86, -10]
const PLEAD: Arm = [44, -16, 70, -40]

const Y2 = fy(2)
const Y3 = fy(3)
const Y5 = fy(5)

/** Путь вниз с этажной площадки этажа n на этажную площадку этажа n−1. */
function stairsDown(n: number): V3[] {
  const Y = fy(n)
  const m = Y - 2.1
  return [
    [2.5, Y, ZB],
    [XFL, Y, ZB],
    [XML, m, ZB],
    [-3.1, m, ZB],
    [-3.1, m, ZA],
    [XML, m, ZA],
    [XFL, Y - FL, ZA],
    [2.5, Y - FL, ZA],
  ]
}
/** Путь вверх с этажной площадки этажа n на этажную площадку n+1. */
function stairsUp(n: number): V3[] {
  const Y = fy(n)
  const m = Y + 2.1
  return [
    [2.5, Y, ZA],
    [XFL, Y, ZA],
    [XML, m, ZA],
    [-3.1, m, ZA],
    [-3.1, m, ZB],
    [XML, m, ZB],
    [XFL, Y + FL, ZB],
    [2.5, Y + FL, ZB],
  ]
}

const GLASS_W: View3D = { at: [3.55, 1.25, 0.4], w: 3.4, h: 2.6, yaw: -27, pitch: 4 }
const GLASS_O: View3D = { at: [3.5, 1.25, 0.4], w: 3.4, h: 2.6, yaw: 30, pitch: 4 }

const st = (x: number, y: number, z: number, turn: number, pose: Pose = {}, more: Partial<Spot> = {}): Spot => ({ x, y, z, turn, pose: { ...STAND, ...pose }, ...more })
const sit = (x: number, y: number, z: number, turn: number, pose: Pose = {}, more: Partial<Spot> = {}): Spot => ({ x, y, z, turn, pose: { ...SIT, ...pose }, ...more })

const ACTORS: Actor[] = [
  {
    id: 'gritsa',
    look: GRITSA,
    talk: 'gritsa',
    spots: {
      follow: st(-10.25, Y2, 0.82, 90, { armL: ARMS.front, armR: PLEAD }, { from: [-14.3, Y2, 0.8], via: [[-13.2, Y2, 0.8]], speed: 0.95, act: 'plead' }),
      plead: st(-10.15, Y2, 0.78, 90, { armL: PLEAD, armR: PLEAD, head: [0, -6, 0] }, { act: 'plead' }),
      corner: st(-6.0, Y2, 0.02, 120, { armL: ARMS.front, armR: ARMS.front }, { act: 'shake', speed: 1.3 }),
      talk: st(-6.05, Y2, 0.1, 95, { armL: PLEAD, armR: PLEAD }, { act: 'plead' }),
      go: st(-11.5, Y2, 0.55, -90, { armL: ARMS.front, armR: ARMS.down }, { speed: 0.9, act: 'shake' }),
      turn: st(-12.0, Y2, -5.0, 180, { bow: 8, armL: [30, 10, 60, 0], armR: [30, 10, 60, 0] }, { via: [[-11.6, Y2, 0.0], [-12.0, Y2, -1.0]], speed: 2.0 }),
      chase: st(-11.2, Y2, -24.6, 180, { bow: 10, armL: [40, 10, 60, 0], armR: [60, -10, 40, 0] }, { speed: 2.3, vanish: true }),
      wipe: st(-9.5, Y2, 0.72, 15, { bow: 30, head: [0, 30, 0], armL: [70, -20, 120, -40], armR: [70, -20, 120, -40] }, { snap: true, act: 'wipe' }),
      search: st(-9.0, Y2, 0.7, -90, { armL: ARMS.chest, armR: ARMS.front }, { act: 'wander', wander: [[-12.8, 0.75], [-6.8, 0.55], [-10.6, 0.9], [-8.2, 0.5]] }),
      scared: st(-11.6, Y2, -22.6, 180, { armL: ARMS.chest, armR: ARMS.chest, head: [0, -4, 0] }, { snap: true, act: 'look' }),
      run: st(-11.9, Y2, -12.5, 0, { bow: 12, armL: [40, 10, 60, 0], armR: [60, -10, 40, 0] }, { from: [-11.6, Y2, -24.5], speed: 2.4 }),
      fast: st(-11.0, Y2, 0.5, 60, { bow: 14, armL: [60, 10, 40, 0], armR: [40, -10, 60, 0] }, { via: [[-11.5, Y2, -1.0]], speed: 3.2 }),
      lest2: st(2.6, Y2, 0.45, -100, { armL: ARMS.chest, armR: ARMS.front, head: [0, 8, 0] }, { from: [4.7, Y2, 0.7], via: [[4.0, Y2, 0.55]], speed: 1.5, act: 'look', fresh: true }),
      down: st(3.0, 0, 0.25, 90, { armL: ARMS.down, armR: [80, -6, 30, 0], bow: 6 }, { via: stairsDown(2), speed: 2.1, act: 'pull' }),
      back: st(3.0, Y2, 0.25, 90, { armL: ARMS.down, armR: [80, -6, 30, 0], bow: 6 }, { via: stairsUp(1), speed: 2.3, act: 'pull' }),
      sit: sit(1.35, 0, ZA, 90, { seat: 0.3, bow: 10, head: [0, 12, 0], armL: ARMS.lap, armR: ARMS.lap }, { snap: true, act: 'sigh' }),
      doze: sit(1.35, 0, ZA, 90, { seat: 0.3, bow: 18, head: [10, 38, 8], armL: ARMS.lap, armR: ARMS.lap }, { act: 'doze' }),
      glass: st(3.12, 0, 0.22, 90, { armL: GLASS_ARM, armR: GLASS_ARM, bow: 8, head: [0, -4, 0] }, { snap: true, act: 'press', frame: GLASS_W }),
      bang: st(3.12, 0, 0.22, 90, { armL: GLASS_ARM, armR: [96, 6, 110, -10], bow: 6 }, { act: 'bang', frame: GLASS_W }),
      hop: st(3.12, 0, 0.22, 90, { armL: [40, 30, 60, 0], armR: [40, 30, 60, 0] }, { act: 'hop', frame: GLASS_W }),
      sob: st(3.05, 0, 0.22, 90, { bow: 22, head: [0, 26, 0], armL: [70, -24, 130, -40], armR: [70, -24, 130, -40] }, { act: 'sob', frame: GLASS_W }),
      boil: st(3.08, 0, 0.22, 90, { armL: [20, 30, 60, 30], armR: [20, 30, 60, 30], head: [0, -6, 0] }, { act: 'boil', frame: GLASS_W }),
      shout: st(3.1, 0, 0.22, 90, { armL: [150, 20, 30, 0], armR: [150, 20, 30, 0], head: [0, -14, 0] }, { act: 'shout', frame: GLASS_W }),
      lunge: st(3.2, 0, 0.22, 90, { bow: 24, armL: [96, 10, 20, 0], armR: [96, 10, 20, 0] }, { act: 'press', frame: GLASS_W }),
      out: st(4.35, 0, 0.3, 80, { armL: ARMS.front, armR: ARMS.front, head: [0, 8, 0] }, { via: [[3.4, 0, 0.4]], speed: 0.7 }),
    },
  },
  {
    id: 'persick',
    look: PERSICK,
    talk: 'persick',
    spots: {
      walk: st(-9.05, Y2, 0.62, 90, { armR: [24, -6, 40, -10] }, { from: [-14.2, Y2, 0.62], via: [[-13.2, Y2, 0.62]], speed: 1.0 }),
      stop: st(-9.05, Y2, 0.62, -88, { armL: [60, -10, 40, -20], armR: [70, 20, 40, 0], head: [0, 4, 0] }, { act: 'argue' }),
      wc: st(WC_X, Y2, -0.65, 180, {}, { via: [[WC_X, Y2, 0.25]], speed: 1.25, vanish: true, wc: true }),
      out: st(-5.25, Y2, 0.55, -105, { armR: [20, -6, 30, 0], armL: ARMS.back }, { from: [WC_X, Y2, -0.65], via: [[WC_X, Y2, 0.1]], speed: 0.9, wc: true, act: 'cheer', fresh: true }),
      tell: st(-5.25, Y2, 0.55, -110, { armR: [88, 40, 6, 0], armL: ARMS.back, head: [-20, 0, 0] }, { act: 'point' }),
      dash: st(J1X, Y2, -10.6, 180, { bow: 10 }, { via: [[J1X + 0.4, Y2, 0.35], [J1X, Y2, -0.6]], speed: 3.0, vanish: true }),
    },
  },
  {
    id: 'ostap',
    look: OSTAP_DANDY,
    talk: 'ostap',
    spots: {
      meet: st(-10.9, Y2, -9.3, 0, { armR: [20, -6, 30, 0] }, { from: [-10.9, Y2, -17.5], speed: 1.45 }),
      away: st(-10.72, Y2, -24.8, 180, { armL: ARMS.back, armR: ARMS.back }, { via: [[-10.72, Y2, -10.0]], speed: 1.5, vanish: true }),
      flee: st(-10.72, Y2, -24.8, 180, { bow: 10, armL: [40, 10, 60, 0], armR: [60, -10, 40, 0] }, { speed: 3.6, vanish: true }),
      stairs: st(2.5, Y5, ZB, 90, { bow: 12, armL: [40, 10, 60, 0], armR: [60, -10, 40, 0] }, { from: [5.6, fy(3), ZW], via: [[4.0, fy(3), 0.6], ...stairsUp(3), ...stairsUp(4)], speed: 3.0 }),
      sit5: sit(1.35, Y5, ZA, 90, { seat: 0.3, bow: 14, head: [0, 10, 0], armL: [40, -8, 70, -30], armR: ARMS.lap }, { snap: true, act: 'grumble' }),
      far: st(12.9, 0, 0.75, -90, { armR: [50, -10, 100, -30] }, { snap: true, act: 'dust' }),
      come: st(7.4, 0, 0.75, -90, { armR: [50, -10, 100, -30] }, { speed: 0.85, act: 'dust' }),
      scratch: st(6.4, 0, 0.55, -150, { armR: [-30, 20, 120, 40], armL: ARMS.down, head: [0, 4, 0] }, { speed: 0.6, act: 'scratch' }),
      turned: st(6.2, 0, 0.6, -90, { armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] }, {}),
      door: st(4.25, 0, 0.32, -90, { armL: ARMS.back, armR: ARMS.back }, { speed: 0.8, frame: GLASS_O }),
      arms: st(4.25, 0, 0.32, -90, { armL: [36, 74, 24, 0], armR: [36, 74, 24, 0], head: [0, -4, 0] }, { frame: GLASS_O }),
      sing: st(4.25, 0, 0.32, -90, { armL: [50, 40, 90, 0], armR: [50, 40, 90, 0] }, { act: 'sing', frame: GLASS_O }),
      cold: st(4.25, 0, 0.32, -90, { armL: ARMS.crossed, armR: ARMS.crossedB, head: [0, -6, 0] }, { frame: GLASS_O }),
      bye: st(4.3, 0, 0.32, -90, { armL: ARMS.down, armR: ARMS.wave }, { act: 'wave', frame: GLASS_O }),
      run: st(13.25, 0, 0.72, 90, { bow: 10, armL: [40, 10, 60, 0], armR: [60, -10, 40, 0] }, { speed: 3.4 }),
      sill: st(13.82, 0.92, ZW, 90, { armL: [30, 30, 40, 0], armR: [60, 20, 60, 0] }, { snap: true }),
      jump: st(15.9, YG, 0.6, 100, { squat: true, armL: [40, 30, 40, 0], armR: [40, 30, 40, 0] }, { snap: true }),
      garden: st(26.0, YG, -12.0, 140, { bow: 10, armL: [40, 10, 60, 0], armR: [60, -10, 40, 0] }, { via: [[17.6, YG, -0.4], [20.0, YG, -3.0]], speed: 3.2, vanish: true }),
    },
  },
  {
    id: 'storozh',
    look: STOROZH,
    spots: {
      come: st(4.75, 0, 0.85, -90, {}, { from: [11.5, 0, 0.8], speed: 0.8, act: 'yawn' }),
      fine: st(5.35, 0, 0.95, -118, { armR: [118, -10, 50, 0], armL: [30, 10, 40, 0] }, { act: 'wag' }),
    },
  },
  {
    id: 'typist',
    look: TYPIST,
    spots: { type: sit(TYPIST_X, Y2, -3.15, 0, { bow: 8, head: [0, 20, 0], armL: [50, -12, 72, -30], armR: [50, -12, 72, -30], seat: 0.44 }, { snap: true, act: 'type' }) },
    auto: (f) => (f.mashinka === '1' ? 'type' : ''),
  },
  // служащие 3-го этажа — их ведёт флаг pace (см. people)
  ...[POMSCHET, BARYSHNYA, KURIER, BRONEPOD].map(
    (look, i): Actor => ({
      id: `pace${i + 1}`,
      look,
      spots: { go: st(4.2, Y3, 0.5 + i * 0.12, 90, { bow: [2, 6, 12, 18][i], armL: [[10, 4, 30, 0], [30, 8, 70, 0], [40, 10, 90, 0], [50, 10, 100, 0]][i] as Arm, armR: [[10, 4, 30, 0], [30, 8, 70, 0], [40, 10, 90, 0], [50, 10, 100, 0]][i] as Arm }, { snap: true }) },
      auto: (f) => (Number(f.pace ?? 0) > i ? 'go' : ''),
    }),
  ),
  {
    id: 'zhilec',
    look: ZHILEC,
    spots: { go: st(-18.0, YG, ZV - 1.1, 90, { armL: [10, 4, 40, -20] }, { snap: true }) },
    auto: (f) => (f.dveri === 'podezd' ? 'go' : ''),
  },
  ...[0, 1, 2, 3].map(
    (i): Actor => ({
      id: `kapeld${i + 1}`,
      look: KAPELD,
      spots: { line: st(3.3 + i * 1.5, YG + 0.06, ZV + 4.5, 180, { armL: [6, 82, 4, 0], armR: [6, 82, 4, 0], head: [0, -4, 0] }, { snap: true }) },
      auto: (f) => (f.dveri === 'theatre' ? 'line' : ''),
    }),
  ),
  {
    id: 'posetitel',
    look: POSETITEL,
    spots: { pace: st(-11.0, 0, -0.9, 90, { armL: [40, -6, 80, -40], armR: [80, 20, 30, 0] }, { snap: true }) },
    auto: (f) => (f.dveri === 'barrier' ? 'pace' : ''),
  },
  {
    id: 'sotrudnik',
    look: SOTRUDNIK,
    spots: { desk: sit(-9.0, 0, -3.95, 0, { bow: 10, head: [0, 24, 0], armL: [46, -10, 62, -28], armR: [46, -10, 62, -28] }, { snap: true, act: 'write' }) },
    auto: (f) => (f.dveri === 'barrier' ? 'desk' : ''),
  },
  {
    id: 'prohozhiy',
    look: PROHOZHIY,
    spots: {
      detour: st(22.0, YG, ZV - 3.4, 90, {}, { snap: true }),
      grud: st(-15.2, YG, ZV - 0.25, 0, { lean: 0, bow: -14, armL: [120, 30, 40, 0], armR: [110, 20, 50, 0], head: [0, -10, 0] }, { snap: true, act: 'startle' }),
      lod: st(-15.2, YG, ZV - 0.6, 0, { bow: 62, lean: 8, armL: [150, 30, 10, 0], armR: [130, -10, 20, 0], head: [0, -30, 0] }, { snap: true }),
    },
    auto: (f) => (f.dveri === 'rogatka' ? 'detour' : f.dveri === 'verevka' ? (f.verevka === 'lod' ? 'lod' : f.verevka === 'grud' ? 'grud' : '') : ''),
  },
  {
    id: 'grazhdanin',
    look: GRAZHDANIN,
    spots: { bench: sit(29.1, YG + 0.05, ZV + 2.7, 180, { bow: -4, head: [0, -16, 0], armL: ARMS.lap, armR: [20, 10, 60, 0], seat: 0.46 }, { snap: true, act: 'think' }) },
    auto: (f) => (f.dveri === 'skver' && f.skamejki === 'up' ? 'bench' : ''),
  },
  // ── гл. XXIX: Ляпис и редакции пятого этажа (флаг zhurnaly) ──
  {
    id: 'lyapis',
    look: LYAPIS,
    talk: 'lyapis',
    spots: {
      ger0: st(-12.45, Y5, -1.2, 195, { armL: ARMS.down, armR: [20, -6, 30, 0], head: [0, -6, 0] }, { snap: true, act: 'look', frame: 'gerasim' }),
      gig: st(-8.75, Y5, -2.05, -128, { armR: [30, -8, 40, -10] }, { via: [[-12.3, Y5, -0.2], [-11.2, Y5, 0.5], [-8.9, Y5, 0.45]], speed: 1.25, frame: 'gigro' }),
      gig_st: st(-8.75, Y5, -2.05, -128, { armR: [30, -8, 40, -10] }, { frame: 'gigro' }),
      gig_bal: st(-8.75, Y5, -2.05, -128, { bow: -12, head: [0, -18, 0], armR: [116, -14, 24, 0], armL: ARMS.chest }, { act: 'declaim', frame: 'gigro' }),
      gig_dekl: st(-8.75, Y5, -2.05, -122, { bow: -4, head: [0, -8, 0], armR: [84, 26, 40, 0], armL: [30, -8, 40, -10] }, { act: 'declaim', frame: 'gigro' }),
      mor: st(-6.15, Y5, -1.72, -158, { armR: [30, -8, 40, -10] }, { via: [[-8.9, Y5, 0.45], [-6.4, Y5, 0.45]], speed: 1.25, frame: 'morzist' }),
      mor_st: st(-6.15, Y5, -1.72, -158, { armR: [30, -8, 40, -10] }, { frame: 'morzist' }),
      mor_dekl: st(-6.15, Y5, -1.72, -160, { bow: -6, head: [0, -10, 0], armR: [90, 24, 36, 0], armL: ARMS.chest }, { act: 'declaim', frame: 'morzist' }),
      mor_spor: st(-6.15, Y5, -1.72, -160, { armL: [50, 30, 50, 0], armR: [60, -30, 50, 0], head: [0, -4, 0] }, { act: 'argue', frame: 'morzist' }),
      sad: st(-6.4, Y5, 0.45, -90, { bow: 10, head: [0, 14, 0], armL: ARMS.down, armR: ARMS.down }, { speed: 0.7 }),
      ger: st(-12.8, Y5, -1.6, -165, { armR: [30, -8, 40, -10], bow: 6, head: [0, 8, 0] }, { via: [[-6.4, Y5, 0.45], [-12.4, Y5, 0.45]], speed: 1.1, frame: 'napernikov' }),
      ger_st: st(-12.8, Y5, -1.6, -165, { armR: [30, -8, 40, -10], bow: 4, head: [0, 4, 0] }, { frame: 'napernikov' }),
      ger_dekl: st(-12.8, Y5, -1.6, -170, { bow: -6, head: [0, -12, 0], armR: [96, 20, 30, 0], armL: ARMS.chest }, { act: 'declaim', frame: 'napernikov' }),
      ger_ok: st(-12.8, Y5, -1.6, -165, { armR: ARMS.front, armL: ARMS.front, bow: 8, head: [0, 10, 0] }, { act: 'nod', frame: 'napernikov' }),
      stol: st(6.55, Y5, -1.35, 120, { armR: [56, -20, 120, -40], armL: ARMS.down, head: [0, 8, 0] }, { snap: true, act: 'wipe', frame: 'stolovaya' }),
      r5: st(9.25, Y5, -6.4, 0, { armR: [24, -6, 30, 0] }, { from: [9.25, Y5, -13.6], speed: 0.9, fresh: true, frame: 'r5' }),
      flejta: st(9.3, Y5, -2.05, -105, { armR: [64, -14, 40, -16], armL: ARMS.down }, { frame: 'flejta' }),
      les: st(9.55, Y5, -5.1, -98, { armR: [64, -14, 40, -16], armL: ARMS.down, head: [0, 4, 0] }, { via: [[9.4, Y5, -3.4]], frame: 'les' }),
      bulka: st(12.2, Y5, -1.72, -165, { armR: [30, -8, 40, -10] }, { via: [[9.3, Y5, -1.2], [9.6, Y5, 0.5], [12.1, Y5, 0.5]], speed: 1.25, frame: 'bulka' }),
      bulka_st: st(12.2, Y5, -1.72, -165, { armR: [30, -8, 40, -10] }, { frame: 'bulka' }),
      bulka_dekl: st(12.2, Y5, -1.72, -168, { bow: -6, head: [0, -10, 0], armR: [92, 22, 34, 0], armL: ARMS.chest }, { act: 'declaim', frame: 'bulka' }),
      bulka_spor: st(12.2, Y5, -1.72, -168, { armL: [44, 26, 60, 0], armR: [52, -10, 70, -30], bow: 10, head: [0, 6, 0] }, { act: 'plead', frame: 'bulka' }),
      vniz: st(2.95, Y2, 0.4, 90, { armL: ARMS.down, armR: ARMS.down }, { from: [2.5, Y5, ZB], via: [...stairsDown(5), ...stairsDown(4), ...stairsDown(3)], speed: 2.3, fresh: true }),
    },
  },
  {
    id: 'naper',
    look: NAPERNIKOV,
    talk: 'napernikov',
    spots: {
      desk: sit(KONTORKA.x, Y5, KONTORKA.z - 0.6, 0, { seat: 0.8, bow: 8, head: [0, 18, 0], armL: [46, -10, 54, -22], armR: [50, -12, 58, -26] }, { snap: true, act: 'write', frame: 'napernikov' }),
      talk: sit(KONTORKA.x, Y5, KONTORKA.z - 0.6, 0, { seat: 0.8, head: [10, -2, 0], armL: [46, -10, 54, -22], armR: [74, -24, 34, -10] }, { act: 'argue', frame: 'napernikov' }),
    },
  },
  {
    id: 'konk',
    look: KONKURENT,
    talk: 'konkurent',
    spots: {
      stand: st(-11.85, Y5, -2.72, -70, { armL: ARMS.back, armR: ARMS.back, head: [0, 4, 0] }, { snap: true, frame: 'napernikov' }),
      talk: st(-11.85, Y5, -2.72, -80, { armL: ARMS.back, armR: [80, 12, 40, 0], head: [-10, -4, 0] }, { act: 'point', frame: 'napernikov' }),
    },
  },
  {
    id: 'gigro',
    look: GIGRO,
    talk: 'gigro',
    spots: {
      desk: sit(GIG_DESK.x, Y5, GIG_DESK.z - 0.62, 0, { bow: 10, head: [0, 22, 0], armL: [46, -10, 62, -28], armR: [46, -10, 62, -28] }, { snap: true, act: 'write', frame: 'gigro' }),
      up: sit(GIG_DESK.x, Y5, GIG_DESK.z - 0.62, 0, { bow: 0, head: [12, -4, 0], armL: [46, -10, 62, -28], armR: [40, -10, 50, -20] }, { act: 'nod', frame: 'gigro' }),
      fingers: sit(GIG_DESK.x, Y5, GIG_DESK.z - 0.62, 0, { bow: 0, head: [12, -2, 0], armL: [46, -10, 62, -28], armR: [96, -26, 64, -50] }, { act: 'fingers', frame: 'gigro' }),
      take: sit(GIG_DESK.x, Y5, GIG_DESK.z - 0.62, 0, { bow: 8, head: [12, 6, 0], armL: [46, -10, 62, -28], armR: [70, -6, 20, -10] }, { act: 'fingers', frame: 'gigro' }),
    },
    auto: (f) => (f.zhurnaly === '1' ? 'desk' : ''),
  },
  {
    id: 'morz1',
    look: MORZIST,
    talk: 'morzist',
    spots: {
      desk: sit(MOR_DESK.x, Y5, MOR_DESK.z - 0.62, 0, { bow: 10, head: [0, 22, 0], armL: [46, -10, 62, -28], armR: [46, -10, 62, -28] }, { snap: true, act: 'write', frame: 'morzist' }),
      welcome: st(-6.75, Y5, -2.45, 40, { armL: [40, 34, 40, 0], armR: [40, 34, 40, 0], head: [0, -4, 0] }, { act: 'cheer', frame: 'morzist' }),
      ask: st(-6.75, Y5, -2.45, 40, { armL: ARMS.back, armR: [70, -20, 40, -10], head: [-8, 4, 0] }, { act: 'argue', frame: 'morzist' }),
    },
    auto: (f) => (f.zhurnaly === '1' ? 'desk' : ''),
  },
  {
    id: 'morz2',
    look: POMSCHET,
    talk: 'morzist',
    spots: {
      key: sit(TELEGRAF.x - 0.62, Y5, TELEGRAF.z, 90, { bow: 8, head: [0, 16, 0], armL: [50, -8, 60, -24], armR: [56, -12, 70, -28] }, { snap: true, act: 'tap', frame: 'morzist' }),
      ask: sit(TELEGRAF.x - 0.62, Y5, TELEGRAF.z, 90, { head: [-60, -4, 0], armL: [50, -8, 60, -24], armR: [40, -8, 40, -10] }, { act: 'nod', frame: 'morzist' }),
    },
    auto: (f) => (f.zhurnaly === '1' ? 'key' : ''),
  },
  {
    id: 'flejta1',
    look: FLEJTA,
    spots: { door: st(8.62, Y5, -2.72, 35, { armR: [58, -10, 30, -10], armL: ARMS.down, head: [0, 6, 0] }, { snap: true, act: 'nod' }) },
  },
  {
    id: 'les1',
    look: LES,
    spots: { door: st(8.72, Y5, -5.75, 45, { armL: ARMS.front, armR: [52, -10, 34, -10], head: [0, 8, 0] }, { snap: true, act: 'nod' }) },
  },
  {
    id: 'les2',
    look: LES2,
    spots: { door: st(8.8, Y5, -4.5, 125, { armL: ARMS.back, armR: ARMS.back, head: [0, 4, 0] }, { snap: true, act: 'nod' }) },
  },
  {
    id: 'bulka1',
    look: BULKA,
    spots: {
      desk: sit(BUL_DESK.x, Y5, BUL_DESK.z - 0.62, 0, { bow: 10, head: [0, 22, 0], armL: [46, -10, 62, -28], armR: [46, -10, 62, -28] }, { snap: true, act: 'write' }),
      cross: sit(BUL_DESK.x, Y5, BUL_DESK.z - 0.62, 0, { bow: 14, head: [0, 26, 0], armL: [46, -10, 62, -28], armR: [60, -16, 60, -30] }, { act: 'write' }),
    },
    auto: (f) => (f.zhurnaly === '1' ? 'desk' : ''),
  },
  {
    id: 'stol1',
    look: BARYSHNYA,
    spots: { eat: sit(STOL_T[0][0], Y5, STOL_T[0][1] - 0.55, 0, { bow: 8, head: [0, 14, 0], armL: [40, -6, 60, -26], armR: [52, -8, 70, -30] }, { snap: true, act: 'eat' }) },
    auto: (f) => (f.zhurnaly === '1' ? 'eat' : ''),
  },
  {
    id: 'stol2',
    look: KURIER,
    spots: { eat: sit(STOL_T[1][0] + 0.55, Y5, STOL_T[1][1], -90, { bow: 8, head: [0, 14, 0], armL: [40, -6, 60, -26], armR: [52, -8, 70, -30] }, { snap: true, act: 'eat' }) },
    auto: (f) => (f.zhurnaly === '1' ? 'eat' : ''),
  },
]

interface Live {
  a: Actor
  d: Doll
  cur: string
  seq: number
  act: Act
  ready: boolean
  rest: Record<string, number>
  spot: Spot | null
  phase: number
  /** Текущий отрезок пути: откуда, куда, длина — для высоты на маршах. */
  seg: { ax: number; ay: number; az: number; by: number; len: number } | null
  wanderI: number
  busy: boolean
}

interface People {
  live: Live[]
  /** Софиты спереди: на улице отступления гасятся. */
  fills: THREE.PointLight[]
}

function people(k: Kit, S: Stair, wc: Leaf, V: Vign, views: Record<string, View3D>): People {
  const live: Live[] = ACTORS.map((a, i) => {
    const first = Object.values(a.spots)[0]
    const d = doll(k, a.look, first.x, first.z, { ...STAND, ...(first.pose ?? {}), turn: first.turn })
    d.root.visible = false
    if (a.talk) k.talker(a.talk, d)
    return { a, d, cur: '?', seq: 0, act: '', ready: false, rest: {}, spot: null, phase: i * 1.37, seg: null, wanderI: 0, busy: false }
  })
  const byId = new Map(live.map((l) => [l.a.id, l]))
  // «Малиновые башмаки были запорошены штукатуркой»: белая пыль у носков — утром
  const dust = new THREE.Group()
  {
    const ost = byId.get('ostap')!
    const dm = new THREE.MeshStandardMaterial({ color: '#ece8dc', roughness: 1 })
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 1.6 - Math.PI * 0.8
      const r = 0.16 + ((i * 37) % 5) * 0.012
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.012 + ((i * 13) % 4) * 0.004, 5, 4), dm)
      m.position.set(Math.sin(a) * r, 0.015 + ((i * 7) % 3) * 0.012, Math.cos(a) * r)
      m.scale.y = 0.5
      dust.add(m)
    }
    dust.visible = false
    ost.d.root.add(dust)
  }
  const MORNING = new Set(['far', 'come', 'scratch', 'turned', 'door', 'arms', 'sing', 'cold', 'bye', 'run', 'sill', 'jump', 'garden'])
  if (import.meta.env.DEV) (window as unknown as { __dn: unknown }).__dn = { live, views }

  // дверь уборной: плавно открыть и закрыть
  let wcTarget = 0
  const wcPulse = () => {
    wcTarget = 1.3
    window.setTimeout(() => (wcTarget = 0), 1100)
  }

  const go = (l: Live, key: string, instant: boolean) => {
    if (key === l.cur) return
    const prevVisible = l.d.root.visible && !!l.spot
    l.cur = key
    const my = ++l.seq
    const sp = key && key !== '0' ? (l.a.spots[key] ?? null) : null
    l.spot = sp
    l.ready = false
    l.act = ''
    l.seg = null
    l.busy = false
    const d = l.d
    if (!sp) {
      d.root.visible = false
      return
    }
    const pose = { ...STAND, ...(sp.pose ?? {}) }
    const settle = () => {
      l.rest = { ...d.v }
      l.act = sp.act ?? ''
      l.ready = true
    }
    const arrive = () => {
      if (l.seq !== my) return
      l.seg = null
      d.root.position.y = sp.y
      if (sp.vanish) {
        if (sp.wc) wcPulse()
        window.setTimeout(() => {
          if (l.seq === my) d.root.visible = false
        }, sp.wc ? 350 : 0)
        return
      }
      void d.pose({ ...pose, turn: sp.turn }, 0.45).then(() => {
        if (l.seq === my) settle()
      })
    }
    if (instant || sp.snap || (!prevVisible && !sp.from)) {
      if (sp.vanish) {
        d.root.visible = false
        return
      }
      d.root.visible = true
      d.place(sp.x, sp.z, sp.turn)
      d.root.position.y = sp.y
      d.set({ ...pose, turn: sp.turn })
      settle()
      return
    }
    const cont = prevVisible && !sp.fresh
    const start: V3 = cont ? [d.root.position.x, d.root.position.y, d.root.position.z] : sp.from!
    if (!cont) {
      d.place(start[0], start[2])
      d.root.position.y = start[1]
      if (sp.wc) wcPulse()
    }
    d.root.visible = true
    d.set({ ...STAND, turn: d.v.turn })
    const pts: V3[] = [...(sp.via ?? []), [sp.x, sp.y, sp.z]]
    const speed = sp.speed ?? 1.0
    let cur: V3 = start
    const step = async (i: number): Promise<void> => {
      if (l.seq !== my) return
      if (i >= pts.length) return arrive()
      const p = pts[i]
      const len = Math.hypot(p[0] - cur[0], p[2] - cur[2])
      if (len < 0.03) {
        d.root.position.y = p[1]
        cur = p
        return step(i + 1)
      }
      l.seg = { ax: cur[0], ay: cur[1], az: cur[2], by: p[1], len }
      await d.walkTo(p[0], p[2], speed)
      cur = p
      return step(i + 1)
    }
    void step(0)
  }

  /**
   * Кадры говорящих — по тому, где куклы стоят сейчас (живые виды: идёт кукла — камера следом): говорящий и те,
   * кто рядом на том же этаже. Значения округлены, чтобы камера не дрожала от покачивания.
   */
  const q = (x: number) => Math.round(x * 20) / 20
  const frameSpeakers = () => {
    for (const l of live) {
      const id = l.a.talk
      if (!id || !l.d.root.visible || !l.spot) continue
      const sp = l.spot
      if (sp.frame) {
        const fv = typeof sp.frame === 'string' ? views[sp.frame] : sp.frame
        if (views[id] !== fv) views[id] = fv
        continue
      }
      const p = l.d.root.position
      const y = l.seg ? Math.min(l.seg.ay, l.seg.by) : sp.y
      let x0 = p.x
      let x1 = p.x
      let z0 = p.z
      let z1 = p.z
      for (const o of live) {
        if (o === l || !o.d.root.visible || !o.spot) continue
        const op = o.d.root.position
        if (Math.abs(op.y - p.y) > 1.2 || Math.hypot(op.x - p.x, op.z - p.z) > 2.8) continue
        x0 = Math.min(x0, op.x)
        x1 = Math.max(x1, op.x)
        z0 = Math.min(z0, op.z)
        z1 = Math.max(z1, op.z)
      }
      const cx = p.x * 0.55 + ((x0 + x1) / 2) * 0.45
      const cz = p.z * 0.55 + ((z0 + z1) / 2) * 0.45
      const span = Math.max(x1 - x0, (z1 - z0) * 0.5)
      const seated = !!sp.pose?.sit
      const w = q(Math.max(2.3, span * 1.25 + 1.4))
      const v = views[id]
      const at: V3 = [q(cx), q(y + (seated ? 0.9 : 1.15)), q(cz + 0.12)]
      if (v && v.at[0] === at[0] && v.at[1] === at[1] && v.at[2] === at[2] && v.w === w) continue
      views[id] = { at, w, h: q(w * 0.74), pitch: seated ? 8 : 4 }
    }
    // бег вдовы по коридору ll — камера пятится перед ней
    const g = byId.get('gritsa')!
    if (g.d.root.visible && (g.cur === 'run' || g.cur === 'fast')) {
      const z = q(Math.min(-3.5, Math.max(-21, g.d.root.position.z - 2.4)))
      if (views.beg.at[2] !== z) views.beg = { at: [LLX, Y2 + 1.3, z], w: 3.0, h: 3.0, pitch: 2 }
    }
    // Остап бегом по маршам — камера следом; малиновые башмаки — у его ног
    const o = byId.get('ostap')!
    if (o.d.root.visible && MORNING.has(o.cur)) {
      const op = o.d.root.position
      const at: V3 = [q(op.x), q(op.y + 0.2), q(op.z + 0.05)]
      if (views.bashmaki.at[0] !== at[0] || views.bashmaki.at[2] !== at[2]) views.bashmaki = { at, w: 1.1, h: 0.85, pitch: 16 }
    }
    const ly = byId.get('lyapis')!
    if (ly.d.root.visible && ly.cur === 'vniz') {
      const lp = ly.d.root.position
      const at: V3 = [q(Math.min(1.6, Math.max(-1.6, lp.x))), q(lp.y + 1.3), 0.4]
      if (views.spusk.at[1] !== at[1] || views.spusk.at[0] !== at[0]) views.spusk = { at, w: 7.0, h: 6.4, pitch: 3 }
    }
    if (o.d.root.visible && o.cur === 'stairs') {
      const op = o.d.root.position
      const at: V3 = [q(Math.min(1.2, Math.max(-1.6, op.x))), q(op.y + 1.4), 0.4]
      if (views.prolety.at[1] !== at[1] || views.prolety.at[0] !== at[0]) views.prolety = { at, w: 7.0, h: 6.6, pitch: 3 }
    }
  }

  let first = true
  let urnT0 = -1
  let urnOn = false
  let vihrOn = false
  let fortOn = false
  let leavesOn = false
  let doorShake = 0
  const doorOpen = { d1: 0, d2: 0 }
  k.flagHooks.push((f: Flags) => {
    const instant = first || (import.meta.env.DEV && !!(window as unknown as { __dnNoWalk?: boolean }).__dnNoWalk)
    first = false
    for (const l of live) go(l, f[l.a.id] ?? l.a.auto?.(f) ?? '', instant)
    dust.visible = MORNING.has(f.ostap ?? '')
    // стеклянные двери, туман дыхания
    doorOpen.d1 = f.door1 === 'open' ? 1 : 0
    doorOpen.d2 = f.door2 === 'open' ? 1 : 0
    if (instant) {
      S.door1.leaves[0].rotation.y = -1.25 * doorOpen.d1
      S.door1.leaves[1].rotation.y = 1.25 * doorOpen.d1
      S.door2.leaves[0].rotation.y = -1.25 * doorOpen.d2
      S.door2.leaves[1].rotation.y = 1.25 * doorOpen.d2
    }
    S.fog.visible = f.breath === '1'
    const u = f.urny === '1'
    if (u && !urnOn) urnT0 = instant ? -100 : -1
    urnOn = u
    vihrOn = f.vihr === '1'
    fortOn = f.fort === '1'
    leavesOn = f.listopad === '1' && f.dveri === 'rogatka'
    // улица отступления
    const dv = f.dveri ?? ''
    V.groups.podezd.visible = dv === 'podezd' || dv === 'verevka'
    V.groups.circus.visible = dv === 'circus'
    V.groups.theatre.visible = dv === 'theatre'
    V.groups.stadium.visible = dv === 'stadium' || dv === 'rogatka'
    V.groups.skver.visible = dv === 'skver' || dv === 'rogatka'
    V.groups.rogatka.visible = dv === 'rogatka'
    V.rope.visible = dv === 'verevka' && !!f.verevka
    V.rope.position.y = f.verevka === 'lod' ? YG + 0.16 : YG + 1.32
    V.benchesDown.visible = f.skamejki !== 'up'
    V.benchesUp.visible = f.skamejki === 'up'
    V.gateBroken.visible = f.vorota === 'lom'
    V.gateWhole.visible = f.vorota !== 'lom'
    V.crowds[2].g.visible = dv === 'stadium'
    lightsFor(f)
    frameSpeakers()
  })

  // ── свет по месту действия: лампы коридоров, фонарь сквера ──
  const lampLights = [
    new THREE.PointLight(new THREE.Color('#ffc884'), 0, 10, 1.5),
    new THREE.PointLight(new THREE.Color('#ffc884'), 0, 17, 1.3),
    new THREE.PointLight(new THREE.Color('#ffc884'), 0, 10, 1.5),
    new THREE.PointLight(new THREE.Color('#ffc884'), 0, 10, 1.5),
  ]
  for (const l of lampLights) k.root.add(l)
  const fillLights: THREE.PointLight[] = []
  let lit = false
  let timeName = ''
  const homes: V3[] = [
    [-9.0, Y2 + 2.9, 0.7],
    [LLX, Y2 + 2.9, -13.0],
    [5.0, 2.7, 0.7],
    [11.0, 2.9, 0.7],
  ]
  let lastF: Flags = {}
  const lightsFor = (f: Flags) => {
    lastF = f
    const dv = f.dveri ?? ''
    homes.forEach((p, i) => lampLights[i].position.set(...p))
    let on = lit ? 7.5 : 0
    if (dv === 'skver' && lit) {
      lampLights[0].position.set(30.6, YG + 3.4, ZV + 0.6)
      lampLights[0].intensity = 14
      on = 0
    } else lampLights[0].intensity = on
    lampLights[1].intensity = on * 1.3
    lampLights[2].intensity = lit ? 9 : 0
    lampLights[3].intensity = on * 0.8
    if (f.mashinka === '1') {
      // в комнате машинистки горит настольная лампа
      lampLights[3].position.set(TYPIST_X - 0.4, Y2 + 1.5, -2.3)
      lampLights[3].intensity = 3.2
    }
    // на улице отступления софиты Дома народов не нужны
    for (const fl of fillLights) fl.visible = !dv || dv === 'barrier'
    V.lampGlow.emissiveIntensity = lit ? 1.4 : 0
    void timeName
  }
  k.timed.push((time, isLit) => {
    lit = isLit
    timeName = time
    lightsFor(lastF)
  })

  // эффект «Стекла задрожали»
  k.fx('shake', 0.8, (p) => {
    doorShake = 1 - p
  })

  // ── живая игра ──
  const urns = makeUrns(k)
  const vihr = makeVihr(k)
  const steam: THREE.Sprite[] = []
  for (let i = 0; i < 6; i++) {
    const s = k.puff('#f4f0e8', 0.25, 0, 0, 0, 0)
    s.visible = false
    s.userData.seed = i / 6
    steam.push(s)
  }
  const bird = makeBird(k)
  const gritsa = byId.get('gritsa')!
  // служащие 3-го этажа: идут по кругу
  const paceSpeeds = [1.45, 2.4, 4.0, 6.5]
  const paceLoop = (l: Live, i: number) => {
    if (l.busy || !l.ready || !l.d.root.visible) return
    l.busy = true
    const my = l.seq
    const z = 0.5 + i * 0.12
    l.d.place(4.2 - i * 0.4, z, 90)
    void l.d.walkTo(13.3, z, paceSpeeds[i]).then(() => {
      if (l.seq === my) l.busy = false
    })
  }
  // жилец — к подворотне; посетитель — вдоль барьера; прохожий — обходит рогатку
  const loopWalk = (l: Live, pts: P2[], speed: number, wait = 0.6) => {
    if (l.busy || !l.ready || !l.d.root.visible) return
    l.busy = true
    const my = l.seq
    const p = pts[l.wanderI++ % pts.length]
    void l.d
      .walkTo(p[0], p[1], speed)
      .then(() => l.d.wait(wait))
      .then(() => {
        if (l.seq === my) l.busy = false
      })
  }
  k.anim((t, dt) => {
    frameSpeakers()
    for (const l of live) {
      // высота на маршах
      if (l.seg && l.d.root.visible) {
        const s = l.seg
        const done = Math.min(1, Math.hypot(l.d.root.position.x - s.ax, l.d.root.position.z - s.az) / Math.max(0.001, s.len))
        l.d.root.position.y = s.ay + (s.by - s.ay) * done
      }
      if (!l.ready || !l.d.root.visible) continue
      const v = l.d.v
      const r = l.rest
      const p = l.phase
      const id = l.a.id
      if (id.startsWith('pace')) paceLoop(l, Number(id.slice(4)) - 1)
      else if (id === 'zhilec')
        loopWalk(
          l,
          [
            [-15.6, ZV - 1.0],
            [-15.2, ZV + 2.0],
            [-19.5, ZV - 1.2],
          ],
          0.9,
        )
      else if (id === 'posetitel')
        loopWalk(
          l,
          [
            [-6.0, -0.9],
            [-12.4, -0.9],
          ],
          1.1,
          0.9,
        )
      else if (id === 'prohozhiy' && l.cur === 'detour')
        loopWalk(
          l,
          [
            [23.0, ZV - 3.4],
            [26.3, ZV - 3.4],
            [27.5, ZV - 1.8],
            [21.2, ZV - 1.8],
          ],
          1.0,
          0.2,
        )
      switch (l.act) {
        case 'shake':
          // «терпеливо трясла юбками»
          v.lean = r.lean + Math.sin(t * 9 + p) * 3
          v.twist = r.twist + Math.sin(t * 4.5 + p) * 6
          break
        case 'plead':
          v.headX = r.headX + Math.sin(t * 2.2 + p) * 6
          v.armR0 = r.armR0 + Math.sin(t * 1.7 + p) * 8
          break
        case 'argue':
          v.armR0 = r.armR0 + Math.sin(t * 3.3 + p) * 18
          v.armL0 = r.armL0 + Math.sin(t * 2.7 + p) * 10
          v.headY = r.headY + Math.sin(t * 1.3 + p) * 8
          break
        case 'cheer':
          v.headY = r.headY + Math.sin(t * 1.6 + p) * 10
          v.lean = r.lean + Math.sin(t * 2.0 + p) * 2
          break
        case 'point':
          v.armR0 = r.armR0 + Math.sin(t * 2.4 + p) * 5
          break
        case 'wipe':
          v.armL2 = r.armL2 + Math.sin(t * 5 + p) * 10
          v.armR2 = r.armR2 + Math.sin(t * 5 + p + 1.4) * 10
          break
        case 'look':
          v.headY = r.headY + Math.sin(t * 0.9 + p) * 48
          break
        case 'pull':
          v.armR0 = r.armR0 + Math.sin(t * 7 + p) * 8
          v.bow = r.bow + Math.max(0, Math.sin(t * 7 + p)) * 8
          break
        case 'sigh':
          v.bow = r.bow + Math.sin(t * 0.6 + p) * 3
          v.headY = r.headY + Math.sin(t * 0.25 + p) * 10
          break
        case 'doze':
          v.headX = r.headX + (Math.sin(t * 0.5 + p) > 0.85 ? -18 : 0) + Math.sin(t * 0.3) * 3
          break
        case 'press':
          v.bow = r.bow + Math.sin(t * 1.4 + p) * 2
          break
        case 'bang': {
          const q = Math.max(0, Math.sin(t * 9 + p))
          v.armR0 = r.armR0 + q * 18
          v.armR2 = r.armR2 - q * 30
          v.armL2 = r.armL2 - Math.max(0, Math.sin(t * 9 + p + Math.PI)) * 22
          break
        }
        case 'hop':
          // «подскакивала за дверью, как чижик в клетке»
          l.d.root.position.y = l.spot!.y + Math.max(0, Math.sin(t * 7 + p)) * 0.12
          v.armL1 = r.armL1 + Math.sin(t * 14) * 10
          v.armR1 = r.armR1 + Math.sin(t * 14) * 10
          break
        case 'sob':
          v.bow = r.bow + Math.sin(t * 6 + p) * 3
          v.headX = r.headX + Math.sin(t * 6 + p) * 4
          break
        case 'boil':
          v.lean = r.lean + Math.sin(t * 22 + p) * 1.5
          v.bow = r.bow + Math.sin(t * 17 + p) * 1.5
          break
        case 'shout':
          v.armL0 = r.armL0 + Math.sin(t * 5 + p) * 8
          v.armR0 = r.armR0 + Math.sin(t * 5 + p + 1) * 8
          break
        case 'dust':
          v.armR2 = r.armR2 + Math.sin(t * 9 + p) * 18
          break
        case 'scratch':
          v.armR2 = r.armR2 + Math.sin(t * 8 + p) * 16
          v.headY = r.headY + Math.sin(t * 1.4 + p) * 40
          break
        case 'sing': {
          // защелкал пальцами и, ритмично покачиваясь, тихо пропел
          const beat = Math.sin(t * 6.2 + p)
          v.lean = r.lean + beat * 7
          v.headZ = r.headZ + beat * 9
          v.armL2 = r.armL2 + Math.max(0, beat) * 20
          v.armR2 = r.armR2 + Math.max(0, -beat) * 20
          break
        }
        case 'wave':
          v.armR1 = r.armR1 + Math.sin(t * 6 + p) * 16
          break
        case 'grumble':
          v.headY = r.headY + Math.sin(t * 1.8 + p) * 14
          v.armL0 = r.armL0 + Math.sin(t * 1.2 + p) * 6
          break
        case 'yawn':
          v.headX = r.headX - Math.max(0, Math.sin(t * 0.8 + p)) * 14
          break
        case 'wag':
          v.armR1 = r.armR1 + Math.sin(t * 8 + p) * 14
          v.headX = r.headX + Math.sin(t * 4 + p) * 4
          break
        case 'type': {
          v.armL2 = r.armL2 + Math.sin(t * 17 + p) * 7
          v.armR2 = r.armR2 + Math.sin(t * 15.3 + p * 2) * 7
          break
        }
        case 'write':
          v.armR2 = r.armR2 + Math.sin(t * 6 + p) * 6
          break
        case 'startle':
          v.lean = r.lean + Math.sin(t * 11 + p) * 2
          v.headX = r.headX + Math.sin(t * 9 + p) * 5
          break
        case 'think':
          v.headY = r.headY + Math.sin(t * 0.3 + p) * 12
          break
        case 'declaim': {
          // «певуче сказал»: рука плывёт в такт ямбу, голова закинута
          const b = Math.sin(t * 2.6 + p)
          v.armR0 = r.armR0 + b * 12
          v.armR1 = r.armR1 + Math.sin(t * 1.3 + p) * 8
          v.headX = r.headX + Math.sin(t * 2.6 + p + 0.8) * 4
          v.lean = r.lean + b * 2
          break
        }
        case 'fingers':
          // «пошевелил пальцами»
          v.armR3 = (r.armR3 ?? 0) + Math.sin(t * 9 + p) * 26
          v.armR2 = r.armR2 + Math.sin(t * 4.5 + p) * 8
          break
        case 'tap':
          v.armR2 = r.armR2 + (Math.sin(t * 13 + p) > 0.2 ? 9 : 0)
          break
        case 'eat': {
          const q = Math.max(0, Math.sin(t * 2.0 + p))
          v.armR0 = r.armR0 + q * 22
          v.armR2 = r.armR2 + q * 40
          v.headX = r.headX - q * 8
          break
        }
        case 'nod':
          v.headX = r.headX + Math.max(0, Math.sin(t * 2.2 + p)) * 12
          break
        case 'wander': {
          const pts = l.spot?.wander
          if (pts && !l.busy) {
            l.busy = true
            const my = l.seq
            const q = pts[l.wanderI++ % pts.length]
            void l.d
              .walkTo(q[0], q[1], 0.75)
              .then(() => l.d.wait(0.9))
              .then(() => {
                if (l.seq === my) l.busy = false
              })
          }
          break
        }
      }
    }
    // пар над закипающей вдовой
    const boiling = gritsa.act === 'boil' && gritsa.d.root.visible
    steam.forEach((s) => {
      s.visible = boiling
      if (!boiling) return
      const q = (t * 0.6 + (s.userData.seed as number)) % 1
      const hp = gritsa.d.root.position
      s.position.set(hp.x - 0.05 + Math.sin(t * 2 + q * 9) * 0.08, hp.y + 1.75 + q * 0.9, hp.z + Math.cos(t * 1.7 + q * 7) * 0.08)
      s.scale.setScalar(0.12 + q * 0.4)
      s.material.opacity = 0.55 * Math.sin(q * Math.PI)
    })
    // урны катятся по следам вдовы
    if (urnOn) {
      if (urnT0 === -1) urnT0 = t
      const tt = t - (urnT0 < -50 ? t - 30 : urnT0)
      urns.forEach((u, i) => {
        const q = tt - i * 0.55
        if (q <= 0) return u.reset()
        const tip = Math.min(1, q / 0.35)
        const roll = Math.max(0, q - 0.35)
        const dist = Math.min(3.2 + i * 0.6, roll * (2.2 - Math.min(2.0, roll * 0.5)))
        u.set(tip, dist, roll)
      })
    } else urns.forEach((u) => u.reset())
    // вихри в углах
    vihr.forEach((v) => {
      v.visible = vihrOn
      if (!vihrOn) return
      const sd = v.userData.seed as number
      const q = (t * 0.35 + sd) % 1
      const a = t * 3.2 + sd * 20
      const r = 0.25 + q * 0.6
      const [cx, cz] = v.userData.c as P2
      v.position.set(cx + Math.cos(a) * r, Y2 + 0.1 + q * 2.2, cz + Math.sin(a) * r * 0.6)
      v.rotation.set(a * 1.3, a, a * 0.7)
    })
    // форточки хлопают
    for (const ft of forts) ft.rotation.y = fortOn ? -Math.abs(Math.sin(t * 2.6 + ft.userData.seed)) * 1.1 : 0
    // стеклянные двери: открываются плавно; дрожат
    const ease = Math.min(1, dt * 2.5)
    for (const [d, o] of [
      [S.door1, doorOpen.d1],
      [S.door2, doorOpen.d2],
    ] as [Door2, number][]) {
      d.leaves[0].rotation.y += (-1.25 * o - d.leaves[0].rotation.y) * ease
      d.leaves[1].rotation.y += (1.25 * o - d.leaves[1].rotation.y) * ease
    }
    if (doorShake > 0) {
      S.door1.leaves[0].rotation.y += Math.sin(t * 70) * 0.03 * doorShake
      S.door1.leaves[1].rotation.y -= Math.sin(t * 70) * 0.03 * doorShake
      S.door1.g.position.x = XS1 + TP / 2 + Math.sin(t * 90) * 0.006 * doorShake
    }
    wc.pivot.rotation.y += (wcTarget - wc.pivot.rotation.y) * Math.min(1, dt * 5)
    // птица летит рядом с Нурми
    const nurmi = byId.get('pace4')!
    bird.visible = nurmi.d.root.visible
    if (bird.visible) {
      const np = nurmi.d.root.position
      bird.position.set(np.x + 0.9 + Math.sin(t * 3) * 0.2, Y3 + 2.4 + Math.sin(t * 5) * 0.15, np.z - 0.1)
      ;(bird.children[1] as THREE.Mesh).rotation.z = Math.sin(t * 40) * 0.8
      ;(bird.children[2] as THREE.Mesh).rotation.z = -Math.sin(t * 40) * 0.8
    }
    // толпы
    for (const c of V.crowds) if (c.g.visible && c.g.parent?.visible) crowdPose(c, t)
    // листопад
    V.leaves.forEach((lf) => {
      lf.visible = leavesOn
      if (!leavesOn) return
      const sd = lf.userData.seed as number
      const q = (t * 0.12 + sd) % 1
      lf.position.set(25.4 + Math.sin(sd * 7) * 1.4 + Math.sin(t * 1.3 + sd * 5) * 0.4, YG + 6.0 - q * 6.0, ZV + 1.4 + Math.cos(sd * 3) * 1.2)
      lf.rotation.set(t * 2 + sd, t * 1.3 + sd * 2, t * 0.8)
    })
  })
  return { live, fills: fillLights }
}

/** Урны в коридоре ll: стоят, по флагу urny — опрокидываются и катятся «с кастрюльным шумом». */
function makeUrns(k: Kit): { reset(): void; set(tip: number, dist: number, roll: number): void }[] {
  const O = officeMats(k)
  const spots: P2[] = [
    [-10.66, -21.4],
    [-12.34, -18.9],
    [-10.66, -16.3],
  ]
  return spots.map(([x, z], i) => {
    const pivot = k.group(x, fy(2), z)
    const inner = k.group(0, 0, 0, { parent: pivot })
    urnTpl(O)(inner, k)
    const side = x > LLX ? -1 : 1
    return {
      reset() {
        pivot.position.set(x, fy(2), z)
        pivot.rotation.set(0, 0, 0)
        inner.rotation.set(0, 0, 0)
        inner.position.set(0, 0, 0)
      },
      set(tip: number, dist: number, roll: number) {
        // опрокинуться к середине коридора, потом катиться к срезу (по следам вдовы)
        pivot.rotation.set(0, 0, side * tip * (Math.PI / 2) * -1)
        pivot.position.set(x + side * tip * 0.18, fy(2) + tip * 0.16, z + dist)
        inner.rotation.y = roll * 6 + i
      },
    }
  })
}

/** Бумажки и пыль, что кружат в углах коридоров. */
function makeVihr(k: Kit): THREE.Object3D[] {
  const out: THREE.Object3D[] = []
  const paper = new THREE.MeshStandardMaterial({ color: '#e8e2d0', roughness: 0.9, side: THREE.DoubleSide })
  const corners: P2[] = [
    [LLX + 0.6, 0.0],
    [J1X - 0.7, -0.1],
  ]
  for (let i = 0; i < 14; i++) {
    const c = corners[i % 2]
    const o: THREE.Object3D = i % 3 === 2 ? k.puff('#d8d0bc', 0.35, 0, 0, 0, 0.35) : new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.21), paper)
    o.userData.seed = i * 0.137
    o.userData.c = c
    o.visible = false
    k.root.add(o)
    out.push(o)
  }
  return out
}

/** Воробей — «соперничать в быстроте с птицей». */
function makeBird(k: Kit): THREE.Group {
  const b = new THREE.Group()
  const m = k.mat('#2e2620', { rough: 0.9 })
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), m)
  body.scale.set(1.3, 0.7, 0.8)
  b.add(body)
  for (const s of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.14), new THREE.MeshStandardMaterial({ color: '#2e2620', roughness: 0.9, side: THREE.DoubleSide }))
    wing.position.set(0, 0.02, s * 0.08)
    wing.rotation.x = Math.PI / 2
    b.add(wing)
  }
  b.visible = false
  k.root.add(b)
  return b
}

const forts: THREE.Group[] = []

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «Занятия в Доме народов уже кончились»: сумерки, лампы ещё не зажжены
  evening: {
    sky: ['#2e3a54', '#6a6e7c', '#c09878'],
    sun: { dir: [-0.62, 0.2, -0.76], color: '#ffae6a', power: 1.2 },
    hemi: { sky: '#a8a4a0', ground: '#4a4036', power: 0.85 },
    fog: { color: '#7a7670', density: 0.006 },
    exposure: 1.32,
    sat: 0.42,
    ink: '#1a140e',
    paper: '#eedcbc',
    vignette: 0.5,
  },
  // «В коридорах зажглись несветлые лампы»
  night: {
    sky: ['#06080e', '#0e1420', '#1c2434'],
    sun: { dir: [0.25, 0.6, -0.76], color: '#7a8cb0', power: 0.3 },
    hemi: { sky: '#3a4458', ground: '#1e1a16', power: 0.42 },
    fog: { color: '#14120f', density: 0.014 },
    exposure: 1.55,
    sat: 0.4,
    stars: 0.4,
    lit: true,
    ink: '#0c0a08',
    paper: '#ecdcc0',
    vignette: 0.62,
  },
  // «Пепельное утро проникало сквозь окна лестничной клетки»; в коридоре — желтые плафоны
  dawn: {
    sky: ['#56606e', '#959aa2', '#c6c2ba'],
    sun: { dir: [0.45, 0.2, -0.87], color: '#c8ccd4', power: 0.8 },
    hemi: { sky: '#b0b4b8', ground: '#4a4640', power: 0.7 },
    fog: { color: '#a0a2a0', density: 0.008 },
    exposure: 1.38,
    sat: 0.36,
    lit: true,
    ink: '#14120f',
    paper: '#ece2cc',
    vignette: 0.52,
  },
  // «блистающие физкультурные сады»: низкое солнце после ночного дождя
  morning: {
    sky: ['#9cb4c4', '#d4dad6', '#f2e8d0'],
    sun: { dir: [0.74, 0.3, -0.6], color: '#ffe2b0', power: 3.3 },
    hemi: { sky: '#e0dccc', ground: '#5e5244', power: 1.0 },
    fog: { color: '#dcd8c8', density: 0.004 },
    exposure: 1.2,
    sat: 0.46,
    clouds: { color: '#fffaf2', opacity: 0.3 },
    ink: '#1e160e',
    paper: '#f0e2c4',
    vignette: 0.42,
  },
  // день улицы отступления (и утро главы XXIX)
  day: {
    sky: ['#a9bcc6', '#d6d8cc', '#efe6cc'],
    sun: { dir: [0.35, 0.72, -0.6], color: '#ffe8bc', power: 3.6 },
    hemi: { sky: '#ece2c8', ground: '#6a5640', power: 1.1 },
    fog: { color: '#e2d8c0', density: 0.0035 },
    exposure: 1.2,
    sat: 0.46,
    clouds: { color: '#fffaf0', opacity: 0.35 },
    ink: '#22160c',
    paper: '#f2e2c0',
    vignette: 0.42,
  },
}

// ───────────── виды ─────────────

const V180 = (x: number, y: number, z: number, w: number, h: number, pitch = 4): View3D => ({ at: [x, y, z], w, h, yaw: 180, pitch })

const views: Record<string, View3D> = {
  wide: { at: [1.5, 10.2, 0.0], w: 28, h: 24, pitch: 3 },
  etazhi: { at: [-4.6, 10.6, 0.3], w: 15.5, h: 18.5, pitch: 3 },
  lestnica: { at: [-0.2, 10.4, 0.2], w: 9.4, h: 22, pitch: 3 },
  prolety: { at: [-0.3, fy(3) + 3.0, 0.4], w: 7.4, h: 8.0, pitch: 3 },
  lest2: { at: [1.6, Y2 + 1.3, 0.3], w: 4.6, h: 3.4, pitch: 3 },
  lest: { at: [0.4, 2.3, 0.4], w: 7.8, h: 6.4, pitch: 3 },
  dver1: { at: [3.35, 1.3, 0.55], w: 2.7, h: 2.8, yaw: -36, pitch: 3 },
  dver2: { at: [3.35, Y2 + 1.3, 0.55], w: 2.7, h: 2.8, yaw: -36, pitch: 3 },
  dver: { at: [3.35, 1.3, 0.55], w: 2.7, h: 2.8, yaw: -36, pitch: 3 },
  okno: { at: [2.6, 1.9, ZSB + 0.2], w: 2.4, h: 3.0, pitch: 2 },
  svet: { at: [2.3, 1.05, 0.55], w: 3.4, h: 2.6, yaw: -26, pitch: 6 },
  vypustil: { at: [4.45, 1.1, 0.55], w: 3.4, h: 2.6, yaw: 8, pitch: 4 },
  steklo: { at: [3.4, 1.5, 0.45], w: 1.25, h: 1.1, yaw: -58, pitch: 2 },
  glass_w: GLASS_W,
  glass_o: GLASS_O,
  bashmaki: { at: [4.35, 0.22, 0.55], w: 1.1, h: 0.85, pitch: 16 },
  koridor1: { at: [9.4, 1.9, 0.4], w: 8.2, h: 7.4, pitch: 3 },
  konec: { at: [12.0, 1.35, 0.5], w: 4.6, h: 3.1, pitch: 3 },
  povorot: { at: [6.4, 1.25, 0.1], w: 4.6, h: 3.1, pitch: 3 },
  podokonnik: { at: [13.6, 1.35, 0.65], w: 2.6, h: 3.0, yaw: -42, pitch: 3 },
  pryzhok: { at: [15.4, 0.1, 0.6], w: 6.0, h: 4.4, yaw: 32, pitch: 4 },
  sad: { at: [21.5, 1.0, -4.0], w: 14, h: 7.8, yaw: 6, pitch: 5 },
  koridor2: { at: [-9.4, Y2 + 1.9, 0.4], w: 8.4, h: 7.6, pitch: 3 },
  ugol: { at: [-6.3, Y2 + 1.2, 0.1], w: 4.4, h: 3.0, pitch: 4 },
  yubka: { at: [-6.0, Y2 + 0.55, 0.05], w: 1.5, h: 1.3, pitch: 6 },
  ubornaya: { at: [WC_X, Y2 + 1.35, ZR], w: 2.6, h: 2.9, pitch: 2 },
  persty: { at: [-6.3, Y2 + 1.5, ZR], w: 2.6, h: 1.9, pitch: 2 },
  vihr: { at: [-11.3, Y2 + 1.25, -0.2], w: 4.6, h: 3.2, pitch: 4 },
  ll: { at: [LLX, Y2 + 1.55, -10.0], w: 3.4, h: 3.4, pitch: 2 },
  vstrecha: { at: [LLX, Y2 + 1.3, -7.2], w: 3.6, h: 3.0, pitch: 5 },
  dal: { at: [LLX, Y2 + 1.75, -17.0], w: 3.2, h: 3.5, pitch: 1 },
  beg: { at: [LLX, Y2 + 1.3, -17.5], w: 3.0, h: 3.0, pitch: 2 },
  urny: { at: [LLX, Y2 + 0.95, -20.6], w: 2.8, h: 2.4, yaw: 180, pitch: 6 },
  fortochka: { at: [LLX, Y2 + 2.5, -24.5], w: 2.4, h: 2.2, pitch: 1 },
  lampy: { at: [LLX, Y2 + 2.9, -12.0], w: 2.8, h: 1.9, pitch: -8 },
  mashinka: { at: [TYPIST_X + 0.1, Y2 + 1.0, -2.3], w: 2.2, h: 2.0, pitch: 13 },
  koridor2r: { at: [9.0, Y2 + 1.9, 0.4], w: 8.6, h: 7.8, pitch: 3 },
  nadpisi: { at: [7.8, Y2 + 1.75, 0.2], w: 7.6, h: 6.9, pitch: 3 },
  nadpis1: { at: [4.58, Y2 + 1.5, ZR], w: 1.5, h: 1.3, pitch: 2 },
  nadpis2: { at: [6.48, Y2 + 1.5, ZR], w: 1.5, h: 1.3, pitch: 2 },
  nadpis3: { at: [11.0, Y2 + 1.5, ZR], w: 1.5, h: 1.3, pitch: 2 },
  pace: { at: [8.8, Y3 + 1.9, 0.5], w: 10.4, h: 9.4, pitch: 3 },
  koridor3: { at: [-9.0, Y3 + 1.9, 0.4], w: 8.6, h: 7.8, pitch: 3 },
  koridor4: { at: [0, fy(4) + 1.55, 0.4], w: 29, h: 5.0, pitch: 3 },
  kancelyariya: { at: [-9.0, 1.9, -1.6], w: 9.4, h: 8.4, pitch: 4 },
  barrier: { at: [-9.0, 1.15, -1.2], w: 7.6, h: 3.2, pitch: 6 },
  barer: { at: [-9.0, 0.95, -1.4], w: 3.4, h: 2.2, pitch: 8 },
  // гл. XXIX — пятый этаж с раскрытыми редакциями (флаг zhurnaly)
  etazh5: { at: [-4.6, Y5 + 1.8, -1.0], w: 20.5, h: 8.0, pitch: 3 },
  zhurnaly: { at: [-9.1, Y5 + 0.95, -1.4], w: 9.9, h: 5.0, pitch: 4 },
  zhurnaly2: { at: [9.3, Y5 + 0.95, -1.4], w: 10.3, h: 5.0, pitch: 4 },
  gerasim: { at: [rmid('ger'), Y5 + 1.55, -2.1], w: 3.3, h: 3.15, pitch: 5 },
  vestnik: { at: [rmid('gig'), Y5 + 1.55, -2.1], w: 3.3, h: 3.15, pitch: 5 },
  budni: { at: [rmid('mor'), Y5 + 1.55, -2.1], w: 3.6, h: 3.2, pitch: 5 },
  stolovaya: { at: [rmid('stol'), Y5 + 1.4, -2.0], w: 3.7, h: 3.1, pitch: 6 },
  bulka: { at: [rmid('bul') - 0.2, Y5 + 1.25, -2.55], w: 3.0, h: 2.4, pitch: 6 },
  kontorka: { at: [KONTORKA.x + 0.1, Y5 + 1.05, KONTORKA.z - 0.1], w: 1.7, h: 1.4, pitch: 14 },
  turgenev: { at: [TURGENEV[0], TURGENEV[1] + 0.02, RZB + 0.1], w: 1.25, h: 1.8, pitch: 1 },
  bryuki: { at: [-8.75, Y5 + 0.55, -2.05], w: 1.1, h: 1.05, pitch: 7 },
  r5: { at: [9.3, Y5 + 1.45, -7.0], w: 3.0, h: 3.3, pitch: 2 },
  flejta: { at: [9.0, Y5 + 1.35, -2.4], w: 2.7, h: 2.5, pitch: 3 },
  les: { at: [9.1, Y5 + 1.35, -5.1], w: 2.7, h: 2.5, pitch: 3 },
  spusk: { at: [0.4, fy(4) + 1.4, 0.4], w: 7.0, h: 6.4, pitch: 3 },
  most: { at: [JOURNALS.most, Y5 + 1.5, ZR], w: 2.4, h: 2.9, pitch: 2 },
  cherdak: { at: [-2.4, Y5 + 2.9, 0.2], w: 4.4, h: 4.2, pitch: 3 },
  // отступление: улица напротив (смотрим от Дома народов)
  podezd: V180(-18.4, YG + 2.6, ZV + 0.3, 9.6, 7.0),
  verevka: V180(-15.4, YG + 1.15, ZV - 0.2, 4.2, 2.9, 5),
  circus: V180(-6.1, YG + 3.3, ZV, 11.8, 9.0),
  korol: V180(-10.0, YG + 3.45, ZV, 2.8, 1.8, 2),
  osl: V180(-2.2, YG + 3.45, ZV, 2.8, 1.8, 2),
  theatre: V180(6.0, YG + 2.6, ZV + 3.0, 10.8, 7.2),
  kapeld: V180(5.6, YG + 1.3, ZV + 4.0, 6.4, 3.4, 6),
  stadium: V180(18.0, YG + 2.9, ZV, 11.8, 8.0),
  kalitka: V180(22.6, YG + 1.2, ZV - 1.2, 4.6, 3.2, 5),
  rogatka: V180(24.8, YG + 1.2, ZV - 1.8, 6.6, 4.4, 6),
  skver: V180(29.2, YG + 1.6, ZV + 1.4, 8.6, 5.4),
  skameiki: V180(29.1, YG + 0.6, ZV + 0.4, 3.8, 2.4, 9),
  // говорящие (пересчитываются по флагам)
  lyapis: { at: [-12.45, Y5 + 1.15, -1.1], w: 2.6, h: 1.9, pitch: 4 },
  gigro: { at: [-9.25, Y5 + 1.2, -2.75], w: 2.8, h: 2.2, pitch: 6 },
  morzist: { at: [-6.25, Y5 + 1.2, -2.45], w: 3.2, h: 2.4, pitch: 6 },
  napernikov: { at: [-12.6, Y5 + 1.3, -2.45], w: 3.0, h: 2.4, pitch: 5 },
  konkurent: { at: [-12.6, Y5 + 1.3, -2.45], w: 3.0, h: 2.4, pitch: 5 },
  gritsa: { at: [-10.2, Y2 + 1.15, 0.9], w: 2.6, h: 1.9, pitch: 4 },
  persick: { at: [-9.0, Y2 + 1.15, 0.8], w: 2.6, h: 1.9, pitch: 4 },
  ostap: { at: [-10.9, Y2 + 1.2, -9.2], w: 2.6, h: 1.9, pitch: 4 },
}

export const domnarodov3d: Scene3D = {
  id: 'domnarodov',
  title: 'Коридоры Дома народов',
  fov: 30,
  shadow: { center: [4, 6, 6], size: 40 },
  cast: [GRITSA, PERSICK, OSTAP_DANDY, STOROZH, TYPIST, POMSCHET, BARYSHNYA, KURIER, BRONEPOD, ZHILEC, KAPELD, POSETITEL, SOTRUDNIK, PROHOZHIY, GRAZHDANIN, LYAPIS, NAPERNIKOV, KONKURENT, GIGRO, MORZIST, FLEJTA, LES, LES2, BULKA],
  defaultTime: 'evening',
  times,
  liveViews: true,
  build(k) {
    forts.length = 0
    const M = mats(k)
    const O = officeMats(k)
    const A: Acc = { doors: [], lamps: [], urns: [], plates: [], fingers: [], nadpis: [] }
    shell(k, M)
    const S = k.group()
    // 1-й этаж: канцелярия слева, коридор справа
    hall(k, M, O, A)
    wing(k, M, A, { floor: 1, x0: WR.x0, x1: WR.x1, mouths: [BR.r1], special: [], plates: [5, 6, 11, 8, 10], ends: ['part', 'side'], urns: [11.23], fingers: [{ x: 9.33, left: true }] }, S)
    // 2-й этаж
    wing(
      k,
      M,
      A,
      {
        floor: 2,
        x0: WL.x0,
        x1: WL.x1,
        mouths: [BR.ll, BR.j1],
        special: [WC_X],
        plates: [0, 1, 3],
        ends: ['glass', 'part'],
        urns: [-13.3, -9.95],
        fingers: [
          { x: -5.93, left: true },
          { x: -10.07, left: true },
          { x: -13.45, left: false },
        ],
      },
      S,
    )
    wing(
      k,
      M,
      A,
      {
        floor: 2,
        x0: WR.x0,
        x1: WR.x1,
        mouths: [],
        special: [TYPIST_X],
        plates: [13, 2, 4, 3, 1],
        ends: ['part', 'side'],
        urns: [7.9],
        fingers: [{ x: 10.0, left: true }],
        nadpis: [
          { x: 4.58, slot: 26, kind: 'pryam' },
          { x: 6.48, slot: 27, kind: 'pryam' },
          { x: 11.0, slot: 28, kind: 'pryam' },
          { x: 4.58, slot: 29, kind: 'kosv' },
          { x: 6.48, slot: 30, kind: 'kosv' },
          { x: 11.0, slot: 31, kind: 'kosv' },
        ],
        doors: [4.58, 6.48, 11.0, 12.9],
      },
      S,
    )
    // 3-й — 5-й этажи
    wing(k, M, A, { floor: 3, x0: WL.x0, x1: WL.x1, mouths: [BR.l3], special: [], plates: [7, 9, 0], ends: ['side', 'part'], fingers: [{ x: -12.05, left: false }] }, S)
    wing(k, M, A, { floor: 3, x0: WR.x0, x1: WR.x1, mouths: [], special: [], plates: [22, 2, 1, 21, 3], ends: ['part', 'side'], urns: [9.5] }, S)
    wing(k, M, A, { floor: 4, x0: WL.x0, x1: WL.x1, mouths: [], special: [], plates: [3, 1, 0, 7], ends: ['side', 'part'] }, S)
    wing(k, M, A, { floor: 4, x0: WR.x0, x1: WR.x1, mouths: [BR.r4], special: [], plates: [9, 2, 6], ends: ['part', 'side'] }, S)
    // 5-й этаж: пол, потолок, торцы, лампы — всегда; задняя стена с дверями редакций (гл. XXVIII) —
    // кроме главы XXIX, где на её месте раскрыты сами редакции (флаг zhurnaly)
    const W5 = k.group()
    const A5: Acc = { doors: [], lamps: [], urns: [], plates: [], fingers: [], nadpis: [] }
    const f5L: WingCfg = { floor: 5, x0: WL.x0, x1: WL.x1, mouths: [], special: [], plates: [14, 15, 16, 4], ends: ['side', 'part'], doors: [JOURNALS.gerasim, JOURNALS.gigro, JOURNALS.morzist, -5.0] }
    const f5R: WingCfg = { floor: 5, x0: WR.x0, x1: WR.x1, mouths: [BR.r5], special: [], plates: [17, 18, 19, 20], ends: ['part', 'side'], doors: [JOURNALS.flejta, JOURNALS.les, JOURNALS.bulka, JOURNALS.most] }
    for (const c of [f5L, f5R]) {
      wing(k, M, A, { ...c, part: 'rest' }, S)
      wing(k, M, A5, { ...c, part: 'back' }, W5)
    }
    k.bake(W5)
    stamp(k, 'dn-door', doorTpl(M), A5.doors, W5)
    {
      const P5 = k.group(0, 0, 0, { parent: W5 })
      for (const p of A5.plates) {
        const m = new THREE.Mesh(plateGeo(p.w ?? 0.8, p.h ?? 0.1, p.slot), M.plates)
        m.position.set(p.x, p.y, p.z)
        m.rotation.y = p.ry * D2R
        P5.add(m)
      }
      k.bake(P5)
    }
    k.when((f) => f.zhurnaly !== '1', W5)
    const RD = redakcii(k, M, O)
    // свет пятого этажа, когда редакции раскрыты: софиты перед ними
    const l5 = [-9.2, 9.3].map((x) => {
      const l = new THREE.PointLight(new THREE.Color('#fff1dc'), 0, 15, 1.2)
      l.position.set(x, Y5 + 2.5, 4.2)
      k.root.add(l)
      return l
    })
    let on5 = false
    for (const b of Object.values(BR)) {
      const ft = branch(k, M, A, b, S)
      if (ft) {
        ft.userData.seed = forts.length * 1.7
        forts.push(ft)
      }
    }
    // окна в торцах коридоров (на 2-м этаже слева — стеклянная дверь в крыло «Станка»)
    for (const n of [1, 3, 4, 5]) {
      const ft = endWindow(k, M, XBL + T / 2, fy(n) + END_WIN.y0, END_WIN.z, 1)
      if (n === 3) {
        ft.userData.seed = forts.length * 1.7
        forts.push(ft)
      }
    }
    for (const n of [1, 2, 3, 4, 5]) {
      const ft = endWindow(k, M, XBR - T / 2, fy(n) + END_WIN.y0, END_WIN.z, -1)
      if (n === 2) {
        ft.userData.seed = forts.length * 1.7
        forts.push(ft)
      }
    }
    // стеклянная дверь 2-го этажа в торце — распахнута в тёмный переход
    {
      const g = k.group(XBL + T / 2, fy(2), 0.7, { parent: S })
      for (const s of [-1, 1]) {
        const lf = k.group(0, 0, s * 0.7, { parent: g, ry: s * 70 })
        k.box(0.05, 2.58, 0.68, M.oak, 0, 0, -s * 0.34, { parent: lf })
      }
      k.plane(1.4, 2.6, M.dark, -T / 2 - 0.02, 1.3, 0, { parent: g, ry: 90 })
      A.plates.push({ slot: 24, x: XL + 0.04, y: fy(2) + 2.95, z: 0.7, ry: 90, w: 1.1, h: 0.12 })
    }
    k.bake(S)
    const wcLeaf = wcRoom(k, M, A)
    const TR = typistRoom(k, M, O, A)
    const ST = stairwell(k, M, A)
    // таблички «К лестнице» у стеклянных дверей
    for (const n of [1, 2]) A.plates.push({ slot: 25, x: XS1 + TP + 0.012, y: fy(n) + 2.9, z: 0.6, ry: 90, w: 0.8, h: 0.1 })
    // копии: двери, лампы, урны
    stamp(k, 'dn-door', doorTpl(M), A.doors, k.root)
    stamp(k, 'dn-lamp', lampTpl(M), A.lamps, k.root, { cast: false })
    stamp(k, 'dn-urn', urnTpl(O), A.urns, k.root)
    // таблички и персты — одним куском
    const P = k.group()
    for (const p of A.plates) {
      const m = new THREE.Mesh(plateGeo(p.w ?? 0.8, p.h ?? 0.1, p.slot), M.plates)
      m.position.set(p.x, p.y, p.z)
      m.rotation.y = p.ry * D2R
      P.add(m)
    }
    for (const f of A.fingers) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.19), f.left ? M.fingerL : M.fingerR)
      m.position.set(f.x, f.y, f.z)
      m.rotation.y = f.ry * D2R
      P.add(m)
    }
    // персты в коридоре ll — на обеих стенах, наперебой
    for (let i = 0; i < 6; i++) {
      const left = i % 2 === 0
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.19), i % 3 === 0 ? M.fingerL : M.fingerR)
      m.position.set(left ? BR.ll.x0 + 0.005 : BR.ll.x1 - 0.005, Y2 + 1.55 + (i % 2) * 0.12, -2.6 - i * 3.0)
      m.rotation.y = (left ? 90 : -90) * D2R
      P.add(m)
    }
    k.root.add(P)
    k.bake(P)
    // заградительные надписи — по флагу
    const NP = { pryam: k.group(), kosv: k.group() }
    for (const n of A.nadpis) {
      const m = new THREE.Mesh(plateGeo(0.7, 0.3, n.slot), M.plates)
      m.position.set(n.x, n.y, n.z)
      m.rotation.y = n.ry * D2R
      NP[n.kind].add(m)
    }
    k.when((f) => f.nadpis === 'pryam', NP.pryam)
    k.when((f) => f.nadpis === 'kosv', NP.kosv)
    garden(k, M)
    street(k, M)
    const V = vignettes(k, M, O)
    const P2 = people(k, ST, wcLeaf, V, views)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(domnarodov3d.hotspots)) k.ball(0.03, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    // заливающий свет спереди (как софиты над кукольным домиком)
    const fills = [
      new THREE.PointLight(new THREE.Color('#fff1dc'), 40, 28, 1.2),
      new THREE.PointLight(new THREE.Color('#fff1dc'), 40, 28, 1.2),
      new THREE.PointLight(new THREE.Color('#fff1dc'), 40, 34, 1.2),
    ]
    fills[0].position.set(-8, 3.8, 8.5)
    fills[1].position.set(8, 3.8, 8.5)
    fills[2].position.set(0, 14.5, 10.5)
    for (const l of fills) k.root.add(l)
    P2.fills.push(...fills)
    k.timed.push((time, lit) => {
      const p = time === 'night' ? 9 : time === 'dawn' ? 14 : time === 'evening' ? 26 : time === 'morning' ? 34 : 40
      for (const l of fills) {
        l.color.set(lit ? (time === 'dawn' ? '#d8dce4' : '#ffcf96') : time === 'evening' ? '#ffe2c4' : '#fff1dc')
        l.intensity = p
      }
      M.globe.emissiveIntensity = lit ? 1.0 : 0
      TR.bulb.emissiveIntensity = time === 'evening' || lit ? 1.4 : 0
      RD.bulbs.emissiveIntensity = lit ? 1.3 : 0
      for (const l of l5) l.intensity = on5 ? (lit ? 8 : 18) : 0
    })
    k.flagHooks.push((f) => {
      on5 = f.zhurnaly === '1'
      for (const l of l5) l.intensity = on5 ? 18 : 0
    })
  },
  views,
  hotspots: {
    yubka: [-6.0, Y2 + 0.45, 0.05],
    persty: [-5.93, Y2 + 1.62, ZR + 0.02],
    urny: [-10.66, Y2 + 0.5, -16.3],
    lampy: [LLX, Y2 + 3.1, -11.6],
    ubornaya: [WC_X, Y2 + 2.42, ZR + 0.02],
    mashinka: [TYPIST_X, Y2 + 0.9, -2.6],
    dver: [XS1 + TP / 2, 1.5, 0.6],
    steklo: [XS1 - 0.03, 1.52, 0.42],
    bashmaki: [4.3, 0.1, 0.55],
    podokonnik: [13.85, 0.95, ZW],
    nadpisi: [6.48, Y2 + 1.6, ZR + 0.06],
    okno: [2.6, 2.0, ZSB],
    osl: [-2.2, YG + 3.45, ZV - 0.02],
    korol: [-10.0, YG + 3.45, ZV - 0.02],
    kalitka: [23.4, YG + 1.0, ZV - 0.2],
    barer: [-9.0, 1.05, BARRIER_Z],
    rogatka: [24.6, YG + 0.95, ZV - 2.25],
    skameiki: [28.9, YG + 0.6, ZV - 0.1],
    verevka: [-15.2, YG + 1.32, ZV + 0.15],
    turgenev: [TURGENEV[0], TURGENEV[1] + 0.1, RZB + 0.1],
    bryuki: [-8.72, Y5 + 0.45, -1.95],
  },
}
