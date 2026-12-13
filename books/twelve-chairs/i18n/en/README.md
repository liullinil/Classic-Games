# Перевод на английский — режим «English»

Для кого: русскоязычный читатель, который учит **английский**. В игре он переключает текст на английский,
наводит мышь на слово (на телефоне — касается его) и видит перевод **этого слова в этом месте**, разбор формы,
словарную форму и «как запомнить». Кнопка «Абзац по-русски» показывает текст Ильфа и Петрова.

Перевод делаем **сами, с русского**. Изданные английские переводы романа (1930, 1961, 2011 и любые другие)
защищены авторским правом — не вспоминать, не сверяться и не пересказывать их; переводить заново.

## Файлы

| Файл | Что |
| --- | --- |
| `chNN.txt` | строки главы: `ru:` — строка, как её показывает игра (**не менять**), `en:` — перевод |
| `lex/names.txt` | имена собственные — единая передача на всю книгу (заводит главный редактор) |
| `lex/chNN.txt` | словарь форм, впервые встреченных при переводе главы NN (и новые имена этой главы) |
| `notes/chNN.txt` | «как запомнить» — к словарным формам, впервые появившимся в `lex/chNN.txt` |
| `book.txt` | имена говорящих (ярлык над репликой), заголовки глав и частей |
| `ui.txt` | надписи книги для интерфейса (заглавие, «три лица», описания глав) — без подсказок |
| `ready.txt` | главы, перевод которых вышел в игру |

Заготовку `chNN.txt` делает `node scripts/i18n.mjs extract chN --lang=en` (перевод, который уже есть, сохраняется).
Если строка главы есть и в `book.txt` (имя говорящего как заголовок записи, заголовок главы) — перевод
должен совпадать с `book.txt` (проверяется).
Над строкой — комментарий: кто говорит, выбор ли это, предмет, вывеска, подпись места или времени.
Сам сценарий главы — `books/twelve-chairs/story/chNN.ink`: в нём видно, где что происходит.

## Как переводить

1. **Язык** — современный литературный **британский** английский: британская орфография (colour, honour, centre,
   theatre, realise, travelled, grey, jewellery, pyjamas), британские слова (flat, pavement, railway station,
   lift, shop, queue, chemist’s, post, autumn). Не слишком современный: без сленга XXI века, но и без
   нарочитой старины — так, как написали бы хорошую английскую прозу о 1927 годе.
2. **Кавычки и апострофы** — только «типографские»: реплики и цитаты в одинарных ‘…’, внутри — двойные “…”;
   апостроф — ’ (don’t, Ostap’s). Тире — длинное «—» с пробелами: `word — word`. Многоточие — «…».
3. **Точно и живо.** Смысл, порядок мыслей, интонация и юмор Ильфа и Петрова — как в подлиннике; не упрощать
   и не пересказывать. Читатель учит язык по этому тексту: английский должен быть правильным и естественным,
   без кальки с русского там, где англичанин сказал бы иначе. Длинные русские фразы можно перестроить, но не
   терять ни одной детали.
4. **Одна строка `ru` — одна строка `en`.** Ничего не объединять и не делить. В вывесках и стихах строк через
   « / » столько же, сколько в оригинале (проверяется).
5. **Реплики** — по-английски, в кавычках: `— Бонжур! — пропел Ипполит Матвеевич` →
   `‘Bonjour!’ sang Ippolit Matveyevich…`. Если реплика продолжается в следующем абзаце-строке — кавычка в конце
   первого абзаца не закрывается, следующий абзац открывается ‘ (британский обычай).
   Выборы игрока (кнопки) — без кавычек, если в оригинале их нет; «Бонжур!» в кавычках-ёлочках → ‘Bonjour!’.
6. **Имена** — только как в `lex/names.txt`. Новое имя: передать латиницей по таблице ниже, записать в
   `lex/chNN.txt` своей главы. Отчества остаются: Ippolit Matveyevich, Klavdia Ivanovna.
7. **Реалии** — понятно для англичанина: загс → the registry office, рубль → rouble, копейка → kopeck,
   губерния → province, уезд → district; советские сокращения — смыслом, а точное слово оригинала — в подсказке:
   `{Social Security Department|«собес» — отдел социального обеспечения}`.
8. **Чужие словечки героев** (французские, немецкие, латинские, украинские) — в их собственном написании
   латиницей, с подсказкой: `{Bonjour|«бонжур» (фр.) — «добрый день»}`. Названия газет, учреждений, вывески —
   переводить по смыслу.
9. **Строки «дописано для игры»** (комментарий) — тоже переводить; выборы — коротко, как кнопка.
10. **Даты и время** — по-британски: `Friday, 15 April 1927`, `half past seven`, `the 1st of May` / `1 May`.
11. **Надписи** — заголовки записей в книжке, подписи мест, предметы для осмотра — как обычное предложение
   (sentence case: `The caretaker’s lodge`, `A coat with an astrakhan collar`); в игре они показываются прописными.
   Заголовки глав и частей (`book.txt`) — с заглавных слов (Title Case). Выборы, кнопки, часы — как предложение.
   **Надпись, уже переведённая в другой главе, заранее вписана в твою** (строка `en:` не пустая) — оставь её как
   есть: книжка общая на всю книгу. Если она явно неверна — исправь и напиши об этом в отчёте.
12. **Слова через дефис** (mother-in-law, pince-nez, close-cropped, pre-war, dapple-grey) — **только разметкой**:
   проверка делит слово по дефису, и «тёща» распалась бы на mother + in + law. Части, которые сами не слова
   (pince, nez, pre, re, ti-ri-rim, обрывки заикания, протяжные слова и звукоподражания: w-w-well, Ye-es, Lo-o-ovely, oo-oom; французские части оборотов (crêpe de Chine) — записью как франц. слова, а части слов через дефис (tête-à-tête) — без записей; отдельно стоящие чужие слова (bonjour, merci, volens) — записью `[межд. (франц.)]`; русские буквы латиницей: «буква А» — {A|…}), в словарь не записывать. Числительные и сочетания,
   где каждая часть — обычное слово со своей записью (twenty-one, bright-blue), — можно без разметки. co-operative → `cooperative` (слитно — так тоже британское).
13. **Сокращение «существительное + ’s» вместо is** (`the coffin’s ready`) не употреблять — форма с ’s в словаре одна
   и занята притяжательной (Ostap’s); писать `is` полностью. С местоимениями (it’s, he’s, that’s) — можно.
14. **Одиночные буквы и сокращения** — тоже слова: город N — `n = [имя]` (уже в словаре), «К», «№» — разметкой;
   инициалы (V. M.) — записью `v = [имя, инициал] …`; названия-сокращения (Stargiko) — `[имя, сокр.]`.
