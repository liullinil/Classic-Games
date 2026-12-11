# Перевод на испанский — режим «Español»

Для кого: русскоязычный читатель, который учит **испанский**. В игре он переключает текст на испанский,
наводит мышь на слово (на телефоне — касается его) и видит перевод **этого слова в этом месте**, разбор формы,
словарную форму и «как запомнить». Кнопка «Абзац по-русски» показывает текст Ильфа и Петрова.

Перевод делаем **сами, с русского**. Изданные испанские переводы романа (все «Las doce sillas» разных лет и
любые другие) защищены авторским правом — не вспоминать, не сверяться и не пересказывать их; переводить заново.
Короткие буквальные кальки, которые напрашиваются сами («el gran combinador»), — можно.

## Файлы

| Файл | Что |
| --- | --- |
| `chNN.txt` | строки главы: `ru:` — строка, как её показывает игра (**не менять**), `es:` — перевод |
| `lex/names.txt` | имена собственные — единая передача на всю книгу (заводит главный редактор) |
| `lex/basic.txt` | основные слова: артикли, местоимения, ser / estar / haber / tener / ir и другие частые глаголы в частых формах, предлоги, союзы, наречия, обращения, числительные, время и самые частые сквозные слова (silla, juego, brillantes…) — в главах их не повторять |
| `lex/chNN.txt` | словарь форм, впервые встреченных при переводе главы NN (и новые имена этой главы) |
| `notes/chNN.txt` | «как запомнить» — к словарным формам, впервые появившимся в `lex/chNN.txt` |
| `book.txt` | имена говорящих (ярлык над репликой), заголовки глав и частей |
| `ui.txt` | надписи книги для интерфейса (заглавие, «три лица», описания глав) — без подсказок |
| `ready.txt` | главы, перевод которых вышел в игру |

Заготовку `chNN.txt` делает `node scripts/i18n.mjs extract chN --lang=es` (перевод, который уже есть, сохраняется).
Если строка главы есть и в `book.txt` (имя говорящего как заголовок записи, заголовок главы) — перевод
должен совпадать с `book.txt` (проверяется).
Над строкой — комментарий: кто говорит, выбор ли это, предмет, вывеска, подпись места или времени.
Сам сценарий главы — `books/twelve-chairs/story/chNN.ink`: в нём видно, где что происходит.

## Как переводить

1. **Язык** — современный литературный испанский **Испании** (castellano peninsular) по норме RAE и ASALE:
   орфография — «Ortografía de la lengua española» (2010), слова — словарь DLE. Слова — испанские, не
   латиноамериканские: piso (квартира), coche, billete, americana (пиджак), gafas, tranvía, acera, tienda;
   множественное «вы» для тех, кому говорят «ты», — vosotros. Не слишком современный: без сленга XXI века, но и без
   нарочитой старины — так, как написали бы хорошую испанскую прозу о 1927 годе.
   Орфография 2010 года: solo, este, ese, aquel, guion, fue, dio, vio — **без** знака ударения; прописные —
   **со** знаком (ÉL, PELUQUERÍA); «o» между цифрами — без знака (2 o 3).
2. **Знаки.** Кавычки — «…», внутри — “…”, ещё глубже — ‘…’. Вопрос и восклицание — с перевёрнутым знаком
   в начале **того места, где начинается вопрос**: ¿Qué? ¡Bonjour! Pero, ¿dónde está?; вопрос-восклицание —
   ¡¿Qué?! Точка, которой кончается фраза, ставится и после закрывающей кавычки, скобки, тире — даже если
   внутри уже есть «!» или «?»: Gritó «¡Bonjour!». Апостроф ’ в испанском почти не нужен — только в чужих
   именах (d’Artagnan). Многоточие — «…» одним знаком.
3. **Тире.** Длинное тире (raya, «—») — для реплик (п. 6) и для вставок: вплотную к вставке, с пробелом снаружи,
   и закрывающее ставится даже перед точкой: «El gran combinador —así lo llamaban— sonrió.»,
   «Esperó a Emilio —un buen amigo—.» Русское тире-связка → глагол, запятая или двоеточие:
   «Знойная женщина — мечта поэта» → «Mujer tórrida, sueño de poeta». Тире-пауза перед неожиданным концом
   фразы → двоеточие, запятая или многоточие: «…мыло, кролики — и всё ради свечного заводика» →
   «…jabón, conejos… y todo por una fabriquita de velas». Промежуток чисел — дефисом: 1914-1917, capítulos I-XL.
4. **Точно и живо.** Смысл, порядок мыслей, интонация и юмор Ильфа и Петрова — как в подлиннике; не упрощать
   и не пересказывать. Их юмор — в точном слове, в пародии на газетный, канцелярский и высокий слог, в
   невозмутимом тоне рассказчика: это всё должно остаться. Читатель учит язык по этому тексту: испанский должен
   быть правильным и естественным, без кальки с русского там, где испанец сказал бы иначе. Длинные русские
   фразы можно перестроить, но не терять ни одной детали.
5. **Одна строка `ru` — одна строка `es`.** Ничего не объединять и не делить. В вывесках и стихах строк через
   « / » столько же, сколько в оригинале (проверяется).
6. **Реплики** — как в испанской прозе. Русская строка-реплика начинается с «— » (тире и пробел) → испанская
   начинается с «—» **без пробела**. Слова автора — между тире, тире вплотную к ним, со строчной буквы; знак
   самой реплики (¿?, ¡!, …) остаётся перед тире, а запятая или точка, которые относятся к фразе, — после
   закрывающего тире; русская запятая перед «— сказал он» исчезает:

   ```
   ru: — Бонжур! — пропел Ипполит Матвеевич самому себе, спуская ноги с постели.
   es: —¡Bonjour! —canturreó Ippolit Matvéyevich para sí, bajando los pies de la cama.
   ru: — Эпполе-эт, — прогремела она, — сегодня я видела дурной сон.
   es: —Eppole-et —tronó ella—, esta noche he tenido un mal sueño.
   ru: — Почет дорогому гостю! — прокричал он скороговоркой, завидев Ипполита Матвеевича. — С добрым утром!
   es: —¡Honor al querido huésped! —gritó de corrido al ver a Ippolit Matvéyevich—. ¡Buenos días!
   ru: — Мр-мр-мр, — попробовал Ипполит Матвеевич. Но три пары глаз глядели так преданно, что пришлось ответить по-человечески.
   es: —Mr-mr-mr —probó Ippolit Matvéyevich. Pero tres pares de ojos lo miraban con tanta devoción que tuvo que contestar como Dios manda.
   ru: — Почет дорогому гостю, — улыбнулся Ипполит Матвеевич. — Что скажешь?
   es: —Honor al querido huésped. —Ippolit Matvéyevich sonrió—. ¿Qué me cuentas?
   ```

   - слова автора в конце строки — без закрывающего тире; если после них реплика продолжается — закрывающее
     тире и знак: «—, …», «—. …»; если продолжается повествование — закрывающего тире нет (четвёртый образец);
   - слова автора без глагола речи (улыбнулся, вздохнул, оглянулся) по норме RAE отделяются от реплики точкой
     и начинаются с прописной (пятый образец); можно и дать глагол речи: «—dijo sonriendo Ippolit Matvéyevich—»;
   - реплика, которая продолжается в следующей строке-абзаце, — следующая строка снова начинается с «—»;
   - чужая речь внутри повествовательной строки (после двоеточия, без своего абзаца) — в кавычках:
     «Y dijo: «No».»;
   - выборы игрока (кнопки) — без тире и кавычек, если в оригинале их нет; «Бонжур!» в ёлочках → «¡Bonjour!»;
   - крылатая фраза (строка с комментарием «крылатая фраза») — тем же текстом, что в самой реплике, без тире и
     слов автора: «¡El hielo se ha puesto en marcha, señores del jurado!».
