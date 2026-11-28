# ⚽ Montrealista FC — Site Web officiel

**PASSION. AMBITION. UNITÉ.**

## 📋 Informations académiques

- **Auteur :** Jeremy-James Noivo
- **Cours :** 420-941-MA — Services Web
- **Travail :** TP1 — Proposer un produit et développer sa page d'accueil
- **Année :** 2026

## 📖 Présentation du projet

Montrealista FC est un club de soccer amateur fondé en 2026 à Montréal, au Québec, Canada.

Ce projet consiste à développer un site Web permettant de centraliser les informations officielles du club et de faciliter leur consultation par les joueurs, les supporters et les partenaires.

Le club évolue dans la Ligue de soccer amateur du Québec (LSAQ) et participe à deux formats de compétition :

- Saison hivernale 2027 — Soccer 7V7.
- Saison estivale 2027 — Soccer 11V11.

## 🌐 Site Web officiel

Découvrez le site Web officiel de Montrealista FC, accessible en ligne depuis un ordinateur, une tablette ou un téléphone intelligent.

[![Visiter le site](https://img.shields.io/badge/MONTREALISTA_FC-VISITER_LE_SITE-004D36?style=for-the-badge)](https://jayjamesnoivo.github.io/TP1-Proposer-un-produit-et-developper-sa-page-daccueil-Services-Web/)

## 🎯 Objectifs du projet

- Présenter l'histoire et l'identité du club.
- Présenter les joueurs de l'effectif.
- Permettre la consultation du calendrier des matchs.
- Présenter les résultats et les statistiques sportives.
- Mettre en valeur les partenaires officiels.
- Centraliser les informations concernant le club.
- Offrir une interface moderne, intuitive et responsive.
- Développer une application Web structurée avec React.
- Mettre en pratique les notions abordées dans le cours Services Web.

## 👥 Public cible

Le site Web s'adresse principalement aux :

- Joueurs du club.
- Supporters.
- Partenaires et commanditaires.
- Futurs joueurs.
- Amateurs de soccer.
- Personnes souhaitant découvrir Montrealista FC.

## 🌐 Pages du site

| Page | Description |
|---|---|
| Accueil | Présentation générale du club et cartes de navigation |
| Le club | Histoire, identité, mission et valeurs |
| Effectif | Présentation des 25 joueurs |
| Calendrier | Calendrier des matchs et des compétitions |
| Statistiques | Performances collectives et individuelles |
| Galerie | Espace consacré aux futures photos du club |
| Partenaires | Présentation des partenaires officiels |

## 🛠️ Technologies utilisées

- React
- JavaScript
- JSX
- HTML5
- CSS3
- CSS Modules
- React Router DOM
- Vite
- Node.js
- npm
- ESLint
- Git
- Visual Studio Code

## ⚙️ Fonctionnalités techniques

- Architecture basée sur des composants React.
- Utilisation de composants réutilisables.
- Transmission de données avec les props.
- Utilisation de la propriété children.
- Génération dynamique de contenu avec map().
- Navigation avec React Router DOM et HashRouter.
- Identification automatique de la page active.
- Utilisation des CSS Modules.
- Mise en page avec CSS Grid et Flexbox.
- Adaptation aux différentes tailles d'écran.
- Retour automatique en haut des pages lors de la navigation.
- Utilisation de balises HTML sémantiques.
- Attributs alternatifs pour les images.
- Actualisation automatique de l'année des droits d'auteur.

## 🧩 Composants React

| Composant | Rôle |
|---|---|
| App.jsx | Structure principale et gestion des routes |
| Entete.jsx | Identité visuelle et menu de navigation |
| Contenu.jsx | Conteneur principal des différentes pages |
| Carte.jsx | Composant réutilisable pour les cartes illustrées |
| PiedDePage.jsx | Informations du club et droits d'auteur |
| ScrollToTop.jsx | Retour automatique en haut des pages |

### Utilisation des props

Le composant Carte.jsx est un composant réutilisable permettant
d'afficher les différentes sections du site sur la page d'accueil.

Il reçoit les props suivantes :

| Prop | Description |
|---|---|
| image | Chemin de l'illustration |
| titre | Titre de la carte |
| description | Texte de présentation |
| alt | Description alternative de l'image |
| lien | Destination du bouton de navigation |

Ce composant est utilisé six fois dans Accueil.jsx avec des
données différentes.

Exemple d'utilisation :

```jsx
<Carte
  image={`${import.meta.env.BASE_URL}images/club.png`}
  titre="Notre club"
  description="Découvrez notre histoire, notre identité, nos valeurs et nos ambitions."
  alt="Illustration représentant Montrealista FC"
  lien="/club"
/>
```

Cette approche permet de réutiliser un même composant sans
dupliquer sa structure HTML et ses styles CSS.

### Utilisation de children

Le composant Contenu.jsx utilise la propriété children pour
recevoir et afficher le contenu des différentes pages.

```jsx
function Contenu({ children }) {
  return <main>{children}</main>;
}

export default Contenu;
```

Dans App.jsx, le composant Contenu englobe les routes de
l'application afin de conserver une structure commune à
l'ensemble du site.

## 📁 Structure du projet

```text
TP1/
├── docs/
│   └── idee-produit.md
│
├── public/
│   └── images/
│       ├── MontrealistaFC.png
│       ├── club.png
│       ├── competitions.png
│       ├── effectif.png
│       ├── galerie.png
│       └── statistiques.png
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Carte.jsx
│   │   ├── Carte.module.css
│   │   ├── Contenu.jsx
│   │   ├── Entete.jsx
│   │   ├── Entete.module.css
│   │   ├── PiedDePage.jsx
│   │   └── ScrollToTop.jsx
│   │
│   ├── pages/
│   │   ├── Accueil.jsx
│   │   ├── Accueil.module.css
│   │   ├── Calendrier.jsx
│   │   ├── Calendrier.module.css
│   │   ├── Club.jsx
│   │   ├── Club.module.css
│   │   ├── Effectif.jsx
│   │   ├── Effectif.module.css
│   │   ├── Galerie.jsx
│   │   ├── Galerie.module.css
│   │   ├── Partenaires.jsx
│   │   ├── Partenaires.module.css
│   │   ├── Statistiques.jsx
│   │   └── Statistiques.module.css
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 🚀 Installation et démarrage

### Prérequis

- Node.js
- npm

### Installer les dépendances

```bash
npm install
```

### Démarrer le serveur de développement

```bash
npm run dev
```

Le site est généralement accessible à l'adresse suivante :

http://localhost:5173/

### Compiler le projet

```bash
npm run build
```

Cette commande génère le dossier dist/ contenant la version
de production du site Web.

### Prévisualiser la version compilée

```bash
npm run preview
```

### Vérifier la qualité du code

```bash
npm run lint
```

## 🎨 Identité visuelle

Le design du site respecte l'identité visuelle de Montrealista FC.

| Couleur | Utilisation |
|---|---|
| Vert foncé | Couleur principale du club |
| Blanc | Lisibilité et contraste |
| Doré | Éléments distinctifs et accents visuels |

L'interface s'inspire des sites Web professionnels de clubs
de soccer.

Le design privilégie une présentation moderne, sportive,
cohérente et intuitive.

## 📱 Design responsive

Le site est conçu pour s'adapter aux différentes tailles d'écran.

La grille de cartes de la page d'accueil utilise CSS Grid
et des media queries.

| Appareil | Nombre de cartes par ligne |
|---|---|
| Ordinateur | 3 |
| Tablette | 2 |
| Téléphone intelligent | 1 |

Les menus, les boutons, les textes et les images s'adaptent
également aux différentes résolutions.

## ♿ Accessibilité

Plusieurs éléments favorisant l'accessibilité ont été intégrés :

- Utilisation de balises HTML sémantiques.
- Attributs alt pour les illustrations et le logo.
- Identification de la navigation principale avec aria-label.
- Identification visuelle de la page active.
- Hiérarchie des titres.
- Contrastes visuels entre les textes et les arrière-plans.
- Adaptation du contenu aux écrans mobiles.

## 📊 Informations sur le club

| Information | Détail |
|---|---|
| Nom | Montrealista FC |
| Fondation | 2026 |
| Ville | Montréal |
| Province | Québec |
| Pays | Canada |
| Ligue | Ligue de soccer amateur du Québec (LSAQ) |
| Effectif | 25 joueurs |
| Partenaires | 3 |
| Saison hivernale | 7V7 — 2027 |
| Saison estivale | 11V11 — 2027 |
| Devise | Passion. Ambition. Unité. |

## 🤝 Partenaires officiels

Montrealista FC est soutenu par les partenaires suivants :

- Japon Rolls
- 514 Auto Lab
- Cazeaucéramik

Le site Web permet de mettre en valeur leur contribution
au développement du club.

## 🔗 Liens utiles

- [Site officiel de la LSAQ](https://lsaquebec.ca/)
- [Montrealista FC sur la LSAQ](https://lsaquebec.ca/team/montrealista-fc)
- [Proposition du produit](docs/idee-produit.md)

## 🤖 Utilisation de l'intelligence artificielle

ChatGPT a été utilisé comme outil d'assistance dans le cadre
de la réalisation de ce projet.

Son utilisation concerne notamment :

- La conception de l'interface.
- L'organisation du projet.
- L'assistance à la programmation.
- La correction et l'amélioration du code.
- La création de composants React.
- L'amélioration des styles CSS.
- La génération de certaines illustrations.
- La rédaction de la documentation.
- L'assistance aux vérifications techniques.

Les illustrations suivantes ont été générées avec l'aide
de l'intelligence artificielle :

- club.png
- competitions.png
- effectif.png
- galerie.png
- statistiques.png

Ces illustrations sont des visuels promotionnels et ne
constituent pas des photographies officielles des joueurs.

Le logo officiel, les références visuelles, les informations
sportives et les renseignements concernant le club ont été
fournis par l'auteur du projet.

## ✅ Vérifications techniques

Les vérifications suivantes ont été réalisées durant
le développement du projet :

| Vérification | Résultat |
|---|---|
| ESLint | Réussi |
| Compilation Vite | Réussie |
| Navigation entre les sept pages | Vérifiée |
| Affichage sur ordinateur | Vérifié |
| Affichage en simulation mobile | Vérifié |
| Affichage des illustrations | Vérifié |
| Composants réutilisables | Intégrés |
| Utilisation des props | Intégrée |
| Utilisation de children | Intégrée |
| Retour automatique en haut des pages | Vérifié |

Les tests ESLint et Vite seront relancés après les dernières
modifications, avant la remise finale du projet.

## 📌 État du projet

Ce projet est réalisé dans le cadre du TP1 du cours Services Web.

La structure principale du site et les sept pages sont développées.

Certaines fonctionnalités et certains contenus seront enrichis
au cours des prochaines étapes de développement.

## 🔮 Améliorations futures

- Publication des résultats après chaque match.
- Actualisation des statistiques individuelles et collectives.
- Ajout de photographies officielles des joueurs.
- Ajout de photographies des matchs et des entraînements.
- Développement de nouvelles fonctionnalités.
- Mise à jour régulière des informations du club.

## 👤 Auteur

**Jeremy-James Noivo**

- Étudiant — Services Web
- Développeur du site Web
- Fondateur et capitaine de Montrealista FC

---

© 2026 Montrealista FC. Tous droits réservés.

**PASSION. AMBITION. UNITÉ.**
