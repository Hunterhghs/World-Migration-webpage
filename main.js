/* ============================================
   MAIN.JS — Charts, Animations & Interactivity
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMobileNav();
    initScrollAnimations();
    initCounterAnimations();
    initBarCharts();
    initMiniBars();
    initParticles();
    initActiveNavLink();
});

/* NAVBAR */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 80);
    });
}

/* MOBILE NAV */
function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const mobileNav = document.getElementById('mobileNav');
    const links = mobileNav.querySelectorAll('.mobile-nav-link');
    toggle.addEventListener('click', () => {
        mobileNav.classList.toggle('open');
        document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
    links.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
}

/* SCROLL ANIMATIONS */
function initScrollAnimations() {
    const elements = document.querySelectorAll('[data-animate]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    elements.forEach(el => observer.observe(el));
}

/* COUNTER ANIMATIONS */
function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const start = performance.now();
    function update(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target).toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

/* BAR CHARTS — animate width on scroll */
function initBarCharts() {
    const bars = document.querySelectorAll('.bar-fill[data-width], .h-bar-fill[data-width]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const w = entry.target.dataset.width;
                setTimeout(() => { entry.target.style.width = w + '%'; }, 200);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    bars.forEach(b => observer.observe(b));
}

/* MINI BARS (timeline) */
function initMiniBars() {
    const miniBars = document.querySelectorAll('.mini-fill[data-width]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const w = Math.min(parseInt(entry.target.dataset.width) * 2.5, 95);
                setTimeout(() => { entry.target.style.width = w + '%'; }, 300);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    miniBars.forEach(b => observer.observe(b));
}

/* PARTICLES */
function initParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;
    const colors = [
        'rgba(244,63,94,0.25)', 'rgba(168,85,247,0.2)',
        'rgba(79,140,255,0.25)', 'rgba(34,211,238,0.2)'
    ];
    for (let i = 0; i < 25; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.top = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 8 + 's';
        p.style.animationDuration = (6 + Math.random() * 6) + 's';
        const size = (2 + Math.random() * 3) + 'px';
        p.style.width = size;
        p.style.height = size;
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        container.appendChild(p);
    }
}

/* ACTIVE NAV LINK */
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + id));
            }
        });
    }, { threshold: 0.15, rootMargin: '-80px 0px -60% 0px' });
    sections.forEach(s => observer.observe(s));
}
