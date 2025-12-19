// ====== КОНСТАНТЫ И НАСТРОЙКИ ======
const CONFIG = {
    VK_VIDEO_URL: "https://vkvideo.ru/video-213638597_456239147",
    TIME_CODES: [
        {
            time: "00:00 - 01:30",
            title: "Вступление. Цифровая боль древнего происхождения",
            description: "Описание чувственного опыта: читаемое, но неотвеченное сообщение, физические симптомы (ком в горле, пустота в груди). Введение понятия «психологический остракизм» — древний механизм социальной боли в цифровой маске."
        },
        {
            time: "01:30 - 03:00",
            title: "Что такое остракизм? От черепков к чатам",
            description: "Определение остракизма как социального насилия через игнор и исключение. Историческая параллель: древнегреческий остракон и современные инструменты — «прочитано», удаление из чата, скрытие статуса."
        },
        {
            time: "03:00 - 05:00",
            title: "Почему нам так больно? Теория Киплинга Вильямса",
            description: "Переход от телесных ощущений к научной теории. Объяснение, почему игнор — прямая угроза психологическому выживанию. Пример с экспериментом (игнор в игре снижает самооценку на 27%)."
        },
        {
            time: "05:00 - 07:30",
            title: "Четыре опоры, которые рушатся",
            description: "Детальный разбор четырех базовых потребностей, которые разрушает остракизм: 1) Потребность в принадлежности, 2) Самоуважение, 3) Контроль над ситуацией, 4) Чувство осмысленности существования."
        },
        {
            time: "07:30 - 12:00",
            title: "Три стадии остракизма: путь от боли к апатии",
            description: "Рефлекторная стадия (боль): нейрофизиология, реакция мозга как на физическую травму.<br>Рефлексивная стадия (анализ): поиск причин и две стратегии поведения — про-социальная (заискивание) и антисоциальная (гнев).<br>Стадия резигнации (апатия): хронический остракизм, выученная беспомощность, риски развития депрессии."
        },
        {
            time: "12:00 - 18:00",
            title: "Ликбез: 5 форм цифрового остракизма",
            description: "Разбор конкретных практик:<br>Фаббинг — игнор в пользу телефона (повышает кортизол).<br>Гостинг — внезапное исчезновение (тревожность на 14 дней).<br>Орбитинг — удержание на дистанции (лайки без общения).<br>Мостинг — эмоциональные качели (влияние на самооценку сильнее гостинга).<br>Кенселлинг (отмена) — массовое публичное отвержение (эффект, схожий с ПТСР)."
        },
        {
            time: "18:00 - 20:30",
            title: "Практические выводы: что делать?",
            description: "Инструменты для самопомощи (пауза, когнитивное переформулирование) и для поведения с другими (важность «цифрового этикета», избегание токсичного молчания)."
        },
        {
            time: "20:30 - 21:30",
            title: "Заключение. Цифровые черепки и наша ответственность",
            description: "Итог: цифровой мир дал силу делать других невидимыми, но последствия для психики остаются древними и тяжелыми. Призыв к осознанному выбору в общении."
        }
    ]
};

// ====== ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ ======
let soundTipShown = false;
let isDropdownOpen = false;

// ====== DOM ЭЛЕМЕНТЫ ======
const elements = {
    videoButton: document.getElementById('videoButton'),
    videoText: document.getElementById('videoText'),
    likeButton: document.getElementById('likeButton'),
    heartIcon: document.querySelector('.heart-icon'),
    moreOptions: document.getElementById('moreOptions'),
    dropdownMenu: document.getElementById('dropdownMenu'),
    closeDropdown: document.getElementById('closeDropdown'),
    subscribeBtn: document.querySelector('.subscribe-btn'),
    timecodesContainer: document.getElementById('timecodesContainer'),
    timecodesGrid: document.querySelector('.timecodes-grid')
};

// ====== ИНИЦИАЛИЗАЦИЯ ======
document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
    // Загружаем таймкоды
    loadTimeCodes();
    
    // Настраиваем обработчики событий
    setupEventListeners();
    
    // Запускаем анимации
    startAnimations();
}

// ====== ФУНКЦИИ ======
function loadTimeCodes() {
    if (!elements.timecodesGrid) return;
    
    elements.timecodesGrid.innerHTML = CONFIG.TIME_CODES.map(item => `
        <div class="timecode-item">
            <div class="timecode-header">
                <span class="timecode-time">${item.time}</span>
                <span class="timecode-title">${item.title}</span>
            </div>
            <div class="timecode-description">${item.description}</div>
        </div>
    `).join('');
}

function setupEventListeners() {
    // Кнопка видео
    elements.videoButton.addEventListener('click', handleVideoClick);
    elements.videoButton.addEventListener('mouseenter', () => {
        elements.videoText.innerHTML = "▶ Нажмите для видео в VK<br><span style='font-size:0.75em'>Звук может быть выключен</span>";
    });
    elements.videoButton.addEventListener('mouseleave', () => {
        if (!elements.videoText.innerHTML.includes("✓")) {
            elements.videoText.innerHTML = "Смотреть видео в VK";
        }
    });
    
    // Лайк
    elements.likeButton.addEventListener('click', handleLikeClick);
    
    // Выпадающее меню
    elements.moreOptions.addEventListener('click', toggleDropdown);
    elements.closeDropdown.addEventListener('click', closeDropdown);
    
    // Подписка
    elements.subscribeBtn.addEventListener('click', handleSubscribe);
    
    // Закрытие меню при клике вне его
    document.addEventListener('click', handleOutsideClick);
    
    // Скролл для таймкодов
    window.addEventListener('scroll', handleScroll);
}

