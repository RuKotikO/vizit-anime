// 1. Мобильное бургер-меню
const burgerBtn = document.getElementById('burgerBtn');
const navMenu = document.getElementById('navMenu');

burgerBtn.addEventListener('click', () => {
    navMenu.classList.toggle('open');
});

document.querySelectorAll('.header__link').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
});

// 2. Переключение режима Героя Катаны
const katanaModeBtn = document.getElementById('katanaModeBtn');
const heroImg = document.getElementById('heroImg');

katanaModeBtn.addEventListener('click', () => {
    document.body.classList.toggle('katana-theme');
    const isKatana = document.body.classList.contains('katana-theme');
    katanaModeBtn.textContent = isKatana ? '⚔️ Обычный режим' : '🌸 Режим Героя Катаны';
    heroImg.src = isKatana ? 'assets/hero-katana.jpg' : 'assets/hero-default.jpg';
});

// 3. Вкладки (Дневник спутника)
document.querySelectorAll('.tabs__btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tabs__btn').forEach(b => b.classList.remove('tabs__btn--active'));
        document.querySelectorAll('.tabs__pane').forEach(p => p.classList.remove('tabs__pane--active'));
        btn.classList.add('tabs__btn--active');
        document.getElementById(`tab-${btn.dataset.tab}`).classList.add('tabs__pane--active');
    });
});

// 4. Интерактивный RPG-статус экран
const stagesData = [
    { title: "Ур. 10 — Юная рабыня из Луролоны", atk: 25, spd: 35, mag: 20, loy: 80 },
    { title: "Ур. 42 — Мечник Героя Щита", atk: 74, spd: 82, mag: 65, loy: 100 },
    { title: "Ур. 85 — Герой Вассальной Катаны (Мико)", atk: 96, spd: 98, mag: 88, loy: 100 }
];

document.querySelectorAll('[data-stage]').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('[data-stage]').forEach(b => b.classList.replace('btn--primary', 'btn--outline'));
        btn.classList.replace('btn--outline', 'btn--primary');

        const s = stagesData[btn.dataset.stage];
        document.getElementById('stageTitle').textContent = s.title;
        document.getElementById('valAtk').textContent = `${s.atk} / 100`;
        document.getElementById('barAtk').style.width = `${s.atk}%`;
        document.getElementById('valSpd').textContent = `${s.spd} / 100`;
        document.getElementById('barSpd').style.width = `${s.spd}%`;
        document.getElementById('valMag').textContent = `${s.mag} / 100`;
        document.getElementById('barMag').style.width = `${s.mag}%`;
        document.getElementById('valLoy').textContent = `${s.loy} / 100`;
        document.getElementById('barLoy').style.width = `${s.loy}%`;
    });
});

// 5. Таймлайн эволюции
const timelineData = [
    { season: "1 Сезон • Серия 2", heading: "Встреча в шатре работорговца", text: "Измученная болезнью и страхом перед монстрами Волны, маленькая Рафталия получает от Наофуми лекарство, еду и первый игрушечный мяч. Начало пути преодоления страха." },
    { season: "1 Сезон • Серия 4", heading: "Выбор стать мечом Героя Щита", text: "После предательства на королевском суде Рафталия остаётся единственным человеком, поверившим Наофуми, и клянётся сражаться вместо него." },
    { season: "1 Сезон • Серия 15", heading: "Прощение и победа над прошлым", text: "Столкнувшись с жестоким дворянином Идол Рабиром, Рафталия отказывается от слепой мести, сохраняя честь воина и защищая выживших жителей." },
    { season: "2 Сезон • Серия 8", heading: "Избрание Вассальной Катаной", text: "В параллельном мире дух Вассальной Катаны признаёт Рафталию своим владельцем, даруя ей силу жрицы Мико и легендарный клинок." }
];

document.querySelectorAll('.timeline__step').forEach(step => {
    step.addEventListener('click', () => {
        document.querySelectorAll('.timeline__step').forEach(s => s.classList.remove('timeline__step--active'));
        step.classList.add('timeline__step--active');
        const item = timelineData[step.dataset.step];
        document.getElementById('stepSeason').textContent = item.season;
        document.getElementById('stepHeading').textContent = item.heading;
        document.getElementById('stepText').textContent = item.text;
    });
});

