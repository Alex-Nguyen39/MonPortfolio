// --- LOGIQUE JAVASCRIPT ULTRA-OPTIMISÉE ---

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Fond "Réseau neuronal" interactif (Canvas)
    //    Des nœuds dérivent, se connectent entre eux, réagissent à la souris
    //    et des impulsions de données circulent le long des connexions.
    const canvas = document.getElementById('network-canvas');
    if (canvas && canvas.getContext) {
        const ctx = canvas.getContext('2d');
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const LINK_DIST = 150;      // distance max entre deux nœuds reliés
        const MOUSE_DIST = 190;     // rayon d'influence de la souris
        const MAX_PULSES = 7;
        let w = 0, h = 0, nodes = [], pulses = [], rafId = null;
        const mouse = { x: -9999, y: -9999 };

        const setup = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = Math.max(28, Math.min(95, Math.floor((w * h) / 15000)));
            nodes = Array.from({ length: count }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                r: Math.random() * 1.6 + 0.9
            }));
            pulses = [];
        };

        const spawnPulse = () => {
            const a = nodes[Math.floor(Math.random() * nodes.length)];
            let best = null, bestD = LINK_DIST * LINK_DIST;
            for (const b of nodes) {
                if (b === a) continue;
                const dx = b.x - a.x, dy = b.y - a.y, d = dx * dx + dy * dy;
                if (d < bestD && Math.random() > 0.3) { best = b; bestD = d; }
            }
            if (best) pulses.push({ a, b: best, t: 0, speed: 0.01 + Math.random() * 0.012 });
        };

        const draw = () => {
            ctx.clearRect(0, 0, w, h);

            // Déplacement des nœuds + légère attraction vers la souris
            for (const n of nodes) {
                const dx = mouse.x - n.x, dy = mouse.y - n.y;
                const d = Math.hypot(dx, dy);
                if (d < MOUSE_DIST && d > 1) {
                    n.x += (dx / d) * 0.25;
                    n.y += (dy / d) * 0.25;
                }
                n.x += n.vx;
                n.y += n.vy;
                if (n.x < 0 || n.x > w) n.vx *= -1;
                if (n.y < 0 || n.y > h) n.vy *= -1;
            }

            // Connexions entre nœuds
            ctx.lineWidth = 1;
            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];
                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j];
                    const dx = a.x - b.x, dy = a.y - b.y;
                    const d2 = dx * dx + dy * dy;
                    if (d2 < LINK_DIST * LINK_DIST) {
                        const alpha = (1 - Math.sqrt(d2) / LINK_DIST) * 0.32;
                        ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
            }

            // Connexions vers la souris
            for (const n of nodes) {
                const d = Math.hypot(mouse.x - n.x, mouse.y - n.y);
                if (d < MOUSE_DIST) {
                    ctx.strokeStyle = `rgba(147, 197, 253, ${(1 - d / MOUSE_DIST) * 0.55})`;
                    ctx.beginPath();
                    ctx.moveTo(n.x, n.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }

            // Nœuds (halo + cœur)
            for (const n of nodes) {
                ctx.fillStyle = 'rgba(37, 99, 235, 0.18)';
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r * 3.2, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = 'rgba(147, 197, 253, 0.9)';
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                ctx.fill();
            }

            // Impulsions de données le long des connexions
            pulses = pulses.filter(p => {
                p.t += p.speed;
                const dx = p.b.x - p.a.x, dy = p.b.y - p.a.y;
                if (p.t >= 1 || dx * dx + dy * dy > LINK_DIST * LINK_DIST) return false;
                const x = p.a.x + dx * p.t, y = p.a.y + dy * p.t;
                const g = ctx.createRadialGradient(x, y, 0, x, y, 9);
                g.addColorStop(0, 'rgba(219, 234, 254, 0.95)');
                g.addColorStop(0.4, 'rgba(96, 165, 250, 0.5)');
                g.addColorStop(1, 'rgba(37, 99, 235, 0)');
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(x, y, 9, 0, Math.PI * 2);
                ctx.fill();
                return true;
            });
            if (pulses.length < MAX_PULSES && Math.random() < 0.05) spawnPulse();
        };

        const loop = () => { draw(); rafId = requestAnimationFrame(loop); };
        const start = () => { if (!rafId && !reduceMotion) loop(); };
        const stop = () => { if (rafId) cancelAnimationFrame(rafId); rafId = null; };

        setup();
        if (reduceMotion) draw(); else start();

        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => { setup(); if (reduceMotion) draw(); }, 200);
        });
        window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
        document.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });
        // Pause quand l'onglet n'est pas visible (économie de batterie)
        document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
    }

    // 2. Preloader Simple
    const preloader = document.getElementById('preloader');
    const percentTxt = document.getElementById('loader-percentage');
    if (preloader && percentTxt) {
        let p = 0;
        const interval = setInterval(() => {
            p += 2;
            percentTxt.textContent = p + '%';
            if(p >= 100) {
                clearInterval(interval);
                preloader.classList.add('preloader-explode');
                setTimeout(() => preloader.classList.add('preloader-hidden'), 600);
            }
        }, 16);
    }

    // 3. Typing Effect Factory
    function createTypeWriter(elementId, phrases) {
        const textElement = document.getElementById(elementId);
        if (!textElement) return;
        
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function type() {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                textElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50; 
            } else {
                textElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100; 
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                typingSpeed = 2000; 
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typingSpeed = 500; 
            }

            setTimeout(type, typingSpeed);
        }
        type();
    }

    // Init Typing Effects
    createTypeWriter('typing-text', [
        "Étudiant Ingénieur Informatique & Réseaux",
        "Curieux, rigoureux et polyvalent",
        "Transformer la théorie en solutions concrètes"
    ]);

    createTypeWriter('typing-contact', [
        "Prêt à collaborer ?",
        "Discutons de votre projet",
        "Disponible juin – août 2027"
    ]);

    // 4. Scroll Logic (Barre + BackToTop)
    const progressBar = document.getElementById('scroll-progress');
    const backBtn = document.getElementById('back-to-top');
    
    let ticking = false;
    window.addEventListener('scroll', () => {
        if(!ticking) {
            window.requestAnimationFrame(() => {
                const scroll = window.scrollY;
                const height = document.documentElement.scrollHeight - window.innerHeight;
                
                if(progressBar) progressBar.style.width = (scroll / height * 100) + '%';
                
                if(backBtn) {
                    if(scroll > 300) backBtn.classList.remove('opacity-0', 'invisible');
                    else backBtn.classList.add('opacity-0', 'invisible');
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    // 5. Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const mobMenu = document.getElementById('mobile-menu');
    if(menuBtn && mobMenu) {
        const toggle = () => {
            mobMenu.classList.toggle('opacity-0');
            mobMenu.classList.toggle('invisible');
        };
        menuBtn.onclick = toggle;
        mobMenu.querySelectorAll('a').forEach(a => a.onclick = toggle);
    }

    // 6. Smooth Scroll 750ms Vanilla JS
    document.querySelectorAll('.js-scrollTo').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if(targetElement){
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - 80;
                const startPosition = window.scrollY;
                const distance = targetPosition - startPosition;
                const duration = 750;
                let start = null;

                window.requestAnimationFrame(step);

                function step(timestamp) {
                    if (!start) start = timestamp;
                    const progress = timestamp - start;
                    // Easing swing-like
                    const t = progress / duration;
                    const ease = (t) => 0.5 - Math.cos(t * Math.PI) / 2;
                    
                    const currentProgress = Math.min(progress / duration, 1);
                    const easeValue = ease(currentProgress);
                    
                    window.scrollTo(0, startPosition + distance * easeValue);

                    if (progress < duration) {
                        window.requestAnimationFrame(step);
                    }
                }
            }
        });
    });

    // 7. Curseur PC Uniquement
    if (window.matchMedia("(pointer: fine)").matches) {
        const dot = document.querySelector('.cursor-dot');
        const outline = document.querySelector('.cursor-outline');
        let mx=0, my=0, ox=0, oy=0;
        
        // Dot moves instantly
        window.addEventListener('mousemove', e => { 
            mx=e.clientX; my=e.clientY; 
            if(dot) dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%,-50%)`;
        }, { passive: true });
        
        // Outline follows smoothly
        function loop() {
            ox += (mx - ox) * 0.15;
            oy += (my - oy) * 0.15;
            if(outline) outline.style.transform = `translate3d(${ox}px, ${oy}px, 0) translate(-50%,-50%)`;
            requestAnimationFrame(loop);
        }
        loop();

        // Hover triggers
        document.querySelectorAll('.hover-trigger, a, button').forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
        });
    }

    // 8. Scroll Reveal Observer (CONSERVÉ)
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
});