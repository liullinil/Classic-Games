# Перевод на немецкий — режим «Deutsch»

Для кого: русскоязычный читатель, который учит **немецкий**. В игре он переключает текст на немецкий,
наводит мышь на слово (на телефоне — касается его) и видит перевод **этого слова в этом месте**, разбор формы,
словарную форму и «как запомнить». Кнопка «Абзац по-русски» показывает текст Ильфа и Петрова.

Перевод делаем **сами, с русского**. Изданные немецкие переводы романа (любых лет и издательств) защищены
авторским правом — не вспоминать, не сверяться и не пересказывать их; переводить заново, в том числе заголовки,
крылатые фразы и прозвища. Короткие дословные кальки, которые напрашиваются сами («der große Kombinator»), — можно.

## Файлы

| Файл | Что |
| --- | --- |
| `chNN.txt` | строки главы: `ru:` — строка, как её показывает игра (**не менять**), `de:` — перевод |
| `lex/names.txt` | имена собственные и названия мест — единая передача на всю книгу (заводит главный редактор) |
| `lex/basic.txt` | основные слова: артикли, местоимения, sein / haben / werden, модальные глаголы, предлоги, союзы, частицы, числительные, время суток, дни недели и месяцы, самые частые глаголы, существительные и прилагательные, слова с ſ для пластинки Гамбса — **в главах их уже не записывать** |
| `lex/chNN.txt` | словарь форм, впервые встреченных при переводе главы NN (и новые имена этой главы) |
| `notes/chNN.txt` | «как запомнить» — к словарным формам, впервые появившимся в `lex/chNN.txt` (`notes/names.txt`, `notes/basic.txt` — к именам и основным словам) |
| `book.txt` | имена говорящих (ярлык над репликой), заголовки глав и частей |
| `ui.txt` | надписи книги для интерфейса (заглавие, «три лица», описания глав) — без подсказок |
| `ready.txt` | главы, перевод которых вышел в игру |

Заготовку `chNN.txt` делает `node scripts/i18n.mjs extract chN --lang=de` (перевод, который уже есть, сохраняется).
Если строка главы есть и в `book.txt` (имя говорящего как заголовок записи, заголовок главы) — перевод
должен совпадать с `book.txt` (проверяется).
Над строкой — комментарий: кто говорит, выбор ли это, предмет, вывеска, подпись места или времени.
Сам сценарий главы — `books/twelve-chairs/story/chNN.ink`: в нём видно, где что происходит.

## Как переводить

1. **Язык** — современный литературный немецкий **Германии**, новая орфография по Duden (ß после долгого гласного
   и дифтонга: Straße, heißen, weiß; ss после краткого: dass, muss, Schloss; не австрийские и не швейцарские
   слова и написания: Januar, а не Jänner; Straße, а не Strasse). Не слишком современный: без англицизмов и сленга
   XXI века (никаких okay, cool, Handy), но и без нарочитой старины — так, как написали бы хорошую немецкую прозу
   о 1927 годе. Слова той эпохи, которые есть в Duden, — можно и нужно: Droschke, Kontor, Fräulein, Stenotypistin.
2. **Кавычки и апострофы** — только немецкие типографские: реплики и цитаты в „…“ (открывающая „ U+201E внизу,
   закрывающая “ U+201C вверху), внутри — ‚…‘ (U+201A и U+2018). Апостроф — ’ (U+2019): geht’s, gibt’s, Bruns’.
   Не путать закрывающую ‘ (U+2018) с апострофом ’ (U+2019). «Ёлочки» и прямые кавычки "…" — не ставить.
3. **Тире** — короткое « – » (U+2013) с пробелами, как в немецких книгах: `Wort – Wort`; длинное «—» в немецком
   тексте не ставить. Диапазоны — то же короткое тире без пробелов: `1914–1918`. Многоточие — «…» (U+2026):
   опущены слова — через пробел (`Ich dachte …`), оборвано слово — вплотную (`Verflu…`).
4. **Точно и живо.** Смысл, порядок мыслей, интонация и юмор Ильфа и Петрова — как в подлиннике; не упрощать
   и не пересказывать. Читатель учит язык по этому тексту: немецкий должен быть правильным и естественным,
   без кальки с русского там, где немец сказал бы иначе (порядок слов — немецкий: глагол на втором месте,
   в придаточном — в конце). Длинные русские фразы можно перестроить, но не терять ни одной детали.
5. **Одна строка `ru` — одна строка `de`.** Ничего не объединять и не делить. В вывесках и стихах строк через
   « / » столько же, сколько в оригинале (проверяется).
6. **Реплики** — по-немецки, в кавычках, по правилам Duden:
   `— Бонжур! — пропел Ипполит Матвеевич.` → `„Bonjour!“, sang Ippolit Matwejewitsch.`;
   `— Я приду, — сказал он.` → `„Ich komme“, sagte er.` (точка в конце прямой речи перед словами автора
   исчезает, запятая — после закрывающей кавычки); `Он сказал: «Я приду».` → `Er sagte: „Ich komme.“`;
   разорванная реплика — `„Ich komme“, sagte er, „aber erst morgen.“`. Если реплика продолжается в следующем
   абзаце-строке — кавычка в конце первого абзаца не закрывается, следующий абзац открывается „.
   Выборы игрока (кнопки): реплика героя — в „…“ (`— Бонжур!` → `„Bonjour!“`); действие — инфинитивом
   с глаголом в конце, как в немецких меню: `Раскрыть скоросшиватель № 2.` → `Schnellhefter Nr. 2 aufschlagen.`;
   кнопки «дальше» — коротко (`Weiter`, `Nach Hause`).
7. **Обращения ты / вы** — как в подлиннике: «ты» → **du**; «вы» одному → **Sie**; «вы» нескольким, каждому
   из которых говорят «ты» (дети, жена с мужем, приятели), → **ihr**; нескольким на «вы» (граждане, господа,
   публика) → **Sie**; лозунги и воззвания к массе — **ihr** (`Уважайте матрацы, граждане!` →
   `Achtet die Matratzen, Bürger!`). Остап с незнакомыми и с Воробьяниновым — **Sie** («Kissa, Sie sind ein
   Spießer»); где Остап в подлиннике переходит на «ты» — и в переводе du. Отец Федор и матушка, Эллочка и муж —
   du. Обращения: господа → meine Herren; граждане → Bürger!; товарищи → Genossen!; барышня → Fräulein;
   сударь → mein Herr; сударыня → gnädige Frau; мадам → Madame; мосье → Monsieur.
8. **Имена** — только как в `lex/names.txt`. Новое имя: передать латиницей по таблице ниже, записать в
   `lex/chNN.txt` своей главы (и формы на -s, если встретились). Отчества остаются: Ippolit Matwejewitsch,
   Klawdija Iwanowna.
9. **Реалии** — понятно для немца: загс → das Standesamt, рубль → der Rubel (мн. die Rubel), копейка → die
   Kopeke (мн. die Kopeken), губерния → das Gouvernement, уезд → der Kreis; советские сокращения — смыслом, а
   точное слово оригинала — в подсказке: `{Sozialfürsorge|«собес» — отдел социального обеспечения}`.
10. **Чужие словечки героев** (французские, латинские, украинские, английские) — в их собственном написании, с
    подсказкой: `{Bonjour|«бонжур» (фр.) — «добрый день»}`. Немецкие словечки героев (в подлиннике — русскими
    буквами) пишем по-немецки, сохраняя ошибки героя, и объясняем в подсказке: `{Geben Sie mir bitte etwas
    Kopek auf dem Stück Brot|ломаный немецкий Воробьянинова: «подайте копеечку на кусок хлеба»}`.