// 6. Универсальное модальное окно + 3D-галерея + Арсенал + Хроника сражений
const modal = document.getElementById('lightboxModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalCaption = document.getElementById('modalCaption');

const closeModal = () => modal.classList.add('hidden');
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// 6.1. 3D-галерея (Карусель)
const slides = Array.from(document.querySelectorAll('.carousel__slide'));
const dotsContainer = document.getElementById('carouselDots');
let activeSlide = 0;

if (slides.length > 0 && dotsContainer) {
    slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.className = 'carousel__dot';
        dot.setAttribute('aria-label', `Слайд ${idx + 1}`);
        dot.addEventListener('click', () => {
            activeSlide = idx;
            updateCarousel();
        });
        dotsContainer.appendChild(dot);
    });

    const dots = Array.from(document.querySelectorAll('.carousel__dot'));

    function updateCarousel() {
        const total = slides.length;
        const prevIdx = (activeSlide - 1 + total) % total;
        const nextIdx = (activeSlide + 1) % total;

        slides.forEach((slide, idx) => {
            slide.classList.remove('carousel__slide--active', 'carousel__slide--prev', 'carousel__slide--next');
            if (idx === activeSlide) slide.classList.add('carousel__slide--active');
            else if (idx === prevIdx) slide.classList.add('carousel__slide--prev');
            else if (idx === nextIdx) slide.classList.add('carousel__slide--next');
        });

        dots.forEach((dot, idx) => {
            dot.classList.toggle('carousel__dot--active', idx === activeSlide);
        });
    }

    document.getElementById('prevSlideBtn').addEventListener('click', () => {
        activeSlide = (activeSlide - 1 + slides.length) % slides.length;
        updateCarousel();
    });

    document.getElementById('nextSlideBtn').addEventListener('click', () => {
        activeSlide = (activeSlide + 1) % slides.length;
        updateCarousel();
    });

    slides.forEach((slide, idx) => {
        slide.addEventListener('click', () => {
            if (idx === activeSlide) {
                modalImg.style.display = 'block';
                modalImg.src = slide.querySelector('img').src;
                modalTitle.textContent = slide.querySelector('.carousel__caption').textContent;
                modalCaption.textContent = slide.querySelector('.carousel__tag').textContent;
                modal.classList.remove('hidden');
            } else {
                activeSlide = idx;
                updateCarousel();
            }
        });
    });

    updateCarousel();
}

// 6.2. Арсенал и гримуар магии
function filterArsenal(category) {
    document.querySelectorAll('.arsenal-card').forEach(card => {
        card.classList.toggle('hidden', card.dataset.category !== category);
    });
}
filterArsenal('sword');

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('filter-btn--active'));
        btn.classList.add('filter-btn--active');
        filterArsenal(btn.dataset.filter);
    });
});

document.querySelectorAll('.arsenal-card').forEach(card => {
    card.addEventListener('click', () => {
        const icon = card.querySelector('.arsenal-card__icon').textContent;
        modalImg.style.display = 'none';
        modalTitle.textContent = `${icon} ${card.dataset.name} (${card.dataset.type})`;
        modalCaption.textContent = `${card.dataset.desc} Затраты: ${card.dataset.mana}. Появление: ${card.dataset.debut}.`;
        modal.classList.remove('hidden');
    });
});

// 6.3. Хроника сражений (фильтрация по сезонам + модальное окно)
document.querySelectorAll('.battle-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.battle-filter-btn').forEach(b => b.classList.remove('filter-btn--active'));
        btn.classList.add('filter-btn--active');
        const season = btn.dataset.season;
        document.querySelectorAll('.battle-card').forEach(card => {
            card.classList.toggle('hidden', card.dataset.season !== season);
        });
    });
});

document.querySelectorAll('.battle-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
        modalImg.style.display = 'none';
        modalTitle.textContent = card.querySelector('.card__title').textContent;
        modalCaption.textContent = card.querySelector('.card__text').textContent;
        modal.classList.remove('hidden');
    });
});
// 7. Пошаговая мини-игра «Отрази Волну»
let heroHp = 100, heroMp = 100, bossHp = 120;
let isEvasionActive = false;

function updateBattleUI() {
    document.getElementById('heroHpVal').textContent = `${Math.max(0, heroHp)} / 100`;
    document.getElementById('heroHpBar').style.width = `${Math.max(0, heroHp)}%`;
    document.getElementById('heroMpVal').textContent = `${Math.max(0, heroMp)} / 100`;
    document.getElementById('heroMpBar').style.width = `${Math.max(0, heroMp)}%`;
    document.getElementById('bossHpVal').textContent = `${Math.max(0, bossHp)} / 120`;
    document.getElementById('bossHpBar').style.width = `${Math.max(0, (bossHp / 120) * 100)}%`;
}