7. **«Ты» и «вы»** — как в подлиннике: «ты» → tú; «вы» одному → usted (глагол в 3 л.: ¿Cómo está usted?;
   само usted испанец пишет не в каждой фразе — где ясно и без него, опускать); «вы» многим → ustedes (вежливо:
   публика, граждане, шахматисты в Васюках) или vosotros (тем, кому каждому говорят «ты»: детям, своим).
   Остап с незнакомыми и с Воробьяниновым — на usted; сорвавшись на «ты» в подлиннике — на tú и здесь
   («¡Ahí tienes la milicia!»). Воробьянинов и Лиза — usted; отец Федор и матушка — tú.
   Обращения: гражданин → ciudadano, товарищ → camarada, господа → señores, мадам → madame, месье → monsieur;
   имя-отчество в обращении остаётся: «¡Ippolit Matvéyevich!».
8. **Имена** — только как в `lex/names.txt`. Новое имя: передать латиницей по правилам ниже, записать в
   `lex/chNN.txt` своей главы. Отчества остаются: Ippolit Matvéyevich, Klavdia Ivánovna.
9. **Реалии** — понятно для испанца: загс → el registro civil, рубль → el rublo, копейка → el copec (мн. ч.
   copecs), губерния → la provincia, уезд → el distrito, пенсне → los quevedos; советские сокращения — смыслом, а
   точное слово оригинала — в подсказке: `{la Asistencia Social|«собес» — отдел социального обеспечения}`.
   Ложные друзья: экзекуция — не ejecución (казнь), а el escarmiento; фельетон — не folletín (роман с
   продолжением), а la crónica satírica; фамилия — el apellido (familia — семья); магазин — la tienda (magacín —
   журнал); кабинет — el despacho; бюро (контора) — la oficina (buró — письменный стол); артист — el actor.
10. **Чужие словечки героев** (французские, немецкие, латинские, украинские) — в их собственном написании, с
    подсказкой: `{Bonjour|«бонжур» (фр.) — «добрый день»}`, `{Gut Morgen|«гут морген» (нем.) — «доброе утро»}`.
    Русские слова, которые есть в DLE, — по-испански и без кавычек: rublo, copec, versta, samovar, mujik, pope,
    zar, troika, balalaica, dacha. Названия газет, учреждений, вывески — переводить по смыслу.
11. **Канцелярит** (протоколы, приказы, объявления, газетный штамп) — испанским канцелярским слогом: «Por la
    presente se pone en conocimiento…», «El abajo firmante…», «a los efectos oportunos». Смешно у Ильфа и
    Петрова именно столкновение этого слога с жизнью — его не сглаживать.
12. **Вывески, надписи, телеграммы** — коротко, как настоящие испанские: «Peluquería», «Se alquila». Прописные
    в оригинале — прописные и здесь, со знаками ударения. Телеграмма — телеграфным слогом, без артиклей и лишних
    предлогов.
13. **Стихи** (Ляпис, романсы, Пушкин, Лермонтов) — стихами: размер и, где выходит, рифма; строк через « / »
    столько же. Если пришлось отойти от смысла — буквальный смысл в подсказке. Готовые испанские переводы
    русских стихов не брать — переводить заново.
14. **Игра слов** — воссоздавать по-испански, русскую игру — в подсказке. Готовые решения — в таблице ниже
    («Конгениально», «Провал», «Нечистая пара», «предводитель команчей», «Ляпсус»).
15. **Числа, деньги, даты, время.** Даты: «el viernes 15 de abril de 1927», подпись-заголовок —
    «Viernes, 15 de abril de 1927»; месяцы и дни недели — со строчной, праздник — с прописной (el Primero de
    Mayo); время — «a las siete y media», в документах «a las 7.30». Числа: тысячи — пробелом с пяти знаков
    (10 000; но 1927, 2500), дробь — запятой (3,5); порядковые — 1.º, 2.ª; № → n.º («la casa n.º 5»).
    Деньги — rublo(s), copec(s), chervónets; в речи суммы словами («doscientos treinta rublos»), в документах
    и вывесках — как в оригинале.
16. **Строки «дописано для игры»** (комментарий) — тоже переводить; выборы — коротко, как кнопка.
    Выбор-действие — инфинитивом, как в оригинале: «Промолчать и пошевелить усами» → «Callar y mover el
    bigote»; выбор-реплика с «— » — как реплика (п. 6).

### Передача имён

| буква | как | примеры |
| --- | --- | --- |
| а, б, в, д, з, к, л, м, н, о, п, р, с, т, у, ф | a, b, v, d, z, k, l, m, n, o, p, r, s, t, u, f | Ostap, Bruns, Kuznetsova |
| г | g; перед e, i — **gu** (иначе прочтут [x]) | Gavrilin, Guenrietta, Serguéi, Yevgueni, Gueorgui |
| е | e после согласной; **ye** в начале слова и после гласной; **ie** после ь, ъ | Petrov; Yelena, Matvéyevich, Gritsatsúyeva; Diádiev, Emílievich |
| ё | **io** после согласной и ь; yo в начале и после гласной; **o** после ж, ч, ш, щ | Fiódor, Seriozha, Stiopa, Kochkariov; Kalachov, Kalanchóvskaya |
| ж | zh | Seriozha, Nizhni |
| и | i | Ippolit, Kisa |
| й | i в дифтонге; y перед гласной; -ий на конце → -i, -ый → -y | Nikolái, Varfoloméi, Trubetskói, Mijáilovich; Kisliarski, Jarlampi |
| х | **j** | Tijon, Petújova, Míjelson, Treújov |
| ц | ts | Gritsatsúyeva, Persitski |
| ч, ш, щ | ch, sh, shch | Charúshnikov, Sashjen, Shchukin |
| ъ, ь | не пишутся; ь перед гласной → i | Ilf; Vorobiáninov, Agafia, Iliá |
| ы | y (устоявшиеся названия — без знака ударения, как в испанских справочниках) | Cheboksary, Mineralnye Vody |
| э | e | Ernest, Élochka |
| ю | yu в начале и после гласной; **iu** после согласной и ь | Vasiukí, Ernestulia |
| я | ya в начале и после гласной; **ia** после согласной и ь; ударное -ия на конце → -ía | Yákov, Yalta; Liapis, Kolia, Klavdia; María |
| дж | dzh | Majindzhauri |
| двойные согласные | сохраняются, кроме лл → l (испанское ll читается [ʝ]) | Ippolit, Avessalom, Guenrietta; Élochka |

