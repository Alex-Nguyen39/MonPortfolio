# Portfolio – Alex NGUYEN

Site en ligne : https://alex-nguyen39.github.io/MonPortfolio/

## Organisation des fichiers

```
MonPortfolio/
├── index.html                  Page unique du site
├── src/
│   ├── css/
│   │   └── style.css           Thème bleu foncé, animations, cartes
│   └── js/
│       ├── data.js             ← CONTENU : projets et certifications
│       ├── sections.js         Génère les cartes Projets / Certifications
│       ├── background.js       Fond animé « réseau neuronal » (Canvas)
│       └── main.js             Preloader, texte animé, menu, curseur, scroll
├── images/
│   ├── profile.jpg             Photo de profil
│   ├── logo.png, favicon.png   Logo « AN » (icône de l'onglet)
│   ├── apple-touch-icon.png
│   ├── projects/               Images des projets
│   └── certifications/         Aperçus des certificats (JPG)
└── documents/
    ├── CV-Alex-NGUYEN-Stage-2027.pdf
    └── certifications/         Certificats originaux (PDF)
```

## Ajouter un projet

1. (Optionnel) Mettre une image dans `images/projects/` (format 16:9 conseillé).
2. Ouvrir `src/js/data.js`, copier un bloc `{ ... }` de la liste `PROJECTS` et le modifier.
   Sans image, laisser `image: ''` : une couverture bleue avec l'icône `icon` est générée.
3. `categories` sert aux filtres : `web`, `reseaux`, `cyber`, `logiciel`.

## Ajouter une certification

1. Mettre le PDF dans `documents/certifications/` et une image (capture de la 1re page) dans `images/certifications/`.
2. Ajouter un bloc dans la liste `CERTIFICATIONS` de `src/js/data.js`.

## Après une modification

Dans `index.html`, augmenter le numéro `?v=2` (→ `?v=3`, etc.) sur les liens CSS et JS.
Sinon, les visiteurs peuvent garder l'ancienne version en cache.