15. **Реплика на несколько абзацев** — по-британски: в конце продолжающегося абзаца кавычка не закрывается,
   новый абзац открывается ‘. Если такую реплику прерывает выбор игрока или кнопка-вставка — перед ней кавычку
   закрыть, а следующий абзац той же речи открыть заново. Строка-кусок реплики (крылатая фраза) — тот же текст,
   без кавычек; но если крылатая фраза совпадает с репликой целиком (одна строка на обе) или в неё вставлены слова
   автора (‘You,’ said Avdotyev, ‘are an old man!’) — с кавычками.
16. **Заметки «как запомнить» общие на всю книгу**: заметку к лемме, у которой её ещё нет, пиши в свой
   `notes/chNN.txt`, даже если лемма впервые появилась в словаре другой главы. Повторять зацепку, уже
   использованную в другой заметке, не нужно.
17. **Строка-цитата, совпадающая с заголовком из book.txt**, повторяет его регистр (каждое слово с прописной);
   в реплике та же фраза — обычным регистром. Одиночная буква, которая совпадает со словом словаря (нота A и
   артикль a), — только разметкой: {A|ля (нота)}.
18. **Римские цифры у монархов не писать**: «I» проверка примет за местоимение «я» — Catherine the Second,
   Emperor Paul, the Alexander era; номер — в подсказке. Абзац многоабзацной реплики, который совпадает с
   крылатой фразой (одна строка на обе), — с открывающей ‘ и без закрывающей; если этот абзац последний или
   перед выбором — кавычку закрыть.
19. **Письма и записки** — сами строки без кавычек, прямая речь внутри — в ‘…’. Искажённые слова героев
   (consert prrogrramme) — разметкой, своих записей не нужно.
20. **Нужного значения нет в общем словаре** (butt — «обух», dim — «несмышлёный», Pop — «папаша») — разметка
   в строке; общую запись не трогать (её расширит редактор, если значение частое). Если третья форма совпадает
   с инфинитивом (overcome, come), достаточно разбора `[гл., 3-я ф.; инф.]`.
21. **Просторечие** (сторож в главе XL: «ходют тут», «нету», «эти коробочки») — неправильной английской
   грамматикой: They comes round here, ain’t, them little boxes; в подсказке сказано, что это просторечие
   и как было бы правильно. Детский выговор — так же («Давай денги!» → Gimme monee!).

### Передача имён

а a, б b, в v, г g, д d, е e (**ye** в начале слова и после гласной, ь, ъ: Yelena, Matveyevich, Dyadyev),
ё yo (после ж, ч, ш, щ — o: Kochkaryov, но Shchokin), ж zh, з z, и i, й y (-ий, -ый на конце → -y: Kislyarsky;
-ой → -oy: Trubetskoy; -ей → -ei: Varfolomei), к k, л l, м m, н n, о o, п p, р r, с s, т t, у u, ф f, х kh,
ц ts, ч ch, ш sh, щ shch, ъ — (не пишется), ы y, ь — (не пишется; перед гласной → y: Avdotyev, Emilyevich),
э e, ю yu, я ya; -ия на конце → -ia (Klavdia, Maria), -ья → -ya (Agafya).

Устоявшиеся английские формы — для известных мест и людей: Moscow, St Petersburg, Odessa, Kiev, Tiflis, Batum,
the Volga, the Caucasus, the Crimea, Sevastopol, Yalta, Nizhny Novgorod, Stalingrad, Alexander (Alexandrovna), Maxim;
иностранные имена — в их написании (José Raúl Capablanca, Vanderbilt, Berthold Schwarz, Gambs).

## Сквозные слова (единые на всю книгу)

Как в заголовках и ярлыках (`book.txt`) — так и в тексте глав:

| по-русски | по-английски |
| --- | --- |
| отец Федор (в тексте; обращение — ‘Father Fyodor!’) | Father Fyodor |
| предводитель дворянства | Marshal of the Nobility |
| делопроизводитель загса; загс | registry office clerk; the registry office |
| матушка (жена священника) / обращение к ней отца Федора | the priest’s wife / ‘my dear’, ‘Katya’ |
| мадам Петухова, мадам Кузнецова | Madame Petukhova, Madame Kuznetsova |
| дворник; дворницкая | the caretaker; the caretaker’s lodge |
| беспризорный | street urchin |
| слесарь; слесарная мастерская | locksmith; locksmith’s workshop |
| гадалка | fortune-teller |
| завхоз | supplies manager |
| извозчик / лихач | cabman / dashing cabman |
| пенал (комната в общежитии) | pencil case |
| шкатулка | jewel box |
| гостиный / столовый / спальный гарнитур | drawing-room suite / dining-room suite / bedroom suite |
| брильянты | diamonds |
| концессия / концессионеры | the concession / the concessionaires |
| компаньон | partner |
| студент; общежитие; мезонин | student; hostel; attic room |
| общежитие имени Семашко | the Semashko Hostel |
| Изнуренков: «Высокий класс!»; «душечка»; острить, острота | ‘Top class!’; ‘darling’; to crack jokes, a witticism |
| лестничная площадка; полтинник | landing; fifty-kopeck piece |
| матрацевладелец (шутл.) | mattress-owner |
| финагент | tax inspector |
| управдом; домоуправление | house manager; house management office |
| газета «Старгородская правда» | ‘The Stargorod Truth’ |
| Курский, Рязанский… вокзал; Октябрьский вокзал | Kursk Station, Ryazan Station…; October Station |
| жёсткий вагон; жёсткий бесплацкартный | hard-class carriage; hard class without reserved seats |
| статистика; перепись; средний гражданин | statistics; census; the average citizen |
| полка в поезде | berth (upper berth) |
| примус; керосинка | Primus stove; paraffin stove |
| переулок | lane |
| жилтоварищество | housing association |
| барин | the master (в возгласе извозчика — gentleman) |
| батюшка (священник; обращение «Батюшка!») | the priest; ‘Father!’ |
| сан; обновленцы | holy orders; the Renovationists |
| военкомат; алименты | the military registration office; maintenance (alimony) |
| эмигрант (белый) | émigré |
| ГПУ; СССР; т. (товарищ) | the GPU; the USSR; Com. |
| гривенник; трёшка | ten-kopeck piece; three-rouble note |
| червонец; золотая десятка | chervonets (ten-rouble note); gold ten-rouble coin |
| «Лёд тронулся, господа присяжные заседатели!» | ‘{The ice is on the move|«Лёд тронулся»: дело пошло}, gentlemen of the jury!’ |
| милиция; милиционер | the militia; militiaman |
| жилотдел | the housing department |
| ордер; архивариус | order (warrant); archivist |
| схимник; старец; отшельник | ascetic monk; elder; hermit |
| «папаша» (Остап — священнику) | ‘Pop’ |
| Старкомхоз | Stargorod Municipal Services |
| губисполком | the Provincial Executive Committee |
| депо; трибуна; кинохроника | depot; stand; newsreel |
| субботник; хозрасчёт | voluntary Saturday work (исчисляемо: a day of voluntary Saturday work); self-financing |
| номера «Сорбонна» | the Sorbonne rooms |
| 2-й дом Старсобеса; богадельня | Stargorod Social Security Home No. 2; almshouse |
| штиблеты | ankle boots |
| агрономша | the agronomist’s wife |
| буфет (на вокзале, в театре) | buffet |
| проводник (в поезде) / кондуктор | attendant / conductor |
| газета «Станок» | ‘The Lathe’ |
| редакция; секретарь редакции | the editorial office; the editorial secretary |
| рубрика; полоса; номер газеты | column; page; issue |
| передовая; фельетон; заметки-«мелочи» | leading article; satirical sketch; fillers |
| рабкор; репортёр | worker correspondent; reporter |
| местком; нарсуд | trade-union committee; people’s court |
| «Вывожу мебель!» | ‘Removing the furniture!’ |
| гр. (гражданин) перед фамилией | Cit. |
| карикатура; карикатурист | cartoon; cartoonist |
| облигация (займа); комсомолец | bond; Komsomol member |
| «Суд и быт» (и прозвище) | ‘Courts and Daily Life’ |
| краска «Титаник» | ‘Titanic’ dye |
| театр Колумба; колумбовцы | the Columbus Theatre; the Columbus troupe (the Columbus actors) |
| администратор (театра) | the manager |
| кружка Эсмарха | an Esmarch enema can |
| женихи (в «Женитьбе») | the suitors |
| монтёр; электротехник | electrician; electrical engineer |
| «Конгениально!» (Остап) | ‘Congenial!’ (с подсказкой: Остап хочет сказать «гениально») |
| «Женитьба» (Гоголь) | ‘The Marriage’ |
| вещественное оформление; автор спектакля | material design; author of the production |
| Галкин, Палкин, Малкин, Чалкин и Залкинд | Galkin, Palkin, Malkin, Chalkin and Zalkind |
| тираж; тиражная комиссия; плавучий тираж | the draw; the draw commission; the floating draw |
| выигрышный заём; госзаймы | lottery loan; state loans |
| пароход; дебаркадер; пристань | steamer; landing stage; pier |
| грузчики; крючники | porters; dockers |
| тиражный ковчег | the lottery ark |
| регистратура | the registry desk |
| кумач; транспарант; плакат | red calico; banner; poster |
| Наркомфин; НКПС | the People’s Commissariat of Finance; the People’s Commissariat of Transport |
| Батум; Каланчёвская площадь | Batum; Kalanchevskaya Square |
| камердинер | valet |
| пивная «Орел»; клуб железнодорожников | the ‘Eagle’ beer hall; the railway workers’ club |
| Кура; Арагва; Сиони | the Kura; the Aragvi; Sioni |
| чурек | churek (flatbread) |
| гостиницы «Франция», «Ориант»; газета «Заря Востока» | the ‘France’; the ‘Orient’; ‘The Dawn of the East’ |
| верста | verst |
| духан; духанщик | dukhan (tavern); tavern-keeper |
| «Не корысти ради, а токмо волею пославшей мя жены» | ‘Not for the sake of lucre, but solely by the will of the wife that sent me’ |
| инженер Брунс; «Мусик» | Engineer Bruns; ‘Musik’ |
| Зеленый Мыс; Махинджаури; Батумский ботанический сад | Green Cape; Makhinjauri; the Batum Botanical Garden |
| ресторанчик «Финал»; пароход «Ленин» | the little ‘Finale’ restaurant; the steamer ‘Lenin’ |
| парк «Цветник» (Пятигорск); Провал | the ‘Flower Garden’; the Chasm (с подсказкой: «провал» — и пропасть, и крах) |
| «Месье, же не манж па сис жур…» | французский и немецкий — в их написании, с ошибками героя: ‘Monsieur, je ne mange pas six jours…’ |
| бывший депутат Государственной думы | a former member of the State Duma |
| нарзан; Лермонтов | Narzan; Lermontov |
| Военно-Грузинская дорога; Дарьял; Владикавказ | the Georgian Military Road; Daryal; Vladikavkaz |
| шахматы: доска; фигуры; пешка; ладья; слон; конь; ферзь; король | chess: board; pieces; pawn; rook; bishop; knight; queen; king |
| ход; дебют; эндшпиль; мат; шах; шашки | move; opening; endgame; checkmate; check; draughts |
| гроссмейстер; сеанс одновременной игры | grandmaster; simultaneous display |
| «Плодотворная дебютная идея» | ‘A fruitful opening idea’ |
| «Клуб четырех коней»; шахсекция | ‘The Four Knights Club’; the chess section |
| клуб «Картонажник»; гостиница «Проходная пешка» | the ‘Cardboard Worker’ club; the ‘Passed Pawn’ hotel |
| Васюки; васюкинцы; Нью-Васюки; Нью-Москва | Vasyuki; the people of Vasyuki; New Vasyuki; New Moscow |
| «Остапа понесло» | ‘Ostap got carried away’ |
| пижоны; пижонство | dandies; showing off |
| Минеральные Воды | Mineralnye Vody |
| Остап-Сулейман-Берта-Мария Бендер-бей | Ostap-Suleiman-Berta-Maria Bender-Bey |
| ездить зайцем | to travel without a ticket |
| духовой оркестр | brass band |
| охотник за табуретками | stool-hunter |
| пассив / актив | liabilities / assets |
| «Есть!» (Остап) | ‘Got it!’ |
| пластинка мастера Гамбса (дореформенная орфография) | нарочито старинный английский: ‘With this half-armchair Master Gambs beginneth a new set of furniture…’ |
| «Союз меча и орала» | ‘The Union of Sword and Plough’ |
| «гигант мысли, отец русской демократии, особа, приближенная к императору» | ‘a giant of thought, the father of Russian democracy, a person close to the Emperor’ |
| «Заграница нам поможет» | ‘Abroad will help us’ |
| «Твой Суслик» | ‘Your Gopher’ |
| «Молитесь на меня» | ‘Worship me’ |
| сын турецкоподданного | the son of a Turkish subject |
| «Заседание продолжается» | ‘The meeting continues’ |
| Великий комбинатор | the great schemer |
| гражданин, граждане / товарищ | citizen, citizens / comrade |
| господин Воробьянинов (обращение) | Mr Vorobyaninov |
| гробовых дел мастер; мастер Безенчук; гробовщики | master coffin-maker; Master Bezenchuk; the undertakers |
| «мастера» (Безенчук о себе и о коллегах) | the craftsmen |
| похоронное бюро «Нимфа»; «нимфы» (три владельца) | the ‘Nymph’ funeral bureau; the ‘Nymphs’ (внутри реплики — “Nymph”) |
| «туды его (её, их) в качель» (присказка Безенчука) | ‘swing it (her, ’em) to blazes’ — с подсказкой |
| «Сделал свое дело — и уходи» | ‘Business done — now leave’ |
| «Милости просим» | ‘Welcome’ |
| «Почёт дорогому гостю» | ‘Honour to our dear guest’ |
| уездный город N | the district town of N |
| стол регистрации смертей и браков | the deaths and marriages registration desk |
| уисполком; губисполком | District Executive Committee; Provincial Executive Committee |
| улица имени товарища Губернского | Comrade Gubernsky Street |
| Советская / Красноармейская / Кооперативная улица; улица Ленских событий | Soviet / Red Army / Cooperative Street; Lena Events Street |
| церковь Фрола и Лавра | the Church of Florus and Laurus |
| ряса; попадья | cassock; the priest’s wife |
| стяжатель | money-grubber |
| иллюзион (кинематограф) | picture palace |
| «Плуг и молот» | the ‘Plough and Hammer’ cooperative |
| утиный картуз; пальто с барашковым воротником | duck-billed cap; a coat with an astrakhan collar |
| штучные брюки | striped trousers |
| касса / кассир (на вокзале) | booking office / booking clerk |
| аптека / провизор | the chemist’s / pharmacist |
| брандмейстер | fire chief |
| тёща; свояченица | mother-in-law; sister-in-law |
| отпускные | holiday pay |
| поезд ускоренный / курьерский / почтовый / дальнего следования | semi-fast / courier train / mail train / long-distance train |
| стрелка (ж.-д.); полоса отчуждения | the points; the zone of alienation |
| Ермаки Тимофеевичи (носильщики) | the Yermak Timofeyeviches |
| флакон «Титаника» | a bottle of ‘Titanic’ |
| беспартийный | non-Party |
| обед (днём) | lunch |
| Старгуброзыск; Старгубстрах | the Stargorod CID; the Stargorod Provincial Insurance Office |
| допр | the house of correction |
| привозной рынок | the produce market |
| полицмейстер | police chief |
| многоженец | polygamist |
| серый в яблоках | dapple-grey |
| присловья Тихона: «буду говорить», «положим» | ‘so to speak’, ‘let’s say’ |
| «Сам ты …!» | ‘You’re a … yourself!’ |
| «Огонёк» (журнал) | ‘The Little Flame’ |
| страхкасса; касса взаимопомощи | health insurance office; mutual aid fund |
| керосиновая лампа | paraffin lamp |
| голубчик | my dear |
| метки времени: утро / день / вечер / ночь | morning / day / evening / night |
| «Лёд тронулся» — в вопросе и ответе | ‘Is the ice on the move?’ / ‘It’s on the move’ / ‘It isn’t on the move’ |
| уездный предводитель команчей; Энди Таккер | District Marshal of the Comanches; Andy Tucker |
| «мусье из Парижа»; «ключ от квартиры, где деньги лежат» | Mister from Paris; the key to the flat where the money is kept |
| директор-учредитель концессии; главный руководитель работ; технический директор | founding director of the concession; chief manager of operations; technical director |
| фельдмаршал; «товарищ фельдмаршал» | field marshal; ‘Comrade Field Marshal’ |
| процент; лицевой счёт | per cent; personal account |
| аптекарь (продавец) / провизор | the chemist / pharmacist |
| липа (подделка) | fake |
| орловский рысак; метис | Orlov trotter; crossbreed |
| Малая Арнаутская | Malaya Arnautskaya Street |
| битюги; чистильщик (сапог) | dray horses; bootblack |
| губплан; Мельстрой; губернская земская управа | the Provincial Planning Commission; Mill Construction; the Provincial Zemstvo Board |
| каланча | fire tower |
| духовная особа; святой отец | man of the cloth; holy father |
| «Да-с» | ‘Yes, sir’ |
| Ерофеевский переулок; Перелешинский переулок; улица Маркса и Энгельса; Дровяная | Yerofeyev Lane; Pereleshinsky Lane; Marx and Engels Street; Drovyanaya Street |
| пивная «Стенька Разин»; ресторан «Феникс» | the ‘Stenka Razin’ beer hall; the ‘Phoenix’ restaurant |
| хам | boor |
| кустарь-одиночка; кустари с мотором | lone artisan; artisans with motors |
| слесарь-интеллигент | the intellectual locksmith |
| Быстроупак; коммунхоз | Quickpack; municipal services office |
| отделение милиции; «в район» | the militia station; to the district station |
| мусорный ящик | dustbin |
| Старкомхоз; градоначальство | Stargorod Municipal Services; the town governor’s chancellery |
| алфавит (книга жильцов); книги учёта; корешки | the alphabetical register; ledgers; counterfoils |
| генеральша Попова; мадам Грицацуева; гражданин Михельсон | Madame Popova, the general’s wife; Madame Gritsatsuyeva; Citizen Mikhelson |
| Варфоломеич | Varfolomeich |
| «Сорбонна» (общежитие) | the ‘Sorbonne’ |
| гусар-схимник; схимник; отшельник; подвижник; старец; пустынь | the hussar turned hermit; ascetic monk; hermit; the ascetic; the elder; Hermitage |
| Английская набережная; улица Плеханова; Миллионная; Губернаторская; улица Карла Маркса | the English Embankment; Plekhanov Street; Millionnaya Street; Governor’s Street; Karl Marx Street |
| председатель (Остап — Воробьянинову) | chairman |
| служитель культа | minister of religion |
| папаша; батюшка (священник); т. (товарищ) | Pop; Father; Com. |
| керосин | paraffin |
| в центре / на местах | in the centre / in the localities |
| крепиться | hold firm |
| «Ночь на 2 мая» | The night of 1–2 May |
| беспризорный | street urchin (игру слов — сохранять) |
| статистическая таблица | statistical chart |
| сидеть между двух стульев | sitting between two chairs (подсказка: англ. fall between two stools) |
| подушка-думка | little cushion |
| нарзаны | Narzans |
| трамвайная станция; трамвайный вагон; вагоностроительный завод | the tram station; tramcar (car); the tramcar works |
| распорядитель; «слово предоставляется» | steward; … has the floor |
| качать (подбрасывать на руках) | toss in the air |
| Пищетрест; Маслоцентр; Госбанк; Комбанк | the Food Trust; the Butter Centre; the State Bank; the Municipal Bank |
| ГубКК; городская управа; комхоз | the Provincial Control Commission; the town board; municipal services office |
| нэп | NEP |
| кинохроникёры | the newsreel men |
| Принц Датский (о Маховике) | the Prince of Denmark |
| несгораемый шкаф | the fireproof safe |
| пассаж на Петровке; аукцион в пассаже на Петровке | the arcade on Petrovka; the auction in the arcade on Petrovka |
| шик-модерн | chic-moderne (через дефис — разметкой) |
| гофмаршал | Marshal of the Court |
| городской голова; губернатор; полицмейстер | mayor (обращение — Mr Mayor); governor; police chief |
| попечитель учебного округа; попечительница | curator of the educational district; patroness |
| председатель биржевого комитета; чиновники для особых поручений; пробирная палата | chairman of the Exchange Committee; officials for special assignments; Assay Office |
| кадет / октябрист / левый | Kadet / Octobrist / leftist |
| слесарь-аристократ | the aristocratic locksmith |
| гимназия; букинист | Gymnasium (подсказка: ложный друг «спортзал»); second-hand bookseller |
| мосье | Monsieur |
| Вторая Советская | Second Soviet Street |
| Владимир Красное Солнышко | Vladimir the Fair Sun |
| «Капля молока»; «Белый цветок» | ‘A Drop of Milk’; ‘The White Flower’ |
| тюремный замок; штатский генерал | prison castle; civilian general |
| фальшивый заяц | mock hare (разметкой при каждом появлении) |
| Колькина щель; Сивцев Вражек | Kolka’s crevice; Sivtsev Vrazhek |
| вегетарианская столовая | vegetarian canteen (the vegetarian place) |
| матрацевладелец | mattress-owner |
| финагент | tax inspector |
| счастливцы; середняки | the lucky ones; middling folk |
| экскурсия | guided tour; party of sightseers |
| переход на «вы» / на «ты» | switch to the formal ‘you’ / to the familiar ‘you’ (подсказкой: по-английски различия нет) |
| трактир; публичный дом | tavern; house of ill repute |
| Попасная; Донецкие дороги; «Новоросцемент» | Popasnaya Station (надпись — Popasnaya station); the Donets Railways; the Novorossiysk Cement Trust |
| голубушка | my dove |
| живоцерковцы | Living Churchmen |
| аки лев | like unto a lion |
| до востребования | poste restante |
| пальца в рот не клади | I’m nobody’s fool |
| Белокаменная | the White-Stone City |
| МСПО; Могэс; нарпит | MSPO; MOGES; public catering (с подсказками) |
| кино «Арс»; баранки; номерок (в гардеробе) | the ‘Ars’ cinema; bread rings; cloakroom ticket |
| частица «-с» (да-с, слушаю-с) | sir — с подсказкой («-с» — от «сударь»); к женщине — ma’am («-с» — от «сударыня») |
| «старик» (обращение) | old man |
| дачник; перепалка | summer resident; slanging match |
| стрелочник; стрелка (ж.-д.) | pointsman; the points |
| говорить «ты» | use the familiar ‘you’ (разметкой с подсказкой) |
| Сухаревка; МУНИ | the Sukharevka; MUNI |
| московские вокзалы | Kursk Station, Ryazan Station… (имя вокзала — с прописной; «станция Попасная» — Popasnaya Station) |
| второй этаж | first floor (подсказка всегда одна: «по-британски этажи считают от ground floor — первого; второй этаж — first floor»); другие этажи — по той же формуле на единицу меньше: «…; пятый этаж — fourth floor», «…; седьмой этаж — sixth floor»; первый этаж — ground floor |
| Садовая-Спасская; Тверская; Камергерский; Красные ворота; Садовое кольцо | Sadovaya-Spasskaya Street; Tverskaya Street; Kamergersky Lane; the Red Gate; the Garden Ring |
| общежитие имени Семашко | the Semashko Hostel |
| пивная | beer hall |
| котик (Изнуренков — о девушке) | pussycat |
| Музпред | the Music Enterprise |
| американский замок | Yale lock |
| «Высокий класс!» | ‘Top class!’ |
| обеденные деньги (суммы); хозяйственные деньги | lunch money (lunch funds); housekeeping money |
| дамочки; хозяйка (комнаты); мисс | little ladies; hostess; the miss |
| миллиардер; миллиардерша; Вандербильдиха | billionaire; billionairess; the Vanderbilt woman |
| тушь | Indian ink |
| выхухоль; тушкан; барсы | desman; jerboa; leopards |
| коса (волосы) | plait |
| Еленочка; Алексеевич | Yelenochka; Alexeyevich |
| «парниша что надо» | a laddie and a half |
| learned (прош.) | learnt (британское) |
| технический руководитель (Остап о себе); главный директор (предприятия); директор предприятия | technical manager; the chief director (of the enterprise); the director of the enterprise |
| душа общества; дамский любимец | life and soul of the party; ladies’ man |
| асфальтовый чан | the asphalt cauldron |
| на аукционе: «Кто больше?»; «…с полтиной» | ‘Any advance?’; ‘…and a half’ |
| протокол (милицейский) | police report (дальше — the report) |
| раут | rout (подсказка: русское слово — из английского) |
| дорогуша | my dear fellow |
| Малый театр; товарный двор | the Maly Theatre; the goods yard |
| моссельпромщица; керенки | Mosselprom girl; Kerensky notes |
| репортёр Персицкий | Persitsky the reporter |
| опровержение (в газете); клевета; фельетонисты; казённый курьер | retraction (ответная статья Треухова в главе XIV — rebuttal); libel; satirists; official courier |
| рубрики «Станка»: «Происшествия»; «Наши шпильки»; «Злоупотребителей — под суд»; «Крупинки» | ‘The Day’s Events’; ‘Our Pinpricks’; ‘Abusers of Office — to Court’; ‘Grains’ |
| газета: загон; подвал; хроника; подпередовая; макет полос; гранка; «читчики» | overmatter; basement; news in brief; second leader; the page layout; galley proof; ‘readers’ |
| машинное бюро; экспедиция и контора; ночная редакция; редакция (помещение) | the typing room; the dispatch department and the business office; the night office; the editorial office |
| нонпарель; Дом народов; «Стальной шлем» | nonpareil; the House of the Peoples; the Steel Helmet |
| секаровская жидкость; «Друг детей»; городошники | the Séquard fluid; ‘Friend of Children’; skittles players (с подсказкой про городки) |
| «Много вы будете иметь»; «тихой сапой»; «останется на бобах» | A fat lot you’ll make; quiet sapping; left without a bean |
| предместье | suburbs |
| «пушист до чрезвычайности» (Изнуренков) | fluffy {in the extreme\|…} |
| заметка «Попал под лошадь»: «Пострадавший отделался лёгким испугом» | “Knocked down by a horse”; “The victim escaped with a slight fright” |
| допровская корзинка; губпрокуратура; губернский прокурор | the prison basket; the provincial prosecutor’s office; Provincial Prosecutor |
| гадание: казённый дом; пиковый король; недоброжелатель | government house; the king of spades; ill-wisher |
| попугай: «Попка дурак!»; «Дожились!»; «Кр-р-рах»; «Мать моя!» | Polly is a fool!; Lived to see the day; Cr-r-r-r-rash; Mercy me! |
| «Дожили!» (Полесов) | We’ve lived to see the day |
| письмо отца Фёдора: водогрейня; личный стол; английский кепи; картузик; «Твой вечно муж» | hot-water shop; personnel desk; English cap; little peaked cap; Your ever husband |
| «Хлебопродукт»; лабаз; мануфактура; ССПО; Азнефть | ‘Grain Products’; store; textiles; SSPO; Azneft |
| рабочий связи; дачный пояс; «с лёгким паром» | linesman; dacha belt; I wish you a pleasant steam |
| адресный стол; рогатка (заграждение); заградительные надписи | address bureau; trestle; prohibitory notices |
| капельдинеры; форточки; плафоны | ushers; ventilation panes; ceiling lamps |
| «тётка» (обращение); «девушка» (Остап о вдове) | missus; young lady |
| «Изменщик!»; «Караул!» | ‘Deceiver!’; ‘Help!’ |
| знойная дамочка | sultry little lady |
| физкультурные сады; сборная Москвы; неликвидный фонд | the gardens of physical culture; Moscow select team; illiquid assets |
| Гаврила (мн. ч. «Гаврилы»); Ляпсус; Домиций (крепость) | Gavrila (Gavrilas); Lyapsus; Dömitz (в подсказке — «Домиций») |
| халтура; халтурщик; халтурить | hack work; hack; churn out hack work |
| пятёрка (деньги); грош | five-rouble note; farthing |
| домкрат; мол; мещанин | jack; mole; philistine |
| Брокгауз и Ефрон; бронеподростки; потельработники | Brockhaus and Efron; quota adolescents; post and telegraph workers |
| Жоржетта Тираспольских; Платон Плащук | Georgette Tiraspolskikh (Жоржетта — русская форма французского Georgette); Platon Plashchuk |
| Скрябин (и пароход «Скрябин»); Ёлкин | Scriabin (the ‘Scriabin’ — привычное английское написание композитора); Yolkin |
| пароход: корма; нос; гудок; трюм; борта; дебаркадер | stern; bows; hooter (свисток-гудок — whistle); hold; sides; landing stage (все — в общем словаре, разметка не нужна) |
| мальчик (Киса у Остапа); режиссёр Сестрин; оператор Полкан | boy; director; Polkan the cameraman |
| взаимные расчёты; меблированные комнаты «Стоимость» | mutual settlements; the ‘Value’ furnished rooms |
| «Повелитель бурь»; «Красная Латвия» | ‘Lord of the Storms’; ‘Red Latvia’ |
| песни: «Барыня»; «Яблочко»; «Сердце красавицы»; «Боже, царя храни!» | ‘Barynya’; ‘Little Apple’; ‘The Heart of a Beauty’; ‘God Save the Tsar’ |
| пароход: задира-кларнет; «самовары» (медные трубы); клистирный батальон | the belligerent clarinet; ‘samovars’; the enema battalion |
| тиражная лоханка; деткомиссия; скрижаль; ответственные работники | the lottery tub; Children’s Commission; tablet; senior officials |
| театр: касса; окошечко кассы; партер; антракт; фойе; афиша | box office; box-office window; the stalls; interval; foyer; playbill (надпись в книжке «Афиша» — Poster, «Касса» — Cash desk: одна запись на все главы) |
| Наркомпрос; Госмедторг; МКХ; соцстрах | the People’s Commissariat of Education; State Medical Trade store; Moscow Municipal Services; Social Insurance |
| лейб-гробовщик; «Яичница» (жених Эллочки); Кисочка; Ипа; фортинбрасовцы | undertaker-in-ordinary; Omelette; Kisochka; Ipa; Fortinbrasites |
| кобеляж, кобелировать; «самопадающая ручка» | tomcatting; self-falling pen |
| сквер; пролётки | little public garden; droshkies |
| тиражный; местком; гендоговор; звуковое оформление | lottery (lottery steamer); trade-union committee; general agreement; the sound effects |
| толстенький; толстячок; толстунчик; толстяк; «Толстенький!» (обращение) | plump; little fat man; podgy little fellow; fat man; ‘Tubby!’ |
| эспаньолка; дощечки; таблички; «она же» | goatee; plaques; signs; alias |
| линейка (экипаж) | wagonette (с подсказкой: «длинный открытый экипаж: седоки сидят боком на продольной скамье») |
| Кавказ: «Кислые воды»; станица; курортная публика; туристы-середнячки; начальница станции | the Sour Waters; Cossack village; holidaymakers; middling tourists; stationmistress |
| дуся (обращение); «Пан или пропал»; альфонс, альфонсизм | ‘ducky’; ‘Pan or perish’; Alphonse, Alphonsism |
| «как одна копейка»; гимназический курс | not a kopeck less; {Gymnasium\|…} course |
| «Согласие есть продукт при полном непротивлении сторон» | Agreement is a product of the complete non-resistance of the parties |
| «Хорошо излагает, собака»; «Я человек, измученный нарзаном» | He puts it well, the dog; I am a man tormented by Narzan |
| «Время, которое мы имеем, — это деньги, которых мы не имеем» | Time, which we have, is money, which we don’t have |
| «Не корысти ради, а токмо волею пославшей мя жены (супруги)» | Not for the sake of lucre, but solely by the will of the wife (spouse) that sent me |
| псих; матушка (обращение); голубушка; гусик | loony; Mother; my dove; goosey |
| гарнитур генеральши Поповой; гостиная; шоссе | the suite of Madame Popova, the general’s widow (Madame Popova’s suite); drawing room; road |
| Батум; Сухум; Трапезунд; Зелёный Мыс | Batum; Sukhum; Trebizond; Green Cape |
| теплоход «Урицкий»; тиражные служащие; теплотехник | the motor ship ‘Uritsky’; the lottery employees; heating engineer |
| дачный поезд; уголовный розыск; нетрудовые доходы; «ездить зайцем» | the suburban train; the Criminal Investigation Department; unearned income; travel without a ticket |
| чуваши и черемисы | the Chuvash and the Cheremis |
| Васюки: шахклуб «Четыре коня»; любители (шахмат) | ‘The Four Knights Chess Club’ (с определением — the Vasyuki ‘Four Knights Club’: артикль вне кавычек); enthusiasts (в смысле «непрофессионал» — amateur) |
| сеанс одновременной игры; тяжёлые и лёгкие фигуры; качество (шахм.) | simultaneous display; major and minor pieces; the Exchange |
| «Общество спасания на водах»; «Дело помощи утопающим — дело рук самих утопающих» | the ‘Society for Rescue on the Waters’; ‘The rescue of the drowning is in the hands of the drowning themselves’ |
| пароход «Карл Либкнехт» | the ‘Karl Liebknecht’ |
| «Контора пишет»; «Ходу, Киса!»; «Берегите пенсне, Киса!»; «промедление смерти подобно» | ‘The office keeps scribbling’; ‘Get a move on, Kisa!’; ‘Mind your pince-nez, Kisa!’; delay is akin to death |
| русское слово, на котором держится шутка (ферзь — королева) | транслитом в кавычках с подсказкой: ‘ferz’, ‘koroleva’ |
| Кавказ: Столовая гора; Крестовый перевал; Боковой хребет; Дарьяльское ущелье; замок Тамары | Table Mountain; the Cross Pass; the Lateral Range; the Daryal Gorge; Tamara’s Castle |
| Военно-Грузинская дорога; Кавказский хребет; станция Ларс; духан; «Цветник» | the Georgian Military Road; the Caucasus Range; Lars Station; dukhan; the ‘Flower Garden’ |
| Закавтопромторг; «Трек»; железнодорожный заяц | Transcaucasian Motor Trade; the ‘Trek’; fare-dodger |
| любительская колбаса; концессионная колбаса; клюка | amateur sausage; the concession sausage; stick |
| Кайшаурская долина; Пасанаур; Мцхет; гора Давида; проспект Шота Руставели | the Kaishaur Valley; Passanaur; Mtskhet; Mount David; Rustaveli Avenue |
| сакля; аул; арба; наурская лезгинка; чурек | saklya; aul; arba; the Naur lezginka; churek |
| ЗАГЭС; Тифлисский кооператив; «Крымкурсо» | ZAGES; the Tiflis Cooperative; ‘Krymkurso’ |
| старшой; «шляпа» (о растяпе); бутафорская; полукресла | gaffer; duffer; props room; half-armchairs |
| удар в девять баллов; пятаки; «яблоки» (пятна масти) | nine-point shock; five-kopeck pieces; dapples (dapple-grey) |
| «вскрытие» стула; «Здравствуйте!» (возглас досады) | post-mortem; ‘Well, how do you do!’ |
| Авдотьев (гл. XXIV) / Авдотьин (гл. XXXIX — так у авторов) | Avdotyev / Avdotyin — как в подлиннике |
| Кисуля; солдатик, старичок (обращения) | Kisulya; soldier boy, old fellow |
| «…и ноль ноль копеек» | and nought nought kopecks |
| № (номер) | всегда разметкой: `{No.|№ — номер}` (иначе no получит подсказку «нет») |

