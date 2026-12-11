// Надписи интерфейса по-испански (режим «Español»): русская надпись, как в коде, → испанская.
// {имя} — подстановки (номер главы, название…). Надписи самой книги (заглавие, «три лица», описания глав) —
// в её переводе: books/<книга>/i18n/es/ui.txt. Недостающая надпись в разработке видна в консоли.

export const UI_ES: Record<string, string> = {
  // заставка
  'Классика': 'Clásicos',
  'игры по книгам': 'juegos basados en libros',
  'Продолжить': 'Continuar',
  'Читать': 'Leer',
  'Перенос прогресса': 'Transferir el progreso',
  'Загрузить': 'Cargar',
  'Выбрать главу': 'Elegir capítulo',
  'Начать заново': 'Empezar de nuevo',
  'Настройки': 'Ajustes',
  'Об игре': 'Sobre el juego',
  '{title} — живая книга': '{title} — un libro vivo',
  'Не удалось загрузить книгу. Обновите страницу.': 'No se pudo cargar el libro. Actualice la página.',

  // главы
  'Глава {n}': 'Capítulo {n}',
  'Глава {n} «{title}»': 'Capítulo {n} «{title}»',
  'Глава {n} прочитана': 'Capítulo {n} leído',
  'Глава {n}. {title} — в работе.': 'Capítulo {n}. {title}: en preparación.',
  'прочитана': 'leído',
  'читается': 'en lectura',
  'читать': 'leer',
  'скоро': 'pronto',
  'Эта глава ещё не переведена — текст будет по-русски.': 'Este capítulo aún no está traducido: el texto aparecerá en ruso.',
  'Открыть эту главу с начала? Место, на котором вы остановились в текущей главе, не сохранится.':
    '¿Abrir este capítulo desde el principio? No se guardará el punto en el que se quedó en el capítulo actual.',
  'Открыть': 'Abrir',
  'Начать главу сначала?': '¿Empezar el capítulo desde el principio?',
  'Сначала': 'Desde el principio',
  'Начать заново?': '¿Empezar de nuevo?',
  'Прогресс и записная книжка будут стёрты. Книга начнётся с первой главы.': 'Se borrarán el progreso y la libreta. El libro empezará desde el primer capítulo.',

  // игровой экран
  'Текст': 'Texto',
  'Дальше': 'Seguir',
  'Осмотреть': 'Examinar',
  'Меню': 'Menú',
  'Записная книжка': 'Libreta',
  'В книжку · {cat}': 'A la libreta · {cat}',
  'как в романе': 'como en la novela',
  'иначе, чем в романе': 'distinto de la novela',
  'Сцена готовится': 'Se prepara la escena',
  'Готовим сцену': 'Preparamos la escena',
  'Загружаем декорации': 'Cargamos los decorados',
  'Лепим кукол': 'Modelamos los muñecos',
  'Лепим кукол · {d} из {n}': 'Modelamos los muñecos · {d} de {n}',
  'Строим декорации': 'Montamos los decorados',
  'Проявляем снимок': 'Revelamos la foto',
  'Проявляем снимок · {d} из {n}': 'Revelamos la foto · {d} de {n}',
  'Печатаем кадр': 'Imprimimos la imagen',

  // подсказка к слову
  'словарная форма': 'forma de diccionario',
  'как запомнить': 'para recordarlo',
  'в словаре нет': 'no está en el diccionario',
  'Слово': 'Palabra',
  'Абзац': 'Párrafo',
  'Скрыть русский': 'Ocultar el ruso',
  'Абзац по-русски': 'El párrafo en ruso',

  // итоги главы
  'Вы:': 'Usted:',
  'В романе:': 'En la novela:',
  'Сверка с романом': 'Comparación con la novela',
  'В этой главе решений не было.': 'En este capítulo no hubo decisiones.',
  'Слово в слово: вы вели героя точно так, как написано у Ильфа и Петрова.': 'Palabra por palabra: llevó al héroe exactamente como lo escribieron Ilf y Petrov.',
  'Столько раз вы поступили в точности как герой книги. Ниже — где и как разошлись.': 'Estas son las veces que actuó exactamente como el héroe del libro. Abajo: dónde y cómo se apartó.',
  '{a} из {b}': '{a} de {b}',
  'записей главы — в записной книжке': 'notas del capítulo están en la libreta',
  'Открыть книжку': 'Abrir la libreta',
  'Продолжение следует': 'Continuará',
  'Конец романа': 'Fin de la novela',
  '«{title}» прочитаны до последней строки.': '«{title}»: leído hasta la última línea.',
  'Следующая глава →': 'Capítulo siguiente →',
  'На заставку': 'A la pantalla de inicio',
  'Три лица Ипполита Матвеевича': 'Las tres caras de Ippolit Matvéyevich',
  'Ещё не проснулось.': 'Aún no ha despertado.',

  // записная книжка
  'Здесь пока пусто. Осматривайтесь по сторонам: всё, что описано в романе, можно найти и записать.':
    'Aquí aún no hay nada. Mire a su alrededor: todo lo que se describe en la novela se puede encontrar y anotar.',
  'Собрано {n} из {total}': 'Reunidas {n} de {total}',
  'Люди, места и вещи — словами Ильфа и Петрова.': 'Personas, lugares y cosas, con las palabras de Ilf y Petrov.',

  // меню и настройки
  'Закрыть': 'Cerrar',
  'Продолжить чтение': 'Seguir leyendo',
  'Размер текста': 'Tamaño del texto',
  'Как читать': 'Cómo leer',
  'Готово': 'Listo',
  'Отмена': 'Cancelar',
  'Язык текста': 'Idioma del texto',
  'Русский подлинник под каждым абзацем': 'El original ruso bajo cada párrafo',
  'Для изучения языка: наведите мышь на слово — появится перевод; на телефоне коснитесь слова. В подсказке — разбор формы, словарная форма, «как запомнить», «Абзац по-русски» и, если в системе есть голос для этого языка, «Произнести». Дальше — кнопкой под текстом: касания текста — только для перевода.':
    'Para aprender español: pase el ratón por encima de una palabra y aparecerá la traducción; en el móvil, toque la palabra. La pista muestra el análisis de la forma, la forma de diccionario, «para recordarlo», «El párrafo en ruso» y, si su sistema tiene una voz en español, la pronunciación. Para seguir, use el botón bajo el texto: tocar el texto sirve solo para traducir.',
  'мелкий': 'pequeño',
  'средний': 'mediano',
  'крупный': 'grande',

  // перенос прогресса
  'Перенести на другое устройство': 'Pasar a otro dispositivo',
  'Готовим код…': 'Preparando el código…',
  'Ссылка с прогрессом': 'Enlace con su progreso',
  'Ссылка скопирована — отправьте её себе.': 'Enlace copiado: envíeselo a sí mismo.',
  'Выделите ссылку и скопируйте её.': 'Seleccione el enlace y cópielo.',
  '{title} — мой прогресс': '{title}: mi progreso',
  'Или отправьте себе ссылку:': 'O envíese el enlace:',
  'Скопировать ссылку': 'Copiar el enlace',
  'Поделиться': 'Compartir',
  'Прогресс и так сохраняется сам — в этом браузере. Чтобы читать дальше на телефоне или другом компьютере, наведите на код его камеру:':
    'Su progreso ya se guarda solo en este navegador. Para seguir leyendo en un móvil o en otro ordenador, apunte su cámara al código:',
  'Откроется игра и спросит, перенести ли прогресс: прочитанные главы, место в тексте, записную книжку, решения и настройки — язык и размер текста.':
    'Se abrirá el juego y preguntará si quiere transferir el progreso: los capítulos leídos, el punto del texto, la libreta, las decisiones y los ajustes (idioma y tamaño del texto).',
  'На этом устройстве прогресса пока нет.': 'En este dispositivo aún no hay progreso.',
  'Чтобы перенести его сюда с другого устройства, откройте там «Перенос прогресса» и наведите на QR-код камеру этого устройства — или вставьте ссылку в «Загрузить».':
    'Para traerlo aquí desde otro dispositivo, abra allí «Transferir el progreso» y apunte la cámara de este dispositivo al código QR, o pegue el enlace en «Cargar».',
  'QR-код: ссылка на игру с вашим прогрессом': 'Código QR: un enlace al juego con su progreso',
  'Текущая глава на другом устройстве начнётся сначала: эта игра начата до обновления, в котором выборы внутри главы стали записываться. Прочитанные главы, записная книжка и решения перенесутся.':
    'En el otro dispositivo el capítulo actual empezará desde el principio: esta partida se empezó antes de la actualización con la que se empezaron a guardar las elecciones dentro de un capítulo. Se transferirán los capítulos leídos, la libreta y las decisiones.',
  'Не получилось подготовить перенос.': 'No se pudo preparar la transferencia.',
  'Загрузка': 'Cargando',
  'Загрузить прогресс': 'Cargar el progreso',
  'На другом устройстве откройте «Перенос прогресса» и наведите на QR-код камеру этого устройства: откроется игра с вашим прогрессом.':
    'En el otro dispositivo, abra «Transferir el progreso» y apunte la cámara de este dispositivo al código QR: se abrirá el juego con su progreso.',
  'Или вставьте ссылку, которую там показал «Перенос прогресса»:': 'O pegue el enlace que mostró allí «Transferir el progreso»:',
  'Прогресс, сохранённый в этом браузере, будет заменён.': 'Se reemplazará el progreso guardado en este navegador.',
  'Сначала вставьте ссылку.': 'Primero pegue el enlace.',
  'Загружаем…': 'Cargando…',
  'Прогресс загружен.': 'Progreso cargado.',
  'Ссылка не подошла: проверьте, что она скопирована целиком.': 'El enlace no sirve: compruebe que se copió entero.',
  'Ссылка не подошла': 'El enlace no sirve',
  'В ссылке нет прогресса этой книги — возможно, она скопирована не целиком.': 'El enlace no contiene progreso de este libro; quizá no se copió entero.',
  'Понятно': 'Entendido',
  'Прогресс': 'Progreso',
  'Перенести': 'Transferir',
  'Не сейчас': 'Ahora no',
  'Прогресс с другого устройства': 'Progreso de otro dispositivo',
  'Переигрываем главы по вашим выборам…': 'Volvemos a jugar los capítulos con sus elecciones…',
  'Переигрываем главы по вашим выборам: {done} из {total}…': 'Volvemos a jugar los capítulos con sus elecciones: {done} de {total}…',
  'Не получилось перенести прогресс: возможно, ссылка обрезана.': 'No se pudo transferir el progreso: quizá el enlace está cortado.',
  '{where}. Прочитано глав: {read}.': '{where}. Capítulos leídos: {read}.',
  'Настройки: текст {lang}, размер — {size}.': 'Ajustes: texto {lang}, tamaño: {size}.',
  'на языке «{name}»': 'en {name}',
  'с русским подлинником под абзацами': 'con el original ruso bajo los párrafos',
  'по-русски': 'en ruso',

  // об игре
  'Это роман {authors} ({year}), который можно не только читать, но и проживать: отвечать за героя, осматривать его комнату, улицу и службу, расспрашивать встречных.':
    'Es la novela de {authors} ({year}) que no solo se lee, sino que se vive: decidir por el héroe, examinar su habitación, su calle y su oficina, interrogar a quienes se cruzan con él.',
  'Прямой чёрный текст': 'Texto negro recto',
  'Курсив с отбивкой': 'Cursiva con sangría',
  'дословные цитаты из романа. Таких здесь подавляющее большинство.': 'las palabras de la propia novela (aquí traducidas). Son la inmensa mayoría.',
  'короткие связки, дописанные для игры там, где вы свернули с книжной дороги.': 'breves enlaces escritos para el juego allí donde usted se desvió del camino del libro.',
  'штамп на ваших решениях. В конце главы — полная сверка с книгой.': 'un sello sobre sus decisiones. Al final de cada capítulo, una comparación completa con el libro.',
  'предмет на картинке, который можно осмотреть. Всё осмотренное попадает в записную книжку.': 'un objeto de la imagen que se puede examinar. Todo lo examinado pasa a la libreta.',
  'Текст печатается по изданию: И. Ильф, Е. Петров. Собрание сочинений, т. 1. М.: ГИХЛ, 1961 (электронная публикация — Викитека). Роман находится в общественном достоянии. Каждая строка сценария автоматически сверяется с этим текстом при сборке игры.':
    'El texto ruso sigue la edición: I. Ilf, Y. Petrov. Obras completas, t. 1. Moscú: GIJL, 1961 (publicación electrónica: Wikisource). La novela es de dominio público. Cada línea del guion se coteja automáticamente con este texto al compilar el juego.',
  'Другие языки': 'Otros idiomas',
  'В настройках («Меню» → «Настройки» или кнопка «Настройки» на заставке) текст можно переключить на другой язык — для тех, кто его учит: {langs}. Тогда на этом языке и весь интерфейс. Наведите мышь на слово (на телефоне — коснитесь), и появится его перевод в этом месте, разбор формы (время, лицо, падеж, род, число), словарная форма и «как запомнить» — русские слова того же корня, этимология, интересные факты. Щелчок закрепляет подсказку, в ней — подлинник абзаца по-русски и, если в системе есть голос для этого языка, произношение. Переводы сделаны для этой игры — это не издательские переводы; дословно сверяется с романом только русский текст.':
    'En los ajustes («Menú» → «Ajustes», o el botón «Ajustes» de la pantalla de inicio) el texto puede pasar a otro idioma, para quienes lo estudian: {langs}. Entonces toda la interfaz también está en ese idioma. Pase el ratón por una palabra (en el móvil, tóquela) y verá su traducción en ese lugar, el análisis de la forma (tiempo, persona, caso, género, número), la forma de diccionario y «para recordarlo»: palabras rusas de la misma raíz, etimología, curiosidades. Un clic fija la pista; en ella están el párrafo original en ruso y, si su sistema tiene una voz para ese idioma, la pronunciación. Las traducciones se hicieron para este juego: no son traducciones editoriales; solo el texto ruso se coteja palabra por palabra con la novela.',
  'Управление': 'Controles',
  'Кнопка «Дальше» под текстом, пробел или Enter — дальше; по-русски можно и коснуться текста, на других языках касания — для перевода слов. Цифры — варианты ответа. N — записная книжка, S — перенос прогресса, Esc — меню. Картинку можно двигать.':
    'El botón «Seguir» bajo el texto, la barra espaciadora o Enter: seguir; en ruso también basta con tocar el texto, en otros idiomas los toques sirven para traducir palabras. Números: opciones de respuesta. N: libreta, S: transferir el progreso, Esc: menú. La imagen se puede mover.',
  'Сохранение': 'Guardado',
  'Игра сохраняется сама на каждом шаге — в этом браузере. Чтобы читать дальше на другом устройстве, откройте «Перенос прогресса» (на заставке или в меню) и наведите на QR-код камеру телефона — откроется игра с вашим прогрессом, записной книжкой и настройками. Там же ссылка, которую можно отправить себе. Любую вышедшую главу можно открыть через «Выбрать главу».':
    'El juego se guarda solo en cada paso, en este navegador. Para seguir leyendo en otro dispositivo, abra «Transferir el progreso» (en la pantalla de inicio o en el menú) y apunte la cámara del móvil al código QR: se abrirá el juego con su progreso, su libreta y sus ajustes. Allí también hay un enlace que puede enviarse a sí mismo. Cualquier capítulo publicado se abre desde «Elegir capítulo».',
  'Сделано на ink (inkle) и inkjs. Шрифты — Old Standard TT, Oswald, Literata и Roboto Condensed (SIL Open Font License). Прогресс хранится в вашем браузере.':
    'Hecho con ink (inkle) e inkjs. Tipografías: Old Standard TT, Oswald, Literata y Roboto Condensed (SIL Open Font License). Su progreso se guarda en su navegador.',
}