11. **Канцелярит и газетный язык** (советские вывески, приказы, протоколы, газетные заметки) — немецким
    канцелярским стилем (Amtsdeutsch): существительные вместо глаголов, «Bezüglich», «Zwecks», «seitens»,
    длинные сложные слова (`Wohnungsgenossenschaft`, `Ziehungskommission`). Смешно должно быть так же,
    как по-русски.
12. **Вывески, таблички, плакаты** — переводить по смыслу; прописные — прописными; ß в прописных → SS
    (`STRASSE`), и такая форма — отдельной записью в словаре (`strasse = … | die Straße = …`). Строк через
    « / » — столько же. Пластинка мастера Гамбса (в подлиннике — дореформенная орфография) — немецкой орфографией
    XIX века с длинной ſ (см. таблицу); слова с ſ — отдельные записи словаря (`dieſem`, `meiſter`).
13. **Стихи и песни** (Ляпис, романсы, частушки, «Сим молитву деет…») — стихами: тот же размер (или близкий),
    рифма — где она есть в подлиннике, строк через « / » — столько же. Пародию переводить пародией: вирши
    Ляписа о Гавриле — тем же нарочито бедным ямбом с повтором имени: `Gawrila war ein Briefausträger, / Gawrila
    trug die Briefe aus…`. Пусть лучше будет неточно по словам, но смешно и в ритм.
14. **Каламбуры и игра слов** — сохранять немецкой игрой слов, если находится естественная (Ляпис → Lapsus;
    «Конгениально» → „Kongenial!“ — в немецком тоже есть kongenial «равный по таланту»); если нет — переводить
    дословно, а смысл каламбура — в подсказке `{…|…}`.
15. **Числа и даты** — по-немецки: `Freitag, 15. April 1927`; `am 15. Juni 1897`; `Anfang Juli 1927`;
    порядковое числительное — цифра с точкой (`der 2. Stock`, `das 2. Haus`); № → `Nr.` (`Haus Nr. 7`);
    тысячи — через пробел, как в подлиннике (`82 742`); дробная часть — запятой (`2,5`); деньги —
    `30 Rubel 50 Kopeken`. Римские цифры (I, IV, XII) и одиночные буквы (N, A) — тоже «слова» латиницей:
    им нужна запись в словаре (`iv = [числ.] IV — четвёртый (месяц: апрель)`).
16. **Подписи места и времени** (комментарий «дата и время») — коротко, через « · », как в подлиннике:
    `Moskau · Freitag, 15. April 1927 · halb acht`. Время суток — существительным без артикля (прилагательное
    в начале подписи — с прописной: `Früher Morgen`, после « · » — со строчной): утро → Morgen, день → Tag, вечер → Abend,
    ночь → Nacht, полдень → Mittag, полночь → Mitternacht, после полудня → Nachmittag, до обеда → Vormittag, перед
    обедом / после обеда → vor / nach dem Mittagessen, к обеду → gegen Mittag, сумерки → Dämmerung, рассвет →
    Morgengrauen, перед рассветом → vor Tagesanbruch, на заре → bei Tagesanbruch, закат → Sonnenuntergang, раннее
    утро → früher Morgen, поздний вечер → später Abend. Часы: половина восьмого → halb acht; пять минут десятого →
    fünf nach neun; без четверти → Viertel vor; шесть часов вечера → sechs Uhr abends; пять часов утра → fünf Uhr
    morgens; три часа дня → drei Uhr nachmittags; час ночи → ein Uhr nachts; первый час ночи → kurz nach
    Mitternacht; одиннадцатый час → nach zehn (Uhr). Связки: на другой день → am nächsten Tag; тот же день → am
    selben Tag; три дня спустя → drei Tage später; прошло полчаса → eine halbe Stunde später; Прежде → Früher;
    конец октября → Ende Oktober; пятое число → der Fünfte; служебный день → Dienstzeit.
17. **Строки «дописано для игры»** (комментарий) — тоже переводить; выборы — коротко, как кнопка.
18. **Надписи** — заголовки записей в книжке, подписи мест, предметы для осмотра — как обычное немецкое
    предложение: с прописной — первое слово и существительные (`Die Hausmeisterstube`, `Ein Mantel mit
    Astrachankragen`); в игре они показываются прописными. Заголовки глав и частей (`book.txt`) — так же.
    **Надпись, уже переведённая в другой главе, заранее вписана в твою** (строка `de:` не пустая) — оставь её как
    есть: книжка общая на всю книгу. Если она явно неверна — исправь и напиши об этом в отчёте.
19. **Слова через дефис** — проверка делит слово по дефису. Если части — настоящие слова (Semaschko-Wohnheim,
    Bender-Bey, Kolumbus-Theater), каждая нужна в словаре. Растянутые слова и звуки (Pr-r-racht, ti-ri-rim) —
    разметкой `{…|…}` на всё слово, а сами обрывки в словарь не записывать.
20. **Одиночные буквы и сокращения** — тоже слова: город N — `n` (уже в `names.txt`); Nr., Gen., Bürg. —
    уже в `basic.txt`; прочие («К», z. B., d. h.) — разметкой.
21. **Родительный падеж имени с отчеством** — артиклем: „des Ippolit Matwejewitsch“ (не „Matwejewitschs“);
    одно имя или фамилия — на -s: Ostaps, Worobjaninows.
22. **Реплика на несколько абзацев** — в конце продолжающегося абзаца кавычка не закрывается, новый абзац
    открывается „. Перед выбором игрока или кнопкой-вставкой кавычку закрыть.
23. **У слабых глаголов основные формы не нужны** (и у слабых отделяемых: aufmachen); у сильных и неправильных —
    всегда. **Омоним, у которого в общем словаре одно значение** (das Gut / gut): нужное значение — разметкой в
    строке. Субстантивированные прилагательные — разбор `[сущ. м. р., им. п., ед. ч.] … | der Verwandte = родственник`;
    слова только во мн. ч. (die Neuvermählten) — `[сущ. мн. ч., им. п.]` без рода.

### Передача имён

Транслитерация **по Duden** (как немецкие газеты и словари передают русские имена):

| русская буква | по-немецки | примеры |
| --- | --- | --- |
| а, б, г, д, к, л, м, н, о, п, р, т, у, ф | a, b, g, d, k, l, m, n, o, p, r, t, u, f | Ostap, Bender, Galkin |
| в | **w** | Worobjaninow, Iwanowna, Wassjuki |
| е | e; **je** — в начале слова, после гласной, ь и ъ | Jelena, Matwejewitsch, Djadjew |
| ё | **jo**; после ж, ч, ш, щ — **o** | Stjopa, Serjoscha, Kotschkarjow |
| ж | **sch** | Serjoscha, Nischni Nowgorod |
| з | **s** | Besentschuk, Kusnezowa, Isnurenkow |
| и | i | Ippolit, Nikifor |
| й | i (Sudeikin, Korobeinikow); -ий → **-i** (Kisljarski, Persizki); -ый → -y; -ой → **-oi** (Trubezkoi); -ей → **-ei** (Warfolomei); -ая → -aja (Kisljarskaja) | |
| с | s; **ss** — между гласными | Kissa, Ossja, Polessow, Wassjuki, Mussik, Prussis |
| х | **ch** | Tichon, Petuchowa, Michelson |
| ц | **z** | Grizazujewa, Persizki, Kusnezowa |
| ч | **tsch** | Matwejewitsch, Ellotschka, Tscharuschnikow |
| ш | **sch** | Pascha, Tscharuschnikow |
| щ | **schtsch** | Schtschukina |
| ы | **y** | Mineralnyje Wody, Tscheboksary |
| ь | не пишется; перед гласной — **j** | Emiljewitsch, Awdotjew, Agafja, Darjal |
| ъ | не пишется | |
| э | e | Ernest, Ellotschka |
| ю, я | **ju, ja** | Grizazujewa, Worobjaninow, Kolja, Lisa |
| -ия на конце | **-ija** | Klawdija, Marija |
| -ья | **-ja** | Agafja |
| дж | **dsch** | Machindschauri |

