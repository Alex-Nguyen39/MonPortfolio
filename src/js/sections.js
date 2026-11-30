// ============================================================
//  GÉNÉRATION DES SECTIONS PROJETS & CERTIFICATIONS
//  Les données viennent de src/js/data.js. Ce fichier n'a pas
//  besoin d'être modifié pour ajouter un projet.
// ============================================================

(() => {
    // Petit utilitaire pour créer un élément HTML sans innerHTML
    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    function icon(classes) {
        const i = el('i', classes);
        i.setAttribute('aria-hidden', 'true');
        return i;
    }

    function externalLink(link, className) {
        const a = el('a', className);
        a.href = link.url;
        a.target = '_blank';
        a.rel = 'noopener';
        a.append(icon(link.icon), document.createTextNode(' ' + link.label));
        return a;
    }

    // ---------- PROJETS ----------
    function projectCard(p) {
        const card = el('article', 'project-card card-hover hover-trigger reveal-on-scroll');
        card.dataset.categories = p.categories.join(' ');

        // Visuel : image du projet ou couverture générée
        const cover = el('div', 'project-cover');
        if (p.image) {
            const img = el('img');
            img.src = p.image;
            img.alt = 'Aperçu du projet ' + p.title;
            img.loading = 'lazy';
            cover.append(img);
        } else {
            cover.classList.add('project-cover--generated');
            cover.append(icon('fas ' + p.icon));
        }
        if (p.status) cover.append(el('span', 'project-status', p.status));
        card.append(cover);

        const body = el('div', 'project-body');
        body.append(el('h3', 'project-title', p.title));

        const meta = el('p', 'project-meta');
        meta.append(icon('fas fa-location-dot'), document.createTextNode(' ' + p.context + ' · ' + p.year));
        body.append(meta);

        body.append(el('p', 'project-desc', p.description));
        if (p.role) {
            const role = el('p', 'project-role');
            role.append(el('strong', '', 'Mon rôle : '), document.createTextNode(p.role));
            body.append(role);
        }

        const tags = el('div', 'chip-list');
        p.tags.forEach(t => tags.append(el('span', 'chip', t)));
        body.append(tags);

        const links = el('div', 'project-links');
        p.links.forEach((l, i) => links.append(externalLink(l, i === 0 ? 'btn-primary' : 'btn-ghost')));
        body.append(links);

        card.append(body);
        return card;
    }

    function renderProjects() {
        const grid = document.getElementById('projects-grid');
        const filters = document.getElementById('projects-filters');
        if (!grid || typeof PROJECTS === 'undefined') return;

        PROJECTS.forEach((p, i) => {
            const card = projectCard(p);
            card.classList.add('stagger-' + ((i % 3) + 1));
            grid.append(card);
        });

        if (!filters) return;
        // On n'affiche que les filtres qui ont au moins un projet
        const used = new Set(PROJECTS.flatMap(p => p.categories));
        PROJECT_FILTERS.filter(f => f.id === 'all' || used.has(f.id)).forEach(f => {
            const btn = el('button', 'filter-btn hover-trigger', f.label);
            btn.type = 'button';
            btn.dataset.filter = f.id;
            btn.setAttribute('aria-pressed', f.id === 'all' ? 'true' : 'false');
            btn.addEventListener('click', () => {
                filters.querySelectorAll('.filter-btn').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
                grid.querySelectorAll('.project-card').forEach(card => {
                    const match = f.id === 'all' || card.dataset.categories.split(' ').includes(f.id);
                    card.hidden = !match;
                    if (match) card.classList.add('reveal-visible');
                });
            });
            filters.append(btn);
        });
    }

    // ---------- CERTIFICATIONS ----------
    const dialog = document.getElementById('cert-dialog');

    function openCertificate(c) {
        if (!dialog || typeof dialog.showModal !== 'function') {
            window.open(c.pdf, '_blank', 'noopener');
            return;
        }
        dialog.querySelector('#cert-dialog-title').textContent = c.title;
        const img = dialog.querySelector('#cert-dialog-img');
        img.src = c.image;
        img.alt = 'Certificat ' + c.title;
        dialog.querySelector('#cert-dialog-pdf').href = c.pdf;
        dialog.showModal();
    }

    function certCard(c) {
        const card = el('article', 'cert-card card-hover hover-trigger reveal-on-scroll');

        const preview = el('button', 'cert-preview');
        preview.type = 'button';
        preview.setAttribute('aria-label', 'Agrandir le certificat ' + c.title);
        const img = el('img');
        img.src = c.image;
        img.alt = '';
        img.loading = 'lazy';
        preview.append(img, el('span', 'cert-zoom'));
        preview.lastChild.append(icon('fas fa-magnifying-glass-plus'));
        preview.addEventListener('click', () => openCertificate(c));
        card.append(preview);

        const body = el('div', 'cert-body');
        const head = el('div', 'cert-head');
        const badge = el('span', 'cert-badge');
        badge.append(icon('fas ' + c.icon));
        head.append(badge, el('span', 'cert-date', c.date));
        body.append(head);

        body.append(el('h3', 'cert-title', c.title));
        body.append(el('p', 'cert-issuer', c.issuer + ' — ' + c.detail));
        body.append(el('p', 'cert-desc', c.description));
        body.append(externalLink({ label: 'Voir le certificat (PDF)', icon: 'fas fa-file-pdf', url: c.pdf }, 'cert-link'));

        card.append(body);
        return card;
    }

    function renderCertifications() {
        const grid = document.getElementById('certifications-grid');
        if (!grid || typeof CERTIFICATIONS === 'undefined') return;
        CERTIFICATIONS.forEach((c, i) => {
            const card = certCard(c);
            card.classList.add('stagger-' + ((i % 3) + 1));
            grid.append(card);
        });

        if (dialog) {
            dialog.querySelector('#cert-dialog-close').addEventListener('click', () => dialog.close());
            // Fermer en cliquant à côté de l'image
            dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
        }
    }

    renderProjects();
    renderCertifications();
})();