**Ударение** — знаком по правилам испанского (так пишут русские имена RAE и испанские издательства):
- слово на гласную, n или s с ударением на предпоследнем слоге — без знака: Kisa, Tijon (Ти́хон), Aljen,
  Gavrilin, Podkoliosin; с ударением на последнем — со знаком: Stepán, Vasiukí, Konstantín, Kurá;
- слово на другую согласную с ударением на последнем слоге — без знака: Ostap, Bezenchuk, Kalachov, Kochkariov;
  на предпоследнем — со знаком: Bénder, Fiódor, Polésov, Víktor, Iznurénkov;
- ударение на третьем слоге от конца и раньше — всегда со знаком: Vorobiáninov, Matvéyevich, Ivánovna,
  Petújova, Stargórod, Vladímirovich;
- ia, ie, io, iu, ai, ei, oi, au, eu — по-испански один слог: если ударение на i или u рядом с a, e, o — знак
  на i/u всегда (María, Treújov); если на a, e, o — по общим правилам (Fiódor, Diádiev, Varfoloméi, Trubetskói);
- ударение неизвестно — не угадывать: проверить по словарю имён или оставить без знака и написать в отчёте.

Чужие (не русские) имена — в их собственном написании: Konrad, Berthold Schwarz, Pierre, Marie, Leopold,
Gambs, Esmarch, Pfeferkorn, Rubens, Vanderbilt, Lasker; испанские — как есть: José Raúl Capablanca y Graupera.
Устоявшиеся испанские формы — для известных мест и людей: Moscú, París, San Petersburgo (Petersburgo), Odesa,
Kiev, Tiflis, Batum, Bakú, Járkov, Rostov, Yalta, Crimea, el Cáucaso, el Volga, Sebastopol, Stalingrado,
Nizhni Nóvgorod, Piatigorsk, Vladikavkaz, Vorónezh, Leningrado, Pushkin, Lérmontov, Plejánov, Chamberlain; цари — испанскими
именами: Alejandro III, Nicolás II.

**Склонения нет**: con Ostap, a Kisa, la casa de Vorobiáninov. Семья — артиклем во множественном числе, фамилия
не меняется: los Vorobiáninov, los Kalachov, los Shchukin, los Pfeferkorn. Женские фамилии — как в русском:
madame Petújova, la viuda Gritsatsúyeva, Élochka Shchúkina, Liza Kalachova, Guenrietta Kisliárskaya.

**Отчества** — как в русском (Ippolit Matvéyevich, Yelena Stanislávovna); разговорное «Варфоломеич» —
Varfoloméich. **Уменьшительные** — не заменять испанскими -ito, а передавать (значение — в подсказке словаря):
Kisa, Kisulia, Osia (Ося — Остап), Élochka, Katia, Kátenka, Kolia, Liza, Stiopa, Seriozha, Fedia, Nikesha,
Vladia, Ernestulia. Прозвища со смыслом — переводить: «Твой Суслик» → «Tu Ardillita»; Ляпсус → Liapsus (как
лат. и исп. lapsus «промах»).

Главные имена и места (все — в `lex/names.txt`):

| по-русски | по-испански |
| --- | --- |
| Ипполит Матвеевич Воробьянинов; Киса, Кисуля | Ippolit Matvéyevich Vorobiáninov; Kisa, Kisulia |
| Клавдия Ивановна Петухова (мадам Петухова); Мари; Мария | Klavdia Ivánovna Petújova (madame Petújova); Marie; María |
| Остап Бендер; Ося; Остап-Сулейман-Берта-Мария Бендер-бей | Ostap Bénder; Osia; Ostap-Suleimán-Berta-María Bénder-bey |
| отец Федор Востриков; Федя; Катерина Александровна; Катя, Катенька | el padre Fiódor Vóstrikov; Fedia; Katerina Aleksándrovna; Katia, Kátenka |
| Евстигнеев (обедает у Востриковых) | Yevstignéyev |
| Безенчук; мадам Кузнецова; Прусис | Bezenchuk; madame Kuznetsova; Prusis |
| «Пьер и Константин» (он же Андрей Иванович); провизор Леопольд Григорьевич Липа | «Pierre y Konstantín» (Andréi Ivánovich); el boticario Leopold Grigórievich Lipa |
| Тихон; Альхен (Александр Яковлевич); Сашхен (Александра Яковлевна); Паша Эмильевич | Tijon; Aljen (Aleksandr Yákovlevich); Sashjen (Aleksandra Yákovlevna); Pasha Emílievich |
| Виктор Михайлович Полесов; Елена Станиславовна Боур | Víktor Mijáilovich Polésov; Yelena Stanislávovna Bour |
| вдова Грицацуева | la viuda Gritsatsúyeva |
| Варфоломей Коробейников (Варфоломеич) | Varfoloméi Korobéinikov (Varfoloméich) |
| инженер Треухов; Гаврилин | el ingeniero Treújov; Gavrilin |
| Харлампий Кислярский; Генриетта Кислярская; Дядьев; Чарушников; Никеша; Владя | Jarlampi Kisliarski; Guenrietta Kisliárskaya; Diádiev; Charúshnikov; Nikesha; Vladia |
| Конрад Карлович Михельсон | Konrad Kárlovich Míjelson |
| генеральша Попова; Алексей Буланов | la generala Popova; Alekséi Bulánov |
| Иванопуло; Коля и Лиза Калачовы (Елизавета Петровна) | Ivanópulo; Kolia y Liza Kalachov (Yelizaveta Petrovna) |
| Эллочка Щукина; Эрнест Павлович Щукин; Эрнестуля | Élochka Shchúkina; Ernest Pávlovich Shchukin; Ernestulia |
| Фима Собак; Авессалом Владимирович Изнуренков | Fima Sobak; Avessalom Vladímirovich Iznurénkov |
| Персицкий; Наперников; Авдотьев; Степа; маэстро Судейкин | Persitski; Napérnikov; Avdótiev; Stiopa; el maestro Sudeikin |
| Никифор Ляпис-Трубецкой; Ляпсус; Гаврила (герой его стихов) | Nikífor Liapis-Trubetskói; Liapsus; Gavrila |
| Яков Менелаевич; Симбиевич-Синдиевич; Ник. Сестрин | Yákov Meneláyevich; Simbiévich-Sindiévich; Nik. Sestrin |
| Подколесин, Кочкарев, Агафья Тихоновна, Степан («Женитьба») | Podkoliosin, Kochkariov, Agafia Tíjonovna, Stepán |
| Галкин, Палкин, Малкин, Чалкин и Залкинд; монтёр Мечников; Сережа | Galkin, Palkin, Malkin, Chalkin y Zálkind; el electricista Méchnikov; Seriozha |
| инженер Брунс; Мусик; царица Тамара | el ingeniero Bruns; Músik; la reina Tamara |
| Пфеферкорны; Рубенс; Капабланка; Ласкер; Вандербильт; Гамбс; Бертольд Шварц; Эсмарх | los Pfeferkorn; Rubens; Capablanca; Lasker; Vanderbilt; Gambs; Berthold Schwarz; Esmarch |
| Старгород; уездный город N.; Москва; Васюки; Нью-Васюки | Stargórod; la ciudad de distrito N.; Moscú; Vasiukí; Nueva Vasiukí |
| Перелешинский переулок; улица Плеханова; Гусище; Каланчевская площадь | la travesía Pereléshinski; la calle Plejánov; Gusishche; la plaza Kalanchóvskaya |
| Нижний Новгород; Чебоксары; Сталинград; Волга | Nizhni Nóvgorod; Cheboksary; Stalingrado; el Volga |
| Пятигорск; Машук; Бештау; Минеральные Воды; Кавказ | Piatigorsk; el Mashuk; el Beshtáu; Mineralnye Vody; el Cáucaso |
| Владикавказ; Дарьял; Терек; Кура; Арагва; Сиони | Vladikavkaz; Darial; el Térek; el Kurá; el Aragvi; Sioni |
| Тифлис; Батум; Махинджаури; Ялта; Крым; Севастополь; Одесса | Tiflis; Batum; Majindzhauri; Yalta; Crimea; Sebastopol; Odesa |
| Париж; Самара; Ростов; Харьков; Баку; Воронеж; Петербург; Россия | París; Samara; Rostov; Járkov; Bakú; Vorónezh; Petersburgo; Rusia |

