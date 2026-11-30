// ============================================================
//  TRADUCTIONS FR / EN (textes fixes de la page)
//  - Dans index.html, un élément avec data-i18n="cle" reçoit le texte
//    I18N[langue][cle]. data-i18n-html autorise du gras (<strong>).
//  - Les contenus (projets, expériences...) sont traduits dans data.js
//    avec la forme { fr: '...', en: '...' }.
// ============================================================

const I18N = {
    fr: {
        'meta.title': 'Portfolio - Alex NGUYEN | Étudiant Ingénieur Info & Réseaux',
        'meta.description': "Portfolio d'Alex NGUYEN, étudiant ingénieur en informatique et réseaux à l'ESAIP. Recherche d'un stage de 2 mois en Europe (juin - août 2027).",

        'nav.home': 'Accueil',
        'nav.skills': 'Compétences',
        'nav.experience': 'Expériences',
        'nav.projects': 'Projets',
        'nav.education': 'Formation',
        'nav.certifications': 'Certifications',
        'nav.interests': 'Intérêts',
        'nav.contact': 'Contact',
        'nav.menu': 'Ouvrir le menu',
        'nav.top': 'Revenir en haut',
        'nav.cv': 'Télécharger mon CV',
        'nav.next': 'Section suivante',
        'stats.experience': 'Expériences professionnelles',
        'stats.projects': 'Projets réalisés',
        'stats.certs': 'Certifications',
        'stats.devices': 'Postes informatiques administrés',
        'contact.copy': 'Copier mon e-mail',
        'toast.copied': 'E-mail copié dans le presse-papiers !',
        'toast.error': 'Copie impossible : alexnguyen03122004@gmail.com',
        'theme.toLight': 'Passer en thème clair',
        'theme.toDark': 'Passer en thème sombre',
        'lang.switch': 'Switch to English',
        'lang.button': 'EN',

        'hero.badge': 'Recherche stage 2 mois · 14 juin – 8 août 2027',
        'hero.hello': 'Salut, je suis',
        'hero.intro': "Étudiant en 3e année de cycle ingénieur à l'<strong>ESAIP</strong> (Informatique &amp; Réseaux). Curieux, rigoureux et polyvalent, avec de l'expérience en <strong>maintenance informatique</strong>, <strong>montage en atelier</strong> et <strong>logistique</strong>. Je recherche un stage de 2 mois en Europe.",
        'hero.contact': 'Me contacter',
        'hero.cv': 'Mon CV',
        'hero.badge1.small': 'Certifié Cisco',
        'hero.badge1.big': 'Cybersécurité',
        'hero.badge2.small': 'Passion',
        'hero.badge2.big': 'Développement Web',
        'typing.hero': ['Étudiant Ingénieur Informatique & Réseaux', 'Curieux, rigoureux et polyvalent', 'Transformer la théorie en solutions concrètes'],

        'skills.title': 'Mes compétences',
        'experience.title': 'Expériences professionnelles',
        'projects.title': 'Mes projets',
        'projects.subtitle': 'Projets académiques et personnels : développement web, réseaux et cybersécurité.',
        'projects.filter': 'Filtrer les projets',
        'projects.all': 'Tous mes dépôts GitHub',
        'projects.role': 'Mon rôle : ',
        'projects.preview': 'Aperçu du projet',
        'education.title': 'Formation',
        'certs.title': 'Certifications',
        'certs.subtitle': "Cliquez sur un certificat pour l'agrandir.",
        'certs.filter': 'Filtrer les certifications',
        'certs.view': 'Voir le certificat (PDF)',
        'certs.zoom': 'Agrandir le certificat',
        'certs.esc': 'Échap pour fermer',
        'certs.open': 'Ouvrir le PDF',
        'certs.close': 'Fermer',
        'interests.title': "Centres d'intérêt",
        'interests.subtitle': 'Ce qui me motive en dehors des cours.',

        'contact.text': 'Disponible pour un stage de 2 mois en Europe, du 14 juin au 8 août 2027.',
        'contact.cv': 'Télécharger mon CV (PDF)',
        'typing.contact': ['Prêt à collaborer ?', 'Discutons de votre projet', 'Disponible juin – août 2027'],

        'footer.made': 'Développé avec passion par',
        'footer.goal': "Objectif ingénieur : à la recherche d'un <strong>stage de 2 mois en Europe</strong> pour l'été <strong>2027</strong>."
    },
    en: {
        'meta.title': 'Portfolio - Alex NGUYEN | Engineering Student, IT & Networks',
        'meta.description': 'Portfolio of Alex NGUYEN, computer science and networks engineering student at ESAIP. Looking for a 2-month internship in Europe (June - August 2027).',

        'nav.home': 'Home',
        'nav.skills': 'Skills',
        'nav.experience': 'Experience',
        'nav.projects': 'Projects',
        'nav.education': 'Education',
        'nav.certifications': 'Certifications',
        'nav.interests': 'Interests',
        'nav.contact': 'Contact',
        'nav.menu': 'Open menu',
        'nav.top': 'Back to top',
        'nav.cv': 'Download my CV',
        'nav.next': 'Next section',
        'stats.experience': 'Work experiences',
        'stats.projects': 'Projects completed',
        'stats.certs': 'Certifications',
        'stats.devices': 'Workstations administered',
        'contact.copy': 'Copy my email',
        'toast.copied': 'Email copied to clipboard!',
        'toast.error': 'Could not copy: alexnguyen03122004@gmail.com',
        'theme.toLight': 'Switch to light theme',
        'theme.toDark': 'Switch to dark theme',
        'lang.switch': 'Passer en français',
        'lang.button': 'FR',

        'hero.badge': 'Seeking a 2-month internship · 14 June – 8 August 2027',
        'hero.hello': "Hi, I'm",
        'hero.intro': "3rd-year engineering student at <strong>ESAIP</strong> (Computer Science &amp; Networks). Curious, rigorous and versatile, with experience in <strong>IT maintenance</strong>, <strong>workshop assembly</strong> and <strong>logistics</strong>. I'm looking for a 2-month internship in Europe.",
        'hero.contact': 'Contact me',
        'hero.cv': 'My CV (French)',
        'hero.badge1.small': 'Cisco certified',
        'hero.badge1.big': 'Cybersecurity',
        'hero.badge2.small': 'Passion',
        'hero.badge2.big': 'Web Development',
        'typing.hero': ['Engineering Student in Computer Science & Networks', 'Curious, rigorous and versatile', 'Turning theory into practical solutions'],

        'skills.title': 'My skills',
        'experience.title': 'Work experience',
        'projects.title': 'My projects',
        'projects.subtitle': 'Academic and personal projects: web development, networks and cybersecurity.',
        'projects.filter': 'Filter projects',
        'projects.all': 'All my GitHub repositories',
        'projects.role': 'My role: ',
        'projects.preview': 'Project preview',
        'education.title': 'Education',
        'certs.title': 'Certifications',
        'certs.subtitle': 'Click a certificate to enlarge it.',
        'certs.filter': 'Filter certifications',
        'certs.view': 'View certificate (PDF)',
        'certs.zoom': 'Enlarge certificate',
        'certs.esc': 'Press Esc to close',
        'certs.open': 'Open PDF',
        'certs.close': 'Close',
        'interests.title': 'Interests',
        'interests.subtitle': 'What drives me outside the classroom.',

        'contact.text': 'Available for a 2-month internship in Europe, from 14 June to 8 August 2027.',
        'contact.cv': 'Download my CV (PDF, French)',
        'typing.contact': ['Ready to work together?', "Let's talk about your project", 'Available June – August 2027'],

        'footer.made': 'Built with passion by',
        'footer.goal': 'Engineering goal: looking for a <strong>2-month internship in Europe</strong> in summer <strong>2027</strong>.'
    }
};

const SUPPORTED_LANGS = ['fr', 'en'];

function getLang() {
    const lang = document.documentElement.lang;
    return SUPPORTED_LANGS.includes(lang) ? lang : 'fr';
}

// Texte fixe traduit
function t(key) {
    const dict = I18N[getLang()];
    return key in dict ? dict[key] : I18N.fr[key];
}

// Contenu bilingue de data.js : { fr: '...', en: '...' } ou simple texte
function L(value) {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
        return value[getLang()] ?? value.fr;
    }
    return value;
}

function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    // Textes de notre propre dictionnaire contenant du gras
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        el.setAttribute('aria-label', t(el.dataset.i18nAria));
        el.setAttribute('title', t(el.dataset.i18nAria));
    });
    document.title = t('meta.title');
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));
}

function setLang(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    document.documentElement.lang = lang;
    try { localStorage.setItem('lang', lang); } catch (e) { /* stockage indisponible */ }
    applyTranslations();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

// Bouton FR / EN
document.querySelectorAll('.js-lang-toggle').forEach(btn => {
    btn.addEventListener('click', () => setLang(getLang() === 'fr' ? 'en' : 'fr'));
});

applyTranslations();
