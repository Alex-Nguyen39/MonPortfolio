# Portfolio – Alex NGUYEN

Site en ligne : https://alex-nguyen39.github.io/MonPortfolio/

Thème sombre / clair et version française / anglaise (boutons en haut à droite).

## Organisation des fichiers

```
MonPortfolio/
├── index.html                  Structure de la page (textes fixes en data-i18n)
├── src/
│   ├── css/
│   │   └── style.css           Thèmes sombre/clair (variables), cartes, animations
│   └── js/
│       ├── i18n.js             Traductions FR/EN des textes fixes + bouton EN/FR
│       ├── data.js             ← CONTENU : compétences, expériences, formation,
│       │                         projets, certifications, centres d'intérêt
│       ├── sections.js         Génère les cartes à partir de data.js
│       └── main.js             Thème, texte animé, menu, défilement, curseur
├── images/
│   ├── profile.jpg             Photo de profil
│   ├── logo.png, favicon.png   Logo « AN » (icône de l'onglet)
│   ├── logos/                  Logos des écoles, entreprises et associations
│   ├── projects/               Images des projets
│   └── certifications/         Aperçus des certificats (JPG)
└── documents/
    ├── CV-Alex-NGUYEN-Stage-2027.pdf
    └── certifications/         Certificats originaux (PDF)
```

## Modifier le contenu

Tout se passe dans `src/js/data.js`. Chaque texte s'écrit en deux langues :

```js
title: { fr: 'Technicien informatique (stage)', en: 'IT Technician (internship)' },
```

- **Projet** : copier un bloc de `PROJECTS`. Image facultative dans `images/projects/` (sinon `image: ''`).
  Filtres : `web`, `reseaux`, `cyber`, `logiciel`.
- **Certification** : PDF dans `documents/certifications/`, aperçu dans `images/certifications/`,
  puis un bloc dans `CERTIFICATIONS`. Filtres : `cyber`, `ia`, `reseaux`, `dev`.
- **Expérience / formation** : un bloc dans `EXPERIENCES` ou `EDUCATION`.
  Logo : mettre l'image dans `images/logos/` et renseigner `logo`.
  Sans logo, `logo: ''` et `initials: 'AB'` affichent les initiales.
- **Centre d'intérêt** : un bloc dans `INTERESTS` (icône Font Awesome ou logo).
- **Textes fixes** (titres, boutons, accroche) : `src/js/i18n.js`.

Les filtres sans aucun élément sont masqués automatiquement.

## Après une modification

Dans `index.html`, augmenter le numéro `?v=5` (→ `?v=6`, etc.) sur les liens CSS et JS,
sinon les visiteurs peuvent garder l'ancienne version en cache.