## Сквозные слова (единые на всю книгу)

Как в заголовках и ярлыках (`book.txt`) — так и в тексте глав. Существительные — с артиклем, чтобы был виден род:

| по-русски | по-испански |
| --- | --- |
| отец Федор (в тексте; обращение — «¡Padre Fiódor!») | el padre Fiódor |
| предводитель дворянства | el mariscal de la nobleza |
| «предводитель команчей» (Остап о Воробьянинове) | «el mariscal de los comanches» |
| делопроизводитель загса; загс | el escribiente del registro civil; el registro civil |
| пенсне (Ипполита Матвеевича) | los quevedos |
| матушка (жена священника) / обращение к ней отца Федора | la mujer del pope / «mujer», «Katia», «querida» |
| мадам Петухова, мадам Кузнецова | madame Petújova, madame Kuznetsova (madame — со строчной) |
| гробовых дел мастер; похоронное бюро «Нимфа»; «нимфы» | el maestro de ataúdes; la funeraria «Ninfa»; las «ninfas» (три хозяина — los tres «ninfas») |
| «туды его в качель» (Безенчук) | «¡que lo zurzan!» |
| дворник; дворницкая | el portero; la portería |
| беспризорный | el golfillo |
| слесарь; слесарная мастерская; слесарь-интеллигент | el cerrajero; el taller de cerrajería; el cerrajero intelectual |
| гадалка | la adivina |
| завхоз | el ecónomo |
| извозчик / лихач | el cochero / el cochero de postín |
| пенал (комната в общежитии) | el plumier |
| шкатулка (тёщина) | el cofrecito |
| гостиный / столовый / спальный гарнитур | el juego de salón / de comedor / de dormitorio |
| стул; кресло; полукресло; табурет | la silla; el sillón; la silla de brazos; el taburete |
| брильянты | los brillantes |
| концессия / концессионеры | la concesión / los concesionarios |
| компаньон | el socio |
| студент; общежитие; мезонин | el estudiante; la residencia (de estudiantes); la buhardilla |
| общежитие имени Семашко; …имени монаха Бертольда Шварца | la residencia Semashko; la residencia Monje Berthold Schwarz |
| Изнуренков: «Высокий класс!»; «душечка»; острить, острота | «¡De primera!»; «cielito»; hacer chistes, una agudeza |
| этажи: по-испански первый этаж — planta baja | второй этаж → el primer piso (с подсказкой) |
| лестничная площадка; полтинник | el rellano; medio rublo (moneda de cincuenta copecs) |
| матрацевладелец (шутл.) | el colchonteniente (как «terrateniente», с подсказкой) |
| финагент | el inspector de Hacienda |
| управдом; домоуправление | el administrador de la finca; la administración de la finca |
| газета «Старгородская правда» | «La Verdad de Stargórod» |
| Курский, Рязанский… вокзал; Октябрьский вокзал | la estación de Kursk, de Riazán…; la estación de Octubre |
| жёсткий вагон; жёсткий бесплацкартный | el vagón de tercera (de asientos duros); de tercera, sin plaza reservada |
| статистика; перепись; средний гражданин | la estadística; el censo; el ciudadano medio |
| полка в поезде | la litera (la litera de arriba) |
| примус; керосинка | el primus; el hornillo de petróleo |
| переулок | la travesía |
| жилтоварищество | la cooperativa de inquilinos |
| барин (в повествовании; обращение «Барин!») | el amo; «¡Señor!» |
| батюшка (священник; обращение «Батюшка!») | el pope; «¡Padre!» |
| сан; снять сан; обновленцы | el sacerdocio; colgar los hábitos; los renovacionistas |
| военкомат; алименты | la oficina de reclutamiento; la pensión alimenticia |
| эмигрант (белый) | el emigrado (blanco) |
| ГПУ; СССР; т. (товарищ) перед фамилией | la GPU; la URSS; cam. |
| гривенник; трёшка | una moneda de diez copecs; un billete de tres rublos |
| червонец; золотая десятка | el chervónets (billete de diez rublos; мн. ч. тоже chervónets); la moneda de oro de diez rublos |
| «Лёд тронулся, господа присяжные заседатели!» | «¡El hielo se ha puesto en marcha, señores del jurado!» (подсказка: «Лёд тронулся» — дело пошло) |
| милиция; милиционер | la milicia; el miliciano |
| жилотдел | el departamento de vivienda |
| ордер; архивариус | la orden (de entrega); el archivero |
| схимник; старец; отшельник | el monje asceta; el stárets; el ermitaño |
| «папаша» (Остап — священнику) | «padrecito» |
| Старкомхоз | los Servicios Municipales de Stargórod |
| губисполком; губерния, губернский | el Comité Ejecutivo Provincial; la provincia, provincial |
| депо; трибуна; кинохроника | las cocheras; la tribuna; el noticiario |
| субботник; хозрасчёт | el sábado de trabajo voluntario; la autofinanciación |
| номера «Сорбонна» | la pensión «Sorbona» |
| 2-й дом Старсобеса; собес; богадельня | la Casa n.º 2 de la Asistencia Social de Stargórod; la Asistencia Social; el asilo |
| штиблеты | los botines |
| агрономша | la mujer del agrónomo |
| буфет (на вокзале, в театре) | el bufé |
| проводник (в поезде) / кондуктор (в поезде; в трамвае) | el encargado del vagón / el revisor; el cobrador |
| экзекуция | el escarmiento |
| газета «Станок» | «El Torno» |
| редакция; секретарь редакции; редактор | la redacción; el secretario de redacción; el director |
| рубрика; полоса; номер газеты | la sección; la página; el número |
| передовая; фельетон; заметки-«мелочи» | el editorial; la crónica satírica; los sueltos |
| рабкор; репортёр | el corresponsal obrero; el reportero |
| местком; нарсуд | el comité sindical; el tribunal popular |
| «Вывожу мебель!» | «¡Me llevo los muebles!» |
| гр. (гражданин) перед фамилией | ciud. |
| карикатура; карикатурист | la caricatura; el caricaturista |
| облигация (займа); комсомолец | la obligación; un komsomol (miembro del Komsomol) |
| «Суд и быт» (и прозвище) | «Tribunales y Costumbres» |
| краска «Титаник» | el tinte «Titanic» |
| театр Колумба; колумбовцы | el teatro Colón; los colombinos |
| администратор (театра) | el administrador |
| кружка Эсмарха | un irrigador de Esmarch |
| женихи (в «Женитьбе») | los pretendientes |
| монтёр; электротехник | el electricista; el electrotécnico |
| «Конгениально!» (Остап) | «¡Congenial!» (подсказка: Остап хочет сказать «гениально»; congenial — «равный по духу») |
| «Женитьба» (Гоголь) | «El casamiento» |
| вещественное оформление; звуковое оформление; автор спектакля | la ambientación material; la ambientación sonora; el autor del espectáculo |
| Галкин, Палкин, Малкин, Чалкин и Залкинд | Galkin, Palkin, Malkin, Chalkin y Zálkind |
| тираж; тиражная комиссия; плавучий тираж | el sorteo; la comisión del sorteo; el sorteo flotante |
| выигрышный заём; госзаймы | el empréstito con premios; los empréstitos del Estado |
| пароход; дебаркадер; пристань | el vapor; el embarcadero flotante; el muelle |
| грузчики; крючники | los cargadores; los estibadores |
| тиражный ковчег | el arca del sorteo (arca — ж. р., но el arca) |
| регистратура | la ventanilla de registro |
| кумач; транспарант; плакат | el percal rojo; la pancarta; el cartel |
| Наркомфин; НКПС | el Comisariado del Pueblo de Finanzas; el Comisariado del Pueblo de Vías de Comunicación |
| Батум; Каланчёвская площадь | Batum; la plaza Kalanchóvskaya |
| камердинер | el ayuda de cámara |
| пивная «Орел»; клуб железнодорожников | la cervecería «El Águila»; el club de los ferroviarios |
| Кура; Арагва; Сиони; «сионские дети» (мальчишки из грузинского селения Сиони на Военно-Грузинской дороге — не библейский Сион) | el Kurá; el Aragvi; Sioni; los niños de Sioni |
| чурек | el churek (pan plano) |
| гостиницы «Франция», «Ориант»; газета «Заря Востока» | el hotel «Francia»; el «Orient»; «La Aurora de Oriente» |
| верста | la versta |
| духан; духанщик | el duján; el tabernero |
| «Не корысти ради, а токмо волею пославшей мя жены» | «No por mor de lucro, mas tan solo por voluntad de la esposa que enviome» (нарочно старинно) |
| инженер Брунс; «Мусик» | el ingeniero Bruns; «Músik» |
| Зеленый Мыс; Махинджаури; Батумский ботанический сад | el Cabo Verde; Majindzhauri; el Jardín Botánico de Batum |
| ресторанчик «Финал»; пароход «Ленин»; пароход «Скрябин» | el restaurantito «Final»; el vapor «Lenin»; el vapor «Skriabin» |
| парк «Цветник» (Пятигорск); Провал | el parque «Parterre»; el Hundimiento (подсказка: «провал» — и пропасть, и крах; hundimiento — тоже) |
| «Месье, же не манж па сис жур…» | французский и немецкий — в их написании, с ошибками героя: «Monsieur, je ne mange pas six jours…» |
| бывший депутат Государственной думы | un antiguo diputado de la Duma del Estado |
| нарзан; Лермонтов | el narzán; Lérmontov |
| Военно-Грузинская дорога; Дарьял; Владикавказ | la Carretera Militar de Georgia; Darial; Vladikavkaz |
| шахматы: доска; фигуры; пешка; ладья; слон; конь; ферзь; король | el ajedrez: el tablero; las piezas; el peón; la torre; el alfil; el caballo; la dama; el rey |
| ход; дебют; эндшпиль; мат; шах; шашки | la jugada; la apertura; el final; el mate; el jaque; las damas |
| гроссмейстер; сеанс одновременной игры | el gran maestro; una sesión de simultáneas |
| «Плодотворная дебютная идея» | «Una fecunda idea de apertura» |
| «Клуб четырех коней»; шахсекция | «El Club de los Cuatro Caballos»; la sección de ajedrez |
| клуб «Картонажник»; гостиница «Проходная пешка» | el club «El Cartonero»; el hotel «Peón Pasado» |
| Васюки; васюкинцы; Нью-Васюки; Нью-Москва | Vasiukí; los vasiukinos; Nueva Vasiukí; Nueva Moscú |
| «Остапа понесло» | «Ostap se embaló» |
| пижоны; пижонство | los pardillos; cosa de pardillos |
| Минеральные Воды | Mineralnye Vody |
| Остап-Сулейман-Берта-Мария Бендер-бей | Ostap-Suleimán-Berta-María Bénder-bey |
| ездить зайцем | viajar de polizón (colarse sin billete) |
| духовой оркестр | la banda de música |
| охотник за табуретками | el cazador de taburetes |
| пассив / актив | el pasivo / el activo |
| «Есть!» (Остап) | «¡Lo tengo!» |
| пластинка мастера Гамбса (дореформенная орфография) | нарочито старинный испанский, с «á» XIX века: «Con esta silla de brazos / el maestro Gambs / da principio á una nueva partida de muebles. / Año de 1865. S. Petersburgo.» |
| «Союз меча и орала» | «La Unión de la Espada y el Arado» |
| «гигант мысли, отец русской демократии, особа, приближенная к императору» | «un gigante del pensamiento, padre de la democracia rusa, persona allegada al emperador» |
| «Заграница нам поможет» | «El extranjero nos ayudará» |
| «Твой Суслик»; «Суслик!» | «Tu Ardillita»; «¡Ardillita!» |
| «Молитесь на меня» | «¡Adóreme!» |
| сын турецкоподданного | el hijo de un súbdito turco |
| «Заседание продолжается» | «La sesión continúa» |
| Великий комбинатор | el gran combinador |
| «Командовать парадом буду я!» | «¡El desfile lo mando yo!» |
| «Утром деньги — вечером стулья» | «Por la mañana, el dinero; por la tarde, las sillas» |
| «ключ от квартиры, где деньги лежат» | «la llave del piso donde está el dinero» |
| «Почём опиум для народа?» | «¿A cuánto está el opio del pueblo?» |
| «Знойная женщина — мечта поэта» | «Mujer tórrida, sueño de poeta» |
| профсоюзный билет; совслужащий; нэп, нэпман | el carné sindical; el empleado soviético; la NEP, el nepman |
| Дом народов | la Casa de los Pueblos |
| губернатор; городской голова («Союз меча и орала») | el gobernador; el alcalde |
| аукцион; аукционный зал | la subasta; la sala de subastas |
| гражданин, граждане / товарищ | ciudadano, ciudadanos / camarada |