Разговорное отчество на -еич: «еи» → **-ejitsch** (Варфоломеич → Warfolomejitsch), чтобы ei не читалось [aɪ].

Устоявшиеся немецкие формы — для известных мест и людей: Moskau, Sankt Petersburg, Odessa, Kiew, Charkow,
Tiflis, Batum, die Wolga, der Kaukasus, die Krim, Jalta, Sewastopol, Rostow am Don, Abessinien, der Gartenring,
das Rote Tor, die Georgische Heerstraße, der Kreuzpass, Lermontow, Gogol; иностранные и немецкие имена — в их
написании (José Raúl Capablanca, Vanderbilt, Berthold Schwarz, Gambs, Henriette, Pfefferkorn — немецкая фамилия,
поэтому ff, хотя по-русски «Пфеферкорн»). Альхен и Сашхен — русские переделки немецких уменьшительных на
-chen: Alchen, Saschchen.
Имена, у которых есть привычная немецкая форма, — в ней: Alexander, Viktor, Konstantin (не Wiktor).

**Склонение имён.** Имена в немецком не склоняются, кроме родительного падежа: одно имя или фамилия — **-s**
вплотную, без апострофа: `Ostaps Plan`, `Benders Mütze`, `Lisas Mann`, `Moskaus Straßen`; имя на -s, -ß, -x,
-z, -tz — только апостроф: `Bruns’ Frau`, `Prussis’ Bude`. Каждая такая форма — отдельная запись в словаре
(`ostaps = [имя м. р., род. п.] Остапа | Ostap = Остап`). Имя с отчеством, имя с титулом или званием — через
артикль, без -s: `das Haus des Ippolit Matwejewitsch`, `der Hut der Klawdija Iwanowna`, `der Schatz der Madame
Petuchowa`, `die Frau des Ingenieurs Bruns` (склоняется звание, а не имя), или через von: `die Briefe von Vater
Fjodor`. Семья — мн. ч. на -s: `die Worobjaninows`, `die Schtschukins`. Русские женские фамилии — в женской
форме, как в подлиннике: Madame Petuchowa, die Witwe Grizazujewa.

**Уменьшительные и прозвища** — в русской форме, по таблице, со смыслом в подсказке (там, где он важен):
Kissa («Киса» — «кошечка», как нем. Mieze), Ossja (Ося — так Киса зовёт Остапа), Ellotschka, Katja / Katenka,
Lisa, Kolja, Stjopa, Serjoscha, Pascha, Mussik, Ernestulja, Fedja (Федя).

## Сквозные слова (единые на всю книгу)

Как в заголовках и ярлыках (`book.txt`) — так и в тексте глав:

| по-русски | по-немецки |
| --- | --- |
| отец Федор (в тексте; обращение — „Vater Fjodor!“) | Vater Fjodor |
| предводитель дворянства | der Adelsmarschall |
| делопроизводитель загса; загс | der Kanzlist des Standesamts; das Standesamt |
| матушка (жена священника) / обращение отца Федора к ней (и к царице Тамаре) | die Priesterfrau / „Mütterchen“, „Katja“ |
| мадам Петухова, мадам Кузнецова | Madame Petuchowa, Madame Kusnezowa |
| дворник; дворницкая | der Hausmeister; die Hausmeisterstube |
| беспризорный; беспризорные | der Straßenjunge; die Straßenkinder |
| слесарь; слесарная мастерская | der Schlosser; die Schlosserwerkstatt |
| гадалка | die Wahrsagerin |
| завхоз | der Wirtschaftsleiter |
| извозчик / лихач | der Droschkenkutscher (der Kutscher) / der schneidige Kutscher |
| пенал (комната в общежитии) | der Federkasten |
| шкатулка | die Schatulle |
| полукресло (гамбсовский стул) | der Armlehnstuhl; в речи героев — просто der Stuhl |
| гостиный / столовый / спальный гарнитур | die Salongarnitur / die Esszimmergarnitur / die Schlafzimmergarnitur |
| брильянты | die Brillanten |
| концессия / концессионеры | die Konzession / die Konzessionäre |
| компаньон | der Kompagnon |
| студент; общежитие; мезонин | der Student; das Wohnheim; die Mansarde |
| общежитие имени Семашко; общежитие имени монаха Бертольда Шварца | das Semaschko-Wohnheim; das Mönch-Berthold-Schwarz-Wohnheim |
| Изнуренков: «Высокий класс!»; «душечка»; острить, острота | „Erste Klasse!“; „Schätzchen“; witzeln, der Witz |
| этажи: по-немецки первый этаж — das Erdgeschoss | второй этаж → der erste Stock (с подсказкой) |
| лестничная площадка; полтинник | der Treppenabsatz; das Fünfzigkopekenstück (der Fünfziger) |
| матрацевладелец (шутл.) | der Matratzenbesitzer |
| финагент | der Steuerinspektor |
| управдом; домоуправление | der Hausverwalter; die Hausverwaltung |
| газета «Старгородская правда» | „Die Stargoroder Wahrheit“ |
| Курский, Рязанский… вокзал; Октябрьский вокзал | der Kursker, der Rjasaner … Bahnhof; der Oktoberbahnhof |
| жёсткий вагон; жёсткий бесплацкартный | der Wagen der Holzklasse; Holzklasse ohne Platzkarte |
| статистика; перепись; средний гражданин | die Statistik; die Volkszählung; der Durchschnittsbürger |
| полка в поезде | die Pritsche (die obere Pritsche) |
| примус; керосинка | der Primuskocher; der Petroleumkocher |
| переулок; улица; площадь | die Gasse; die Straße; der Platz (die Pereleschinski-Gasse, der Kalantschowskaja-Platz) |
| жилтоварищество | die Wohnungsgenossenschaft |
| барин | der Herr; обращение — „gnädiger Herr“ |
| батюшка (священник; обращение «Батюшка!») | der Priester; „Hochwürden!“ |
| сан; обновленцы | die Priesterwürde; die Erneuerer |
| военкомат; алименты | das Militärkommissariat; die Alimente |
| эмигрант (белый) | der Emigrant |
| ГПУ; СССР; т. (товарищ) | die GPU; die UdSSR; Gen. |
| гривенник; трёшка | das Zehnkopekenstück (der Zehner); der Dreirubelschein |
| червонец; золотая десятка | der Tscherwonez (мн. Tscherwonzen; Zehnrubelschein); das goldene Zehnrubelstück |
| рубль; копейка | der Rubel (мн. die Rubel); die Kopeke (мн. die Kopeken) |
| «Лёд тронулся, господа присяжные заседатели!» | „{Das Eis ist gebrochen|«Лёд тронулся»: дело пошло}, meine Herren Geschworenen!“ |
| милиция; милиционер | die Miliz; der Milizionär |
| жилотдел | das Wohnungsamt |
| ордер; архивариус | der Bezugsschein; der Archivar |
| схимник; старец; отшельник | der Schimamönch; der Starez; der Einsiedler |
| «папаша» (Остап — священнику) | „Väterchen“ |
| Старкомхоз | das Stargoroder Kommunalamt |
| губисполком | das Gouvernements-Exekutivkomitee |
| губерния; уезд; уездный город N | das Gouvernement; der Kreis; die Kreisstadt N |
| депо; трибуна; кинохроника | das Depot; die Tribüne; die Wochenschau |
| субботник; хозрасчёт | der Subbotnik; die wirtschaftliche Rechnungsführung |
| номера «Сорбонна» | das Logierhaus „Sorbonne“ |
| 2-й дом Старсобеса; богадельня | das Altenheim Nr. 2 der Stargoroder Sozialfürsorge; das Armenhaus |
| штиблеты | die Stiefeletten |
| агрономша | die Frau Agronom |
| буфет (на вокзале, в театре) | das Büfett |
| проводник (в поезде) / кондуктор (в трамвае) | der Schaffner / der Straßenbahnschaffner |
| газета «Станок» | „Die Drehbank“ |
| редакция; секретарь редакции | die Redaktion; der Redaktionssekretär |
| рубрика; полоса; номер газеты | die Rubrik; die Seite; die Nummer |
| передовая; фельетон; заметки-«мелочи» | der Leitartikel; die Glosse (не Feuilleton — это отдел культуры); „Vermischtes“ |
| рабкор; репортёр | der Arbeiterkorrespondent; der Reporter |
| местком; нарсуд | das Gewerkschaftskomitee; das Volksgericht |
| «Вывожу мебель!» | „Ich räume die Möbel aus!“ |
| гр. (гражданин) перед фамилией | Bürg. |
| карикатура; карикатурист | die Karikatur; der Karikaturist |
| облигация (займа); комсомолец | die Obligation; der Komsomolze |
| «Суд и быт» (и прозвище) | „Gericht und Alltag“ |
| краска «Титаник» | die Haarfarbe „Titanic“ |
| театр Колумба; колумбовцы | das Kolumbus-Theater; die Kolumbus-Truppe |
| администратор (театра) | der Verwaltungsdirektor |
| кружка Эсмарха | der Esmarch-Irrigator |
| женихи (в «Женитьбе») | die Freier |
| монтёр; электротехник | der Monteur; der Elektrotechniker |
| «Конгениально!» (Остап) | „Kongenial!“ (с подсказкой: Остап хочет сказать «гениально») |
| «Женитьба» (Гоголь) | „Die Heirat“ |
| вещественное оформление; автор спектакля | die gegenständliche Ausstattung; der Autor der Inszenierung |
| Галкин, Палкин, Малкин, Чалкин и Залкинд | Galkin, Palkin, Malkin, Tschalkin und Salkind |
| тираж; тиражная комиссия; плавучий тираж | die Ziehung; die Ziehungskommission; die schwimmende Ziehung |
| выигрышный заём; госзаймы | die Prämienanleihe; die Staatsanleihen |
| пароход; дебаркадер; пристань | der Dampfer; die Landungsbrücke; die Anlegestelle |
| пароход «Скрябин», «Пестель» | der Dampfer „Skrjabin“; без слова Dampfer имя судна — женского рода, как принято в немецком: die „Skrjabin“, auf der „Pestel“ |
| грузчики; крючники | die Lastträger; die Schauerleute |
| тиражный ковчег | die Ziehungsarche |
| регистратура | die Registratur |
| кумач; транспарант; плакат | der rote Kattun; das Spruchband; das Plakat |
| Наркомфин; НКПС | das Volkskommissariat für Finanzen; das Volkskommissariat für Verkehrswesen |
| Батум; Каланчёвская площадь | Batum; der Kalantschowskaja-Platz |
| камердинер | der Kammerdiener |
| пивная «Орел»; клуб железнодорожников | die Bierstube „Adler“; der Eisenbahnerklub |
| Кура; Арагва; Сиони; «сионские дети» (мальчишки из грузинского селения Сиони на Военно-Грузинской дороге — не библейский Сион) | die Kura; der Aragwi; Sioni; die Kinder aus Sioni |
| чурек | das Tschurek (Fladenbrot) |
| гостиницы «Франция», «Ориант»; газета «Заря Востока» | das Hotel „France“; das „Orient“; „Die Morgenröte des Ostens“ |
| верста | die Werst |
| духан; духанщик | der Duchan (Schenke); der Duchanwirt |
| «Не корысти ради, а токмо волею пославшей мя жены» | „Nicht um schnöden Gewinnes willen, sondern allein nach dem Willen des Weibes, so mich gesandt“ (с «супруги» — „der Gemahlin, so mich gesandt“) |
| инженер Брунс; «Мусик» | Ingenieur Bruns; „Mussik“ |
| Зеленый Мыс; Махинджаури; Батумский ботанический сад | das Grüne Kap; Machindschauri; der Botanische Garten von Batum |
| ресторанчик «Финал»; пароход «Ленин» | das kleine Restaurant „Finale“; der Dampfer „Lenin“ |
| парк «Цветник» (Пятигорск); Провал | der Park „Blumengarten“; der Abgrund (с подсказкой: «провал» — и пропасть, и крах; игра — zugrunde gehen) |
| «Месье, же не манж па сис жур…» | французский — в его написании, с ошибками героя: „Monsieur, je ne mange pas six jours…“; немецкая фраза — „Geben Sie mir bitte etwas Kopek auf dem Stück Brot“ (ошибки сохранить) |
| бывший депутат Государственной думы | ein ehemaliger Abgeordneter der Staatsduma |
| нарзан; Лермонтов | das Narzan; Lermontow |
| Военно-Грузинская дорога; Дарьял; Владикавказ | die Georgische Heerstraße; Darjal (die Darjal-Schlucht); Wladikawkas |
| шахматы: доска; фигуры; пешка; ладья; слон; конь; ферзь; король | Schach: das Brett; die Figuren; der Bauer; der Turm; der Läufer; der Springer; die Dame; der König |
| ход; дебют; эндшпиль; мат; шах; шашки | der Zug; die Eröffnung; das Endspiel; das Matt; Schach!; das Damespiel |
| гроссмейстер; сеанс одновременной игры | der Großmeister; das Simultanspiel |
| «Плодотворная дебютная идея» | „Eine fruchtbare Eröffnungsidee“ |
| «Клуб четырех коней»; шахсекция | „Klub der vier Springer“; die Schachsektion |
| клуб «Картонажник»; гостиница «Проходная пешка» | der Klub „Kartonagenarbeiter“; das Hotel „Freibauer“ |
| Васюки; васюкинцы; Нью-Васюки; Нью-Москва | Wassjuki; die Wassjukier; New-Wassjuki; New-Moskau |
| «Остапа понесло» | „Ostap kam in Fahrt“ |
| пижоны; пижонство | die Gecken; die Angeberei |
| Минеральные Воды | Mineralnyje Wody |
| Остап-Сулейман-Берта-Мария Бендер-бей | Ostap-Suleiman-Berta-Marija Bender-Bey |
| ездить зайцем | schwarzfahren (с подсказкой: «заяц» — безбилетник) |
| духовой оркестр | die Blaskapelle |
| охотник за табуретками | der Hockerjäger |
| пассив / актив | die Passiva / die Aktiva |
| «Есть!» (Остап: нашёл, удалось) | „Hab ihn!“ (о стуле); вопрос «— Есть?» — „Und? Drin?“ |
| пластинка мастера Гамбса (дореформенная орфография) | орфография XIX века с длинной ſ: „Mit dieſem Armlehnſtuhl / beginnt Meiſter Gambs / eine neue Partie Möbel. / Anno 1865. Sanct Petersburg.“ |
| «Союз меча и орала» | „Der Bund von Schwert und Pflugschar“ (Исаия 2:4 — „Schwerter zu Pflugscharen“) |
| «гигант мысли, отец русской демократии, особа, приближенная к императору» | „ein Gigant des Denkens, der Vater der russischen Demokratie, eine dem Kaiser nahestehende Person“ |
| «Заграница нам поможет» | „Das Ausland wird uns helfen“ |
| «Твой Суслик» | „Dein Ziesel“ |
| «Твой вечно муж Федя» (с ошибкой) | „Dein ewig Gatte Fedja“ (ошибку сохранить) |
| «Молитесь на меня» | „Beten Sie mich an!“ |
| сын турецкоподданного | der Sohn eines türkischen Untertanen |
| «Заседание продолжается» | „Die Sitzung wird fortgesetzt“ |
| Великий комбинатор | der große Kombinator |
| гражданин, граждане, гражданка / товарищ | Bürger, Bürger, Bürgerin / Genosse |
| «ключ от квартиры, где деньги лежат» | „der Schlüssel zu der Wohnung, wo das Geld liegt“ |
| «Командовать парадом буду я!» | „Die Parade kommandiere ich!“ |
| «Утром деньги — вечером стулья» | „Morgens das Geld – abends die Stühle“ |
| «Торг здесь неуместен» | „Feilschen ist hier fehl am Platz“ |
| «При наличии отсутствия» | „Bei Vorhandensein von Abwesenheit“ |
| «Знойная женщина — мечта поэта» | „Ein glutvolles Weib – des Dichters Traum“ |
| «Мы чужие на этом празднике жизни» | „Wir sind Fremde auf diesem Fest des Lebens“ |
| «Дышите глубже: вы взволнованы!» | „Atmen Sie tiefer: Sie sind aufgeregt!“ |
| «Мама!» (Воробьянинов) | „Mama!“ |
| свечной заводик (мечта отца Федора) | die kleine Kerzenfabrik |
| стяжатель (Остап — отцу Федору; «лицо» героя) | der Raffgierige |
| скоросшиватель (№ 2) | der Schnellhefter (Nr. 2) |
| краска «Наяда» | „Najade“ |
| генеральша Попова | die Generalin Popowa |
| городской голова | das Stadthaupt |
| Дом народов | das Haus der Völker |
| ресторан «Прага» | das Restaurant „Prag“ |
| гробовых дел мастер; похоронное бюро «Нимфа» | der Sargmachermeister; das Bestattungsinstitut „Nymphe“ (его люди — die „Nymphen“) |
| пенсне | der Kneifer |
| «туды его (ее) в качель» | „hol’s der Geier“ (формула не меняется и для «туды ее») |
| церковь Флора и Лавра | die Florus-und-Laurus-Kirche |
| уисполком; стол (отдел учреждения) | das Kreis-Exekutivkomitee; der Tisch (с подсказкой) |
| ряса; картуз; тулуп | die Soutane; die Schirmmütze; der Schafpelz |
| «Сделал свое дело — и уходи» | „Sache erledigt – und geh“ |
| «Милости просим»; «Почет дорогому гостю» | „Herzlich willkommen“; „Ehre dem teuren Gast!“ |
| агрономша; гробовых дел мастер; Мацист | „Frau Agronom“; der Sargmachermeister; Maciste |
| крыльцо | die Vortreppe |
| касса взаимопомощи; страхкасса | die Hilfskasse; die Krankenkasse |
| поп | der Pope |
| глазет; кисти; сосновый | der Brokat; die Quasten; aus Kiefernholz |
| гробовщики; горожане | die Sargmacher; die Städter |
| брандмейстер; рысак; дамские оркестры | der Brandmeister; der Traber; die Damenkapellen |
| «считается» (у Безенчука) | „heißt es“ |
| глаголы смерти у Безенчука | entschlafen / dem Herrgott die Seele geben / in die Kiste springen / das Zeitliche segnen / abkratzen / alle viere von sich strecken / ins Gras beißen / hopsgehen |
| заголовки глав, которые звучат и в тексте: «Зерцало грешного»; муза дальних странствий; брильянтовый дым; голубой воришка; алфавит — зеркало жизни | „Des Sünders Spiegel“; die Muse der fernen Fahrten; der Brillantenrauch; der lammfromme Langfinger; das alphabetische Register, ein Spiegel des Lebens |
| экзекуция; людоедка Эллочка; курочка и тихоокеанский петушок; нечистая пара; среди океана стульев | die Züchtigung; Ellotschka die Menschenfresserin; das Hühnchen und das Hähnchen vom Stillen Ozean; das unreine Paar; inmitten eines Ozeans von Stühlen |

