# Changelog

Toutes les modifications notables de **Particule-nombre** sont documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet suit le [Versionnage Sémantique](https://semver.org/lang/fr/).

## [Non publié]

### À venir
- Mode pause pour observer les états
- Export/import d'états de simulation
- Historique des événements marquants
- Molécules nommées (ex: "Duo de Fibonacci", "Trinité des parfaits")

## [0.4.0] - 2025-01-XX (Version actuelle)

### Ajouté
- **Architecture modulaire professionnelle** : Code organisé en 8 modules par domaine métier
  - `modules/config.js` : Données statiques et constantes (catalogue, couleurs, physique)
  - `modules/utils.js` : Fonctions utilitaires (rnd, choice, resizeCanvas)
  - `modules/particle.js` : Gestion des particules (makeParticle, makeFragment)
  - `modules/physics.js` : Moteur physique complet (compatibilité, stabilité, forces)
  - `modules/bonds.js` : Gestion des liaisons (ajout, mise à jour, suppression)
  - `modules/molecules.js` : Détection de molécules avec Union-Find
  - `modules/renderer.js` : Rendu canvas (fond, liaisons, particules)
  - `modules/ui.js` : Interface utilisateur (événements, statistiques, toasts)
- **app.js orchestrateur** : Point d'entrée léger coordonnant tous les modules (282 lignes)
- **Documentation complète** : README.md professionnel avec architecture détaillée
- **Backup automatique** : app.old.js conserve l'ancienne version monolithique

### Amélioré
- **Maintenabilité** : Séparation claire des responsabilités (principe SOLID)
- **Lisibilité** : Commentaires JSDoc sur toutes les fonctions exportées
- **Testabilité** : Modules isolés facilement testables
- **Performance** : Imports ES6 avec tree-shaking potentiel
- **Entropie réduite** : Organisation logique par domaine métier

### Modifié
- Structure de fichiers avec dossier `modules/`
- index.html utilise `<script type="module">` pour ES6
- État global centralisé dans objet `state`
- Callbacks UI découplés de la logique métier

### Technique
- Modules ES6 natifs (import/export)
- Architecture événementielle avec callbacks
- Pattern orchestrateur pour coordination
- Séparation rendering / logique métier
- Constantes extraites et documentées

### Migration
Pour revenir à l'ancienne version monolithique :
1. Supprimer `<script type="module">` dans index.html
2. Remplacer `app.js` par `app.old.js`
3. Recharger la page

## [0.3.0] - 2025-01-XX

### Ajouté
- **Molécules reconnues** : Système de détection de groupes connectés via algorithme Union-Find
- **Statistiques en temps réel** : Compteurs de particules, liaisons et molécules
- **Notifications contextuelles** : Messages explicatifs lors d'événements (formation, fragmentation)
- **Panneau légende** : Documentation des règles mathématiques dans l'interface
- **Interface responsive** : Adaptation mobile avec layout vertical

### Amélioré
- Algorithme de détection de molécules optimisé (O(n × α(n)))
- Palette de couleurs étendue avec 8 familles distinctes
- Affichage de la structure numérique sous chaque particule
- Système de toast avec animations fluides
- Documentation complète dans README.md

### Technique
- Canvas avec gestion DPI pour écrans Retina
- Compression de chemin dans l'algorithme Union-Find
- Limite de 48 particules pour performances optimales

## [0.2.0] - 2025-01-XX

### Ajouté
- **Compatibilités mathématiques** : 7 règles de liaison basées sur des relations réelles
  - τ = 2π (score 0.98)
  - 2π ≈ τ (score 0.86)
  - φ × Fibonacci (score 0.88)
  - Fibonacci × Fibonacci (score 0.76)
  - Parfait × Parfait (score 0.82)
  - Constante × Constante (score 0.62)
  - Neutralisation par zéro (score 0.18)
- **Liaisons dynamiques** : Formation et rupture selon distance et compatibilité
- **Stabilité énergétique** : Influence de l'énergie globale et locale sur les liaisons
- **Rendu des liaisons** : Lignes blanches semi-transparentes avec épaisseur proportionnelle
- **Détection de proximité** : Attraction entre particules compatibles (distance < 190px)

### Amélioré
- Forces d'interaction pondérées par compatibilité et stabilité
- Seuil de liaison dynamique : `compatibilité × stabilité > 0.55`
- Dégradation progressive de la force des liaisons
- Filtrage des liaisons invalides (distance, force minimale)

### Technique
- Fonction `compatibility()` avec 7 cas spéciaux
- Fonction `energyStability()` calculant l'écart à l'énergie idéale (52)
- Fonction `findBond()` pour éviter les doublons
- Système de bonds avec timestamp de création

## [0.1.0] - 2025-01-XX

### Ajouté
- **Simulation physique de base** : Particules mobiles avec vélocité
- **Catalogue initial** : 14 valeurs mathématiques (π, τ, φ, e, √2, Fibonacci, parfaits, ∞, 0)
- **Familles de particules** : 6 catégories (constante, irrationnel, fibonacci, parfait, neutre, limite)
- **Propriétés physiques** : structure, masse, énergie, position, vélocité
- **Curseur d'énergie globale** : Contrôle de 0 à 100 avec jauge visuelle
- **Rendu canvas** : Particules colorées avec halos et valeurs textuelles
- **Fragmentation énergétique** : Décomposition en chiffres sous conditions extrêmes
  - Énergie > 86 ou < 13
  - Structure < 42
  - Valeur multi-caractères
- **Contrôles interactifs** :
  - Bouton "Ajouter une particule"
  - Bouton "Impulsion" (onde de choc radiale)
  - Bouton "Réinitialiser" (18 particules aléatoires)
  - Clic sur canvas pour placement manuel

### Moteur physique
- Rebonds sur les bords du canvas
- Friction progressive (0.995 par frame)
- Vitesse maximale bridée (3.2 px/frame)
- Ajustement dynamique de l'énergie des particules (convergence vers énergie globale)
- Dégradation de la structure selon l'écart à l'énergie idéale

### Rendu graphique
- Fond animé avec 70 points défilants
- Particules avec double cercle (halo + contour)
- Shadow blur adaptatif selon l'énergie
- Effet de pulsation sinusoïdal
- Taille dynamique selon masse et longueur du symbole
- Texte centré avec fonte variable selon complexité

### Interface utilisateur
- Design sombre avec glassmorphism
- Panneau latéral avec contrôles et légendes
- Zone de canvas plein écran
- Jauge d'énergie gradient (bleu → vert → jaune)
- Affichage de la valeur numérique d'énergie

### Technique
- Canvas 2D avec gestion DPI automatique
- Boucle d'animation à 60 FPS via requestAnimationFrame
- Génération d'UUIDs cryptographiques pour particules
- Resize automatique responsive
- Throttling de fragmentation (1.5s minimum entre fragmentations)

## [0.0.1] - 2025-01-XX

### Ajouté
- Structure HTML de base
- Styles CSS initiaux
- Canvas vide
- Première particule test

---

## Notes de version

### Philosophie de versionnement
- **0.x.y** : Phase expérimentale et exploratoire
- **1.0.0** : Première version stable avec système de jeu complet
- **x.y.z** :
  - **x** : Changements majeurs d'architecture ou de gameplay
  - **y** : Nouvelles fonctionnalités
  - **z** : Corrections de bugs et optimisations

### Prochaines étapes (roadmap)

#### Version 0.4 (planifiée)
- [ ] Modularisation en fichiers séparés (config.js, physics.js, renderer.js, ui.js)
- [ ] Mode pause
- [ ] Molécules nommées (ex: "Duo de Fibonacci", "Trinité des parfaits")
- [ ] Panneau d'historique des événements

#### Version 0.5 (planifiée)
- [ ] Interface explicative pédagogique
- [ ] Mode découverte avec explications mathématiques
- [ ] Graphe de compatibilité interactif
- [ ] Personnalisation des couleurs et du thème

#### Version 1.0 (objectif)
- [ ] Mini-jeu complet avec objectifs
- [ ] Système de score et progression
- [ ] Défis quotidiens
- [ ] Achievements (découverte de molécules rares)
- [ ] Mode bac à sable vs mode objectif
- [ ] Sauvegarde locale (localStorage)

### Principes de maintenance
- **Clean Code** : Fonctions courtes, noms explicites, commentaires pertinents
- **SOLID** : Séparation des responsabilités par domaine métier
- **Local-first** : Aucune dépendance externe, aucun serveur
- **Performance** : 60 FPS constant, optimisations canvas
- **Accessibilité** : Interface claire, messages explicatifs

---

**Légende**
- `Ajouté` : Nouvelles fonctionnalités
- `Amélioré` : Améliorations de fonctionnalités existantes
- `Modifié` : Changements dans des fonctionnalités existantes
- `Déprécié` : Fonctionnalités bientôt supprimées
- `Supprimé` : Fonctionnalités retirées
- `Corrigé` : Corrections de bugs
- `Sécurité` : Vulnérabilités corrigées
- `Technique` : Détails d'implémentation
