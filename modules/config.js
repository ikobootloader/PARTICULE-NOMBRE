/**
 * Module de configuration
 * Contient toutes les données statiques et constantes du système
 */

/**
 * Catalogue des particules disponibles
 * Chaque particule a une valeur mathématique, une famille et des propriétés physiques
 */
export const catalogue = [
  { value: 'π', family: 'constante', structure: 92, mass: 1.4 },
  { value: 'τ', family: 'constante', structure: 94, mass: 1.5 },
  { value: 'φ', family: 'constante', structure: 90, mass: 1.3 },
  { value: 'e', family: 'constante', structure: 88, mass: 1.2 },
  { value: '√2', family: 'irrationnel', structure: 78, mass: 1.4 },
  { value: '1', family: 'fibonacci', structure: 68, mass: .9 },
  { value: '2', family: 'fibonacci', structure: 70, mass: 1 },
  { value: '3', family: 'fibonacci', structure: 70, mass: 1 },
  { value: '5', family: 'fibonacci', structure: 73, mass: 1.1 },
  { value: '8', family: 'fibonacci', structure: 73, mass: 1.1 },
  { value: '6', family: 'parfait', structure: 84, mass: 1.2 },
  { value: '28', family: 'parfait', structure: 86, mass: 1.6 },
  { value: '496', family: 'parfait', structure: 89, mass: 2.1 },
  { value: '0', family: 'neutre', structure: 55, mass: .8 },
  { value: '∞', family: 'limite', structure: 98, mass: 2.4 }
];

/**
 * Palette de couleurs par famille de particules
 * Utilisée pour le rendu visuel et l'identification
 */
export const colors = {
  constante: '#ffd37a',    // Jaune doré - constantes mathématiques
  irrationnel: '#b296ff',  // Violet - nombres irrationnels
  fibonacci: '#8cf0c4',    // Vert émeraude - suite de Fibonacci
  parfait: '#85b7ff',      // Bleu ciel - nombres parfaits
  neutre: '#e4e6ff',       // Blanc cassé - éléments neutres
  limite: '#ff8fa6',       // Rose - symboles de limite
  fragment: '#c8cadb',     // Gris - fragments issus de fragmentation
  molecule: '#ffffff'      // Blanc - molécules formées
};

/**
 * Constantes physiques du système
 */
export const PHYSICS = {
  IDEAL_ENERGY: 52,           // Énergie idéale pour stabilité maximale
  MAX_VELOCITY: 3.2,          // Vitesse maximale d'une particule
  FRICTION: 0.995,            // Coefficient de friction
  BOND_THRESHOLD: 0.55,       // Seuil de formation de liaison (compatibilité × stabilité)
  BOND_DISTANCE: 34,          // Distance supplémentaire pour former une liaison
  ATTRACTION_DISTANCE: 190,   // Distance d'attraction entre particules
  MAX_BOND_DISTANCE: 230,     // Distance maximale pour maintenir une liaison
  MIN_BOND_STRENGTH: 0.22,    // Force minimale pour maintenir une liaison
  FRAGMENTATION_COOLDOWN: 1500, // Temps minimum entre fragmentations (ms)
  MAX_PARTICLES: 48,          // Limite de particules pour performances
  FRAGMENTATION_ENERGY_HIGH: 86,  // Seuil haut de fragmentation
  FRAGMENTATION_ENERGY_LOW: 13,   // Seuil bas de fragmentation
  FRAGMENTATION_STRUCTURE: 42     // Structure minimale pour fragmentation
};

/**
 * Constantes d'interface utilisateur
 */
export const UI = {
  TOAST_DURATION: 3300,       // Durée d'affichage des notifications (ms)
  INITIAL_PARTICLES: 18,      // Nombre de particules au démarrage
  INITIAL_ENERGY: 52          // Énergie initiale
};
