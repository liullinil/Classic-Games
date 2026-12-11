// Надписи интерфейса по-немецки (режим «Deutsch»): русская надпись, как в коде, → немецкая.
// {имя} — подстановки (номер главы, название…). Надписи самой книги (заглавие, «три лица», описания глав) —
// в её переводе: books/<книга>/i18n/de/ui.txt. Недостающая надпись в разработке видна в консоли.

export const UI_DE: Record<string, string> = {
  // заставка
  'Классика': 'Klassiker',
  'игры по книгам': 'Spiele nach Büchern',
  'Продолжить': 'Weiter',
  'Читать': 'Lesen',
  'Перенос прогресса': 'Fortschritt übertragen',
  'Загрузить': 'Laden',
  'Выбрать главу': 'Kapitel wählen',
  'Начать заново': 'Neu beginnen',
  'Настройки': 'Einstellungen',
  'Об игре': 'Über das Spiel',
  '{title} — живая книга': '{title} — ein lebendiges Buch',
  'Не удалось загрузить книгу. Обновите страницу.': 'Das Buch konnte nicht geladen werden. Bitte laden Sie die Seite neu.',

  // главы
  'Глава {n}': 'Kapitel {n}',
  'Глава {n} «{title}»': 'Kapitel {n} „{title}“',
  'Глава {n} прочитана': 'Kapitel {n} gelesen',
  'Глава {n}. {title} — в работе.': 'Kapitel {n}. {title} — in Arbeit.',
  'прочитана': 'gelesen',
  'читается': 'wird gelesen',
  'читать': 'lesen',
  'скоро': 'bald',
  'Эта глава ещё не переведена — текст будет по-русски.': 'Dieses Kapitel ist noch nicht übersetzt — der Text erscheint auf Russisch.',
  'Открыть эту главу с начала? Место, на котором вы остановились в текущей главе, не сохранится.':
    'Dieses Kapitel von vorn öffnen? Die Stelle, an der Sie im aktuellen Kapitel stehen geblieben sind, geht verloren.',
  'Открыть': 'Öffnen',
  'Начать главу сначала?': 'Das Kapitel von vorn beginnen?',
  'Сначала': 'Von vorn',
  'Начать заново?': 'Neu beginnen?',
  'Прогресс и записная книжка будут стёрты. Книга начнётся с первой главы.': 'Fortschritt und Notizbuch werden gelöscht. Das Buch beginnt wieder mit dem ersten Kapitel.',

  // игровой экран
  'Текст': 'Text',
  'Дальше': 'Weiter',
  'Осмотреть': 'Ansehen',
  'Меню': 'Menü',
  'Записная книжка': 'Notizbuch',
  'В книжку · {cat}': 'Ins Notizbuch · {cat}',
  'как в романе': 'wie im Roman',
  'иначе, чем в романе': 'anders als im Roman',
  'Сцена готовится': 'Die Szene wird vorbereitet',
  'Готовим сцену': 'Wir bereiten die Szene vor',
  'Загружаем декорации': 'Wir laden die Kulissen',
  'Лепим кукол': 'Wir formen die Puppen',
  'Лепим кукол · {d} из {n}': 'Wir formen die Puppen · {d} von {n}',
  'Строим декорации': 'Wir bauen die Kulissen',
  'Проявляем снимок': 'Wir entwickeln das Foto',
  'Проявляем снимок · {d} из {n}': 'Wir entwickeln das Foto · {d} von {n}',
  'Печатаем кадр': 'Wir drucken das Bild',

  // подсказка к слову
  'словарная форма': 'Grundform',
  'как запомнить': 'Merkhilfe',
  'в словаре нет': 'nicht im Wörterbuch',
  'Слово': 'Wort',
  'Абзац': 'Absatz',
  'Скрыть русский': 'Russisch ausblenden',
  'Абзац по-русски': 'Absatz auf Russisch',

  // итоги главы
  'Вы:': 'Sie:',
  'В романе:': 'Im Roman:',
  'Сверка с романом': 'Abgleich mit dem Roman',
  'В этой главе решений не было.': 'In diesem Kapitel gab es keine Entscheidungen.',
  'Слово в слово: вы вели героя точно так, как написано у Ильфа и Петрова.': 'Wort für Wort: Sie haben den Helden genau so geführt, wie Ilf und Petrow es geschrieben haben.',
  'Столько раз вы поступили в точности как герой книги. Ниже — где и как разошлись.': 'So oft haben Sie genau wie der Held des Buches gehandelt. Unten steht, wo und wie Sie abgewichen sind.',
  '{a} из {b}': '{a} von {b}',
  'записей главы — в записной книжке': 'Einträge aus diesem Kapitel stehen im Notizbuch',
  'Открыть книжку': 'Notizbuch öffnen',
  'Продолжение следует': 'Fortsetzung folgt',
  'Конец романа': 'Ende des Romans',
  '«{title}» прочитаны до последней строки.': '„{title}“ — bis zur letzten Zeile gelesen.',
  'Следующая глава →': 'Nächstes Kapitel →',
  'На заставку': 'Zum Startbildschirm',
  'Три лица Ипполита Матвеевича': 'Die drei Gesichter des Ippolit Matwejewitsch',
  'Ещё не проснулось.': 'Noch nicht erwacht.',

  // записная книжка
  'Здесь пока пусто. Осматривайтесь по сторонам: всё, что описано в романе, можно найти и записать.':
    'Hier ist noch nichts. Sehen Sie sich um: Alles, was im Roman beschrieben wird, lässt sich finden und notieren.',
  'Собрано {n} из {total}': '{n} von {total} gesammelt',
  'Люди, места и вещи — словами Ильфа и Петрова.': 'Menschen, Orte und Dinge — mit den Worten von Ilf und Petrow.',

  // меню и настройки
  'Закрыть': 'Schließen',
  'Продолжить чтение': 'Weiterlesen',
  'Размер текста': 'Textgröße',
  'Как читать': 'Wie lesen',
  'Готово': 'Fertig',
  'Отмена': 'Abbrechen',
  'Язык текста': 'Sprache des Textes',
  'Русский подлинник под каждым абзацем': 'Das russische Original unter jedem Absatz',
  'Для изучения языка: наведите мышь на слово — появится перевод; на телефоне коснитесь слова. В подсказке — разбор формы, словарная форма, «как запомнить», «Абзац по-русски» и, если в системе есть голос для этого языка, «Произнести». Дальше — кнопкой под текстом: касания текста — только для перевода.':
    'Zum Deutschlernen: Fahren Sie mit der Maus über ein Wort, und die Übersetzung erscheint; auf dem Handy tippen Sie das Wort an. Der Hinweis zeigt die Form und ihre Bestimmung, die Grundform, eine Merkhilfe, „Absatz auf Russisch“ und, wenn Ihr System eine deutsche Stimme hat, die Aussprache. Weiter geht es mit der Schaltfläche unter dem Text: Antippen des Textes dient nur der Übersetzung.',
  'мелкий': 'klein',
  'средний': 'mittel',
  'крупный': 'groß',

  // перенос прогресса
  'Перенести на другое устройство': 'Auf ein anderes Gerät übertragen',
  'Готовим код…': 'Der Code wird vorbereitet…',
  'Ссылка с прогрессом': 'Link mit Ihrem Fortschritt',
  'Ссылка скопирована — отправьте её себе.': 'Link kopiert — schicken Sie ihn sich selbst.',
  'Выделите ссылку и скопируйте её.': 'Markieren Sie den Link und kopieren Sie ihn.',
  '{title} — мой прогресс': '{title} — mein Fortschritt',
  'Или отправьте себе ссылку:': 'Oder schicken Sie sich den Link:',
  'Скопировать ссылку': 'Link kopieren',
  'Поделиться': 'Teilen',
  'Прогресс и так сохраняется сам — в этом браузере. Чтобы читать дальше на телефоне или другом компьютере, наведите на код его камеру:':
    'Ihr Fortschritt wird ohnehin automatisch in diesem Browser gespeichert. Um auf einem Handy oder einem anderen Computer weiterzulesen, richten Sie dessen Kamera auf den Code:',
  'Откроется игра и спросит, перенести ли прогресс: прочитанные главы, место в тексте, записную книжку, решения и настройки — язык и размер текста.':
    'Das Spiel öffnet sich und fragt, ob der Fortschritt übertragen werden soll: gelesene Kapitel, die Stelle im Text, das Notizbuch, Ihre Entscheidungen und die Einstellungen — Sprache und Textgröße.',
  'На этом устройстве прогресса пока нет.': 'Auf diesem Gerät gibt es noch keinen Fortschritt.',
  'Чтобы перенести его сюда с другого устройства, откройте там «Перенос прогресса» и наведите на QR-код камеру этого устройства — или вставьте ссылку в «Загрузить».':
    'Um ihn von einem anderen Gerät hierher zu holen, öffnen Sie dort „Fortschritt übertragen“ und richten Sie die Kamera dieses Geräts auf den QR-Code — oder fügen Sie den Link bei „Laden“ ein.',
  'QR-код: ссылка на игру с вашим прогрессом': 'QR-Code: ein Link zum Spiel mit Ihrem Fortschritt',
  'Текущая глава на другом устройстве начнётся сначала: эта игра начата до обновления, в котором выборы внутри главы стали записываться. Прочитанные главы, записная книжка и решения перенесутся.':
    'Auf dem anderen Gerät beginnt das aktuelle Kapitel von vorn: Dieses Spiel wurde vor dem Update begonnen, seit dem Entscheidungen innerhalb eines Kapitels gespeichert werden. Gelesene Kapitel, Notizbuch und Entscheidungen werden übertragen.',
  'Не получилось подготовить перенос.': 'Die Übertragung konnte nicht vorbereitet werden.',
  'Загрузка': 'Wird geladen',
  'Загрузить прогресс': 'Fortschritt laden',
  'На другом устройстве откройте «Перенос прогресса» и наведите на QR-код камеру этого устройства: откроется игра с вашим прогрессом.':
    'Öffnen Sie auf dem anderen Gerät „Fortschritt übertragen“ und richten Sie die Kamera dieses Geräts auf den QR-Code: Das Spiel öffnet sich mit Ihrem Fortschritt.',
  'Или вставьте ссылку, которую там показал «Перенос прогресса»:': 'Oder fügen Sie den Link ein, den „Fortschritt übertragen“ dort angezeigt hat:',
  'Прогресс, сохранённый в этом браузере, будет заменён.': 'Der in diesem Browser gespeicherte Fortschritt wird ersetzt.',
  'Сначала вставьте ссылку.': 'Fügen Sie zuerst den Link ein.',
  'Загружаем…': 'Wird geladen…',
  'Прогресс загружен.': 'Fortschritt geladen.',
  'Ссылка не подошла: проверьте, что она скопирована целиком.': 'Der Link passt nicht: Prüfen Sie, ob er vollständig kopiert wurde.',
  'Ссылка не подошла': 'Der Link passt nicht',
  'В ссылке нет прогресса этой книги — возможно, она скопирована не целиком.': 'Der Link enthält keinen Fortschritt für dieses Buch — vielleicht wurde er nicht vollständig kopiert.',
  'Понятно': 'Verstanden',
  'Прогресс': 'Fortschritt',
  'Перенести': 'Übertragen',
  'Не сейчас': 'Nicht jetzt',
  'Прогресс с другого устройства': 'Fortschritt von einem anderen Gerät',
  'Переигрываем главы по вашим выборам…': 'Die Kapitel werden nach Ihren Entscheidungen nachgespielt…',
  'Переигрываем главы по вашим выборам: {done} из {total}…': 'Die Kapitel werden nach Ihren Entscheidungen nachgespielt: {done} von {total}…',
  'Не получилось перенести прогресс: возможно, ссылка обрезана.': 'Der Fortschritt konnte nicht übertragen werden: Vielleicht ist der Link abgeschnitten.',
  '{where}. Прочитано глав: {read}.': '{where}. Gelesene Kapitel: {read}.',
  'Настройки: текст {lang}, размер — {size}.': 'Einstellungen: Text {lang}, Größe — {size}.',
  'на языке «{name}»': 'auf {name}',
  'с русским подлинником под абзацами': 'mit dem russischen Original unter den Absätzen',
  'по-русски': 'auf Russisch',

  // об игре
  'Это роман {authors} ({year}), который можно не только читать, но и проживать: отвечать за героя, осматривать его комнату, улицу и службу, расспрашивать встречных.':
    'Das ist der Roman von {authors} ({year}), den man nicht nur lesen, sondern auch erleben kann: für den Helden entscheiden, sein Zimmer, seine Straße und seine Dienststelle ansehen, die Leute ausfragen, denen er begegnet.',
  'Прямой чёрный текст': 'Gerader schwarzer Text',
  'Курсив с отбивкой': 'Eingerückte Kursivschrift',
  'дословные цитаты из романа. Таких здесь подавляющее большинство.': 'die Worte des Romans selbst (hier in Übersetzung). Sie sind die überwältigende Mehrheit.',
  'короткие связки, дописанные для игры там, где вы свернули с книжной дороги.': 'kurze Übergänge, für das Spiel geschrieben, wo Sie vom Weg des Buches abgebogen sind.',
  'штамп на ваших решениях. В конце главы — полная сверка с книгой.': 'ein Stempel auf Ihren Entscheidungen. Am Ende jedes Kapitels — ein vollständiger Abgleich mit dem Buch.',
  'предмет на картинке, который можно осмотреть. Всё осмотренное попадает в записную книжку.': 'ein Gegenstand im Bild, den man ansehen kann. Alles Angesehene kommt ins Notizbuch.',
  'Текст печатается по изданию: И. Ильф, Е. Петров. Собрание сочинений, т. 1. М.: ГИХЛ, 1961 (электронная публикация — Викитека). Роман находится в общественном достоянии. Каждая строка сценария автоматически сверяется с этим текстом при сборке игры.':
    'Der russische Text folgt der Ausgabe: I. Ilf, J. Petrow. Gesammelte Werke, Bd. 1. Moskau: GIChL, 1961 (elektronische Veröffentlichung — Wikisource). Der Roman ist gemeinfrei. Jede Zeile des Skripts wird beim Bauen des Spiels automatisch mit diesem Text abgeglichen.',
  'Другие языки': 'Andere Sprachen',
  'В настройках («Меню» → «Настройки» или кнопка «Настройки» на заставке) текст можно переключить на другой язык — для тех, кто его учит: {langs}. Тогда на этом языке и весь интерфейс. Наведите мышь на слово (на телефоне — коснитесь), и появится его перевод в этом месте, разбор формы (время, лицо, падеж, род, число), словарная форма и «как запомнить» — русские слова того же корня, этимология, интересные факты. Щелчок закрепляет подсказку, в ней — подлинник абзаца по-русски и, если в системе есть голос для этого языка, произношение. Переводы сделаны для этой игры — это не издательские переводы; дословно сверяется с романом только русский текст.':
    'In den Einstellungen („Menü“ → „Einstellungen“ oder die Schaltfläche „Einstellungen“ auf dem Startbildschirm) lässt sich der Text auf eine andere Sprache umstellen — für alle, die sie lernen: {langs}. Dann ist auch die ganze Oberfläche in dieser Sprache. Fahren Sie mit der Maus über ein Wort (auf dem Handy tippen Sie es an), und Sie sehen seine Übersetzung an dieser Stelle, die Bestimmung der Form (Zeit, Person, Fall, Geschlecht, Zahl), die Grundform und eine Merkhilfe — russische Wörter mit derselben Wurzel, Herkunft, Wissenswertes. Ein Klick hält den Hinweis fest; darin stehen der russische Originalabsatz und, wenn Ihr System eine Stimme für die Sprache hat, die Aussprache. Die Übersetzungen wurden für dieses Spiel angefertigt — es sind keine Verlagsübersetzungen; Wort für Wort mit dem Roman abgeglichen wird nur der russische Text.',
  'Управление': 'Bedienung',
  'Кнопка «Дальше» под текстом, пробел или Enter — дальше; по-русски можно и коснуться текста, на других языках касания — для перевода слов. Цифры — варианты ответа. N — записная книжка, S — перенос прогресса, Esc — меню. Картинку можно двигать.':
    'Die Schaltfläche „Weiter“ unter dem Text, Leertaste oder Enter — weiter; auf Russisch genügt auch ein Tippen auf den Text, in anderen Sprachen dient das Tippen der Übersetzung von Wörtern. Zahlen — Antwortmöglichkeiten. N — Notizbuch, S — Fortschritt übertragen, Esc — Menü. Das Bild lässt sich verschieben.',
  'Сохранение': 'Speichern',
  'Игра сохраняется сама на каждом шаге — в этом браузере. Чтобы читать дальше на другом устройстве, откройте «Перенос прогресса» (на заставке или в меню) и наведите на QR-код камеру телефона — откроется игра с вашим прогрессом, записной книжкой и настройками. Там же ссылка, которую можно отправить себе. Любую вышедшую главу можно открыть через «Выбрать главу».':
    'Das Spiel speichert sich bei jedem Schritt selbst — in diesem Browser. Um auf einem anderen Gerät weiterzulesen, öffnen Sie „Fortschritt übertragen“ (auf dem Startbildschirm oder im Menü) und richten Sie die Handykamera auf den QR-Code: Das Spiel öffnet sich mit Ihrem Fortschritt, Notizbuch und Ihren Einstellungen. Dort gibt es auch einen Link, den Sie sich schicken können. Jedes erschienene Kapitel lässt sich über „Kapitel wählen“ öffnen.',
  'Сделано на ink (inkle) и inkjs. Шрифты — Old Standard TT, Oswald, Literata и Roboto Condensed (SIL Open Font License). Прогресс хранится в вашем браузере.':
    'Erstellt mit ink (inkle) und inkjs. Schriften — Old Standard TT, Oswald, Literata und Roboto Condensed (SIL Open Font License). Ihr Fortschritt wird in Ihrem Browser gespeichert.',
}
