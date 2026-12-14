// ===== ПЕРЕКЛЮЧАТЕЛЬ ТЕМЫ =====
(function initTheme() {
  const STORAGE_KEY = 'ftly-theme';
  const root = document.documentElement;

  const saved = localStorage.getItem(STORAGE_KEY);
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (systemDark ? 'dark' : 'light');
  root.setAttribute('data-theme', initial);

  const toggle = document.createElement('button');
  toggle.className = 'theme-toggle';
  toggle.setAttribute('aria-label', 'Переключить тему');
  toggle.innerHTML = `
    <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="4"/>
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
    </svg>
    <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  `;
  document.body.appendChild(toggle);

  toggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem(STORAGE_KEY, next);
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
  });
})();

// ===== ДЕМО-НАВИГАЦИЯ =====
const navButtons = document.querySelectorAll('.demo-nav__btn');
const screens = document.querySelectorAll('.screen');

function showScreen(name) {
  screens.forEach(s => {
    if (s.classList.contains('active')) {
      s.classList.remove('active');
    }
  });
  const target = document.getElementById('screen-' + name);
  if (target) {
    target.classList.add('active');
    if (window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  navButtons.forEach(b => {
    b.classList.toggle('active', b.dataset.screen === name);
  });
}

navButtons.forEach(btn => {
  btn.addEventListener('click', () => showScreen(btn.dataset.screen));
});

document.querySelectorAll('[data-next]').forEach(btn => {
  btn.addEventListener('click', () => showScreen(btn.dataset.next));
});

// ===== 4. СПИСОК ДНЕЙ (28 дней) =====
const daysList = document.getElementById('days-list');
if (daysList) {
  const TOTAL_DAYS = 28;
  const CURRENT_DAY = 3;
  const DONE_DAYS = 2;

  for (let i = 1; i <= TOTAL_DAYS; i++) {
    const item = document.createElement('div');
    item.className = 'day-item';

    let statusText = '';
    if (i <= DONE_DAYS) {
      item.classList.add('day-item--done');
      statusText = 'Выполнено';
    } else if (i === CURRENT_DAY) {
      item.classList.add('day-item--current');
      statusText = 'Сегодня';
    } else {
      statusText = 'Не начато';
    }

    item.innerHTML = `
      <span class="day-item__num">${i}</span>
      <span class="day-item__label">День ${i}</span>
      <span class="day-item__status">${statusText}</span>
    `;
    daysList.appendChild(item);
  }
}

// ===== 3. КНОПКА "ВЫПОЛНЕНО" + РЕФЛЕКСИЯ =====
const doneBtn = document.getElementById('done-btn');
const reflectionCard = document.getElementById('reflection-card');
if (doneBtn) {
  doneBtn.addEventListener('click', () => {
    doneBtn.textContent = 'Отлично! День выполнен ✓';
    doneBtn.disabled = true;
    doneBtn.style.background = 'var(--success-grad)';
    doneBtn.style.boxShadow = '0 4px 16px rgba(168, 179, 158, 0.35)';

    const fill = document.querySelector('.today__progress-block .progress-bar__fill');
    if (fill) fill.style.width = '100%';

    const label = document.querySelector('.today__progress-label');
    if (label) label.textContent = 'Прогресс дня: 5 из 5 упражнений';

    // Показываем рефлексию
    if (reflectionCard) {
      setTimeout(() => reflectionCard.classList.remove('hidden'), 800);
    }

    setTimeout(() => {
      doneBtn.textContent = 'Смотреть прогресс →';
      doneBtn.disabled = false;
      doneBtn.onclick = () => showScreen('progress');
    }, 1400);
  });
}

// Рефлексия после выполнения (выбор варианта)
document.querySelectorAll('#reflection-card .reflection-option').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#reflection-card .reflection-option')
      .forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
});

// ===== 5. ЗАГРУЗКА ВИДЕО + РЕФЛЕКСИЯ =====
const uploadBtn = document.getElementById('upload-btn');
const uploadProgress = document.getElementById('upload-progress');
const uploadFill = document.getElementById('upload-fill');
const trainerStatus = document.getElementById('trainer-status');
const videoReflection = document.getElementById('video-reflection');

