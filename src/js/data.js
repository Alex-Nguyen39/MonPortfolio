// ============================================================
//  DONNÉES DU PORTFOLIO : PROJETS & CERTIFICATIONS
//  Pour ajouter un projet ou une certification, copie un bloc
//  { ... } existant, colle-le dans la liste et modifie le texte.
//  Les cartes sont générées automatiquement (src/js/sections.js).
// ============================================================

// Catégories utilisées par les filtres de la section Projets
const PROJECT_FILTERS = [
    { id: 'all', label: 'Tous' },
    { id: 'web', label: 'Web' },
    { id: 'reseaux', label: 'Réseaux & Systèmes' },
    { id: 'cyber', label: 'Cybersécurité' },
    { id: 'logiciel', label: 'Logiciel' }
];

const PROJECTS = [
    {
        title: "Borne interactive d'orientation (JPO)",
        categories: ['web', 'reseaux'],
        context: 'BTS CIEL · Lycée Rempart-Vinci',
        year: '2025',
        status: 'Terminé',
        image: 'images/projects/borne-orientation.jpg', // laisser '' si pas d'image
        icon: 'fa-map-location-dot',
        description: "Borne autonome qui guide les visiteurs des Journées Portes Ouvertes : choix d'une formation sur écran tactile, QR-Code d'itinéraire personnalisé, guidage sur plan (PHP + Canvas), newsletter par e-mail et espace administrateur sécurisé par badge RFID.",
        role: "Développeur full-stack au sein de l'équipe TEMA (4 personnes) : base de données SQL et envoi d'e-mails SMTP via PHPMailer.",
        tags: ['PHP', 'MySQL', 'JavaScript / Canvas', 'QR-Code', 'PHPMailer', 'RFID', 'Linux'],
        links: [
            { label: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/Alex-Nguyen39/Projet_Borne_Orientation_E6_TEMA' }
        ]
    },
    {
        title: 'Plateforme SaaS de sensibilisation au phishing',
        categories: ['cyber'],
        context: 'Gestion de projet · ESAIP',
        year: '2026',
        status: 'En cours',
        image: '',
        icon: 'fa-user-shield',
        description: "Projet de gestion de projet à l'ESAIP : conception d'une plateforme SaaS destinée à sensibiliser les utilisateurs aux attaques par hameçonnage (phishing).",
        role: '',
        tags: ['Cybersécurité', 'Gestion de projet', 'SaaS'],
        links: [
            { label: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/Alex-Nguyen39/Sensibilisation-au-Phishing-SaaS' }
        ]
    },
    {
        title: 'Portfolio personnel',
        categories: ['web'],
        context: 'Projet personnel',
        year: '2026',
        status: 'En ligne',
        image: '',
        icon: 'fa-laptop-code',
        description: "Ce site : HTML, Tailwind CSS et JavaScript sans framework, hébergé sur GitHub Pages. Fond animé en Canvas (réseau neuronal interactif), animations au scroll et sections générées depuis un fichier de données.",
        role: '',
        tags: ['HTML', 'Tailwind CSS', 'JavaScript', 'Canvas', 'GitHub Pages'],
        links: [
            { label: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/Alex-Nguyen39/MonPortfolio' },
            { label: 'Voir le site', icon: 'fas fa-arrow-up-right-from-square', url: 'https://alex-nguyen39.github.io/MonPortfolio/' }
        ]
    },
    {
        title: 'Travaux pratiques BTS CIEL',
        categories: ['logiciel'],
        context: 'BTS CIEL · Lycée Rempart-Vinci',
        year: '2024',
        status: 'Terminé',
        image: '',
        icon: 'fa-code',
        description: 'Dépôt regroupant mes TP de programmation du BTS CIEL : exercices en C++ et pages web associées.',
        role: '',
        tags: ['C++', 'HTML / CSS', 'PHP'],
        links: [
            { label: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/Alex-Nguyen39/Project_TP_BTSCIEL' }
        ]
    }
];

const CERTIFICATIONS = [
    {
        title: 'Cybersecurity Essentials',
        issuer: 'Cisco Networking Academy',
        detail: 'I.T.I.S. A. Volta, Alessandria (Italie)',
        date: 'Févr. 2025',
        icon: 'fa-shield-halved',
        description: 'Fondamentaux de la cybersécurité : menaces, attaques et protection des données et des réseaux. Obtenu avec un score de 90 %.',
        image: 'images/certifications/cisco-cybersecurity-essentials.jpg',
        pdf: 'documents/certifications/cisco-cybersecurity-essentials.pdf'
    },
    {
        title: 'Learning AI Through Visualization',
        issuer: 'Columbia+ (Columbia University)',
        detail: 'Cours en ligne',
        date: 'Mars 2026',
        icon: 'fa-brain',
        description: "Comprendre le fonctionnement de l'intelligence artificielle à travers la visualisation.",
        image: 'images/certifications/columbia-learning-ai-through-visualization.jpg',
        pdf: 'documents/certifications/columbia-learning-ai-through-visualization.pdf'
    },
    {
        title: 'MOOC Intelligence Artificielle Responsable',
        issuer: 'Institut du Numérique Responsable (INR)',
        detail: 'Attestation de suivi · ESAIP',
        date: 'Sept. 2026',
        icon: 'fa-scale-balanced',
        description: "Sensibilisation à l'intégration de l'IA responsable au sein de l'organisation : les fondamentaux.",
        image: 'images/certifications/inr-ia-responsable.jpg',
        pdf: 'documents/certifications/inr-ia-responsable.pdf'
    }
];