Новое сквозное слово, которого нет в таблице, — как решил, так и пиши одинаково по всей главе и упомяни в отчёте.

### Словарь Эллочки (главы XXII, XXV, XXVIII, XXXVI)

| по-русски | по-английски |
| --- | --- |
| Хамите / Хамишь | Don’t be rude / You’re rude |
| Хо-хо! | Ho-ho! |
| Знаменито | Famous! (устар. брит. «отлично») |
| Мрачный / Мрак | Gloomy / Gloom |
| Жуть / Жуткий | Horror! / Horrible |
| Парниша | laddie |
| Не учите меня жить | Don’t teach me how to live |
| Как ребёнка | Like a baby |
| Кр-р-расота! | Lo-o-ovely! |
| Толстый и красивый | Fat and handsome |
| Поедем на извозчике / в таксо | Let’s take a cab / Let’s take a taxo |
| У вас вся спина белая | Your whole back is white |
| Подумаешь | Big deal! |
| Эрнестуля | Ernestulya |
| Ого! / Шутите! | Oho! / You’re joking! |
| ситечко; Вандербильдиха | tea strainer; the Vanderbilt woman |

## Подсказки к словам

У **каждого** английского слова должна быть подсказка — из словаря или из разметки в строке.

**Словарь форм** (`lex/chNN.txt`), строка на форму:

