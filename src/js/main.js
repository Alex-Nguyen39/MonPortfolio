// ============================================================
//  LOGIQUE PRINCIPALE & ANIMATIONS
//  preloader, thème, texte animé, défilement, menu, curseur,
//  apparitions, menu actif, chiffres clés, cartes 3D, boutons
//  « aimant », frise qui se dessine, copie de l'e-mail
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    // 1. Preloader avec « explosion » de sortie, puis entrée du hero
    const preloader = document.getElementById('preloader');
    const percentTxt = document.getElementById('loader-percentage');
    const startPage = () => document.body.classList.add('is-loaded');
    if (preloader && percentTxt) {
        let p = 0;
        const interval = setInterval(() => {
            p += 3;
            percentTxt.textContent = Math.min(p, 100) + '%';
            if (p >= 100) {
                clearInterval(interval);
                preloader.classList.add('preloader-explode');
                setTimeout(() => { preloader.classList.add('preloader-hidden'); startPage(); }, 550);
            }
        }, 16);
    } else {
        if (preloader) preloader.classList.add('preloader-hidden');
        startPage();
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
            let delay = isDeleting ? 45 : 90;
            charIndex += isDeleting ? -1 : 1;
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

        document.addEventListener('langchange', () => {
            clearTimeout(timer);
            phraseIndex = 0; charIndex = 0; isDeleting = false;
            type();
        });
    }
    createTypeWriter('typing-text', 'typing.hero');
    createTypeWriter('typing-contact', 'typing.contact');

    // 4. Défilement : barre de progression, bouton retour (anneau), frise Formation
    const progressBar = document.getElementById('scroll-progress');
    const backBtn = document.getElementById('back-to-top');
    const ring = document.querySelector('.progress-ring circle');
    const ringLength = ring ? 2 * Math.PI * ring.r.baseVal.value : 0;
    if (ring) { ring.style.strokeDasharray = ringLength; ring.style.strokeDashoffset = ringLength; }
    const eduList = document.getElementById('education-list');

    const onScroll = () => {
        const scroll = window.scrollY;
        const height = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = height > 0 ? scroll / height : 0;
        if (progressBar) progressBar.style.width = (ratio * 100) + '%';
        if (backBtn) backBtn.classList.toggle('is-visible', scroll > 300);
        if (ring) ring.style.strokeDashoffset = ringLength * (1 - ratio);
        if (eduList) {
            const rect = eduList.getBoundingClientRect();
            const start = parseFloat(eduList.style.getPropertyValue('--edu-start')) || 0;
            const end = parseFloat(eduList.style.getPropertyValue('--edu-end')) || rect.height;
            const progress = (window.innerHeight * 0.65 - (rect.top + start)) / Math.max(end - start, 1);
            eduList.style.setProperty('--edu-progress', Math.max(0, Math.min(1, progress)).toFixed(3));
        }
    };
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => { onScroll(); ticking = false; });
    }, { passive: true });

    // La ligne de la frise va du centre du premier logo au centre du dernier
    // (offsetTop ignore les animations d'apparition, donc la mesure reste juste)
    const updateEduLine = () => {
        if (!eduList) return;
        const markers = eduList.querySelectorAll('.edu-marker');
        if (!markers.length) return;
        const center = m => m.parentElement.offsetTop + m.offsetTop + m.offsetHeight / 2;
        eduList.style.setProperty('--edu-start', center(markers[0]) + 'px');
        eduList.style.setProperty('--edu-end', center(markers[markers.length - 1]) + 'px');
    };
    updateEduLine();
    window.addEventListener('resize', updateEduLine);
    window.addEventListener('load', updateEduLine);
    document.addEventListener('langchange', updateEduLine);
    onScroll();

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
        const distance = target.getBoundingClientRect().top - 80;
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
    if (finePointer) {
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
        document.addEventListener('mouseover', e => {
            document.body.classList.toggle('hovering', !!e.target.closest('.hover-trigger, a, button'));
        });
    }

    // 8. Apparition des éléments au défilement
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal-on-scroll:not(.reveal-visible)').forEach(el => revealObserver.observe(el));

    // 9. Menu : la section affichée est soulignée
    const navLinks = [...document.querySelectorAll('.site-nav .nav-link')];
    const spy = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const id = '#' + entry.target.id;
            navLinks.forEach(link => link.classList.toggle('is-active', link.getAttribute('href') === id));
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id], body > section[id]').forEach(s => spy.observe(s));

    // 10. Chiffres clés qui comptent jusqu'à leur valeur
    const sources = { EXPERIENCES, PROJECTS, CERTIFICATIONS };
    const counters = document.querySelectorAll('.js-count');
    counters.forEach(c => {
        const from = c.dataset.countFrom;
        c.dataset.target = from && sources[from] ? sources[from].length : Number(c.dataset.count || 0);
    });
    const countObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = Number(el.dataset.target);
            countObserver.unobserve(el);
            const duration = 1400;
            let start = null;
            const step = ts => {
                if (start === null) start = ts;
                const p = Math.min((ts - start) / duration, 1);
                el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
                if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        });
    }, { threshold: 0.6 });
    counters.forEach(c => countObserver.observe(c));

    // 11. Cartes : inclinaison 3D légère + halo qui suit la souris
    //     (désactivé si le système demande de réduire les animations)
    if (finePointer && !reduceMotion) {
        let activeCard = null;
        const resetCard = card => {
            card.style.removeProperty('--rx');
            card.style.removeProperty('--ry');
        };
        document.addEventListener('mousemove', e => {
            const card = e.target.closest('.card');
            if (activeCard && activeCard !== card) resetCard(activeCard);
            activeCard = card;
            if (!card) return;
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width;
            const y = (e.clientY - r.top) / r.height;
            card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
            card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
            const tilt = card.classList.contains('stat') || card.classList.contains('edu-body') ? 0 : 4;
            card.style.setProperty('--rx', ((0.5 - y) * tilt).toFixed(2) + 'deg');
            card.style.setProperty('--ry', ((x - 0.5) * tilt).toFixed(2) + 'deg');
        }, { passive: true });
        document.addEventListener('mouseleave', () => { if (activeCard) resetCard(activeCard); });

        // 12. Boutons « aimant » : ils suivent légèrement la souris
        document.querySelectorAll('.magnetic').forEach(btn => {
            btn.addEventListener('mousemove', e => {
                const r = btn.getBoundingClientRect();
                const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
                const dy = (e.clientY - (r.top + r.height / 2)) * 0.25;
                btn.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
            });
            btn.addEventListener('mouseleave', () => { btn.style.translate = ''; });
        });
    }

    // 13. Copier l'e-mail en un clic (pratique pour les recruteurs)
    const toast = document.getElementById('toast');
    let toastTimer = null;
    const showToast = message => {
        if (!toast) return;
        toast.querySelector('span').textContent = message;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
    };
    document.querySelectorAll('.js-copy-email').forEach(btn => btn.addEventListener('click', async () => {
        const email = btn.dataset.email;
        try {
            await navigator.clipboard.writeText(email);
            showToast(t('toast.copied'));
        } catch (err) {
            // Méthode de secours pour les navigateurs qui bloquent le presse-papiers
            const area = document.createElement('textarea');
            area.value = email;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.append(area);
            area.select();
            let ok = false;
            try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
            area.remove();
            showToast(t(ok ? 'toast.copied' : 'toast.error'));
        }
    }));
});