Новое сквозное слово, которого нет в таблице, — как решил, так и пиши одинаково по всей главе и упомяни в отчёте.

### Словарь Эллочки (главы XXII, XXV, XXVIII, XXXVI)

| по-русски | по-испански |
| --- | --- |
| Хамите / Хамишь | No sea grosero / No seas grosero |
| Хо-хо! | ¡Jo, jo! |
| Знаменито | ¡Famoso! (подсказка: у Эллочки — «отлично») |
| Мрачный / Мрак | Tenebroso / ¡Tinieblas! |
| Жуть / Жуткий | ¡Horror! / Horroroso |
| Парниша | chaval |
| Не учите меня жить | No me enseñe a vivir |
| Как ребёнка | Como a un niño |
| Кр-р-расота! | ¡Pr-r-recioso! |
| Толстый и красивый | Gordo y guapo |
| Поедем на извозчике / в таксо | Vamos en coche de caballos / Vamos en taxo |
| У вас вся спина белая | Tiene usted toda la espalda blanca |
| Подумаешь | ¡Vaya cosa! |
| Эрнестуля; ласкательное -уля | Ernestulia; -ulia (Mishulia, Zinulia) |
| Ого! / Шутите! | ¡Caramba! / ¡Bromea usted! |
| ситечко; Вандербильдиха | el colador de té; la Vanderbilt |

