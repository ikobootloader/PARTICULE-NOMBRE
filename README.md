# Particule-nombre

Une simulation interactive de particules numériques qui s'attirent, se lient et se fragmentent selon leurs compatibilités mathématiques et leur énergie.

## Concept

**Particule-nombre** est une exploration visuelle et ludique de la "chimie des nombres". Des valeurs mathématiques (π, τ, φ, nombres de Fibonacci, nombres parfaits) évoluent dans un espace 2D, formant des molécules basées sur de vraies relations mathématiques.

### Inspirations

- Physique des particules
- Chimie moléculaire
- Relations mathématiques fondamentales
- Visualisation de données

## Fonctionnalités

### Système de particules

Chaque particule possède :
- **Valeur** : π, τ, φ, e, √2, nombres de Fibonacci (1, 2, 3, 5, 8), nombres parfaits (6, 28, 496), etc.
- **Famille** : constante, irrationnel, fibonacci, parfait, neutre, limite, fragment
- **Propriétés physiques** : énergie, structure, masse, position, vélocité
- **Apparence** : couleur selon la famille, taille selon la masse et la longueur du symbole

### Compatibilités mathématiques

Les particules se lient selon des règles mathématiques réelles :

| Relation | Score | Raison |
|----------|-------|--------|
| π + τ | 0.98 | τ = 2π : résonance très forte |
| 2 + π | 0.86 | 2π approche la constante τ |
| φ + Fibonacci | 0.88 | φ organise la croissance de Fibonacci |
| Fibonacci + Fibonacci | 0.76 | Affinité de famille |
| Parfait + Parfait | 0.82 | Structure commune |
| Constante + Constante | 0.62 | Association symbolique |

### Système d'énergie

L'énergie globale (0-100) influence :
- **Vitesse** : Les particules se déplacent plus rapidement avec une énergie élevée
- **Stabilité** : L'énergie idéale (52) favorise les liaisons stables
- **Fragmentation** : Énergie extrême (>86 ou <13) + structure faible (<42) = fragmentation en chiffres

### Interactions

- **Liaisons** : Formation automatique quand compatibilité × stabilité > 0.55
- **Molécules** : Groupes de particules liées formant des structures complexes
- **Fragmentation** : Les particules instables se décomposent en leurs chiffres constitutifs
- **Impulsion** : Onde de choc qui perturbe toutes les particules

### Interface

#### Panneau de contrôle
- **Curseur d'énergie** : Ajuster l'énergie globale du système (0-100)
- **Ajouter une particule** : Insérer une nouvelle particule aléatoire
- **Impulsion** : Créer une onde de choc radiale
- **Réinitialiser** : Redémarrer avec 18 particules aléatoires

#### Statistiques en temps réel
- Nombre de particules
- Nombre de liaisons actives
- Nombre de molécules (groupes connectés)

#### Notifications
Des messages contextuels expliquent les événements :
- Formation de molécules
- Fragmentation
- Transitions d'état

## Utilisation

### Lancement

1. Ouvrir [index.html](index.html) dans un navigateur moderne
2. L'application fonctionne 100% en local, sans serveur ni dépendances

### Contrôles

- **Curseur** : Ajuster l'énergie globale
- **Clic sur canvas** : Ajouter une particule à la position du clic
- **Boutons** : Ajouter, impulsion, réinitialiser

### Expériences suggérées

1. **Formation de molécules stables**
   - Régler l'énergie à ~52
   - Observer la formation naturelle de liaisons

2. **Chaos énergétique**
   - Monter l'énergie à 90+
   - Observer les fragmentations

3. **Gel des particules**
   - Baisser l'énergie à <20
   - Observer le ralentissement et la perte de structure

4. **Recherche de molécules spécifiques**
   - Ajouter manuellement des particules compatibles
   - π et τ forment la liaison la plus forte

## Architecture technique

### Structure des fichiers

```
particule-nombre/
├── index.html          # Structure HTML principale
├── style.css           # Styles et thème sombre
├── app.js              # Logique complète de l'application
├── plan_projet.md      # Roadmap et vision du projet
├── README.md           # Ce fichier
├── CHANGELOG.md        # Historique des versions
└── CLAUDE.md           # Configuration de développement
```

### Technologies

- **HTML5 Canvas** : Rendu graphique haute performance
- **Vanilla JavaScript** : Aucune dépendance externe
- **CSS3** : Interface moderne avec glassmorphism
- **Web APIs** : crypto.randomUUID(), requestAnimationFrame()

### Prérequis

- Navigateur moderne supportant :
  - Canvas 2D
  - ES6+ (const, let, arrow functions, template literals)
  - crypto.randomUUID()
  - requestAnimationFrame()

