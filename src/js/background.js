// ============================================================
//  FOND ANIMÉ : RÉSEAU NEURONAL INTERACTIF (Canvas)
//  Des nœuds dérivent, se connectent entre eux, réagissent à la
//  souris et des impulsions de données circulent sur les liens.
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('network-canvas');
    if (canvas && canvas.getContext) {
        const ctx = canvas.getContext('2d');
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const LINK_DIST = 160;      // distance max entre deux nœuds reliés
        const MOUSE_DIST = 190;     // rayon d'influence de la souris
        const MAX_PULSES = 9;
        let w = 0, h = 0, nodes = [], pulses = [], rafId = null;
        const mouse = { x: -9999, y: -9999 };

        const setup = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = Math.max(28, Math.min(95, Math.floor((w * h) / 13000)));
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
                        const alpha = (1 - Math.sqrt(d2) / LINK_DIST) * 0.45;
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
                ctx.fillStyle = 'rgba(37, 99, 235, 0.28)';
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
});
