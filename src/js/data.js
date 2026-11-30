// ============================================================
//  CONTENU DU PORTFOLIO (FR / EN)
//  Pour ajouter un élément : copie un bloc { ... } existant dans la
//  bonne liste et modifie le texte. Les cartes sont générées par
//  src/js/sections.js.
//  Texte bilingue : { fr: 'Texte français', en: 'English text' }
//  Logo : chemin vers images/logos/... ou '' pour afficher les initiales.
// ============================================================

// ---------- COMPÉTENCES ----------
const SKILLS = [
    {
        icon: 'fa-code',
        title: { fr: 'Développement & Web', en: 'Development & Web' },
        items: [
            { label: { fr: 'Langages', en: 'Languages' }, text: { fr: 'C/C++, Python (automatisation, scripting), Java, SQL.', en: 'C/C++, Python (automation, scripting), Java, SQL.' } },
            { label: 'Full-Stack', text: 'HTML, CSS, JS, PHP, Bootstrap.' },
            { label: { fr: 'Méthodes', en: 'Methods' }, text: { fr: 'Modélisation UML, gestion de projet.', en: 'UML modelling, project management.' } }
        ]
    },
    {
        icon: 'fa-network-wired',
        title: { fr: 'Réseaux & Infrastructure', en: 'Networks & Infrastructure' },
        items: [
            { label: { fr: 'Réseaux', en: 'Networking' }, text: 'LAN/WAN, VLAN, VLSM, TCP/IP.' },
            { label: 'Services', text: 'DNS, DHCP, Active Directory.' },
            { label: 'DevOps', text: 'Docker, Git/GitHub, Bash/Cron, Oracle Cloud.' },
            { label: { fr: 'Virtualisation', en: 'Virtualisation' }, text: 'VMware ESXi, Proxmox VE.' }
        ]
    },
    {
        icon: 'fa-screwdriver-wrench',
        title: { fr: 'Maintenance & Sécurité', en: 'Maintenance & Security' },
        items: [
            { label: 'Hardware', text: { fr: 'Diagnostic de pannes, assemblage PC, montage de cartes électroniques.', en: 'Fault diagnosis, PC assembly, electronic board assembly.' } },
            { label: { fr: 'Système', en: 'Systems' }, text: { fr: 'Installation OS (Windows/Linux), pilotes, parc informatique.', en: 'OS installation (Windows/Linux), drivers, IT estate management.' } },
            { label: 'Cyber', text: { fr: 'Wireshark, Nmap, analyse de trafic.', en: 'Wireshark, Nmap, traffic analysis.' } }
        ]
    },
    {
        icon: 'fa-boxes-stacked',
        title: { fr: 'Logistique & Organisation', en: 'Logistics & Organisation' },
        items: [
            { label: { fr: 'Logistique', en: 'Logistics' }, text: { fr: "Préparation des commandes, optimisation de l'espace de stockage.", en: 'Order picking, storage space optimisation.' } },
            { label: { fr: 'Flux', en: 'Flows' }, text: { fr: 'Coordination des flux de transport, respect des délais.', en: 'Coordinating transport flows, meeting deadlines.' } },
            { label: { fr: 'Bureautique', en: 'Office tools' }, text: 'Word, PowerPoint, Excel.' }
        ]
    }
];