## Подсказки к словам

У **каждого** испанского слова должна быть подсказка — из словаря или из разметки в строке.

**Словарь форм** (`lex/chNN.txt`), строка на форму:

```
форма = [разбор] перевод формы | лемма = перевод леммы
```

- *форма* — строчными, как в тексте, **со знаком ударения** (él и el, más и mas, sé и se — разные слова);
- *[разбор]* — в квадратных скобках: часть речи и признаки **этой формы** — см. «Разбор формы» ниже;
- *перевод формы* — русское соответствие **этой формы**; если значений несколько — через «;», самые частые
  и нужные в книге: `fue = [гл., прош. сов., 3 л. ед. ч.] был(а); было; пошёл; пошла | ser = быть (soy — fui — sido)`;
- *лемма* — словарная форма и её значение (см. ниже, «Что такое лемма»); если форма и есть лемма — часть после
  « | » не нужна: `ciudad = [сущ. ж. р., ед. ч.] город`;
- служебные слова — коротко, со всеми частыми значениями: `de = [предл.] (родительный падеж: «чего, кого»); из; от; о`,
  `a = [предл.] к; в; на; (перед прямым дополнением-лицом не переводится: veo a Ostap — вижу Остапа)`;
- слово, уже описанное в `lex/` **любой** главы (и в `lex/basic.txt`), второй раз не записывать — словарь общий
  на всю книгу. Пиши перевод так, чтобы он годился **везде** (все частые значения через «;»), а особое значение
  в своём месте — разметкой в строке.

Что считается словом: буквы подряд (со знаками ударения, ñ, ü). Дефис делит слово (Ostap-Suleimán, Liapis-Trubetskói
— два слова; «Mr-mr-mr» — три одинаковых); ¿ ¡ « » — не часть слова; число — не слово. **Клитики, слитые с
глаголом**, — одно слово со своей записью: dígame, dármelo, sentarse, diciéndole. Слитные **al**, **del** —
одно слово. «º» в «n.º», «1.º» — тоже слово (оно в `lex/basic.txt`). Слово прописными (вывеска) находится и без
знаков ударения, но писать его всё равно со знаками.

### Разбор формы

Разбор показывается в подсказке под словом: что это за форма. Слова разбора — короткие, всегда одни и те же:

| что | как писать |
|---|---|
| часть речи | сущ., прил., гл., нар., мест., арт., числ., предл., союз, част., межд., имя (собственное), сокр. |
| род и число | м. р., ж. р., ср. р. (только lo, esto, eso, aquello, ello); м./ж. р. — одна форма на оба рода (grande, feliz, el/la estudiante); ед. ч., мн. ч.; ед./мн. ч. — одна форма на оба числа (lunes, crisis) |
| существительное | сущ. ж. р., ед. ч. (silla); сущ. м. р., мн. ч. (brillantes); уменьш. (cofrecito, viejecita), увел. (-ón, -azo) — если значение уменьшительное, а не своё (sillón — уже «кресло») |
| прилагательное, наречие | прил. м. р., ед. ч. (rojo); прил. ж. р., мн. ч. (rojas); прил. м./ж. р., мн. ч. (grandes); сравн. ст. (mejor, peor, mayor, menor; más grande — два слова); превосх. ст. (-ísimo: buenísimo, carísima); нар. (bien, ahora); нар. сравн. ст. (mejor, más, menos) |
| артикль | арт. опр. м. р., ед. ч. (el; и перед ударным a- у слов ж. р.: el arca, el agua); арт. опр. ж. р., ед. ч. (la); арт. опр. м. р., мн. ч. (los); арт. опр. ж. р., мн. ч. (las); арт. опр. ср. р. (lo: lo bueno — «хорошее»); арт. неопр. м. р., ед. ч. (un); арт. неопр. ж. р., мн. ч. (unas) |
| предлог + артикль | предл. + арт. опр. м. р., ед. ч. (a + el) — al; (de + el) — del |
| местоимение: разряд | мест. личн. (yo, tú, él, usted…); мест. возвр. (se, sí, consigo); мест. притяж. (mi, tu, su — перед словом; mío, tuyo, suyo — самостоятельные; лицо — того, чьё, род и число — того, что); мест. указ. (este, ese, aquel; ср. р. esto, eso, aquello); мест. вопр. (qué, quién, cuál, cuánto, dónde — со знаком ударения); мест. относ. (que, quien, cual, cuyo, donde); мест. неопр. (alguien, algo, alguno, todo, otro, cada, cualquiera); мест. отриц. (nadie, nada, ninguno) |
| местоимение: лицо, падеж | 1 л., 2 л., 3 л.; вежл. (usted, ustedes — по смыслу «вы», по форме 3 л.); им. п. (yo, tú, él); вин. п. (lo, la, los, las: lo veo — «вижу его»); дат. п. (le, les: le digo — «говорю ему»; se вместо le, les перед lo, la: se lo digo — «говорю ему это»); вин./дат. п. (me, te, nos, os — одна форма на оба); предл. ф. (mí, ti, sí — после предлога: para mí; слитно — conmigo, contigo, consigo) |
| глагол: неличные формы | гл., инф. (decir); гл., герунд. (diciendo — «говоря»; está diciendo — «как раз говорит»); гл., прич. (dicho; в сложных временах не изменяется: he dicho; при существительном — с родом и числом: гл., прич. ж. р., мн. ч. — cansadas) |
| глагол: изъявительное | наст. (digo — «говорю»); прош. сов. (pretérito indefinido: dije — «сказал»: событие, законченное действие); прош. несов. (pretérito imperfecto: decía — «говорил», «бывало, говорил»: фон, длительность, повторение); буд. (diré — «скажу»); усл. (condicional: diría — «сказал бы»; и «будущее в прошедшем»: dijo que vendría — «сказал, что придёт») |
| глагол: сослагательное | сосл. наст. (presente de subjuntivo: diga — после quiero que, para que, ojalá, cuando о будущем; в запрете: no digas — «не говори»); сосл. прош. (imperfecto de subjuntivo: dijera, dijese — после quería que, para que о прошлом; si… — «если бы»: si lo supiera — «если бы я знал») |
| глагол: повелительное | повел., 2 л. ед. ч. (di — «скажи», ven — «иди сюда»); повел., 2 л. мн. ч. (decid, venid); «вы» вежливое и запрет — формы сослагательного с пометой: `гл., сосл. наст., 1/3 л. ед. ч.; повел. (usted)` — diga «скажите»; `гл., сосл. наст., 3 л. мн. ч.; повел. (ustedes)` — digan |
| лицо и число глагола | 1 л. ед. ч., 2 л. ед. ч., 3 л. ед. ч., 1 л. мн. ч., 2 л. мн. ч., 3 л. мн. ч.; совпадающие формы — 1/3 л. ед. ч. (decía, diga, diría, dijera); 3 л. — это и «он, она», и usted «вы»: в переводе формы — оба значения |
| сложные времена | каждое слово — своей записью: he (гл., наст., 1 л. ед. ч.; вспом. гл.) + dicho (гл., прич.) — «я сказал»; había dicho — «я (он) сказал раньше» (давнопрошедшее); habrá dicho, habría dicho, haya dicho, hubiera dicho — так же; оборот ir a + инф. — «собираться» (voy a decir — «сейчас скажу») |
| вспомогательный, безличный | вспом. гл. — после «;»: haber в сложных временах (he, ha, había…); безл. — безличная форма: hay — «есть, имеется» (había, hubo, habrá — «было», «будет»); hay que + инф. — «надо» |
| клитики, слитые с глаголом | одно слово — один разбор, части через « + »: гл., повел. (usted) + мест. 1 л. ед. ч., дат. п. (dígame); гл., инф. + мест. 1 л. ед. ч., дат. п. + мест. 3 л. м. р., ед. ч., вин. п. (dármelo); гл., инф. + мест. возвр. 3 л. (sentarse); гл., герунд. + мест. возвр. 3 л. (sentándose) |
| числительное | числ. (dos, cien, mil); числ. ж. р. (una, doscientas); числ. порядк. м. р., ед. ч. (primero; primer — перед сущ. м. р.); числ. порядк. ж. р., ед. ч. (primera) |
| прочее | союз; предл.; част. (no, sí, ya); межд. (ay, bah, caramba); сокр. (n.º, Sr., cam., ciud.) |

Порядок: часть речи → разряд или степень → время и наклонение (у глагола) или неличная форма → лицо → род →
число → падеж. Признаки — через запятую; второе прочтение той же формы — после «;»:
`[прил. м. р., ед. ч.; гл., прич.]`, `[гл., наст., 1 л. ед. ч.; вспом. гл.]`.

Образцы:

```
dijo = [гл., прош. сов., 3 л. ед. ч.] сказал; сказала; (usted) вы сказали | decir = говорить; сказать (digo — dije — dicho; буд. diré)
decía = [гл., прош. несов., 1/3 л. ед. ч.] говорил(а); (usted) вы говорили | decir = говорить; сказать (digo — dije — dicho; буд. diré)
diga = [гл., сосл. наст., 1/3 л. ед. ч.; повел. (usted)] скажите!; (чтобы) я сказал; (чтобы) он сказал | decir = говорить; сказать (digo — dije — dicho; буд. diré)
dígame = [гл., повел. (usted) + мест. 1 л. ед. ч., дат. п.] скажите мне; (по телефону) слушаю! | decir = говорить; сказать (digo — dije — dicho; буд. diré)
dicho = [гл., прич.; сущ. м. р., ед. ч.] сказанный; (he dicho — я сказал); поговорка | decir = говорить; сказать (digo — dije — dicho; буд. diré)
he = [гл., наст., 1 л. ед. ч.; вспом. гл.] (с прич.: he dicho — я сказал) | haber = (вспом. глагол сложных времён); hay — есть, имеется (he — hube — habido; буд. habré)
hay = [гл., наст., 3 л. ед. ч., безл.] есть; имеется; (hay que — надо) | haber = (вспом. глагол сложных времён); hay — есть, имеется (he — hube — habido; буд. habré)
sillas = [сущ. ж. р., мн. ч.] стулья | silla = стул
buena = [прил. ж. р., ед. ч.] хорошая; добрая | bueno = хороший; добрый
mejor = [прил. сравн. ст., м./ж. р., ед. ч.; нар. сравн. ст.] лучше; лучший | bueno = хороший; добрый
lo = [мест. личн. 3 л. м. р., ед. ч., вин. п.; арт. опр. ср. р.] его; это; (usted) вас; (lo bueno — хорошее) | él = он
le = [мест. личн. 3 л. ед. ч., дат. п.] ему; ей; (usted) вам | él = он
al = [предл. + арт. опр. м. р., ед. ч. (a + el)] к; в; на; (al + инф.: al entrar — входя, войдя) | a = к; в; на
```

**Что такое лемма.** Глагол — инфинитив, перевод — русским инфинитивом (обоих видов, если нужны: decir — говорить;
сказать). У неправильных глаголов и у глаголов с чередованием в корне — в скобках **главные формы**: 1 л. ед. ч.
настоящего — 1 л. ед. ч. прошедшего совершенного — причастие, и неправильное будущее: `(digo — dije — dicho; буд. diré)`,
`ir = идти; ехать (voy — fui — ido)`, `pensar = думать (pienso — pensé — pensado)`. Возвратный глагол — лемма без
-se, значение с -se — в переводе леммы: `sentar = сажать; (sentarse) садиться (siento — senté — sentado)`.
Существительное — ед. ч.; пары по роду (señor — señora, niño — niña) — как в словаре DLE, мужской род:
`señora = [сущ. ж. р., ед. ч.] госпожа; сеньора; жена | señor = господин; сеньор`. Прилагательное — м. р. ед. ч.
Личное местоимение — именительный падеж того же лица: me → yo, te → tú, lo, le → él, la → ella, los, les → ellos,
las → ellas, nos → nosotros, os → vosotros (se, sí — сами себе леммы). Притяжательное — полная форма: mi, mis →
mío; su → suyo; nuestra → nuestro. Указательное — м. р. ед. ч.: esta, estos → este (esto — своя лемма). Артикль:
la, los, las → el; una, unos → uno. Слитные al, del — a, de. Клитики на глаголе — лемма глагола.