```
форма = [разбор] перевод формы | лемма = перевод леммы
```

- *форма* — строчными, как в тексте (с прописной в тексте — всё равно строчными; апостроф — ’);
- *[разбор]* — в квадратных скобках: часть речи и признаки **этой формы** — см. «Разбор формы» ниже;
- *перевод формы* — русское соответствие **этой формы**; если значений несколько — через «;», самые частые
  и нужные в книге: `went = [гл., прош. (Past Simple)] пошёл; пошла; пошли; поехал(а) | go = идти; ехать (go — went — gone)`;
- *лемма* — словарная форма и её значение: глагол — инфинитив без to (go), перевод — русским инфинитивом;
  **у неправильного глагола в скобках — три формы**: `(go — went — gone)`; существительное — ед. ч.;
  прилагательное и наречие — положительная степень; местоимение — именительный падеж (me → I, him → he,
  them → they); сокращение (don’t, it’s, I’ll) — его глагол (do, be, will); если форма и есть лемма —
  часть после « | » не нужна: `city = [сущ. ед. ч.] город`;
- служебные слова — коротко, со всеми частыми значениями: `the = [арт. опр.] (определённый артикль: «тот самый»)`,
  `of = [предл.] (родительный падеж: «чего, кого»); из; о`, `to = [предл.; част. перед инф.] к; в; до; (частица инфинитива: to go — идти)`;