// ---------- EXPÉRIENCES PROFESSIONNELLES ----------
const EXPERIENCES = [
    {
        title: { fr: 'Agent logistique (CDD)', en: 'Logistics Agent (fixed-term contract)' },
        company: 'RTM (Régie des Transports Métropolitains)',
        location: 'Marseille',
        date: { fr: 'Juil. – Août 2024', en: 'Jul – Aug 2024' },
        logo: 'images/logos/rtm.svg',
        description: {
            fr: "Approvisionnement et organisation de l'espace de stockage. Priorisation des actions et coordination des flux de marchandises pour garantir la qualité et le respect des délais.",
            en: 'Restocking and organisation of the storage area. Prioritised tasks and coordinated goods flows to ensure quality and meet deadlines.'
        },
        tags: [{ fr: 'Logistique', en: 'Logistics' }, 'Organisation']
    },
    {
        title: { fr: 'Administrateur systèmes et réseaux (stage)', en: 'Systems & Network Administrator (internship)' },
        company: 'Lycée École Libre de Métiers',
        location: 'Marseille',
        date: { fr: 'Mai – Juin 2024', en: 'May – Jun 2024' },
        logo: 'images/logos/elm.png',
        description: {
            fr: "Administration et supervision d'un parc informatique (+30 postes, +3 serveurs). Gestion Active Directory et maintenance des systèmes et réseaux.",
            en: 'Administered and monitored an IT estate (30+ workstations, 3+ servers). Managed Active Directory and maintained systems and networks.'
        },
        tags: ['Windows Server', 'Active Directory']
    },
    {
        title: { fr: "Agent d'accueil (CDD)", en: 'Customer Service Agent (fixed-term contract)' },
        company: 'RTM (Régie des Transports Métropolitains)',
        location: 'Marseille',
        date: { fr: 'Juil. – Août 2023', en: 'Jul – Aug 2023' },
        logo: 'images/logos/rtm.svg',
        description: {
            fr: 'Accueil et assistance des clients avec professionnalisme. Organisation, rigueur et gestion du stress en environnement professionnel.',
            en: 'Welcomed and assisted customers professionally. Developed organisation, rigour and stress management in a professional environment.'
        },
        tags: [{ fr: 'Relation client', en: 'Customer relations' }, 'Soft skills']
    },
    {
        title: { fr: 'Technicien électronique (stage)', en: 'Electronics Technician (internship)' },
        company: 'SET (Système Étude Technique)',
        location: 'Marseille',
        date: { fr: 'Mai – Juin 2023', en: 'May – Jun 2023' },
        logo: '', initials: 'SET',
        description: {
            fr: 'Assemblage et montage de cartes électroniques et de sous-ensembles complexes. Contrôle qualité visuel et tests fonctionnels des équipements produits.',
            en: 'Assembled electronic boards and complex sub-assemblies. Visual quality control and functional testing of manufactured equipment.'
        },
        tags: ['Hardware', { fr: 'Contrôle qualité', en: 'Quality control' }]
    },
    {
        title: { fr: 'Développeur Java (stage international)', en: 'Java Developer (international internship)' },
        company: 'AMANA Consulting',
        location: { fr: 'Essen, Allemagne', en: 'Essen, Germany' },
        date: { fr: 'Déc. 2022', en: 'Dec 2022' },
        logo: '', initials: 'AM',
        description: {
            fr: 'Optimisation du code via des tests unitaires et du debugging en Java. Travail en équipe dans un contexte anglophone.',
            en: 'Improved code quality through unit testing and debugging in Java. Teamwork in an English-speaking environment.'
        },
        tags: ['Java', { fr: 'Anglais', en: 'English' }]
    },
    {
        title: { fr: 'Technicien informatique (stage)', en: 'IT Technician (internship)' },
        company: 'Atelier Express',
        location: 'Marseille',
        date: { fr: 'Avril – Juin 2022', en: 'Apr – Jun 2022' },
        logo: '', initials: 'AE',
        description: {
            fr: "Assemblage de configurations sur mesure et installation d'OS (Windows/Linux). Diagnostic de pannes matérielles et logicielles sur PC fixes et portables, réparation et remplacement des composants défectueux.",
            en: 'Built custom PC configurations and installed operating systems (Windows/Linux). Diagnosed hardware and software faults on desktops and laptops; repaired and replaced faulty components.'
        },
        tags: ['Hardware', 'Support']
    }
];

// ---------- PARCOURS ACADÉMIQUE ----------
const EDUCATION = [
    {
        title: { fr: 'Cycle ingénieur en Informatique et Réseaux', en: 'Engineering degree in Computer Science & Networks' },
        school: { fr: "École d'ingénieurs ESAIP", en: 'ESAIP Engineering School' },
        location: 'Aix-en-Provence',
        date: '2026 – 2029',
        status: { fr: 'En cours', en: 'In progress' },
        current: true,
        logo: 'images/logos/esaip.jpg'
    },
    {
        title: { fr: 'CPGE ATS Ingénierie Industrielle', en: 'CPGE ATS – Industrial Engineering (preparatory class)' },
        school: 'Lycée Polyvalent César Baldaccini',
        location: 'Marseille',
        date: '2025 – 2026',
        status: { fr: 'Validée', en: 'Completed' },
        logo: 'images/logos/cpge-ats.jpg'
    },
    {
        title: { fr: 'BTS CIEL – Option Informatique et Réseaux', en: 'BTS CIEL – IT & Networks (2-year technical degree)' },
        school: 'Lycée Rempart-Vinci',
        location: 'Marseille',
        date: '2023 – 2025',
        status: { fr: 'Admis', en: 'Passed' },
        logo: 'images/logos/lycee-rempart-vinci.jpg'
    },
    {
        title: { fr: 'Bac Pro Systèmes Numériques – Option RISC', en: 'Vocational Baccalaureate in Digital Systems – Networks (RISC)' },
        school: 'Lycée École Libre de Métiers',
        location: 'Marseille',
        date: '2020 – 2023',
        status: { fr: 'Mention Bien', en: 'With honours' },
        logo: 'images/logos/elm.png'
    }
];

