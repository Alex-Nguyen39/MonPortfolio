// ============================================================
//  GÉNÉRATION DES SECTIONS À PARTIR DE src/js/data.js
//  (compétences, expériences, formation, projets, certifications,
//  centres d'intérêt). Re-générées quand on change de langue.
//  Ce fichier n'a pas besoin d'être modifié pour ajouter du contenu.
// ============================================================

(() => {
    // Crée un élément HTML sans innerHTML (texte sûr)
    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined && text !== null && text !== '') node.textContent = text;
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
        a.append(icon(link.icon), document.createTextNode(' ' + L(link.label)));
        return a;
    }

    // Logo d'organisation : image, sinon initiales, sinon icône
    function logoTile({ logo, initials, icon: iconName }, size) {
        const tile = el('span', 'logo-tile logo-tile--' + size);
        if (logo) {
            const img = el('img');
            img.src = logo;
            img.alt = '';
            img.loading = 'lazy';
            tile.append(img);
        } else if (initials) {
            tile.classList.add('logo-tile--initials');
            tile.textContent = initials;
        } else {
            tile.classList.add('logo-tile--icon');
            tile.append(icon('fas ' + iconName));
        }
        tile.setAttribute('aria-hidden', 'true');
        return tile;
    }

    function chips(list) {
        const wrap = el('div', 'chip-list');
        list.forEach(tag => wrap.append(el('span', 'chip', L(tag))));
        return wrap;
    }

    // Prépare une carte pour l'animation d'apparition
    function reveal(node, index, alreadyVisible) {
        node.classList.add('reveal-on-scroll', 'stagger-' + ((index % 3) + 1));
        if (alreadyVisible) node.classList.add('reveal-visible');
        return node;
    }

    // ---------- COMPÉTENCES ----------
    function renderSkills(visible) {
        const grid = document.getElementById('skills-grid');
        if (!grid) return;
        grid.replaceChildren();
        SKILLS.forEach((s, i) => {
            const card = el('article', 'card skill-card hover-trigger');
            const tile = el('span', 'icon-tile');
            tile.append(icon('fas ' + s.icon));
            card.append(tile, el('h3', 'card-title', L(s.title)));
            const list = el('div', 'skill-list');
            s.items.forEach(item => {
                const p = el('p');
                p.append(el('strong', 'label', L(item.label) + ' : '), document.createTextNode(L(item.text)));
                list.append(p);
            });
            card.append(list);
            grid.append(reveal(card, i, visible));
        });
    }

    // ---------- EXPÉRIENCES ----------
    function renderExperiences(visible) {
        const grid = document.getElementById('experience-grid');
        if (!grid) return;
        grid.replaceChildren();
        EXPERIENCES.forEach((x, i) => {
            const card = el('article', 'card exp-card hover-trigger');
            const head = el('div', 'exp-head');
            const titles = el('div', 'exp-titles');
            titles.append(el('h3', 'card-title', L(x.title)));
            titles.append(el('p', 'exp-company', x.company + ' · ' + L(x.location)));
            head.append(logoTile(x, 'md'), titles, el('span', 'date-pill', L(x.date)));
            card.append(head, el('p', 'card-text', L(x.description)), chips(x.tags));
            grid.append(reveal(card, i, visible));
        });
    }

    // ---------- FORMATION ----------
    function renderEducation(visible) {
        const list = document.getElementById('education-list');
        if (!list) return;
        list.replaceChildren();
        EDUCATION.forEach((e, i) => {
            const item = el('li', 'edu-item hover-trigger');
            const marker = el('div', 'edu-marker' + (e.current ? ' edu-marker--current' : ''));
            marker.append(logoTile(e, 'md'));
            const body = el('div', 'edu-body card');
            const top = el('div', 'edu-top');
            top.append(el('h3', 'card-title', L(e.title)), el('span', 'date-pill', e.date));
            body.append(top);
            body.append(el('p', 'exp-company', L(e.school) + ' · ' + L(e.location)));
            body.append(el('p', 'edu-status' + (e.current ? ' edu-status--current' : ''), L(e.status)));
            item.append(marker, body);
            list.append(reveal(item, i, visible));
        });
    }

    // ---------- FILTRES (projets & certifications) ----------
    const activeFilter = { projects: 'all', certifications: 'all' };

    function renderFilters(key, containerId, gridId, filters, items, ariaKey) {
        const container = document.getElementById(containerId);
        const grid = document.getElementById(gridId);
        if (!container || !grid) return;
        container.replaceChildren();
        container.setAttribute('aria-label', t(ariaKey));
        const used = new Set(items.flatMap(it => it.categories || []));
        const shown = filters.filter(f => f.id === 'all' || used.has(f.id));
        if (shown.length <= 2) return; // inutile de filtrer une seule catégorie

        const apply = (id, fromClick) => {
            activeFilter[key] = id;
            container.querySelectorAll('.filter-btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === id)));
            grid.querySelectorAll('[data-categories]').forEach(card => {
                const match = id === 'all' || card.dataset.categories.split(' ').includes(id);
                card.hidden = !match;
                if (match && fromClick) {
                    // Les cartes ré-affichées « rebondissent » à leur place
                    card.classList.remove('reveal-on-scroll', 'reveal-visible', 'filter-pop');
                    void card.offsetWidth;
                    card.classList.add('filter-pop');
                }
            });
        };
        shown.forEach(f => {
            const btn = el('button', 'filter-btn hover-trigger', L(f.label));
            btn.type = 'button';
            btn.dataset.filter = f.id;
            btn.addEventListener('click', () => apply(f.id, true));
            container.append(btn);
        });
        apply(activeFilter[key], false);
    }

    // ---------- PROJETS ----------
    function projectCard(p) {
        const card = el('article', 'card project-card hover-trigger');
        card.dataset.categories = p.categories.join(' ');

        const cover = el('div', 'project-cover');
        if (p.image) {
            const img = el('img');
            img.src = p.image;
            img.alt = t('projects.preview') + ' : ' + L(p.title);
            img.loading = 'lazy';
            cover.append(img);
        } else {
            cover.classList.add('project-cover--generated');
            cover.append(icon('fas ' + p.icon));
        }
        if (p.status) cover.append(el('span', 'project-status', L(p.status)));
        card.append(cover);

        const body = el('div', 'card-body');
        body.append(el('h3', 'card-title', L(p.title)));
        const meta = el('p', 'exp-company');
        meta.append(icon('fas fa-location-dot'), document.createTextNode(' ' + L(p.context) + ' · ' + p.year));
        body.append(meta, el('p', 'card-text', L(p.description)));
        if (L(p.role)) {
            const role = el('p', 'card-text card-text--muted');
            role.append(el('strong', '', t('projects.role')), document.createTextNode(L(p.role)));
            body.append(role);
        }
        body.append(chips(p.tags));
        const links = el('div', 'card-links');
        p.links.forEach((l, i) => links.append(externalLink(l, i === 0 ? 'btn btn-primary' : 'btn btn-ghost')));
        body.append(links);
        card.append(body);
        return card;
    }

    function renderProjects(visible) {
        const grid = document.getElementById('projects-grid');
        if (!grid) return;
        grid.replaceChildren();
        PROJECTS.forEach((p, i) => grid.append(reveal(projectCard(p), i, visible)));
        renderFilters('projects', 'projects-filters', 'projects-grid', PROJECT_FILTERS, PROJECTS, 'projects.filter');
    }

    // ---------- CERTIFICATIONS ----------
    const dialog = document.getElementById('cert-dialog');

    function openCertificate(c) {
        if (!dialog || typeof dialog.showModal !== 'function') {
            window.open(c.pdf, '_blank', 'noopener');
            return;
        }
        dialog.querySelector('#cert-dialog-title').textContent = L(c.title);
        const img = dialog.querySelector('#cert-dialog-img');
        img.src = c.image;
        img.alt = L(c.title);
        dialog.querySelector('#cert-dialog-pdf').href = c.pdf;
        dialog.showModal();
    }

    function certCard(c) {
        const card = el('article', 'card cert-card hover-trigger');
        card.dataset.categories = (c.categories || []).join(' ');

        const preview = el('button', 'cert-preview');
        preview.type = 'button';
        preview.setAttribute('aria-label', t('certs.zoom') + ' : ' + L(c.title));
        const img = el('img');
        img.src = c.image;
        img.alt = '';
        img.loading = 'lazy';
        const zoom = el('span', 'cert-zoom');
        zoom.append(icon('fas fa-magnifying-glass-plus'));
        preview.append(img, zoom);
        preview.addEventListener('click', () => openCertificate(c));
        card.append(preview);

        const body = el('div', 'card-body');
        const head = el('div', 'cert-head');
        const badge = el('span', 'icon-tile icon-tile--sm');
        badge.append(icon('fas ' + c.icon));
        head.append(badge, el('span', 'date-pill', L(c.date)));
        body.append(head, el('h3', 'card-title', L(c.title)));
        body.append(el('p', 'exp-company', c.issuer + ' - ' + L(c.detail)));
        body.append(el('p', 'card-text', L(c.description)));
        const links = el('div', 'card-links');
        links.append(externalLink({ label: t('certs.view'), icon: 'fas fa-file-pdf', url: c.pdf }, 'btn btn-ghost'));
        body.append(links);
        card.append(body);
        return card;
    }

    function renderCertifications(visible) {
        const grid = document.getElementById('certifications-grid');
        if (!grid) return;
        grid.replaceChildren();
        CERTIFICATIONS.forEach((c, i) => grid.append(reveal(certCard(c), i, visible)));
        renderFilters('certifications', 'certifications-filters', 'certifications-grid', CERT_FILTERS, CERTIFICATIONS, 'certs.filter');
    }

    // ---------- CENTRES D'INTÉRÊT ----------
    function renderInterests(visible) {
        const grid = document.getElementById('interests-grid');
        if (!grid) return;
        grid.replaceChildren();
        INTERESTS.forEach((it, i) => {
            const card = el('article', 'card interest-card hover-trigger');
            card.append(logoTile(it, 'lg'));
            card.append(el('h3', 'card-title', L(it.title)));
            card.append(el('p', 'interest-sub', L(it.subtitle)));
            card.append(el('p', 'card-text', L(it.description)));
            grid.append(reveal(card, i, visible));
        });
    }

    function renderAll(visible) {
        renderSkills(visible);
        renderExperiences(visible);
        renderEducation(visible);
        renderProjects(visible);
        renderCertifications(visible);
        renderInterests(visible);
    }

    if (dialog) {
        dialog.querySelector('#cert-dialog-close').addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    }

    renderAll(false);
    // Changement de langue : on régénère sans relancer les animations
    document.addEventListener('langchange', () => renderAll(true));
})();