**Омонимы.** Знак ударения различает слова — это **разные** записи: el — él, tu — tú, mi — mí, si — sí, se — sé,
de — dé, te — té, mas — más, aun — aún, que — qué, como — cómo, donde — dónde, cuando — cuándo, quien — quién,
cual — cuál, cuanto — cuánto. Одинаковые по написанию слова с разными леммами (fue — ser «быть» и ir «идти»;
vino — «пришёл» и «вино»; como — «как» и «ем»; sobre — «на, о» и «конверт»; río — «река» и «смеюсь»): лемма — у
главного значения в книге, второе — в переводе с пометой:
`vino = [гл., прош. сов., 3 л. ед. ч.; сущ. м. р., ед. ч.] пришёл; пришла; вино (сущ.) | venir = приходить; приезжать (vengo — vine — venido; буд. vendré)`.

**Обороты и идиомы** (darse cuenta, tener que, hay que, acabar de, volver a, ir a, de repente, sin embargo,
a lo mejor) — **разметкой в строке**: `{se dio cuenta|понял, заметил}`, `{de repente|вдруг}`. Каждое слово
оборота при этом всё равно нужно в словаре.

### «Как запомнить» (notes/*.txt)

Заметка показывается в подсказке под разбором — одна на словарную форму (у всех её форм одна и та же):

```
лемма = заметка
```

Файл — `notes/<то же имя, что у файла словаря>.txt`: заметки к словарным формам, которые **впервые** появляются в
этом файле `lex/` в порядке чтения словаря: `names.txt`, затем `basic.txt`, `book.txt`, `ch01.txt`, `ch02.txt`…
Ключ — словарная форма строчными (как после « | » в словаре; если формы без леммы — сама форма).
Образцы — `notes/basic.txt` и `notes/names.txt`.

О чём писать (читатель — русскоязычный):

1. **Родство с русскими словами** — самая сильная зацепка. Индоевропейские родственники: noche — «ночь»,
   nuevo — «новый», madre — «мать», dos — «два», tres — «три», nariz — «нос», humo — «дым», ver — «видеть»,
   es — «есть», viuda — «вдова», nombre — «имя», sal — «соль», ojo — «око», conocer — «знать»;
   silla (лат. sella) — «седло», «сидеть».
2. **Латинские и греческие корни в международных словах русского**: mano — «мануальный», ojo — «окулист»,
   agua — «акварель», tierra — «территория», ciudad — «цивилизация», libro — «либретто», iglesia (греч.
   ἐκκλησία) — «Экклезиаст».
3. **Испанские слова в русском**: сиеста (siesta ← sexta hora — «шестой час»), гитара, сомбреро (sombra —
   «тень»), корида (corrida ← correr «бежать»), армада, флотилия и эскадрилья (-illa — уменьшительный
   суффикс), гверилья (guerrilla — «маленькая война»), мачете, мантилья, патио, эмбарго, кабальеро (caballo —
   «конь»), идальго (hijo de algo — «сын кого-то»), хунта (junta — «собрание»), москит (mosquito — «мушка»), и
   то, что пришло через испанский из Америки: шоколад, томат, какао, табак, ураган, каноэ.
4. **Арабские слова** — их в испанском тысячи: alfil «шахматный слон» — от al-fīl «слон»; jaque — от «шах»
   («царь»); azúcar — родня «сахара»; almacén «склад» — родня «магазина»; ojalá — «дай бог» (букв. «если
   пожелает Аллах»); hasta — «до».
5. **Ловушки чтения** — транскрипция знаками МФА, как в словарях: j и g перед e, i — [x], как русское «х»
   (Tijon [ˈtixon], gente [ˈxente]); gu перед e, i — [g] (guerra), gü — [gw]; ll — [ʝ], почти «й» (calle
   [ˈkaʝe]); ñ — [ɲ], «нь» (año); h не читается (hay [ai̯], hombre [ˈombɾe]); c перед e, i и z — в Испании [θ],
   межзубный, как английское th в think (cinco [ˈθiŋko], plaza [ˈplaθa]), на юге и в Америке — [s]; b и v
   читаются одинаково: [b] в начале, [β] между гласными (vaso, cabo); r в начале слова и rr — раскатистое [r]
   (perro — «собака»), r между гласными — одноударное [ɾ] (pero — «но»); qu — [k]; ударение — по правилам из
   «Передачи имён», иначе знак ´. Ложные друзья (п. 9 выше): apellido — «фамилия», éxito — «успех», carpeta —
   «папка», constipado — «простуженный», embarazada — «беременная».
6. **Кипр — где к месту**: общие с греческим слова (iglesia — εκκλησία, teatro — θέατρο, botica «аптека» —
   αποθήκη «склад»); cobre «медь» — от лат. cuprum, cyprium «кипрский (металл)».
7. **Созвучие для запоминания** — только с пометой «созвучие:» и не выдавая его за родство слов.

Правила: только проверенная этимология (сомневаешься — не пиши; предание — с пометой «по преданию»); коротко —
одна-две фразы, до ~200 знаков; не ко всем словам — только где есть настоящая зацепка; без «|» внутри.

**Разметка в строке** — когда слово или оборот **здесь** значит не то, что в словаре: идиомы, игра слов,
прозвища, редкие значения, сокращения:

```
es: —¡{El hielo se ha puesto en marcha|«Лёд тронулся»: дело пошло}, señores del jurado!
```

Не переписывай испанскую фразу ради подсказки: если запись общего словаря в твоём месте неточна — поставь
разметку {…|…} в строке. Подсказка показывается при наведении на любое слово оборота. Составное слово через
дефис, которое по частям не понять, — разметкой: `{Bénder-bey|Бендер-бей}`. Внутри `{…|…}` нельзя «{», «}» и «|».
Знаки ¿ ¡ и кавычки — снаружи разметки: `¿{Qué tal|как дела}?`.

## Проверка

```
node scripts/i18n.mjs check chN --lang=es      — сколько строк переведено, сколько слов без подсказки, ошибки
node scripts/i18n.mjs missing chN --lang=es    — список слов без подсказки (заготовка для lex/chNN.txt)
node scripts/i18n.mjs lexstat --lang=es        — по файлам словаря: сколько записей с разбором, сколько заметок
```

Глава готова, когда `check` пишет «готова»: все строки переведены, у всех слов есть подсказка, ошибок нет.
Игра при сборке берёт главу из `ready.txt` и не пропустит её с дырами (если позже поменяется русский текст —
`extract chN --lang=es` добавит новые строки, их нужно перевести).