if (uploadBtn) {
  uploadBtn.addEventListener('click', () => {
    uploadBtn.disabled = true;
    uploadBtn.textContent = 'Загрузка...';
    uploadProgress.classList.remove('hidden');
    let progress = 0;

    const interval = setInterval(() => {
      progress += Math.random() * 18 + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        uploadFill.style.width = '100%';
        setTimeout(() => {
          uploadProgress.classList.add('hidden');
          uploadBtn.textContent = 'Видео отправлено ✓';
          uploadBtn.style.background = 'var(--success-grad)';
          uploadBtn.style.boxShadow = '0 4px 16px rgba(168, 179, 158, 0.35)';
          uploadBtn.style.color = '#fff';
          uploadBtn.disabled = true;

          if (trainerStatus) {
            trainerStatus.innerHTML = `
              <div class="status-row">
                <span class="status-dot status-dot--done"></span>
                <span>Тренер ответил: «Отличная работа, Анна!»</span>
              </div>
            `;
          }

          // Показываем рефлексию после ответа тренера
          if (videoReflection) {
            setTimeout(() => videoReflection.classList.remove('hidden'), 800);
          }
        }, 500);
      } else {
        uploadFill.style.width = progress + '%';
      }
    }, 320);
  });
}

// Рефлексия после видео
document.querySelectorAll('#video-reflection .reflection-option').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#video-reflection .reflection-option')
      .forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
});

// ===== БОТ: демо-кнопки =====
document.querySelectorAll('.bot-message .btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.textContent = '✓ Отправлено';
    btn.disabled = true;
    btn.style.background = 'var(--success-grad)';
    btn.style.color = '#fff';
  });
});

// ===== ПЛАВНОЕ ПОЯВЛЕНИЕ КАРТОЧЕК =====
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.card, .day-item').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// ===== ОНБОРДИНГ (5 шагов) =====
(function initOnboarding() {
  const state = {
    step: 1,
    name: 'Анна',
    goal: null,
    level: null,
    contraindications: [],
    readiness: null
  };

  const stepLabel = document.getElementById('ob-step-label');
  const dots = document.querySelectorAll('#ob-dots .dot');
  const stepContents = document.querySelectorAll('.onboarding__step-content');

  function updateUI() {
    const labels = {
      1: 'Шаг 1 из 5 · Знакомство',
      2: 'Шаг 2 из 5 · Цель',
      3: 'Шаг 3 из 5 · Уровень',
      4: 'Шаг 4 из 5 · Противопоказания',
      5: 'Шаг 5 из 5 · Самостоятельность',
      done: 'Готово'
    };
    if (stepLabel) stepLabel.textContent = labels[state.step] || 'Готово';

    dots.forEach((dot, i) => {
      const num = i + 1;
      dot.classList.toggle('active', num <= state.step || state.step === 'done');
    });

    stepContents.forEach(el => {
      el.classList.toggle('active', el.dataset.obStep === String(state.step));
    });
  }

  function goToStep(step) {
    state.step = step;
    updateUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Шаг 1
  const nameInput = document.getElementById('ob-name');
  const next1 = document.getElementById('ob-next-1');
  if (next1) {
    next1.addEventListener('click', () => {
      const v = nameInput?.value.trim();
      if (!v) {
        nameInput?.focus();
        nameInput?.classList.add('field--error');
        setTimeout(() => nameInput?.classList.remove('field--error'), 1200);
        return;
      }
      state.name = v;
      goToStep(2);
    });
  }

  // Шаг 2 — цели
  const goalBtns = document.querySelectorAll('#ob-goals .ob-option');
  const next2 = document.getElementById('ob-next-2');
  goalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      goalBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.goal = btn.dataset.goal;
      if (next2) next2.disabled = false;
    });
  });
  if (next2) {
    next2.addEventListener('click', () => {
      if (state.goal) goToStep(3);
    });
  }

  // Шаг 3 — уровень
  const levelBtns = document.querySelectorAll('#ob-levels .ob-option');
  const next3 = document.getElementById('ob-next-3');
  levelBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      levelBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.level = btn.dataset.level;
      if (next3) next3.disabled = false;
    });
  });
  if (next3) {
    next3.addEventListener('click', () => {
      if (state.level) goToStep(4);
    });
  }

  // Шаг 4 — противопоказания
  const contraChecks = document.querySelectorAll('#ob-contra input[type="checkbox"]');
  const next4 = document.getElementById('ob-next-4');
  contraChecks.forEach(cb => {
    cb.addEventListener('change', () => {
      if (cb.value === 'none' && cb.checked) {
        contraChecks.forEach(other => {
          if (other !== cb) other.checked = false;
        });
      } else if (cb.checked) {
        const none = Array.from(contraChecks).find(c => c.value === 'none');
        if (none) none.checked = false;
      }
    });
  });
  if (next4) {
    next4.addEventListener('click', () => {
      state.contraindications = Array.from(contraChecks)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
      goToStep(5);
    });
  }

  // Шаг 5 — цифровая зрелость (диагностика исходного уровня)
  const readinessBtns = document.querySelectorAll('#ob-readiness .ob-option');
  const next5 = document.getElementById('ob-next-5');
  readinessBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      readinessBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.readiness = btn.dataset.readiness;
      if (next5) next5.disabled = false;
    });
  });

  if (next5) {
    next5.addEventListener('click', () => {
      if (!state.readiness) return;

      const doneName = document.getElementById('ob-done-name');
      const doneSummary = document.getElementById('ob-done-summary');
      if (doneName) doneName.textContent = state.name;
      if (doneSummary) {
        const goalMap = {
          habit: 'привычку заниматься',
          tone: 'тонус и лёгкость',
          home: 'полноценную домашнюю тренировку',
          weights: 'тренировки с весами',
          back: 'осанку и спину',
          face: 'самомассаж лица'
        };
        const levelMap = {
          beginner: 'новичок',
          returning: 'возвращаешься после перерыва',
          regular: 'занимаешься регулярно'
        };
        const readinessMap = {
          adaptive: 'Мы будем рядом на каждом шаге.',
          transition: 'Мы будем проверять технику и поддерживать.',
          productive: 'Тренер — твой консультант, а не инструктор.'
        };
        const goalText = goalMap[state.goal] || 'мягкий старт';
        const levelText = levelMap[state.level] || 'новичок';
        const readinessText = readinessMap[state.readiness] || '';
        const hasContra = state.contraindications.length > 0 && !state.contraindications.includes('none');
        doneSummary.textContent = `Твоя цель — ${goalText}. Ты ${levelText}. ${hasContra ? 'Мы учли противопоказания и подстроим нагрузку. ' : ''}${readinessText}`;
      }
      goToStep('done');
    });
  }

  updateUI();
})();

