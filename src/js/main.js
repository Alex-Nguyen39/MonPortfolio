// ============================================================
//  LOGIQUE PRINCIPALE : preloader, thème clair/sombre, texte animé,
//  barre de progression, menu mobile, défilement, curseur, apparitions
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;

    // 1. Preloader
    const preloader = document.getElementById('preloader');
    const percentTxt = document.getElementById('loader-percentage');
    if (preloader && percentTxt) {
        let p = 0;
        const interval = setInterval(() => {
            p += 4;
            percentTxt.textContent = p + '%';
            if (p >= 100) {
                clearInterval(interval);
                preloader.classList.add('preloader-hidden');
            }
        }, 16);
    }

    // 2. Thème clair / sombre (mémorisé dans le navigateur)
    const themeButtons = document.querySelectorAll('.js-theme-toggle');
    const updateThemeButtons = () => {
        const dark = root.dataset.theme !== 'light';
        themeButtons.forEach(btn => {
            btn.querySelector('i').className = dark ? 'fas fa-sun' : 'fas fa-moon';
            const label = t(dark ? 'theme.toLight' : 'theme.toDark');
            btn.setAttribute('aria-label', label);
            btn.setAttribute('title', label);
        });
    };
    themeButtons.forEach(btn => btn.addEventListener('click', () => {
        root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
        try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* stockage indisponible */ }
        updateThemeButtons();
    }));
    updateThemeButtons();
    document.addEventListener('langchange', updateThemeButtons);

    // 3. Texte animé (machine à écrire), traduit FR / EN
    function createTypeWriter(elementId, key) {
        const textElement = document.getElementById(elementId);
        if (!textElement) return;
        let phraseIndex = 0, charIndex = 0, isDeleting = false, timer = null;

        function type() {
            const phrases = t(key);
            const current = phrases[phraseIndex % phrases.length];
            let delay;
            if (isDeleting) {
                charIndex--;
                delay = 45;
            } else {
                charIndex++;
                delay = 90;
            }
            textElement.textContent = current.substring(0, charIndex);

            if (!isDeleting && charIndex === current.length) {
                isDeleting = true;
                delay = 2000;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                delay = 400;
            }
            timer = setTimeout(type, delay);
        }
        type();

        // Changement de langue : on repart de la première phrase
        document.addEventListener('langchange', () => {
            clearTimeout(timer);
            phraseIndex = 0; charIndex = 0; isDeleting = false;
            type();
        });
    }
    createTypeWriter('typing-text', 'typing.hero');
    createTypeWriter('typing-contact', 'typing.contact');

    // 4. Barre de progression + bouton retour en haut
    const progressBar = document.getElementById('scroll-progress');
    const backBtn = document.getElementById('back-to-top');
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
            const scroll = window.scrollY;
            const height = document.documentElement.scrollHeight - window.innerHeight;
            if (progressBar) progressBar.style.width = (height > 0 ? scroll / height * 100 : 0) + '%';
            if (backBtn) backBtn.classList.toggle('is-visible', scroll > 300);
            ticking = false;
        });
    }, { passive: true });

    // 5. Menu mobile
    const menuBtn = document.getElementById('menu-btn');
    const mobMenu = document.getElementById('mobile-menu');
    if (menuBtn && mobMenu) {
        const setOpen = open => {
            mobMenu.classList.toggle('is-open', open);
            menuBtn.setAttribute('aria-expanded', String(open));
            menuBtn.querySelector('i').className = open ? 'fas fa-xmark text-2xl' : 'fas fa-bars text-2xl';
        };
        menuBtn.addEventListener('click', () => setOpen(!mobMenu.classList.contains('is-open')));
        mobMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    }

    // 6. Défilement doux vers les sections (750 ms)
    document.addEventListener('click', e => {
        const anchor = e.target.closest('a.js-scrollTo');
        if (!anchor) return;
        const target = document.querySelector(anchor.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const start = window.scrollY;
        const distance = target.getBoundingClientRect().top + start - 80 - start;
        const duration = 750;
        let startTime = null;
        const ease = x => 0.5 - Math.cos(x * Math.PI) / 2;
        function step(ts) {
            if (startTime === null) startTime = ts;
            const progress = Math.min((ts - startTime) / duration, 1);
            window.scrollTo(0, start + distance * ease(progress));
            if (progress < 1) window.requestAnimationFrame(step);
        }
        window.requestAnimationFrame(step);
    });

    // 7. Curseur personnalisé (ordinateur uniquement)
    if (window.matchMedia('(pointer: fine)').matches) {
        const dot = document.querySelector('.cursor-dot');
        const outline = document.querySelector('.cursor-outline');
        let mx = 0, my = 0, ox = 0, oy = 0;
        window.addEventListener('mousemove', e => {
            mx = e.clientX; my = e.clientY;
            if (dot) dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%,-50%)`;
        }, { passive: true });
        (function loop() {
            ox += (mx - ox) * 0.15;
            oy += (my - oy) * 0.15;
            if (outline) outline.style.transform = `translate3d(${ox}px, ${oy}px, 0) translate(-50%,-50%)`;
            requestAnimationFrame(loop);
        })();
        // Délégation : fonctionne aussi pour les cartes générées en JS
        document.addEventListener('mouseover', e => {
            document.body.classList.toggle('hovering', !!e.target.closest('.hover-trigger, a, button'));
        });
    }

    // 8. Apparition des éléments au défilement
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal-on-scroll:not(.reveal-visible)').forEach(el => observer.observe(el));
});