- слово, уже описанное в `lex/` **любой** главы, второй раз не записывать — словарь общий на всю книгу.
  Пиши перевод так, чтобы он годился **везде** (все частые значения через «;»), а особое значение в своём
  месте — разметкой в строке.

### Разбор формы

Разбор показывается в подсказке под словом: что это за форма. Слова разбора — короткие, всегда одни и те же:

| что | как писать |
|---|---|
| часть речи | сущ., прил., гл., нар., мест., арт., числ., предл., союз, част., межд., имя (собственное) |
| существительное | ед. ч., мн. ч.; неисч. (неисчисляемое: water, money, advice); притяж. ф. (’s, s’) |
| глагол | инф. (go, to go); наст. (Present Simple: go); наст., 3 л. ед. ч. (goes); прош. (Past Simple: went); 3-я ф. (Past Participle: gone — для Perfect и страдательного залога); -ing ф. (going: причастие или герундий); повел. (Go!); модальн. гл. (can, must, may, should…); вспом. гл. (do, have, be, will — в сложных временах) |
| формы to be | наст., 1 л. ед. ч. (am); наст., 3 л. ед. ч. (is); наст., мн. ч. и 2 л. (are); прош., ед. ч. (was); прош., мн. ч. и 2 л. (were) |
| прилагательное, наречие | сравн. ст. (bigger, more slowly); превосх. ст. (biggest, most) |
| местоимение | личн. (I, he); объектн. п. (me, him, them); притяж. (my, his; самостоятельные — mine, his); указ. (this, those); вопр.; относ. (who, which, that); возвр. (himself); неопр. (some, any, nobody) |
| прочее | сокр. (don’t = do + not); фраз. гл. — в разметке строки (см. ниже); притяж. ф. имени (Ostap’s); сущ. мн. ч., притяж. ф. (watchmen’s); мест., притяж. ф. (else’s); o’clock — нар. |