document.querySelectorAll('.battle-move').forEach(btn => {
    btn.addEventListener('click', () => {
        if (heroHp <= 0 || bossHp <= 0) return;
        const move = btn.dataset.move;
        const log = document.getElementById('battleLog');
        let msg = "";

        if (move === 'slash') {
            const dmg = Math.floor(Math.random() * 12) + 16;
            bossHp -= dmg;
            heroMp = Math.min(100, heroMp + 10);
            msg = `Рафталия наносит быстрый выпад (-${dmg} HP боссу) и восстанавливает 10 MP! `;
        } else if (move === 'illusion') {
            if (heroMp < 25) {
                log.textContent = "Недостаточно маны для иллюзии (нужно 25 MP)!";
                return;
            }
            heroMp -= 25;
            isEvasionActive = true;
            msg = "Рафталия создаёт фантомного двойника! Следующая атака врага пройдёт мимо. ";
        } else if (move === 'katana') {
            if (heroMp < 45) {
                log.textContent = "Недостаточно маны для техники Катаны (нужно 45 MP)!";
                return;
            }
            heroMp -= 45;
            const dmg = Math.floor(Math.random() * 16) + 36;
            bossHp -= dmg;
            msg = `КРИТИЧЕСКИЙ УДАР! Рассечение пустоты наносит -${dmg} HP боссу! `;
        }

        if (bossHp <= 0) {
            bossHp = 0;
            updateBattleUI();
            log.textContent = "ПОБЕДА! Волна отражена, Пожиратель Душ повержен!";
            document.getElementById('battleControls').style.display = 'none';
            document.getElementById('restartBattleBtn').classList.remove('hidden');
            return;
        }

        if (isEvasionActive) {
            msg += "Босс атакует иллюзию и промахивается!";
            isEvasionActive = false;
        } else {
            const bossDmg = Math.floor(Math.random() * 12) + 12;
            heroHp -= bossDmg;
            msg += `Пожиратель Душ контратакует (-${bossDmg} HP).`;
        }

        if (heroHp <= 0) {
            heroHp = 0;
            log.textContent = "Рафталия потеряла силы... Нажмите «Начать бой заново».";
            document.getElementById('battleControls').style.display = 'none';
            document.getElementById('restartBattleBtn').classList.remove('hidden');
        } else {
            log.textContent = msg;
        }
        updateBattleUI();
    });
});

document.getElementById('restartBattleBtn').addEventListener('click', () => {
    heroHp = 100;
    heroMp = 100;
    bossHp = 120;
    isEvasionActive = false;
    updateBattleUI();
    document.getElementById('battleLog').textContent = "Новый бой! Выберите приём для атаки:";
    document.getElementById('battleControls').style.display = 'flex';
    document.getElementById('restartBattleBtn').classList.add('hidden');
});

// 8. Мини-тест на вступление в отряд (исправленный, без бага накрутки %)
const quizQuestions = [
    {
        q: "1. Как ты поведёшь себя, если на отряд напал босс Волны?",
        opts: [
            { text: "Прикрою союзников и приму удар на себя", pts: 35 },
            { text: "Буду атаковать с фланга, выжидая момент", pts: 25 },
            { text: "Постараюсь сбежать и спасти свою шкуру", pts: 5 }
        ]
    },
    {
        q: "2. Как ты относишься к полулюдям в Мелромарке?",
        opts: [
            { text: "Считаю их равными и достойными уважения", pts: 35 },
            { text: "Отношусь нейтрально, сужу по поступкам", pts: 25 },
            { text: "Поддерживаю предрассудки знати", pts: 0 }
        ]
    },
    {
        q: "3. Наофуми снова пытается выторговать скидку у торговца. Твои действия?",
        opts: [
            { text: "Вздохну и вежливо извинюсь перед продавцом", pts: 30 },
            { text: "Помогу ему сбить цену ещё сильнее", pts: 20 },
            { text: "Сделаю вид, что я его не знаю", pts: 10 }
        ]
    }
];

let qIndex = 0;
let qScore = 0;

