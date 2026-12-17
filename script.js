/* ============================================================
   Portfolio 2.0 — интерактив
   ============================================================ */
(function () {
  'use strict';

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  };
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Тема ---------- */
  var themeToggle = $('#themeToggle');
  var themeColor = $('#themeColor');

  function syncThemeButton() {
    var isDark = root.dataset.theme === 'dark';
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Включить светлую тему' : 'Включить тёмную тему');
    themeToggle.title = isDark ? 'Включить светлую тему' : 'Включить тёмную тему';
    if (themeColor) themeColor.setAttribute('content', isDark ? '#070b14' : '#f5f8fb');
  }

  syncThemeButton();

  themeToggle.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* приватный режим */ }
    syncThemeButton();
  });

  /* ---------- 2. Прогресс, шапка, кнопка «наверх» ---------- */
  var progressBar = $('#progressBar');
  var header = $('#siteHeader');
  var toTop = $('#toTop');

  function onScroll() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = scrollHeight > 0 ? scrollTop / scrollHeight : 0;
    progressBar.style.transform = 'scaleX(' + Math.min(Math.max(ratio, 0), 1) + ')';
    header.classList.toggle('is-scrolled', scrollTop > 8);
    toTop.classList.toggle('is-visible', scrollTop > 700);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- 3. Подсветка пунктов меню ---------- */
  var navLinks = $$('#mainNav a');
  var navSections = navLinks
    .map(function (link) { return $(link.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && navSections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          var isActive = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('is-active', isActive);
          if (isActive) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });

    navSections.forEach(function (section) { navObserver.observe(section); });
  }

  /* ---------- 4. Появление блоков ---------- */
  function initReveal() {
    var items = $$('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (item) { item.classList.add('is-visible'); });
      return;
    }
    items.forEach(function (item) {
      var parent = item.parentElement;
      var siblings = parent
        ? Array.prototype.filter.call(parent.children, function (child) {
            return child.classList.contains('reveal');
          })
        : [item];
      var index = Math.max(siblings.indexOf(item), 0);
      item.style.setProperty('--reveal-delay', Math.min(index * 70, 350) + 'ms');
    });

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

    items.forEach(function (item) { observer.observe(item); });
  }

  /* ---------- 5. Счётчик проектов ---------- */
  var counter = $('.count-up');
  if (counter) {
    var target = parseInt(counter.dataset.target, 10) || 0;
    var animateCounter = function () {
      if (reduceMotion) { counter.textContent = String(target); return; }
      counter.textContent = '0';
      var startTime = null;
      var step = function (timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / 900, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!('IntersectionObserver' in window)) {
      animateCounter();
    } else {
      var counterObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          animateCounter();
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.6 });
      counterObserver.observe(counter);
    }
  }

  /* ---------- 6. Карточки проектов из массива ---------- */
  var grid = $('#projectsGrid');
  var filters = $('#filters');
  var resultLine = $('#filterResult');
  var projects = window.PROJECTS || [];
  var categories = window.PROJECT_CATEGORIES || ['Все'];
  var activeCategory = 'Все';

  function makeTag(text) {
    var span = document.createElement('span');
    span.className = 'tag';
    span.textContent = text;
    return span;
  }

  function buildCard(project) {
    var card = document.createElement('article');
    card.className = 'project-card reveal';
    if (project.num === '01') card.classList.add('featured');
    card.dataset.category = project.category;
    card.dataset.title = project.title;
    card.dataset.description = project.description;
    card.dataset.tags = project.tags.join(', ');
    card.dataset.learned = project.learned;
    card.dataset.contribution = project.contribution;
    card.dataset.image = project.image;
    card.dataset.imageAlt = project.imageAlt || '';
    card.dataset.num = project.num;
    card.dataset.status = project.status;
    card.dataset.statusClass = project.statusClass || 'status-ready';
    card.dataset.links = JSON.stringify(project.links || []);

    var imageWrap = document.createElement('div');
    imageWrap.className = 'project-image-wrap';
    var image = document.createElement('img');
    image.className = 'project-image';
    image.src = project.image;
    image.alt = project.imageAlt || project.title;
    image.loading = 'lazy';
    imageWrap.appendChild(image);
    card.appendChild(imageWrap);

    var top = document.createElement('div');
    top.className = 'project-top';
    var num = document.createElement('span');
    num.className = 'project-num';
    num.textContent = project.num + ' / 05';
    var status = document.createElement('span');
    status.className = 'status-chip ' + (project.statusClass || 'status-ready');
    status.textContent = project.status;
    top.appendChild(num);
    top.appendChild(status);
    card.appendChild(top);

    var title = document.createElement('h3');
    title.textContent = project.title;
    card.appendChild(title);

    var desc = document.createElement('p');
    desc.textContent = project.description;
    card.appendChild(desc);

    var tags = document.createElement('div');
    tags.className = 'project-tags';
    project.tags.forEach(function (tag) { tags.appendChild(makeTag(tag)); });
    card.appendChild(tags);

    var link = document.createElement('button');
    link.type = 'button';
    link.className = 'project-link';
    link.textContent = 'Подробнее о проекте';
    var arrow = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    arrow.setAttribute('viewBox', '0 0 24 24');
    arrow.setAttribute('fill', 'none');
    arrow.setAttribute('stroke', 'currentColor');
    arrow.setAttribute('stroke-width', '2');
    arrow.setAttribute('stroke-linecap', 'round');
    arrow.setAttribute('stroke-linejoin', 'round');
    arrow.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M5 12h14M13 6l6 6-6 6');
    arrow.appendChild(path);
    link.appendChild(arrow);
    link.addEventListener('click', function () { openModal(card); });
    card.appendChild(link);

    return card;
  }

  function renderProjects(category) {
    activeCategory = category;
    grid.textContent = '';
    var filtered = projects.filter(function (project) {
      return category === 'Все' || project.category === category;
    });

    filtered.forEach(function (project) { grid.appendChild(buildCard(project)); });
    resultLine.textContent = 'Показано: ' + filtered.length + ' из ' + projects.length +
      (category === 'Все' ? '' : ' · фильтр: ' + category);

    $$('.filter-btn', filters).forEach(function (button) {
      var isActive = button.dataset.category === category;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    initReveal();
  }

  categories.forEach(function (category) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-btn';
    button.dataset.category = category;
    button.textContent = category;
    button.setAttribute('aria-pressed', String(category === activeCategory));
    button.addEventListener('click', function () { renderProjects(category); });
    filters.appendChild(button);
  });

  renderProjects(activeCategory);

  /* ---------- 7. Модальное окно проекта ---------- */
  var modal = $('#projectModal');
  var lastFocused = null;

  function setText(id, text) {
    var element = document.getElementById(id);
    if (element) element.textContent = text;
  }

  function openModal(card) {
    lastFocused = document.activeElement;
    setText('modalNum', card.dataset.num + ' / 05 · ' + card.dataset.status);
    setText('modalTitle', card.dataset.title);
    setText('modalDesc', card.dataset.description);
    setText('modalLearned', card.dataset.learned);
    setText('modalContribution', card.dataset.contribution);

    var image = $('#modalImage');
    if (card.dataset.image) {
      image.src = card.dataset.image;
      image.alt = card.dataset.imageAlt;
      image.hidden = false;
    } else {
      image.hidden = true;
    }

    var tags = $('#modalTags');
    tags.textContent = '';
    card.dataset.tags.split(', ').forEach(function (tag) {
      if (tag) tags.appendChild(makeTag(tag));
    });

    var links = $('#modalLinks');
    links.textContent = '';
    var projectLinks = [];
    try { projectLinks = JSON.parse(card.dataset.links || '[]'); } catch (e) { projectLinks = []; }
    projectLinks.forEach(function (item) {
      var anchor = document.createElement('a');
      anchor.href = item.href;
      anchor.textContent = item.label + ' ↗';
      if (item.href.indexOf('http') === 0) {
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
      }
      links.appendChild(anchor);
    });
    if (!projectLinks.length) {
      var note = document.createElement('span');
      note.className = 'filter-result';
      note.textContent = 'Исходный код хранится локально; GitHub Pages не запускает серверные Python-приложения.';
      links.appendChild(note);
    }

    modal.hidden = false;
    document.body.classList.add('modal-open');
    $('.modal-close', modal).focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  $$('[data-close-modal]', modal).forEach(function (element) {
    element.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !modal.hidden) closeModal();
  });

  /* ---------- 8. Developer Terminal (CHALLENGE) ---------- */
  var terminalForm = $('#terminalForm');
  var terminalInput = $('#terminalInput');
  var terminalOutput = $('#terminalOutput');

  function printLine(text, className) {
    var line = document.createElement('p');
    if (className) line.className = className;
    line.textContent = text;
    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function commands() {
    return {
      help: function () {
        printLine('Доступные команды:');
        printLine('  help      — показать этот список');
        printLine('  about     — коротко обо мне');
        printLine('  skills    — технологии, которыми пользуюсь');
        printLine('  projects  — список из пяти проектов');
        printLine('  contact   — как со мной связаться');
        printLine('  whoami    — кто я');
        printLine('  clear     — очистить консоль');
      },
      about: function () {
        printLine('Щегольков Никита, группа 25ИИ-Д-9-1.');
        printLine('Пять проектов за семестр: сайт → игра → Habit RPG → Smart Tracker → MovieMatch.');
        printLine('AI использую как помощника, но проверяю и меняю код сам.');
      },
      skills: function () {
        printLine('Веб: HTML, CSS, JavaScript, DOM, адаптивность.');
        printLine('Игры: Canvas API, события, игровой цикл.');
        printLine('Данные: LocalStorage, JSON, Google Sheets, REST API.');
        printLine('Python: Telegram Bot API, Streamlit, requests, TMDB API.');
      },
      projects: function () {
        projects.forEach(function (project) {
          printLine('  ' + project.num + '. ' + project.title + ' [' + project.category + ']');
        });
        printLine('Подробности — в карточках выше.');
      },
      contact: function () {
        printLine('Почта: shegolkovna@gmail.com');
        printLine('GitHub: github.com/shegolkovna-creator');
        printLine('Telegram: @nikitaa1616');
      },
      whoami: function () {
        printLine('visitor — посетитель портфолио. Для сведений о владельце: about');
      },
      welcome: function () {
        printLine('Привет! Введи help, чтобы увидеть команды.');
      },
      clear: function () {
        terminalOutput.textContent = '';
      }
    };
  }

  terminalForm.addEventListener('submit', function (event) {
    event.preventDefault();
    var value = terminalInput.value.trim().toLowerCase();
    printLine('visitor@portfolio:~$ ' + value, 'term-user');
    terminalInput.value = '';
    if (!value) return;

    var list = commands();
    if (Object.prototype.hasOwnProperty.call(list, value)) {
      list[value]();
    } else {
      printLine('Команда не найдена: ' + value + '. Введи help.', 'term-error');
    }
  });

  /* ---------- 9. Год в подвале ---------- */
  setText('year', String(new Date().getFullYear()));

  /* Fallback: через 2,5 с все блоки становятся видимыми.
     Это нужно, чтобы скриншот всей страницы не содержал пустых областей. */
  window.setTimeout(function () {
    $$('.reveal').forEach(function (item) { item.classList.add('is-visible'); });
  }, 2500);

  console.log('%cPortfolio 2.0 · практическая работа №12', 'color:#34d399;font-weight:600;');
})();