Новое сквозное слово, которого нет в таблице, — как решил, так и пиши одинаково по всей главе и упомяни в отчёте.

### Словарь Эллочки (главы XXII, XXV, XXVIII, XXXVI)

| по-русски | по-немецки |
| --- | --- |
| Хамите / Хамишь | Sie werden frech! / Du wirst frech! |
| Хо-хо! | Ho-ho! |
| Знаменито | Famos! |
| Мрачный / Мрак | Düster / Finsternis |
| Жуть / Жуткий | Schauder! / Schauderhaft |
| Парниша | Jungchen |
| Не учите меня жить | Bringen Sie mir nicht das Leben bei! |
| Как ребёнка | Wie ein Kind |
| Кр-р-расота! | Pr-r-racht! |
| Толстый и красивый | Dick und schön |
| Поедем на извозчике / в таксо | Fahren wir mit der Droschke / mit dem Taxo |
| У вас вся спина белая | Ihr ganzer Rücken ist weiß |
| Подумаешь | Na und! |
| Эрнестуля | Ernestulja |
| Ого! / Шутите! | Oho! / Sie scherzen! |
| ситечко; Вандербильдиха | das Teesieb; die Vanderbildin (с ошибкой, как у Эллочки) |

## Подсказки к словам

У **каждого** немецкого слова должна быть подсказка — из словаря или из разметки в строке.

**Словарь форм** (`lex/chNN.txt`), строка на форму:

```
форма = [разбор] перевод формы | лемма = перевод леммы
```

- *форма* — **строчными**, как в тексте (существительные в тексте с прописной, в словаре — всё равно строчными:
  `stuhl`, `straße`; апостроф — ’);
- *[разбор]* — в квадратных скобках: часть речи и признаки **этой формы** — см. «Разбор формы» ниже;
- *перевод формы* — русское соответствие **этой формы** (в нужном падеже, лице, времени); если значений
  несколько — через «;», самые частые и нужные в книге:
  `ging = [гл., прош., 1/3 л. ед. ч.] шёл; пошёл; шла; пошла | gehen = идти; ходить (gehen — ging — ist gegangen)`;
- *лемма* — словарная форма (как она пишется, с прописной у существительных и имён) и её значение — см.
  «Что такое лемма» ниже; если форма и есть лемма — часть после « | » не нужна:
  `gut = [прил.; нар.] хороший; хорошо (besser — am besten)`;
