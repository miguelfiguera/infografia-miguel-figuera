/**
 * Parallax Interactivo - Ciberseguridad, Privacidad y Ética
 * UNETI - Formación Sociocrítica II
 */

document.addEventListener('DOMContentLoaded', () => {
    initParallax();
    initScrollProgress();
    initNavigation();
    initAnimations();
    initParticles();
});

/**
 * Efecto Parallax en los fondos
 */
function initParallax() {
    const parallaxBgs = document.querySelectorAll('.parallax-bg');

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;

                parallaxBgs.forEach((bg) => {
                    const section = bg.parentElement;
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.offsetHeight;

                    // Solo aplicar parallax si la sección está visible
                    if (scrolled + window.innerHeight > sectionTop &&
                        scrolled < sectionTop + sectionHeight) {
                        const yPos = (scrolled - sectionTop) * 0.3;
                        bg.style.transform = `translate3d(0, ${yPos}px, 0)`;
                    }
                });

                ticking = false;
            });

            ticking = true;
        }
    });
}

/**
 * Indicador de progreso de scroll
 */
function initScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');

    window.addEventListener('scroll', () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.pageYOffset / scrollHeight) * 100;
        progressBar.style.width = `${scrolled}%`;
    });
}

/**
 * Navegación con puntos flotantes
 */
function initNavigation() {
    const sections = document.querySelectorAll('.parallax-section');
    const navDots = document.querySelectorAll('.nav-dot');

    // Actualizar navegación activa al hacer scroll
    const observerOptions = {
        root: null,
        rootMargin: '-50% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const id = entry.target.id;

                navDots.forEach((dot) => {
                    dot.classList.remove('active');
                    if (dot.getAttribute('href') === `#${id}`) {
                        dot.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach((section) => {
        observer.observe(section);
    });

    // Scroll suave al hacer clic en los puntos
    navDots.forEach((dot) => {
        dot.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = dot.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Animaciones al entrar en viewport
 */
function initAnimations() {
    // Elementos a animar
    const animatedElements = [
        '.article-card',
        '.ethics-card',
        '.timeline-item',
        '.concern-card',
        '.rec-item',
        '.requirements-box',
        '.dilemma-section',
        '.conclusion-main',
        '.final-message',
        '.section-header'
    ];

    // Agregar clase para animación
    animatedElements.forEach((selector) => {
        document.querySelectorAll(selector).forEach((el) => {
            el.classList.add('animate-on-scroll');
        });
    });

    // Observer para detectar entrada en viewport
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Añadir delay escalonado para elementos en grid
                const parent = entry.target.parentElement;
                if (parent) {
                    const siblings = Array.from(parent.children).filter(
                        (child) => child.classList.contains('animate-on-scroll')
                    );
                    const index = siblings.indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }

                entry.target.classList.add('visible');
                animationObserver.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    });

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
        animationObserver.observe(el);
    });
}

/**
 * Partículas flotantes decorativas
 */
function initParticles() {
    const particleContainers = document.querySelectorAll('.floating-particles');

    particleContainers.forEach((container) => {
        createParticles(container, 20);
    });

    // También crear partículas en todas las secciones
    document.querySelectorAll('.parallax-section').forEach((section) => {
        if (!section.querySelector('.floating-particles')) {
            const particleDiv = document.createElement('div');
            particleDiv.className = 'floating-particles';
            section.appendChild(particleDiv);
            createParticles(particleDiv, 15);
        }
    });
}

function createParticles(container, count) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        // Posición aleatoria
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;

        // Tamaño aleatorio
        const size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        // Duración de animación aleatoria
        particle.style.animationDuration = `${Math.random() * 20 + 10}s`;
        particle.style.animationDelay = `${Math.random() * 10}s`;

        // Color aleatorio entre cyan y purple
        const colors = [
            'rgba(0, 212, 255, 0.5)',
            'rgba(168, 85, 247, 0.5)',
            'rgba(74, 144, 255, 0.5)',
            'rgba(0, 255, 136, 0.3)'
        ];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];

        container.appendChild(particle);
    }
}

/**
 * Efecto de hover interactivo en las tarjetas
 */
document.querySelectorAll('.article-card, .ethics-card, .concern-card, .rec-item').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Efecto de brillo que sigue al cursor
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

/**
 * Efecto typing para el título (opcional)
 */
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

/**
 * Detectar si el usuario prefiere reducir movimiento
 */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    // Desactivar animaciones si el usuario lo prefiere
    document.documentElement.style.setProperty('--transition-smooth', 'none');

    document.querySelectorAll('.parallax-bg').forEach((bg) => {
        bg.style.backgroundAttachment = 'scroll';
    });
}

/**
 * Lazy loading de imágenes de fondo
 */
function lazyLoadBackgrounds() {
    const bgElements = document.querySelectorAll('.parallax-bg[data-bg]');

    const bgObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const bg = entry.target;
                const bgUrl = bg.dataset.bg;
                bg.style.backgroundImage = `url('${bgUrl}')`;
                bgObserver.unobserve(bg);
            }
        });
    }, {
        rootMargin: '100px'
    });

    bgElements.forEach((bg) => {
        bgObserver.observe(bg);
    });
}

/**
 * Contador animado (para estadísticas si se agregan)
 */
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    function update() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }

    update();
}

/**
 * Scroll reveal para elementos específicos
 */
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');

    reveals.forEach((reveal) => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

/**
 * Efecto glitch intensificado en hover
 */
const glitchTitle = document.querySelector('.glitch');

if (glitchTitle) {
    glitchTitle.addEventListener('mouseenter', () => {
        glitchTitle.style.animation = 'glitch-skew 0.5s infinite linear alternate-reverse';
    });

    glitchTitle.addEventListener('mouseleave', () => {
        glitchTitle.style.animation = 'glitch-skew 4s infinite linear alternate-reverse';
    });
}

/**
 * Smooth scroll para anclas internas
 */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');

        if (targetId !== '#') {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

/**
 * Actualizar año dinámicamente si es necesario
 */
const yearElements = document.querySelectorAll('.current-year');
yearElements.forEach((el) => {
    el.textContent = new Date().getFullYear();
});

console.log('Parallax Ciberseguridad - UNETI | Cargado correctamente');