### Compatibilité

- Chrome 92+
- Firefox 90+
- Safari 14.1+
- Edge 92+

## Architecture du code

### Domaines fonctionnels

Le code actuel dans [app.js](app.js) contient :

1. **Configuration et données** (lignes 1-43)
   - Catalogue des particules
   - Palette de couleurs par famille
   - Variables d'état globales

2. **Utilitaires** (lignes 45-74)
   - Gestion du canvas (resize, DPI)
   - Fonctions aléatoires (rnd, choice)
   - Création de particules (makeParticle)

3. **Moteur physique** (lignes 83-173)
   - Compatibilité mathématique (compatibility)
   - Stabilité énergétique (energyStability)
   - Mise à jour physique (updatePhysics)
   - Fragmentation (maybeFragment)

4. **Rendu graphique** (lignes 193-250)
   - Fond animé avec points
   - Lignes de liaison
   - Particules avec halos et valeurs

5. **Statistiques** (lignes 252-266)
   - Comptage de molécules (Union-Find)
   - Mise à jour des compteurs

6. **Boucle principale** (lignes 268-280)
   - Animation 60 FPS
   - Système de notifications

7. **Gestionnaires d'événements** (lignes 282-310)
   - Contrôles UI
   - Interactions canvas

### Algorithmes clés

#### Union-Find pour molécules
```javascript
// Algorithme de détection de composantes connexes
// Complexité : O(n × α(n)) ≈ O(n) avec compression de chemin
const find = id => parent.get(id) === id ? id : find(parent.get(id));
```

#### Compatibilité pondérée
```javascript
// Force de liaison = compatibilité × stabilité énergétique
const force = (comp.score - 0.42) * stable * 0.012;
```

#### Fragmentation conditionnelle
```javascript
// Conditions : énergie extrême ET structure faible ET valeur complexe
if ((globalEnergy > 86 || globalEnergy < 13) &&
    p.structure < 42 &&
    String(p.value).length > 1)
```

## Palette de couleurs

| Famille | Couleur | Hex |
|---------|---------|-----|
| Constante | Jaune doré | #ffd37a |
| Irrationnel | Violet | #b296ff |
| Fibonacci | Vert émeraude | #8cf0c4 |
| Parfait | Bleu ciel | #85b7ff |
| Neutre | Blanc cassé | #e4e6ff |
| Limite | Rose | #ff8fa6 |
| Fragment | Gris | #c8cadb |
| Molécule | Blanc | #ffffff |

## Roadmap

### Version actuelle : 0.3
- ✅ Simulation physique de base
- ✅ Compatibilités mathématiques
- ✅ Formation de liaisons
- ✅ Fragmentation
- ✅ Interface complète
- ✅ Statistiques en temps réel

### Améliorations futures

#### Court terme
- [ ] Modularisation du code (config, physics, renderer, ui)
- [ ] Mode pause
- [ ] Export/import d'états
- [ ] Personnalisation des couleurs

#### Moyen terme
- [ ] Catalogue étendu (e, ln, i, nombres triangulaires)
- [ ] Molécules nommées et reconnues
- [ ] Mode objectif (former une molécule spécifique)
- [ ] Historique des événements

#### Long terme
- [ ] Mode découverte avec explications pédagogiques
- [ ] Système de score et progression
- [ ] Graphe de compatibilité interactif
- [ ] Équations célèbres comme molécules spéciales

## Principes de développement

### Guidelines suivies

1. **Simplicité** : Code minimal sans abstractions inutiles
2. **Chirurgie** : Modifications ciblées, pas de refactoring gratuit
3. **Clean Code** : Noms explicites, fonctions courtes, commentaires pertinents
4. **SOLID** : Séparation des responsabilités (à améliorer avec modularisation)
5. **Local-first** : Aucun serveur, aucune dépendance npm

### Philosophie

> Une chimie imaginaire des nombres, fondée sur de vraies relations mathématiques.

Cette tension entre poésie et rigueur fait l'originalité du projet.

## Contribution

Le projet suit une architecture locale sans build. Pour contribuer :

1. Modifier les fichiers directement
2. Tester dans le navigateur
3. Respecter les principes de développement
4. Documenter les changements dans [CHANGELOG.md](CHANGELOG.md)

## Licence

Projet personnel éducatif et expérimental.

## Auteur

Développé avec expertise en JavaScript, physique des particules et visualisation de données.

---

**Note technique** : L'application utilise `crypto.randomUUID()` pour générer des IDs uniques. Si votre navigateur ne le supporte pas, remplacer par une implémentation alternative (ex: timestamp + random).