- служебные слова — коротко, со всеми частыми значениями: `der = [арт. опр., …] (определённый артикль); тот; который`,
  `zu = [предл. + дат. п.; част.; нар.; отд. прист.] к; в; (частица инфинитива: zu gehen — идти); слишком`;
- слово, уже описанное в `lex/` **любой** главы (и в `lex/basic.txt`), второй раз не записывать — словарь
  общий на всю книгу. Пиши перевод так, чтобы он годился **везде** (все частые значения через «;»), а особое
  значение в своём месте — разметкой в строке.

### Что такое лемма

Лемма — то, что ищут в словаре. Она показывается в подсказке как «словарная форма».

| слово | лемма | в переводе леммы |
| --- | --- | --- |
| существительное | **артикль + им. п. ед. ч.**, с прописной: `der Stuhl` (лемма есть у **всех** форм, даже у `stuhl`) | значение и мн. ч.: `стул (мн. Stühle)`; слабое склонение — `(род. п. des Menschen; мн. Menschen)`; без мн. ч. — `(только ед. ч.)`; только мн. ч. — лемма во мн. ч.: `die Leute = люди (только мн. ч.)`; субстантивированное прилагательное — `der Alte = старик (склоняется как прилагательное: ein Alter)` |
| глагол | инфинитив: `gehen`, `anfangen`; возвратный — без sich | **сильные, неправильные, смешанные и модальные — основные формы**: `(gehen — ging — ist gegangen)`, `(denken — dachte — gedacht)`; если в наст. меняется гласный — и 3 л. ед. ч.: `(geben — gab — gegeben; er gibt)`, `(können — konnte — gekonnt; er kann)`; отделяемый — так же: `(anfangen — fing an — angefangen; er fängt an)`; слабые — без форм, кроме перфекта с sein: `(reisen — reiste — ist gereist)`; оба вспомогательных — `(fahren — fuhr — ist/hat gefahren; er fährt)`; возвратное значение — `(sich setzen — садиться)` |
| прилагательное, наречие | краткая форма (без окончания): `alt` | у степеней с умлаутом и неправильных — `(älter — am ältesten)`, `(besser — am besten)`, `(mehr — am meisten)` |
| местоимение | личное — им. п. (`mich` → `ich`, `ihm` → `er`); притяжательное, указательное, `kein`, артикль — м. р. им. п. (`meine` → `mein`, `diese` → `dieser`, `die` → `der`, `einem` → `ein`) | |
| предлог + артикль | предлог: `im` → `in`, `zur` → `zu` | |
| имя | им. п.: `ostaps` → `Ostap`; у рек, гор, областей — с артиклем: `die Wolga`, `der Kaukasus`, `die Krim` | |

Существительные и имена в лемме — с прописной (`der Stuhl`, `Ostap`), ключ заметки «как запомнить» — та же
лемма строчными (`der stuhl`, `ostap`).

### Разбор формы

Разбор показывается в подсказке под словом: что это за форма. Слова разбора — короткие, всегда одни и те же,
в одном порядке: **часть речи → уточнение (личн., опр., порядк., подч.) → род → падеж → число**; у глагола —
**время или наклонение → лицо → число**. Совпадающие признаки — через «/» (`им./вин. п.`, `м./ср. р.`,
`1/3 л.`); разные чтения одной формы — через «;» (каждое — полностью, начиная с части речи или с падежа).
Форма, одинаковая во всех четырёх падежах, — без падежа (`сущ. ж. р., ед. ч.`).

| что | как писать |
|---|---|
| часть речи | сущ., прил., гл., прич. I, прич. II, нар., мест., арт., числ., предл., союз, част., межд., имя (собственное), отд. прист. (отделённая приставка), сокр. |
| род, падеж, число | м. р., ж. р., ср. р.; им. п., род. п., дат. п., вин. п.; ед. ч., мн. ч. |
| существительное | сущ. м. р., им./дат./вин. п. ед. ч. (Stuhl); сущ. м. р., род. п. ед. ч. (Stuhls); сущ. м. р., им./род./вин. п. мн. ч. (Stühle); сущ. м. р., дат. п. мн. ч. (Stühlen); сущ. ж. р., ед. ч. (Frau); сущ. ж. р., мн. ч. (Frauen); уменьш. (Hühnchen: сущ. ср. р., уменьш., …) |
| артикль | арт. опр. (der, die, das, des, dem, den); арт. неопр. (ein, eine, einen, einem, einer, eines) — с падежом, родом, числом по таблице ниже |
| местоимение | мест. личн. (ich, mich, mir); мест. возвр. (sich); мест. притяж. (mein, sein, ihr, unser); мест. указ. (dieser, jener, solcher); мест. вопр. (wer, was, welcher); мест. относ. (der, die, das, welcher — «который»); мест. неопр. (man, jemand, etwas, alle, jeder); мест. отриц. (kein, nichts, niemand); самост. — без существительного (meiner, keiner, eins) |
| прилагательное | прил. — без окончания (alt; так же наречие: нар.); с окончанием — по таблице ниже; сравн. ст. (älter); превосх. ст. (älteste, am ältesten) |
| глагол | гл., инф. (machen); гл., инф. с zu — только слитно (anzufangen); гл., наст., 3 л. ед. ч. (macht); гл., прош., 1/3 л. ед. ч. (machte, ging — претерит); гл., конъюнкт. II (wäre, hätte, würde, könnte, ginge — «бы»); гл., конъюнкт. I (sei, habe, werde, könne — в косвенной речи); гл., повел., 2 л. ед. ч. (mach!, geh!); гл., повел., 2 л. мн. ч. (macht!); повел. (вежл.) (machen Sie!); вспом. гл. — haben, sein, werden в сложных формах (дописывается через «;») |
| лицо и число глагола | 1 л. ед. ч. (ich), 2 л. ед. ч. (du), 3 л. ед. ч. (er, sie, es, man), 1 л. мн. ч. (wir), 2 л. мн. ч. (ihr), 3 л. мн. ч. (sie; вежливое Sie — тоже 3 л. мн. ч., в переводе «вы»); совпадающие — через «/»: 1/3 л. ед. ч. (ging, kann, war), 1/3 л. мн. ч. (gehen, sind) |
| причастия | прич. I (lachend — «смеясь; смеющийся»); прич. II (gemacht, gegangen — для перфекта, плюсквамперфекта и страдательного залога; и как прилагательное); склоняемые причастия — с падежом, как прилагательное (прич. II, им. п. ед. ч.; …) |
| числительное | числ. (drei); числ. порядк. (dritte — с окончанием, как прилагательное) |
| предлог | предл. + дат. п. (mit); предл. + вин. п. (für); предл. + дат./вин. п. (in, an, auf: где? — дат., куда? — вин.); предл. + род. п. (wegen); предл. + арт. (im = in + dem, zur = zu + der) |
| союз | союз (und, aber, oder, denn — порядок слов не меняют); союз подч. (dass, weil, wenn, als, ob — глагол уходит в конец придаточного) |
| прочее | нар. местоим. (darauf, damit, worüber); отд. прист. (an в «fing … an»); сокр. (geht’s = geht + es; Nr.); имя м. р. / ж. р. / ср. р. + уточнение: фамилия, отчество, город, река, горы, полуостров; род. п. имени (Ostaps) |

**Окончания прилагательных** — тип склонения (сильное / слабое / смешанное) по самой форме не определить, поэтому
в разборе его **не пишем**, а пишем все падежи, которые форма может значить, — **всегда одной и той же строкой**
(так же — у склоняемых причастий и порядковых числительных; нужное чтение в месте видно по артиклю):