function handleVideoClick(e) {
    e.stopPropagation();
    
    // Анимация нажатия
    elements.videoButton.classList.add('clicked');
    setTimeout(() => elements.videoButton.classList.remove('clicked'), 300);
    
    // Обновляем текст
    const playIcon = elements.videoButton.querySelector('.play-icon-symbol');
    playIcon.textContent = '↗';
    elements.videoButton.style.background = '#ff9900';
    elements.videoText.innerHTML = "⚠️ <span style='font-size:0.8em'>Открываем видео...</span>";
    elements.videoText.style.color = '#ff9900';
    
    // Подсказка о звуке (только первый раз)
    if (!soundTipShown) {
        showSoundTip();
        soundTipShown = true;
    }
    
    // Открываем видео с задержкой
    setTimeout(() => {
        // Пытаемся открыть с параметром автоплея
        const videoUrl = CONFIG.VK_VIDEO_URL + "?autoplay=1";
        window.open(videoUrl, '_blank', 'noopener,noreferrer');
        
        // Обновляем интерфейс
        playIcon.textContent = '▶';
        elements.videoButton.style.background = '';
        elements.videoText.innerHTML = "✓ Видео открыто<br><span style='font-size:0.75em;color:var(--accent)'>Включите звук в плеере VK</span>";
        
        // Возвращаем обычный текст через 4 секунды
        setTimeout(() => {
            elements.videoText.innerHTML = "Смотреть видео в VK";
            elements.videoText.style.color = '';
        }, 4000);
    }, 500);
}

function showSoundTip() {
    // Создаем модальное окно с подсказкой
    const tipOverlay = document.createElement('div');
    tipOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        padding: 20px;
    `;
    
    const tipContent = document.createElement('div');
    tipContent.style.cssText = `
        background: var(--card-bg);
        padding: 30px;
        border-radius: var(--border-radius);
        max-width: 500px;
        border: 2px solid var(--accent);
    `;
    
    tipContent.innerHTML = `
        <h3 style="color: var(--accent); margin-bottom: 15px;">🎵 Важное замечание о звуке</h3>
        <p style="margin-bottom: 20px;">Браузеры часто блокируют автоматическое воспроизведение звука в видео для защиты от навязчивой рекламы.</p>
        <p style="margin-bottom: 20px; color: var(--warning);"><strong>После открытия видео:</strong></p>
        <ol style="margin-left: 20px; margin-bottom: 25px;">
            <li>Найдите значок 🔊 в плеере VK</li>
            <li>Нажмите на него, чтобы включить звук</li>
            <li>Нажмите кнопку воспроизведения ▶ если видео не запустилось</li>
        </ol>
        <button id="closeTip" style="
            background: var(--accent);
            color: white;
            border: none;
            padding: 12px 30px;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 600;
            width: 100%;
        ">Понятно, открыть видео</button>
    `;
    
    tipOverlay.appendChild(tipContent);
    document.body.appendChild(tipOverlay);
    
    // Закрытие подсказки
    document.getElementById('closeTip').addEventListener('click', () => {
        document.body.removeChild(tipOverlay);
    });
}

function handleLikeClick(e) {
    e.stopPropagation();
    elements.heartIcon.classList.toggle('liked');
    if (elements.heartIcon.classList.contains('liked')) {
        elements.heartIcon.style.animation = 'pulse 0.5s';
        setTimeout(() => elements.heartIcon.style.animation = '', 500);
    }
}

function toggleDropdown(e) {
    e.stopPropagation();
    isDropdownOpen = true;
    elements.dropdownMenu.style.display = 'block';
}

function closeDropdown() {
    isDropdownOpen = false;
    elements.dropdownMenu.style.display = 'none';
}

function handleOutsideClick(event) {
    if (isDropdownOpen && !elements.dropdownMenu.contains(event.target) && event.target !== elements.moreOptions) {
        closeDropdown();
    }
}

function handleSubscribe() {
    if (elements.subscribeBtn.textContent === 'Подписаться') {
        elements.subscribeBtn.textContent = 'Подписано ✓';
        elements.subscribeBtn.style.backgroundColor = '#555';
        elements.subscribeBtn.style.cursor = 'default';
        elements.subscribeBtn.setAttribute('disabled', 'true');
    }
}

function handleScroll() {
    if (!elements.timecodesContainer) return;
    
    const scrollPosition = window.scrollY;
    const windowHeight = window.innerHeight;
    const containerPosition = elements.timecodesContainer.getBoundingClientRect().top;
    
    // Показываем блок, когда он появляется в области видимости
    if (containerPosition < windowHeight - 100) {
        elements.timecodesContainer.classList.add('visible');
    }
}

function startAnimations() {
    // Показываем таймкоды через 3 секунды или при скролле
    setTimeout(() => {
        elements.timecodesContainer.classList.add('visible');
    }, 3000);
}

// ====== ОБРАБОТЧИКИ КЛАВИАТУРЫ (для доступности) ======
document.addEventListener('keydown', (e) => {
    // Escape закрывает меню
    if (e.key === 'Escape' && isDropdownOpen) {
        closeDropdown();
    }
    
    // Enter/Space на кнопке видео
    if ((e.key === 'Enter' || e.key === ' ') && e.target === elements.videoButton) {
        e.preventDefault();
        handleVideoClick(e);
    }
});

// ====== ОПТИМИЗАЦИЯ ДЛЯ МОБИЛЬНЫХ ======
function setupMobileOptimizations() {
    // Улучшаем touch события
    elements.videoButton.style.webkitTapHighlightColor = 'transparent';
    
    // Предотвращаем zoom при двойном тапе
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
}

// Запускаем оптимизации для мобильных
if ('ontouchstart' in window) {
    setupMobileOptimizations();
}