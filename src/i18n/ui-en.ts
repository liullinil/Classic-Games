// Надписи интерфейса по-английски (режим «English»): русская надпись, как в коде, → английская (британский вариант).
// {имя} — подстановки (номер главы, название…). Надписи самой книги (заглавие, «три лица», описания глав) —
// в её переводе: books/<книга>/i18n/en/ui.txt. Недостающая надпись в разработке видна в консоли.

export const UI_EN: Record<string, string> = {
  // заставка
  'Классика': 'Classics',
  'игры по книгам': 'games from books',
  'Продолжить': 'Continue',
  'Читать': 'Read',
  'Перенос прогресса': 'Transfer progress',
  'Загрузить': 'Load',
  'Выбрать главу': 'Choose a chapter',
  'Начать заново': 'Start again',
  'Настройки': 'Settings',
  'Об игре': 'About the game',
  '{title} — живая книга': '{title} — a living book',
  'Не удалось загрузить книгу. Обновите страницу.': 'The book could not be loaded. Please refresh the page.',

  // главы
  'Глава {n}': 'Chapter {n}',
  'Глава {n} «{title}»': 'Chapter {n}, ‘{title}’',
  'Глава {n} прочитана': 'Chapter {n} finished',
  'Глава {n}. {title} — в работе.': 'Chapter {n}. {title} — in progress.',
  'прочитана': 'finished',
  'читается': 'reading',
  'читать': 'read',
  'скоро': 'coming soon',
  'Эта глава ещё не переведена — текст будет по-русски.': 'This chapter has not been translated into English yet — the text will be in Russian.',
  'Открыть эту главу с начала? Место, на котором вы остановились в текущей главе, не сохранится.':
    'Open this chapter from the beginning? Your place in the current chapter will not be kept.',
  'Открыть': 'Open',
  'Начать главу сначала?': 'Start the chapter again?',
  'Сначала': 'From the start',
  'Начать заново?': 'Start again?',
  'Прогресс и записная книжка будут стёрты. Книга начнётся с первой главы.': 'Your progress and notebook will be erased. The book will start again from the first chapter.',

  // игровой экран
  'Текст': 'Text',
  'Дальше': 'Next',
  'Осмотреть': 'Examine',
  'Меню': 'Menu',
  'Записная книжка': 'Notebook',
  'В книжку · {cat}': 'Into the notebook · {cat}',
  'как в романе': 'as in the novel',
  'иначе, чем в романе': 'not as in the novel',
  'Сцена готовится': 'Setting the scene',
  'Готовим сцену': 'Preparing the scene',
  'Загружаем декорации': 'Loading the scenery',
  'Лепим кукол': 'Modelling the dolls',
  'Лепим кукол · {d} из {n}': 'Modelling the dolls · {d} of {n}',
  'Строим декорации': 'Building the scenery',
  'Проявляем снимок': 'Developing the photograph',
  'Проявляем снимок · {d} из {n}': 'Developing the photograph · {d} of {n}',
  'Печатаем кадр': 'Printing the frame',

  // подсказка к слову
  'словарная форма': 'dictionary form',
  'как запомнить': 'memory aid',
  'в словаре нет': 'not in the dictionary',
  'Слово': 'Word',
  'Абзац': 'Paragraph',
  'Скрыть русский': 'Hide the Russian',
  'Абзац по-русски': 'Paragraph in Russian',

  // итоги главы
  'Вы:': 'You:',
  'В романе:': 'In the novel:',
  'Сверка с романом': 'Checked against the novel',
  'В этой главе решений не было.': 'There were no decisions in this chapter.',
  'Слово в слово: вы вели героя точно так, как написано у Ильфа и Петрова.': 'Word for word: you led the hero exactly as Ilf and Petrov wrote it.',
  'Столько раз вы поступили в точности как герой книги. Ниже — где и как разошлись.': 'This is how many times you acted exactly as the hero of the book did. Below — where and how you parted ways.',
  '{a} из {b}': '{a} of {b}',
  'записей главы — в записной книжке': 'entries from this chapter are in the notebook',
  'Открыть книжку': 'Open the notebook',
  'Продолжение следует': 'To be continued',
  'Конец романа': 'The end of the novel',
  '«{title}» прочитаны до последней строки.': 'You have read ‘{title}’ to the very last line.',
  'Следующая глава →': 'Next chapter →',
  'На заставку': 'To the title screen',
  'Три лица Ипполита Матвеевича': 'The three faces of Ippolit Matveyevich',
  'Ещё не проснулось.': 'Not awake yet.',

  // записная книжка
  'Здесь пока пусто. Осматривайтесь по сторонам: всё, что описано в романе, можно найти и записать.':
    'Nothing here yet. Look around: everything described in the novel can be found and written down.',
  'Собрано {n} из {total}': 'Collected {n} of {total}',
  'Люди, места и вещи — словами Ильфа и Петрова.': 'People, places and things — in the words of Ilf and Petrov.',

  // меню и настройки
  'Закрыть': 'Close',
  'Продолжить чтение': 'Continue reading',
  'Размер текста': 'Text size',
  'Как читать': 'How to read',
  'Готово': 'Done',
  'Отмена': 'Cancel',
  'Язык текста': 'Text language',
  'Русский подлинник под каждым абзацем': 'The Russian original under each paragraph',
  'Для изучения языка: наведите мышь на слово — появится перевод; на телефоне коснитесь слова. В подсказке — разбор формы, словарная форма, «как запомнить», «Абзац по-русски» и, если в системе есть голос для этого языка, «Произнести». Дальше — кнопкой под текстом: касания текста — только для перевода.':
    'For learning English: hover the mouse over a word and its translation appears; on a phone, tap the word. The hint gives the grammar of the form, the dictionary form, a memory aid, ‘Paragraph in Russian’ and, if your system has an English voice, a button to hear it. Move on with the button below the text: tapping the text is only for translations.',
  'мелкий': 'small',
  'средний': 'medium',
  'крупный': 'large',

  // перенос прогресса
  'Перенести на другое устройство': 'Move to another device',
  'Готовим код…': 'Preparing the code…',
  'Ссылка с прогрессом': 'Link with your progress',
  'Ссылка скопирована — отправьте её себе.': 'Link copied — send it to yourself.',
  'Выделите ссылку и скопируйте её.': 'Select the link and copy it.',
  '{title} — мой прогресс': '{title} — my progress',
  'Или отправьте себе ссылку:': 'Or send yourself the link:',
  'Скопировать ссылку': 'Copy the link',
  'Поделиться': 'Share',
  'Прогресс и так сохраняется сам — в этом браузере. Чтобы читать дальше на телефоне или другом компьютере, наведите на код его камеру:':
    'Your progress is saved automatically in this browser. To carry on reading on a phone or another computer, point its camera at the code:',
  'Откроется игра и спросит, перенести ли прогресс: прочитанные главы, место в тексте, записную книжку, решения и настройки — язык и размер текста.':
    'The game will open and ask whether to transfer your progress: the chapters you have read, your place in the text, the notebook, your decisions and the settings — language and text size.',
  'На этом устройстве прогресса пока нет.': 'There is no progress on this device yet.',
  'Чтобы перенести его сюда с другого устройства, откройте там «Перенос прогресса» и наведите на QR-код камеру этого устройства — или вставьте ссылку в «Загрузить».':
    'To bring it here from another device, open ‘Transfer progress’ there and point this device’s camera at the QR code — or paste the link into ‘Load’.',
  'QR-код: ссылка на игру с вашим прогрессом': 'QR code: a link to the game with your progress',
  'Текущая глава на другом устройстве начнётся сначала: эта игра начата до обновления, в котором выборы внутри главы стали записываться. Прочитанные главы, записная книжка и решения перенесутся.':
    'On the other device the current chapter will start from the beginning: this game was begun before the update that started recording choices within a chapter. The chapters you have read, the notebook and your decisions will be transferred.',
  'Не получилось подготовить перенос.': 'The transfer could not be prepared.',
  'Загрузка': 'Loading',
  'Загрузить прогресс': 'Load progress',
  'На другом устройстве откройте «Перенос прогресса» и наведите на QR-код камеру этого устройства: откроется игра с вашим прогрессом.':
    'On the other device, open ‘Transfer progress’ and point this device’s camera at the QR code: the game will open with your progress.',
  'Или вставьте ссылку, которую там показал «Перенос прогресса»:': 'Or paste the link that ‘Transfer progress’ showed there:',
  'Прогресс, сохранённый в этом браузере, будет заменён.': 'The progress saved in this browser will be replaced.',
  'Сначала вставьте ссылку.': 'Paste the link first.',
  'Загружаем…': 'Loading…',
  'Прогресс загружен.': 'Progress loaded.',
  'Ссылка не подошла: проверьте, что она скопирована целиком.': 'The link did not work: check that it was copied in full.',
  'Ссылка не подошла': 'The link did not work',
  'В ссылке нет прогресса этой книги — возможно, она скопирована не целиком.': 'The link holds no progress for this book — perhaps it was not copied in full.',
  'Понятно': 'OK',
  'Прогресс': 'Progress',
  'Перенести': 'Transfer',
  'Не сейчас': 'Not now',
  'Прогресс с другого устройства': 'Progress from another device',
  'Переигрываем главы по вашим выборам…': 'Replaying the chapters with your choices…',
  'Переигрываем главы по вашим выборам: {done} из {total}…': 'Replaying the chapters with your choices: {done} of {total}…',
  'Не получилось перенести прогресс: возможно, ссылка обрезана.': 'The progress could not be transferred: perhaps the link is cut short.',
  '{where}. Прочитано глав: {read}.': '{where}. Chapters read: {read}.',
  'Настройки: текст {lang}, размер — {size}.': 'Settings: text {lang}, size — {size}.',
  'на языке «{name}»': 'in {name}',
  'с русским подлинником под абзацами': 'with the Russian original under the paragraphs',
  'по-русски': 'in Russian',

  // об игре
  'Это роман {authors} ({year}), который можно не только читать, но и проживать: отвечать за героя, осматривать его комнату, улицу и службу, расспрашивать встречных.':
    'This is the novel by {authors} ({year}) that you can not only read but live through: decide for the hero, examine his room, his street and his office, question the people he meets.',
  'Прямой чёрный текст': 'Upright black text',
  'Курсив с отбивкой': 'Indented italics',
  'дословные цитаты из романа. Таких здесь подавляющее большинство.': 'the novel’s own words (here in translation). They are the vast majority.',
  'короткие связки, дописанные для игры там, где вы свернули с книжной дороги.': 'short links written for the game where you turned off the book’s road.',
  'штамп на ваших решениях. В конце главы — полная сверка с книгой.': 'a stamp on your decisions. At the end of each chapter — a full comparison with the book.',
  'предмет на картинке, который можно осмотреть. Всё осмотренное попадает в записную книжку.': 'an object in the picture that you can examine. Everything you examine goes into the notebook.',
  'Текст печатается по изданию: И. Ильф, Е. Петров. Собрание сочинений, т. 1. М.: ГИХЛ, 1961 (электронная публикация — Викитека). Роман находится в общественном достоянии. Каждая строка сценария автоматически сверяется с этим текстом при сборке игры.':
    'The Russian text follows the edition: I. Ilf, Ye. Petrov. Collected Works, vol. 1. Moscow: GIKhL, 1961 (electronic publication — Wikisource). The novel is in the public domain. Every line of the script is automatically checked against this text when the game is built.',
  'Другие языки': 'Other languages',
  'В настройках («Меню» → «Настройки» или кнопка «Настройки» на заставке) текст можно переключить на другой язык — для тех, кто его учит: {langs}. Тогда на этом языке и весь интерфейс. Наведите мышь на слово (на телефоне — коснитесь), и появится его перевод в этом месте, разбор формы (время, лицо, падеж, род, число), словарная форма и «как запомнить» — русские слова того же корня, этимология, интересные факты. Щелчок закрепляет подсказку, в ней — подлинник абзаца по-русски и, если в системе есть голос для этого языка, произношение. Переводы сделаны для этой игры — это не издательские переводы; дословно сверяется с романом только русский текст.':
    'In the settings (‘Menu’ → ‘Settings’, or the ‘Settings’ button on the title screen) the text can be switched to another language — for those who are learning it: {langs}. The whole interface then switches to that language too. Hover the mouse over a word (on a phone, tap it) and you will see its translation in this place, the grammar of the form (tense, person, case, number), the dictionary form and a memory aid — Russian words with the same root, etymology, curious facts. A click pins the hint; it holds the Russian original of the paragraph and, if your system has a voice for the language, its pronunciation. The translations were made for this game — they are not published translations; only the Russian text is checked word for word against the novel.',
  'Управление': 'Controls',
  'Кнопка «Дальше» под текстом, пробел или Enter — дальше; по-русски можно и коснуться текста, на других языках касания — для перевода слов. Цифры — варианты ответа. N — записная книжка, S — перенос прогресса, Esc — меню. Картинку можно двигать.':
    'The ‘Next’ button below the text, Space or Enter — move on; in Russian you can also tap the text, in other languages taps are for translating words. Number keys — answer options. N — notebook, S — transfer progress, Esc — menu. The picture can be dragged.',
  'Сохранение': 'Saving',
  'Игра сохраняется сама на каждом шаге — в этом браузере. Чтобы читать дальше на другом устройстве, откройте «Перенос прогресса» (на заставке или в меню) и наведите на QR-код камеру телефона — откроется игра с вашим прогрессом, записной книжкой и настройками. Там же ссылка, которую можно отправить себе. Любую вышедшую главу можно открыть через «Выбрать главу».':
    'The game saves itself at every step — in this browser. To carry on reading on another device, open ‘Transfer progress’ (on the title screen or in the menu) and point the phone’s camera at the QR code: the game will open with your progress, notebook and settings. There is also a link there that you can send to yourself. Any published chapter can be opened through ‘Choose a chapter’.',
  'Сделано на ink (inkle) и inkjs. Шрифты — Old Standard TT, Oswald, Literata и Roboto Condensed (SIL Open Font License). Прогресс хранится в вашем браузере.':
    'Made with ink (inkle) and inkjs. Fonts — Old Standard TT, Oswald, Literata and Roboto Condensed (SIL Open Font License). Your progress is stored in your browser.',
}