// ---------- PROJETS ----------
const PROJECT_FILTERS = [
    { id: 'all', label: { fr: 'Tous', en: 'All' } },
    { id: 'web', label: 'Web' },
    { id: 'reseaux', label: { fr: 'Réseaux & Systèmes', en: 'Networks & Systems' } },
    { id: 'cyber', label: { fr: 'Cybersécurité', en: 'Cybersecurity' } },
    { id: 'logiciel', label: { fr: 'Logiciel', en: 'Software' } }
];

const PROJECTS = [
    {
        title: { fr: "Borne interactive d'orientation (JPO)", en: 'Interactive Wayfinding Kiosk (Open Days)' },
        categories: ['web', 'reseaux'],
        context: 'BTS CIEL · Lycée Rempart-Vinci',
        year: '2025',
        status: { fr: 'Terminé', en: 'Completed' },
        image: 'images/projects/borne-orientation.jpg', // laisser '' si pas d'image
        icon: 'fa-map-location-dot',
        description: {
            fr: "Borne autonome qui guide les visiteurs des Journées Portes Ouvertes : choix d'une formation sur écran tactile, QR-Code d'itinéraire personnalisé, guidage sur plan (PHP + Canvas), newsletter par e-mail et espace administrateur sécurisé par badge RFID.",
            en: 'Standalone kiosk guiding Open Day visitors: choose a programme on a touchscreen, get a personalised route QR code, follow directions on a map (PHP + Canvas), subscribe to an email newsletter, with an admin area secured by RFID badge.'
        },
        role: {
            fr: "Développeur full-stack au sein de l'équipe TEMA (4 personnes) : base de données SQL et envoi d'e-mails SMTP via PHPMailer.",
            en: 'Full-stack developer in team TEMA (4 people): SQL database and SMTP emailing with PHPMailer.'
        },
        tags: ['PHP', 'MySQL', 'JavaScript / Canvas', 'QR-Code', 'PHPMailer', 'RFID', 'Linux'],
        links: [
            { label: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/Alex-Nguyen39/Projet_Borne_Orientation_E6_TEMA' }
        ]
    },
    {
        title: { fr: 'Plateforme SaaS de sensibilisation au phishing', en: 'Phishing Awareness SaaS Platform' },
        categories: ['cyber'],
        context: { fr: 'Gestion de projet · ESAIP', en: 'Project management · ESAIP' },
        year: '2026',
        status: { fr: 'En cours', en: 'In progress' },
        image: '',
        icon: 'fa-user-shield',
        description: {
            fr: "Projet de gestion de projet à l'ESAIP : conception d'une plateforme SaaS destinée à sensibiliser les utilisateurs aux attaques par hameçonnage (phishing).",
            en: "Project-management course at ESAIP: designing a SaaS platform that raises users' awareness of phishing attacks."
        },
        role: '',
        tags: [{ fr: 'Cybersécurité', en: 'Cybersecurity' }, { fr: 'Gestion de projet', en: 'Project management' }, 'SaaS'],
        links: [
            { label: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/Alex-Nguyen39/Sensibilisation-au-Phishing-SaaS' }
        ]
    },
    {
        title: { fr: 'Portfolio personnel', en: 'Personal Portfolio' },
        categories: ['web'],
        context: { fr: 'Projet personnel', en: 'Personal project' },
        year: '2026',
        status: { fr: 'En ligne', en: 'Live' },
        image: '',
        icon: 'fa-laptop-code',
        description: {
            fr: 'Ce site : HTML, Tailwind CSS et JavaScript sans framework, hébergé sur GitHub Pages. Thème clair/sombre, version française et anglaise, sections générées depuis un fichier de données.',
            en: 'This website: HTML, Tailwind CSS and framework-free JavaScript, hosted on GitHub Pages. Light/dark theme, French and English versions, sections generated from a data file.'
        },
        role: '',
        tags: ['HTML', 'Tailwind CSS', 'JavaScript', 'GitHub Pages'],
        links: [
            { label: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/Alex-Nguyen39/MonPortfolio' },
            { label: { fr: 'Voir le site', en: 'View site' }, icon: 'fas fa-arrow-up-right-from-square', url: 'https://alex-nguyen39.github.io/MonPortfolio/' }
        ]
    },
    {
        title: { fr: 'Travaux pratiques BTS CIEL', en: 'BTS CIEL Lab Work' },
        categories: ['logiciel'],
        context: 'BTS CIEL · Lycée Rempart-Vinci',
        year: '2024',
        status: { fr: 'Terminé', en: 'Completed' },
        image: '',
        icon: 'fa-code',
        description: {
            fr: 'Dépôt regroupant mes TP de programmation du BTS CIEL : exercices en C++ et pages web associées.',
            en: 'Repository of my BTS CIEL programming labs: C++ exercises and related web pages.'
        },
        role: '',
        tags: ['C++', 'HTML / CSS', 'PHP'],
        links: [
            { label: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/Alex-Nguyen39/Project_TP_BTSCIEL' }
        ]
    }
];

// ---------- CERTIFICATIONS ----------
// Les filtres sans aucune certification sont masqués automatiquement.
const CERT_FILTERS = [
    { id: 'all', label: { fr: 'Toutes', en: 'All' } },
    { id: 'cyber', label: { fr: 'Cybersécurité', en: 'Cybersecurity' } },
    { id: 'ia', label: { fr: 'Intelligence artificielle', en: 'Artificial intelligence' } },
    { id: 'reseaux', label: { fr: 'Réseaux', en: 'Networking' } },
    { id: 'dev', label: { fr: 'Développement', en: 'Development' } }
];

const CERTIFICATIONS = [
    {
        title: 'Cybersecurity Essentials',
        categories: ['cyber'],
        issuer: 'Cisco Networking Academy',
        detail: { fr: 'I.T.I.S. A. Volta, Alessandria (Italie)', en: 'I.T.I.S. A. Volta, Alessandria (Italy)' },
        date: { fr: 'Févr. 2025', en: 'Feb 2025' },
        icon: 'fa-shield-halved',
        description: {
            fr: 'Fondamentaux de la cybersécurité : menaces, attaques et protection des données et des réseaux. Obtenu avec un score de 90 %.',
            en: 'Cybersecurity fundamentals: threats, attacks, and protecting data and networks. Passed with a score of 90%.'
        },
        image: 'images/certifications/cisco-cybersecurity-essentials.jpg',
        pdf: 'documents/certifications/cisco-cybersecurity-essentials.pdf'
    },
    {
        title: 'Learning AI Through Visualization',
        categories: ['ia'],
        issuer: 'Columbia+ (Columbia University)',
        detail: { fr: 'Cours en ligne', en: 'Online course' },
        date: { fr: 'Mars 2026', en: 'Mar 2026' },
        icon: 'fa-brain',
        description: {
            fr: "Comprendre le fonctionnement de l'intelligence artificielle à travers la visualisation.",
            en: 'Understanding how artificial intelligence works through visualisation.'
        },
        image: 'images/certifications/columbia-learning-ai-through-visualization.jpg',
        pdf: 'documents/certifications/columbia-learning-ai-through-visualization.pdf'
    },
    {
        title: { fr: 'MOOC Intelligence Artificielle Responsable', en: 'Responsible AI MOOC' },
        categories: ['ia'],
        issuer: 'Institut du Numérique Responsable (INR)',
        detail: { fr: 'Attestation de suivi · ESAIP', en: 'Certificate of completion · ESAIP' },
        date: { fr: 'Sept. 2026', en: 'Sep 2026' },
        icon: 'fa-scale-balanced',
        description: {
            fr: "Sensibilisation à l'intégration de l'IA responsable au sein de l'organisation : les fondamentaux.",
            en: 'Awareness of integrating responsible AI within an organisation: the fundamentals.'
        },
        image: 'images/certifications/inr-ia-responsable.jpg',
        pdf: 'documents/certifications/inr-ia-responsable.pdf'
    }
];

// ---------- CENTRES D'INTÉRÊT ----------
const INTERESTS = [
    {
        icon: 'fa-medal',
        logo: '',
        title: 'Judo',
        subtitle: { fr: 'Ceinture marron', en: 'Brown belt' },
        description: { fr: 'Compétition, persévérance et respect des valeurs sportives.', en: 'Competition, perseverance and respect for sporting values.' }
    },
    {
        icon: 'fa-dumbbell',
        logo: '',
        title: { fr: 'Musculation', en: 'Strength training' },
        subtitle: { fr: "Basic-Fit depuis plus d'un an", en: 'Basic-Fit member for over a year' },
        description: { fr: 'Rigueur, discipline personnelle et dépassement de soi.', en: 'Rigour, self-discipline and pushing my limits.' }
    },
    {
        icon: 'fa-graduation-cap',
        logo: 'images/logos/esaip.jpg',
        title: { fr: 'Ambassadeur ESAIP', en: 'ESAIP Ambassador' },
        subtitle: { fr: 'Vie associative · ESAIP Aix', en: 'Student life · ESAIP Aix' },
        description: { fr: "Ambassadeur de l'école d'ingénieurs ESAIP.", en: 'Ambassador for the ESAIP engineering school.' }
    },
    {
        icon: 'fa-hand-holding-heart',
        logo: 'images/logos/safe.jpg',
        title: { fr: 'Pôle Prévention SAFE', en: 'SAFE Prevention Team' },
        subtitle: { fr: 'Vice-trésorier · ESAIP Aix', en: 'Vice-treasurer · ESAIP Aix' },
        description: { fr: 'Vice-trésorier du Pôle Prévention SAFE de l’ESAIP Aix.', en: 'Vice-treasurer of the SAFE prevention team at ESAIP Aix.' }
    }
];
