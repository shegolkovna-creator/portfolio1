/* ============================================================
   Данные карточек проектов (PRO: управление через массив JavaScript).
   Чтобы добавить шестой проект — добавьте объект в конец массива.
   ============================================================ */
window.PROJECTS = [
  {
    num: "01",
    title: "Мой первый сайт",
    category: "Веб",
    status: "Опубликован",
    statusClass: "status-live",
    image: "assets/project-01-site.png",
    imageAlt: "Скриншот первого персонального сайта",
    description: "Первый сайт-портфолио на чистом HTML, CSS и JavaScript: адаптивная вёрстка, светлая и тёмная темы, анимации появления и интерактивные детали. Именно из него выросло это портфолио.",
    tags: ["HTML", "CSS", "JavaScript", "Адаптивность"],
    learned: "Структура страницы, CSS-переменные, медиазапросы, события и работа с localStorage. Проверял сайт в браузере на 1440 и 390 px.",
    contribution: "Свои тексты и палитра (изумруд + циан), секция «Интересы», счётчик проектов, пасхалка на 5 кликов, доступное оформление.",
    links: [
      { label: "Код на GitHub", href: "https://github.com/shegolkovna-creator/my-first-site" }
    ]
  },
  {
    num: "02",
    title: "«Лови звёзды»",
    category: "Игра",
    status: "Готово",
    statusClass: "status-ready",
    image: "assets/project-02-game.png",
    imageAlt: "Иллюстрация игры «Лови звёзды»",
    description: "Браузерная аркада на Canvas: звёзды падают сверху, игрок ловит их корзиной. Очки, три жизни, выбор скорости и постепенное увеличение сложности.",
    tags: ["JavaScript", "Canvas API", "События", "Игровой цикл"],
    learned: "Как хранить состояние игры, обрабатывать клавиатуру и мышь, проверять столкновения и перерисовывать кадр через requestAnimationFrame.",
    contribution: "Добавил управление мышью, три уровня скорости и правило усложнения каждые 5 очков. Проверил перезапуск и экран окончания игры.",
    links: [
      { label: "Играть в демо", href: "demos/game/index.html" }
    ]
  },
  {
    num: "03",
    title: "Habit RPG",
    category: "Данные",
    status: "Готово",
    statusClass: "status-ready",
    image: "assets/project-03-habit.png",
    imageAlt: "Иллюстрация приложения Habit RPG",
    description: "Трекер привычек в стиле RPG: добавление и удаление привычек, отметки выполнения, опыт и уровни. Данные сохраняются прямо в браузере.",
    tags: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    learned: "Работа с DOM, чтение и запись LocalStorage, валидация сохранённых значений и пересчёт опыта/уровней после изменений.",
    contribution: "Сам реализовал начисление XP и уровни, обработку некорректных данных в хранилище и обновление интерфейса без перезагрузки страницы.",
    links: [
      { label: "Демо приложения", href: "demos/habit/index.html" }
    ]
  },
  {
    num: "04",
    title: "Telegram Smart Tracker",
    category: "Python / API",
    status: "Работает",
    statusClass: "status-live",
    image: "assets/project-04-tracker.png",
    imageAlt: "Иллюстрация трекера привычек и задач",
    description: "Трекер привычек и задач с двумя интерфейсами: сайт на Google Apps Script и Telegram-бот. Оба работают с одной Google-таблицей, изменения видны в реальном времени.",
    tags: ["Apps Script", "Google Sheets", "Telegram Bot API", "JSON"],
    learned: "Webhook, CRUD в таблице, команды бота, синхронизация двух интерфейсов через один источник данных и подготовка данных для AI.",
    contribution: "Добавил категории, задачи и привычки, расписание, статистику за 7 дней, streak, XP/уровни, фильтры, мягкое удаление и демо-режим.",
    links: [
      { label: "Демо интерфейса", href: "demos/tracker/index.html" }
    ]
  },
  {
    num: "05",
    title: "MovieMatch",
    category: "Python / API",
    status: "Локально",
    statusClass: "status-local",
    image: "assets/project-05-moviematch.png",
    imageAlt: "Иллюстрация сервиса MovieMatch",
    description: "Streamlit-приложение, которое получает реальные фильмы из TMDB API и показывает рекомендации по настроению, компании, рейтингу и году. Не машинное обучение, а работа с внешними данными.",
    tags: ["Python", "TMDB REST API", "JSON", "Streamlit"],
    learned: "GET-запросы с параметрами, авторизация токеном, статус-коды 200/401/429, разбор JSON и путь значения от API до карточки фильма.",
    contribution: "Добавил настроение «Фантастика и фэнтези», выбор количества фильмов, отображение числа оценок и оригинального названия из JSON.",
    links: []
  }
];

window.PROJECT_CATEGORIES = ["Все", "Веб", "Игра", "Данные", "Python / API"];