// ===== САМОМАССАЖ ЛИЦА =====
(function initFaceMassage() {
  const startBtn = document.getElementById('face-start-btn');
  const timerEl = document.getElementById('face-timer');
  const doneBtn = document.getElementById('face-done-btn');
  const streakEl = document.getElementById('face-streak');

  if (!startBtn || !timerEl) return;

  let timerInterval = null;
  let secondsLeft = 180;
  let running = false;

  function formatTime(s) {
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  }

  function renderTimer() {
    timerEl.textContent = formatTime(secondsLeft);
  }

  function startTimer() {
    if (running) {
      clearInterval(timerInterval);
      running = false;
      startBtn.textContent = 'Продолжить';
      timerEl.classList.remove('running');
      return;
    }
    running = true;
    timerEl.classList.add('running');
    startBtn.textContent = 'Пауза';

    timerInterval = setInterval(() => {
      secondsLeft -= 1;
      if (secondsLeft <= 0) {
        clearInterval(timerInterval);
        running = false;
        timerEl.classList.remove('running');
        timerEl.textContent = '00:00';
        startBtn.textContent = 'Ещё раз';
        secondsLeft = 180;
        timerEl.style.color = 'var(--sage)';
        setTimeout(() => { timerEl.style.color = ''; timerEl.textContent = formatTime(180); }, 2000);
        return;
      }
      renderTimer();
    }, 1000);
  }

  startBtn.addEventListener('click', startTimer);
  renderTimer();

  if (doneBtn && streakEl) {
    doneBtn.addEventListener('click', () => {
      doneBtn.textContent = 'Отлично! Практика отмечена ✓';
      doneBtn.disabled = true;
      doneBtn.style.background = 'var(--success-grad)';
      doneBtn.style.boxShadow = '0 4px 16px rgba(184, 196, 160, 0.35)';

      streakEl.textContent = '🌿 3 из 3 сегодня';
      streakEl.style.background = 'var(--sage-light)';
      streakEl.style.borderColor = 'var(--sage)';
      streakEl.style.color = 'var(--sage)';

      if (running) {
        clearInterval(timerInterval);
        running = false;
        timerEl.classList.remove('running');
        startBtn.textContent = 'Начать практику';
        secondsLeft = 180;
        renderTimer();
      }
    });
  }
})();

// ===== ГРАФИК УРОВНЯ САМОСТОЯТЕЛЬНОСТИ =====
(function initSelfLevelGraph() {
  const chart = document.getElementById('self-level-chart');
  if (!chart) return;

  // Дни 1, 7, 14, 21, 28 — уровни (0–100%)
  const data = [
    { day: 1, value: 10, current: false, future: false },
    { day: 7, value: 30, current: false, future: false },
    { day: 14, value: 55, current: false, future: false },
    { day: 21, value: 75, current: false, future: true },
    { day: 28, value: 95, current: false, future: true }
  ];

  // Текущий день — 3 (между 1 и 7). Отмечаем текущий как "current"
  data[1].current = true;

  data.forEach(d => {
    const bar = document.createElement('div');
    bar.className = 'self-level-graph__bar';
    if (d.current) bar.classList.add('self-level-graph__bar--current');
    if (d.future) bar.classList.add('self-level-graph__bar--future');
    bar.style.height = d.value + '%';
    bar.innerHTML = `<span>Д${d.day}</span>`;
    chart.appendChild(bar);
  });
})();