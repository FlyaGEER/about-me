// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация всех компонентов
    initCounters();
    initProgressBars();
    initContactForm();
    initScrollTopButton();
    initBubbles();
    initAnimations();
    initCompass();
});

// Анимация счетчиков
function initCounters() {
    const counters = [
        { element: document.getElementById('days-at-sea'), target: 0, duration: 2000 },
        { element: document.getElementById('photos-taken'), target: 99, duration: 2500 },
        { element: document.getElementById('projects-done'), target: 1, duration: 1500 }
    ];
    
    counters.forEach(counter => {
        if (counter.element) {
            animateCounter(counter.element, counter.target, counter.duration);
        }
    });
}

function animateCounter(element, target, duration) {
    const startTime = performance.now();
    const startValue = 0;
    
    function updateCounter(currentTime) {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Используем ease-out функцию для более плавной анимации
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(easeProgress * target);
        
        element.textContent = currentValue.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
            element.classList.add('animate-count');
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// Анимация прогресс-баров
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.getAttribute('data-width');
                progressBar.style.width = `${width}%`;
                observer.unobserve(progressBar);
            }
        });
    }, {
        threshold: 0.5
    });
    
    progressBars.forEach(bar => {
        observer.observe(bar);
    });
}

// Форма обратной связи
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Получение данных формы
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Валидация
            if (!name || !email || !message) {
                showFormMessage('Будь ласка, заповніть всі поля', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showFormMessage('Будь ласка, введіть коректний email', 'error');
                return;
            }
            
            // Имитация отправки формы
            showFormMessage('Повідомлення відправляється...', 'success');
            
            // В реальном приложении здесь был бы fetch запрос на сервер
            setTimeout(() => {
                showFormMessage('Повідомлення успішно відправлено! Я зв\'яжуся з вами найближчим часом.', 'success');
                contactForm.reset();
                
                // Сохранение в localStorage для демонстрации
                saveContactMessage({ name, email, message, date: new Date().toISOString() });
            }, 1500);
        });
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFormMessage(text, type) {
    const formMessage = document.getElementById('formMessage');
    if (formMessage) {
        formMessage.textContent = text;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // Автоматическое скрытие сообщения через 5 секунд
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
}

function saveContactMessage(message) {
    // В реальном приложении здесь была бы отправка на сервер
    console.log('Сообщение сохранено:', message);
    
    // Для демонстрации сохраняем в localStorage
    let messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    messages.push(message);
    localStorage.setItem('contactMessages', JSON.stringify(messages));
}

// Кнопка прокрутки наверх
function initScrollTopButton() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Создание пузырьков
function initBubbles() {
    const bubblesContainer = document.querySelector('.bubbles-container');
    
    function createBubble() {
        const bubble = document.createElement('div');
        const size = Math.random() * 40 + 10;
        const left = Math.random() * 100;
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        
        bubble.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.3 + 0.1});
            border-radius: 50%;
            left: ${left}%;
            bottom: -100px;
            animation: bubble-float ${duration}s linear ${delay}s infinite;
            pointer-events: none;
        `;
        
        bubblesContainer.appendChild(bubble);
        
        // Удаление пузырька после завершения анимации
        setTimeout(() => {
            bubble.remove();
        }, (duration + delay) * 1000);
    }
    
    // Создание нескольких пузырьков
    for (let i = 0; i < 20; i++) {
        createBubble();
    }
    
    // Периодическое создание новых пузырьков
    setInterval(createBubble, 1000);
}

// Инициализация анимаций при скролле
function initAnimations() {
    const animatedElements = document.querySelectorAll('.info-section, .contact-card, .gallery-item, .detail-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Анимация компаса
function initCompass() {
    const compassNeedle = document.querySelector('.compass-needle');
    
    function updateCompass() {
        // В реальном приложении здесь было бы получение данных с гирокомпаса
        // Для демонстрации используем случайное вращение
        const randomRotation = Math.random() * 360;
        
        if (compassNeedle) {
            compassNeedle.style.transform = `translate(-50%, -50%) rotate(${randomRotation}deg)`;
        }
    }
    
    // Обновление компаса каждые 3 секунды
    setInterval(updateCompass, 3000);
    
    // Первоначальное обновление
    updateCompass();
}

// Добавление стилей для анимации пузырьков
const style = document.createElement('style');
style.textContent = `
    @keyframes bubble-float {
        0% {
            transform: translateY(0) scale(0.5);
            opacity: 0;
        }
        10% {
            opacity: 0.7;
        }
        90% {
            opacity: 0.7;
        }
        100% {
            transform: translateY(-100vh) scale(1);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Функция для определения видимости элемента в viewport
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Обработка кликов по ссылкам для плавной прокрутки
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Добавление эффекта параллакса для волн
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const waves = document.querySelectorAll('.wave');
    
    waves.forEach((wave, index) => {
        const speed = 0.5 + (index * 0.1);
        wave.style.transform = `translateY(${scrolled * speed * 0.1}px)`;
    });
});

// Интерактивность для деталей
document.querySelectorAll('.detail-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.detail-icon');
        if (icon) {
            icon.style.transform = 'rotate(15deg) scale(1.1)';
        }
    });
    
    item.addEventListener('mouseleave', function() {
        const icon = this.querySelector('.detail-icon');
        if (icon) {
            icon.style.transform = 'rotate(0) scale(1)';
        }
    });
});

// Динамическое обновление времени суток
function updateTimeOfDay() {
    const hour = new Date().getHours();
    let timeOfDay;
    
    if (hour >= 5 && hour < 12) timeOfDay = 'ранок';
    else if (hour >= 12 && hour < 17) timeOfDay = 'день';
    else if (hour >= 17 && hour < 22) timeOfDay = 'вечір';
    else timeOfDay = 'ніч';
    
    // Можно использовать эту информацию для изменения темы
    // Например, для ночного режима
    if (timeOfDay === 'ніч') {
        document.body.classList.add('night-mode');
    } else {
        document.body.classList.remove('night-mode');
    }
}

// Обновление времени суток каждую минуту
setInterval(updateTimeOfDay, 60000);
updateTimeOfDay();

// Добавление случайных морских фактов
const seaFacts = [
    "Більше 80% океану не досліджено",
    "Найглибше місце в океані - Маріанська западина (10 994 метри)",
    "Океан виробляє більше половини кисню на планеті",
    "Судноводіння - одна з найдавніших професій",
    "Морська вода містить приблизно 3,5% солі",
    "Найбільше судно у світі має довжину понад 450 метрів"
];

function showRandomSeaFact() {
    const randomFact = seaFacts[Math.floor(Math.random() * seaFacts.length)];
    console.log(`Морський факт: ${randomFact}`);
    
    // Можно показывать факты в виде уведомлений на сайте
    // Для простоты оставим в консоли
}

// Показываем случайный факт каждые 30 секунд
setInterval(showRandomSeaFact, 30000);
showRandomSeaFact();