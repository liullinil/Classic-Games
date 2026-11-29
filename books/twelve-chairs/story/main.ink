// «Двенадцать стульев» — сценарий живой книги.
//
// ПРАВИЛО: всякая строка без тега #g — дословная цитата из романа
// (сверяется с books/twelve-chairs/source при сборке). Своё — только с #g.
//
// Реплики:      @bez: — Почет дорогому гостю!
// Сцена:        # scene: street morning; Подпись      («; -» — без подписи)
// Камера:       # cam: bez        Освещение: # time: evening       Час: # clock: текст
// Состояние:    # set: bez=door, nym=gate     (сброс: # set: bez=)
// Эффект:       # fx: lamp
// Заметка:      # note: вещи/Пенсне     …до ближайшего выбора или # endnote
// Фраза:        # quote: Туды ее в качель!
// Вывеска/стих: текст #sign      строка / строка #verse
// Выборы:       [текст #canon] — как в романе; [#hot:id] — предмет на картинке;
//               [#next] — «дальше»; [#v:pred] — голос героя; [#think] — мысль

VAR pred = 0
VAR delo = 0
VAR dym = 0
// «стяжатель» — голос отца Федора (глава III)
VAR styazh = 0
// «великий комбинатор» — голос Остапа Бендера (с главы V)
VAR komb = 0
// «бонжур» или «гут морген» — с чем проснулся Ипполит Матвеевич
VAR mood = "bonjour"
// какой гроб заказан в первый раз: "pine" — сосновый, "glaze" — пытался заказать глазетовый
VAR coffin = "pine"
// Переменные следующих глав объявляются в их собственных файлах (VAR в ink — общие для всей книги).

INCLUDE ch01.ink
INCLUDE ch02.ink
INCLUDE ch03.ink
INCLUDE ch04.ink
INCLUDE ch05.ink
INCLUDE ch06.ink
INCLUDE ch07.ink
INCLUDE ch08.ink
INCLUDE ch09.ink
INCLUDE ch10.ink
INCLUDE ch11.ink
INCLUDE ch12.ink
INCLUDE ch13.ink
INCLUDE ch14.ink
INCLUDE ch15.ink
INCLUDE ch16.ink
INCLUDE ch17.ink
INCLUDE ch18.ink
INCLUDE ch19.ink
INCLUDE ch20.ink
INCLUDE ch21.ink
INCLUDE ch22.ink
INCLUDE ch23.ink
INCLUDE ch24.ink
INCLUDE ch25.ink
INCLUDE ch26.ink
INCLUDE ch27.ink
INCLUDE ch28.ink
INCLUDE ch29.ink
INCLUDE ch30.ink
INCLUDE ch31.ink
INCLUDE ch32.ink
INCLUDE ch33.ink
INCLUDE ch34.ink
INCLUDE ch35.ink
INCLUDE ch36.ink
INCLUDE ch37.ink
INCLUDE ch38.ink
INCLUDE ch39.ink
INCLUDE ch40.ink

-> ch1