function renderQuiz() {
    if (qIndex >= quizQuestions.length) return;
    const current = quizQuestions[qIndex];
    document.getElementById('quizQuestion').textContent = current.q;
    const optsBox = document.getElementById('quizOptions');
    optsBox.innerHTML = "";
    current.opts.forEach(o => {
        const btn = document.createElement('button');
        btn.className = "btn btn--outline quiz-option";
        btn.textContent = o.text;
        btn.onclick = () => {
            if (qIndex >= quizQuestions.length) return;
            qScore += o.pts;
            qIndex++;
            if (qIndex < quizQuestions.length) renderQuiz();
            else showQuizResult();
        };
        optsBox.appendChild(btn);
    });
}

function showQuizResult() {
    document.getElementById('quizContent').style.display = 'none';
    const resBox = document.getElementById('quizResult');
    resBox.classList.remove('hidden');
    document.getElementById('quizScoreTitle').textContent = `Совместимость с отрядом: ${qScore}%`;
    document.getElementById('quizVerdict').textContent = qScore >= 75
        ? "«Добро пожаловать в наш отряд! С таким надёжным товарищем мы точно одолеем все Волны.»"
        : "«Тебе ещё предстоит много научиться, но господин Наофуми даёт шанс каждому, кто готов стараться.»";
}

document.getElementById('restartQuizBtn').addEventListener('click', () => {
    qIndex = 0;
    qScore = 0;
    document.getElementById('quizResult').classList.add('hidden');
    document.getElementById('quizContent').style.display = 'block';
    renderQuiz();
});

renderQuiz();

// 9. Переключение цитат
const quotes = [
    "«Даже если весь мир отвернется от вас, я всегда буду на вашей стороне!»",
    "«Я ваш меч, господин Наофуми. Моя задача — сражаться за вас.»",
    "«Не имеет значения, что говорят окружающие. Я знаю, какой вы на самом деле человек.»",
    "«Я больше не та беспомощная девочка. Теперь я сама способна защитить тех, кто мне дорог.»",
    "«Господин Наофуми, перестаньте всё время думать только о выгоде!»"
];

let quoteIdx = 0;
const quoteText = document.getElementById('quoteText');

document.getElementById('nextQuoteBtn').addEventListener('click', () => {
    quoteIdx = (quoteIdx + 1) % quotes.length;
    quoteText.style.opacity = 0;
    setTimeout(() => {
        quoteText.textContent = quotes[quoteIdx];
        quoteText.style.opacity = 1;
    }, 200);
});

// 10. Форма обратной связи (Web3Forms API)
const form = document.getElementById('form');
const submitBtn = form.querySelector('button[type="submit"]');
const formStatus = document.getElementById('formStatus');

const userNameInput = document.getElementById('userName');

userNameInput.addEventListener('input', () => {
    userNameInput.value = userNameInput.value.replace(/[^А-Яа-яЁёA-Za-z\s\-]/g, '');
});

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    formData.append("access_key", "847ccbbc-18cd-44c9-a553-a2d444fc1638");

    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Отправка...";
    submitBtn.disabled = true;
    formStatus.textContent = "";
    formStatus.className = "form-status";

    try {
        const endpoint = new URL("/submit", "https://api.web3forms.com");
        const response = await fetch(endpoint.href, {
            method: "POST",
            body: formData
        });


        const data = await response.json();
        if (response.ok) {
            formStatus.textContent = "Послание успешно отправлено! Спасибо за обратную связь.";
            formStatus.classList.add("success");
            form.reset();
        } else {
            formStatus.textContent = "Ошибка: " + (data.message || "не удалось отправить сообщение.");
            formStatus.classList.add("error");
        }
    } catch (error) {
        formStatus.textContent = "Сетевая ошибка. Попробуйте ещё раз.";
        formStatus.classList.add("error");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

// 11. Кнопка "Наверх" и анимация лепестков сакуры (Canvas)
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

const canvas = document.getElementById('particlesCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

for (let i = 0; i < 28; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3 + 1.5,
        dx: (Math.random() - 0.5) * 0.6,
        dy: Math.random() * 0.8 + 0.3
    });
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isKatana = document.body.classList.contains('katana-theme');
    ctx.fillStyle = isKatana ? 'rgba(255, 94, 126, 0.35)' : 'rgba(217, 167, 92, 0.25)';

    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.y > canvas.height) {
            p.y = -5;
            p.x = Math.random() * canvas.width;
        }
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();