Образцы:

```
went = [гл., прош. (Past Simple)] пошёл; пошла; пошли; поехал(а) | go = идти; ехать (go — went — gone)
gone = [гл., 3-я ф. (Past Participle)] ушедший; (has gone — ушёл) | go = идти; ехать (go — went — gone)
goes = [гл., наст., 3 л. ед. ч.] идёт; едет | go = идти; ехать (go — went — gone)
going = [гл., -ing ф.] идущий; идя; хождение; (is going to — собирается) | go = идти; ехать (go — went — gone)
looked = [гл., прош.; 3-я ф.] посмотрел(а); выглядел(а); (has looked — посмотрел) | look = смотреть; выглядеть
was = [гл., прош., ед. ч.] был(а); было | be = быть (be — was/were — been)
chairs = [сущ. мн. ч.] стулья | chair = стул
better = [прил., сравн. ст.; нар., сравн. ст.] лучше; лучший | good = хороший
him = [мест. личн., объектн. п.] его; ему; им | he = он
don’t = [сокр.: do + not] не (отрицание в Present Simple) | do = делать; (вспом. гл.)
it’s = [сокр.: it is; it has] это; оно (есть) | be = быть (be — was/were — been)
ostap’s = [имя, притяж. ф.] Остапа, Остапов | ostap = Остап
```