| окончание | разбор |
| --- | --- |
| — (alt) | `прил.` (так же — `нар.`) |
| -e (alte) | `прил., им. п. ед. ч.; вин. п. ж./ср. р. ед. ч.; им./вин. п. мн. ч.` |
| -en (alten) | `прил., вин. п. м. р. ед. ч.; род./дат. п. ед. ч.; мн. ч.` |
| -er (alter) | `прил., им. п. м. р. ед. ч.; род./дат. п. ж. р. ед. ч.; род. п. мн. ч.` |
| -es (altes) | `прил., им./вин. п. ср. р. ед. ч.` |
| -em (altem) | `прил., дат. п. м./ср. р. ед. ч.` |

**Артикли и местоимения**: der-слова (der, dieser, jener, jeder, welcher, solcher, aller) и ein-слова (ein, kein,
mein, dein, sein, ihr, unser, euer) — тоже одной строкой на окончание:

| окончание | der-слова (dieser…) | ein-слова (mein…) |
| --- | --- | --- |
| — | — | `им. п. м./ср. р. ед. ч.; вин. п. ср. р. ед. ч.` (mein) |
| -er | `им. п. м. р. ед. ч.; род./дат. п. ж. р. ед. ч.; род. п. мн. ч.` (dieser) | `род./дат. п. ж. р. ед. ч.; род. п. мн. ч.` (meiner; самост. — и им. п. м. р.) |
| -e | `им./вин. п. ж. р. ед. ч.; им./вин. п. мн. ч.` (diese) | то же (meine) |
| -es | `им./вин. п. ср. р. ед. ч.; род. п. м./ср. р. ед. ч.` (dieses) | `род. п. м./ср. р. ед. ч.` (meines; самост. — и им./вин. п. ср. р.) |
| -em | `дат. п. м./ср. р. ед. ч.` (diesem) | то же (meinem) |
| -en | `вин. п. м. р. ед. ч.; дат. п. мн. ч.` (diesen) | то же (meinen) |

У самого артикля: der — `им. п. м. р. ед. ч.; род./дат. п. ж. р. ед. ч.; род. п. мн. ч.`, die — `им./вин. п.
ж. р. ед. ч.; им./вин. п. мн. ч.`, das — `им./вин. п. ср. р. ед. ч.`, des — `род. п. м./ср. р. ед. ч.`,
dem — `дат. п. м./ср. р. ед. ч.`, den — `вин. п. м. р. ед. ч.; дат. п. мн. ч.`.

Образцы:

```
stuhl = [сущ. м. р., им./дат./вин. п. ед. ч.] стул | der Stuhl = стул (мн. Stühle)
stühle = [сущ. м. р., им./род./вин. п. мн. ч.] стулья; стульев | der Stuhl = стул (мн. Stühle)
stühlen = [сущ. м. р., дат. п. мн. ч.] стульям; (auf den Stühlen — на стульях) | der Stuhl = стул (мн. Stühle)
frau = [сущ. ж. р., ед. ч.] женщина; жена; госпожа (Frau Petuchowa) | die Frau = женщина; жена (мн. Frauen)
menschen = [сущ. м. р., род./дат./вин. п. ед. ч.; мн. ч.] человека; человеку; люди; людей | der Mensch = человек (род. п. des Menschen; мн. Menschen)
ging = [гл., прош., 1/3 л. ед. ч.] шёл; пошёл; шла; пошла; (ging … hinaus — вышел; es ging um… — речь шла о…) | gehen = идти; ходить (gehen — ging — ist gegangen)
gegangen = [прич. II] (ist gegangen — пошёл, ушёл) | gehen = идти; ходить (gehen — ging — ist gegangen)
geht = [гл., наст., 3 л. ед. ч.; наст., 2 л. мн. ч.; повел., 2 л. мн. ч.] идёт; (ihr) идёте; идите!; (es geht — можно; так себе) | gehen = идти; ходить (gehen — ging — ist gegangen)
gehen = [гл., инф.; наст., 1/3 л. мн. ч.; повел. (вежл.)] идти; ходить; (wir) идём; (sie) идут; (Sie) идёте; (gehen Sie! — идите!) (gehen — ging — ist gegangen)
wäre = [гл., конъюнкт. II, 1/3 л. ед. ч.] был бы; была бы; было бы; (das wäre… — это было бы…) | sein = быть (sein — war — ist gewesen)
würde = [гл., конъюнкт. II, 1/3 л. ед. ч.; вспом. гл.] стал бы; (würde sagen — сказал бы) | werden = становиться (werden — wurde — ist geworden; er wird)
anzufangen = [гл., инф. с zu] начать; начинать | anfangen = начинать (anfangen — fing an — angefangen; er fängt an)
fing = [гл., прош., 1/3 л. ед. ч.] ловил; поймал; (fing … an — начал, от anfangen) | fangen = ловить (fangen — fing — gefangen; er fängt)
an = [предл. + дат./вин. п.; отд. прист.; нар.] у; к; на (an der Wand — на стене; an die Wand — на стену); в (an diesem Tag — в этот день); (отд. прист.: fing … an — начал, от anfangen; kam … an — прибыл, от ankommen); (von nun an — отныне)
lachend = [прич. I] смеясь; смеющийся | lachen = смеяться
alte = [прил., им. п. ед. ч.; вин. п. ж./ср. р. ед. ч.; им./вин. п. мн. ч.; сущ. м./ж. р., им. п. ед. ч.] старый; старая; старое; старые; (сущ. der Alte — старик; die Alte — старуха) | alt = старый (älter — am ältesten)
dem = [арт. опр., дат. п. м./ср. р. ед. ч.; мест. указ./относ., дат. п. м./ср. р. ед. ч.] (определённый артикль: «кому? чему?»); тому; которому; (mit dem — с тем, с которым) | der = (определённый артикль); тот; который
im = [предл. + арт.: in + dem] в (где?): im Zimmer — в комнате; im Mai — в мае | in = в; на
ihn = [мест. личн., вин. п.] его; (о предмете м. р.) его | er = он
ostaps = [имя м. р., род. п.] Остапа | Ostap = Остап
geht’s = [сокр.: geht + es] (wie geht’s? — как дела?; jetzt geht’s los! — начинается!) | gehen = идти; ходить (gehen — ging — ist gegangen)
```

**Глаголы**: немецкий глагол не различает род — в переводе формы давай варианты: `sagte = [гл., прош., 1/3 л.
ед. ч.] сказал(а); говорил(а) | sagen = говорить; сказать`. Сильные и неправильные глаголы — всегда с основными
формами в лемме: так их и учат. **Перфект, плюсквамперфект, будущее и страдательный залог — каждое слово своей
записью**: `hat` (вспом. гл.) и `gemacht` (прич. II), `wird` и `kommen`; в переводе причастия — пример оборота:
`gesagt = [прич. II] сказанный; (hat gesagt — сказал(а)) | sagen = говорить; сказать`.

**Отделяемые приставки** (anfangen, aufstehen, ankommen, mitnehmen, zurückkehren…). Слитные формы — обычные
записи с леммой полного глагола: `anfangen`, `angefangen`, `anzufangen`, а в придаточном и `anfing`. В главном
предложении приставка отрывается и уходит в конец: `Er fing sofort an.` Тогда:
- у личной формы (`fing`) — запись простого глагола (`fangen`), в переводе — оборот: `(fing … an — начал, от anfangen)`;
- у приставки (`an`) — своё чтение `отд. прист.` в записи этого слова, с примером и леммой глагола (самые частые
  приставки уже есть в `lex/basic.txt`: an, auf, aus, ab, ein, mit, nach, vor, zu, zurück, weg, her, hin, heraus,
  herein, hinaus, fort, weiter, los, zusammen, vorbei, fest, um, durch, wieder);
