

## 1. Concept

Créer une simulation visuelle où des **particules-nombres** interagissent selon leur énergie, leur nature mathématique et leurs compatibilités pour former des **molécules numériques**.

## 2. Objectif

Transformer l’idée en petite application à la fois :

* ludique ;
* esthétique ;
* mathématique ;
* expérimentale ;
* compréhensible sans bagage scientifique lourd.

## 3. Mécaniques principales

### Particules

Chaque particule possède :

* une valeur : `2`, `π`, `τ`, `√2`, `φ`, `1/3`, etc.
* une famille : entier, constante, fraction, suite, irrationnel ;
* une énergie ;
* une stabilité ;
* une position ;
* une vitesse ;
* des liaisons éventuelles.

### Compatibilités

Les particules peuvent se lier si elles ont une relation connue :

* `τ = 2π`
* `φ` lié à Fibonacci
* `√2` lié à `2`
* nombres parfaits : `6`, `28`, `496`
* nombres premiers entre eux
* puissances : `2`, `4`, `8`, `16`
* fractions équivalentes ou complémentaires

### Énergie

L’énergie influence :

* la vitesse ;
* la stabilité ;
* la probabilité de liaison ;
* la probabilité de rupture ;
* la fragmentation en chiffres.

Exemple :

* énergie basse → particules figées, peu réactives ;
* énergie moyenne → formation de molécules stables ;
* énergie haute → agitation, collisions, fragmentation.

## 4. Modes de jeu possibles

### Mode Bac à sable

L’utilisateur ajoute des particules et observe les interactions.

### Mode Objectif

Former une molécule donnée :

* `τ`
* suite de Fibonacci ;
* famille des puissances de 2 ;
* molécule parfaite : `6-28-496`.

### Mode Découverte

L’application explique pourquoi deux particules se lient.

Exemple :

> π et τ se lient fortement car τ = 2π.

## 5. Interface

Éléments à prévoir :

* zone de simulation ;
* curseur d’énergie globale ;
* bouton “Ajouter une particule” ;
* bouton “Réinitialiser” ;
* panneau d’informations ;
* liste des molécules formées ;
* explication des liaisons ;
* score de stabilité.

## 6. Améliorations visuelles

* particules colorées selon leur famille ;
* halo selon l’énergie ;
* lignes entre particules liées ;
* molécules qui tournent légèrement ;
* fragmentation avec effet d’éclatement ;
* fond sombre type laboratoire numérique ;
* animations douces.

## 7. Architecture technique

```txt
particule-nombre/
├── index.html
├── style.css
├── app.js
├── data/
│   └── rules.js
└── README.md
```

À terme, séparer :

* moteur physique ;
* règles mathématiques ;
* interface ;
* données ;
* rendu graphique.

## 8. Modèle de données

```js
Particle {
  id,
  value,
  label,
  family,
  energy,
  stability,
  x,
  y,
  vx,
  vy,
  bonds
}
```

```js
Bond {
  id,
  particleA,
  particleB,
  strength,
  reason,
  stability
}
```

```js
Molecule {
  id,
  particles,
  bonds,
  name,
  stability,
  discovered
}
```

## 9. Règles mathématiques à intégrer

Priorité 1 :

* `π / τ`
* `φ / Fibonacci`
* `√2 / 2`
* puissances de 2
* nombres premiers
* nombres parfaits

Priorité 2 :

* nombres triangulaires ;
* carrés parfaits ;
* racines ;
* fractions ;
* constantes liées : `e`, `ln`, `i`.

Priorité 3 :

* équations célèbres ;
* identités remarquables ;
* suites numériques ;
* graphes de compatibilité.

## 10. Étapes de développement

### Version 0.1

Simulation simple avec particules mobiles et énergie.

### Version 0.2

Ajout des compatibilités et liaisons.

### Version 0.3

Molécules reconnues et nommées.

### Version 0.4

Fragmentation selon l’énergie.

### Version 0.5

Interface explicative.

### Version 1.0

Mini-jeu complet avec objectifs, score et progression.

## 11. Direction intéressante

Le projet peut devenir plus fort si tu assumes son identité :

> une chimie imaginaire des nombres, mais fondée sur de vraies relations mathématiques.

C’est cette tension entre poésie et rigueur qui peut rendre l’idée vraiment originale.