**Глаголы**: английский глагол не различает род и почти не различает лицо — в переводе формы давай варианты:
`said = [гл., прош.; 3-я ф.] сказал(а); сказали | say = говорить; сказать (say — said — said)`.
Неправильные глаголы — всегда с тремя формами в лемме: так их и учат.

**Фразовые глаголы и идиомы** (get up, give up, look after, at once, all the same) — **разметкой в строке**:
`he {got up|встал}`, `{at once|сразу}`. Каждое слово оборота при этом всё равно нужно в словаре (got, up).

**Омонимы с разными леммами** (saw — «увидел» и «пила», left — «ушёл» и «левый»): лемма — у главного значения
в книге, второе — в переводе с пометой: `left = [гл., прош.; 3-я ф.; прил.] ушёл; оставил; левый (прил.) | leave = уходить; оставлять (leave — left — left)`.

### «Как запомнить» (notes/*.txt)

Заметка показывается в подсказке под разбором — одна на словарную форму (у всех её форм одна и та же):

```
лемма = заметка
```

Файл — `notes/<то же имя, что у файла словаря>.txt`: заметки к словарным формам, которые **впервые** появляются в
этом файле `lex/` в порядке чтения словаря: `names.txt`, затем `book.txt`, затем `ch01.txt`, `ch02.txt`…
Ключ — словарная форма строчными (как после « | » в словаре; если формы без леммы — сама форма).
Образцы — `lex/basic.txt` (основные слова: артикли, местоимения, be/have/do, предлоги, частые глаголы — их в главах
уже не записывать) и `notes/basic.txt`, `notes/names.txt`.

О чём писать (читатель — русскоязычный):

1. **Родство с русскими словами** — самая сильная зацепка. Индоевропейские родственники: brother — «брат»,
   mother — «мать», sister — «сестра», night — «ночь», nose — «нос», two — «два», three — «три», new — «новый»,
   water — «вода», son — «сын», eye — «око», be — «быть». Общие латинские и греческие корни: chair ← лат.
   cathedra ← греч. καθέδρα — «кафедра»; station — «станция»; diamond ← греч. ἀδάμας «несокрушимый» —
   «адамант», и «алмаз» оттуда же.
2. **Английские слова в русском**: вокзал (от лондонского увеселительного сада Vauxhall), клуб (club), митинг
   (meeting), бойкот, спорт, трамвай (tram + way), смокинг (smoking jacket), френч, ростбиф (roast beef),
   сквер (square), свитер (sweat — «потеть»).
3. **Интересное**: откуда слово, как сменилось значение, «немые» буквы и ловушки чтения (knife, know — k не
   читается; read — read: настоящее [riːd], прошедшее [red]; транскрипция — знаками МФА, как в словарях), ложные друзья (magazine — журнал, а не магазин;
   family — семья, а не фамилия). Где к месту — Кипр: английский там повсюду (британская колония до 1960 года),
   ездят по левой стороне, вывески двуязычные.
4. **Созвучие для запоминания** — только с пометой «созвучие:» и не выдавая его за родство слов.

Правила: только проверенная этимология (сомневаешься — не пиши; предание — с пометой «по преданию»); коротко —
одна-две фразы, до ~200 знаков; не ко всем словам — только где есть настоящая зацепка; без «|» внутри.

**Разметка в строке** — когда слово или оборот **здесь** значит не то, что в словаре: идиомы, фразовые глаголы,
игра слов, прозвища, редкие значения, сокращения:

```
en: ‘{The ice is on the move|«Лёд тронулся»: дело пошло}, gentlemen of the jury!’
```

Не переписывай английскую фразу ради подсказки: если запись общего словаря в твоём месте неточна — поставь
разметку {…|…} в строке. Подсказка показывается при наведении на любое слово оборота. Слово — буквы с апострофом
внутри (don’t, o’clock, Ostap’s); дефис делит слово (twenty-five — два слова); окончание числа после цифры
(«15th», «1st») — не слово, подсказки не требует. Составное слово через дефис, которое по частям не понять
(mother-in-law, coffin-maker), — разметкой: `{mother-in-law|тёща}`. Внутри `{…|…}` нельзя «{», «}» и «|».

## Проверка

```
node scripts/i18n.mjs check chN --lang=en      — сколько строк переведено, сколько слов без подсказки, ошибки
node scripts/i18n.mjs missing chN --lang=en    — список слов без подсказки (заготовка для lex/chNN.txt)
node scripts/i18n.mjs lexstat --lang=en        — по файлам словаря: сколько записей с разбором, сколько заметок
```

Глава готова, когда `check` пишет «готова»: все строки переведены, у всех слов есть подсказка, ошибок нет.
Игра при сборке берёт главу из `ready.txt` и не пропустит её с дырами (если позже поменяется русский текст —
`extract chN --lang=en` добавит новые строки, их нужно перевести).