- **в строке — разметка оборота**: если между глаголом и приставкой немного слов — одна разметка на всё:
  `{fing sofort an|сразу начал — anfangen}`; если далеко — две разметки с одной подсказкой:
  `{fing|начал — anfangen} nach langem Zögern mit der Arbeit {an|начал — anfangen}`.

**Возвратные глаголы** (sich setzen, sich freuen) — sich своей записью в `basic.txt`, глагол — с пометой в
переводе леммы: `setzen = сажать; ставить; (sich setzen — садиться)`.

**Идиомы и устойчивые обороты** (zu Hause, auf einmal, es gibt, nach und nach, gar nicht) — **разметкой в строке**:
`er war {zu Hause|дома}`. Каждое слово оборота при этом всё равно нужно в словаре.

**Омонимы с разными леммами** (sein — «быть» и «его»; ihr — «вы», «ей» и «её/их»; Band — «том» и «лента»):
лемма — у главного значения в книге, второе — в переводе с пометой; у разных форм одного слова может быть
своя лемма: `seine` → `sein = его; свой`, `bin` → `sein = быть`.

### «Как запомнить» (notes/*.txt)

Заметка показывается в подсказке под разбором — одна на словарную форму (у всех её форм одна и та же):

```
лемма = заметка
```

Файл — `notes/<то же имя, что у файла словаря>.txt`: заметки к словарным формам, которые **впервые** появляются в
этом файле `lex/` в порядке чтения словаря: `names.txt`, затем `basic.txt`, `book.txt`, `ch01.txt`, `ch02.txt`…
Ключ — словарная форма **строчными** (как после « | » в словаре: у существительных — с артиклем, `der stuhl`;
если у формы нет леммы — сама форма). Образцы — `lex/basic.txt` и `notes/basic.txt`, `notes/names.txt`.

О чём писать (читатель — русскоязычный):

1. **Родство с русскими словами** — самая сильная зацепка. Общие индоевропейские корни: Bruder — «брат»,
   Schwester — «сестра», Mutter — «мать», Tochter — «дочь», Sohn — «сын», Nacht — «ночь», Nase — «нос»,
   Auge — «око», Herz — «сердце», neu — «новый», drei — «три», zwei — «два», sitzen — «сидеть», stehen —
   «стоять», wissen — «ведать»; Milch — «молоко» (сходство древнее: по одной версии, праславяне заимствовали
   слово у германцев). Общие латинские и греческие корни: Ingenieur, Konzession, Statistik, Theater — те же,
   что в русском; Kopf когда-то значило «чаша» (позднелат. cuppa, откуда и англ. cup); Kupfer ← лат. cuprum ←
   aes Cyprium «кипрская медь».
2. **Немецкие слова в русском** — их много, и это лучшая память: бутерброд (Butterbrot «хлеб с маслом»),
   шлагбаум (Schlagbaum), абзац (Absatz «уступ, отступ»), галстук (Halstuch «шейный платок»), ярмарка (Jahrmarkt
   «годовой рынок»), парикмахер (через голландский; ср. Perückenmacher «мастер париков»), бухгалтер (Buchhalter
   «держатель книги»), штраф (Strafe «наказание»), фартук (Vortuch «передний платок»), вахта (Wacht «стража»),
   курорт (Kurort «место лечения»), ландшафт, рюкзак, вундеркинд, шрифт, шланг (Schlange — «змея»),
   циферблат, слесарь (Schlosser), камердинер, штиблеты, плацкарта, гроссмейстер, эндшпиль, цейтнот, цугцванг.
   И наоборот — русские слова в немецком: Datscha, Troika, Samowar, Steppe, Zar, Sputnik, Babuschka.
   Тюркские и персидские слова, общие для обоих языков: Diwan — «диван», Kiosk — «киоск», Joghurt, Kaffee — «кофе».
3. **Ловушки чтения** — со знаками МФА, как в словарях: ei [aɪ] (mein [maɪn]), ie [iː] (Liebe [ˈliːbə]),
   eu и äu [ɔʏ] (neu [nɔʏ], Häuser), sch [ʃ], st и sp в начале корня [ʃt], [ʃp] (Stuhl [ʃtuːl], Spiegel),
   z [ts] (Zimmer), v [f] (Vater [ˈfaːtɐ]; в заимствованиях [v]: Vase), w [v] (Wasser), ß [s] (Straße),
   s перед гласным [z] (sagen [ˈzaːɡn̩]), ch [x] после a, o, u (Nacht) и [ç] после e, i, ä, ö, ü и согласных
   (ich), -ig [ɪç] (zwanzig), оглушение на конце (Tag [taːk], Rad [ʁaːt]), h после гласного не читается и
   удлиняет его (Uhr [uːɐ̯]), r в конце слога почти гласная (der [deːɐ̯]). Ложные друзья: Feuilleton — отдел
   культуры, а не фельетон; Familie — семья, а не фамилия (фамилия — der Familienname); Akademiker — человек с
   высшим образованием, а не академик. Где к месту — Кипр: по-немецки Zypern [ˈtsyːpɐn] (и z, и y — ловушки);
   немецкую речь там слышно часто — немцы среди главных гостей острова.
4. **Созвучие для запоминания** — только с пометой «созвучие:» и не выдавая его за родство слов.

Правила: только проверенная этимология (сомневаешься — не пиши; предание — с пометой «по преданию»); коротко —
одна-две фразы, до ~200 знаков; не ко всем словам — только где есть настоящая зацепка; без «|» внутри.

**Разметка в строке** — когда слово или оборот **здесь** значит не то, что в словаре: идиомы, разделённые
глаголы, игра слов, прозвища, редкие значения, сокращения:

```
de: „{Das Eis ist gebrochen|«Лёд тронулся»: дело пошло}, meine Herren Geschworenen!“
```

Не переписывай немецкую фразу ради подсказки: если запись общего словаря в твоём месте неточна — поставь
разметку {…|…} в строке. Подсказка показывается при наведении на любое слово оборота. Слово — буквы с апострофом
внутри (geht’s, gibt’s); апостроф на конце (Bruns’) к слову не относится; дефис делит слово (Semaschko-Wohnheim —
два слова, оба нужны в словаре); цифры — не слово (точка после порядковой цифры «15.» подсказки не требует).
Длинное сложное слово, которое по частям не понять (Ziehungskommission, Hockerjäger), — своей записью в словаре;
сокращения (z. B., d. h.) — лучше не ставить, а если нужны (документы, вывески) — разметкой:
`{d. h.|то есть (das heißt)}`. Внутри `{…|…}` нельзя «{», «}» и «|».

## Проверка

```
node scripts/i18n.mjs check chN --lang=de      — сколько строк переведено, сколько слов без подсказки, ошибки
node scripts/i18n.mjs missing chN --lang=de    — список слов без подсказки (заготовка для lex/chNN.txt)
node scripts/i18n.mjs lexstat --lang=de        — по файлам словаря: сколько записей с разбором, сколько заметок
```

Глава готова, когда `check` пишет «готова»: все строки переведены, у всех слов есть подсказка, ошибок нет.
Игра при сборке берёт главу из `ready.txt` и не пропустит её с дырами (если позже поменяется русский текст —
`extract chN --lang=de` добавит новые строки, их нужно перевести).
