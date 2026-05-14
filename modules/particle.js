/**
 * Module de gestion des particules
 * Création et manipulation des particules numériques
 */

import { rnd } from './utils.js';

/**
 * Crée une nouvelle particule à partir d'un modèle du catalogue
 * @param {Object} seed - Modèle de particule (value, family, structure, mass)
 * @param {number|null} x - Position X (aléatoire si non fournie)
 * @param {number|null} y - Position Y (aléatoire si non fournie)
 * @param {HTMLCanvasElement} canvas - Canvas pour limites
 * @returns {Object} Nouvelle particule avec toutes ses propriétés
 */
export function makeParticle(seed, x, y, canvas) {
  return {
    id: crypto.randomUUID(),
    value: seed.value,
    family: seed.family,
    baseStructure: seed.structure,
    structure: seed.structure,
    mass: seed.mass,
    energy: rnd(30, 75),
    x: x ?? rnd(60, canvas.clientWidth - 60),
    y: y ?? rnd(60, canvas.clientHeight - 60),
    vx: rnd(-1.2, 1.2),
    vy: rnd(-1.2, 1.2),
    radius: 18 + String(seed.value).length * 3 + seed.mass * 3,
    formedAt: performance.now()
  };
}

/**
 * Crée un fragment de particule (issu d'une fragmentation)
 * @param {string} char - Caractère du fragment
 * @param {number} x - Position X
 * @param {number} y - Position Y
 * @param {number} angle - Angle d'éjection
 * @param {HTMLCanvasElement} canvas - Canvas pour limites
 * @returns {Object} Particule fragment
 */
export function makeFragment(char, x, y, angle, canvas) {
  const seed = { value: char, family: 'fragment', structure: 28, mass: 0.65 };
  const fragment = makeParticle(seed, x + rnd(-22, 22), y + rnd(-22, 22), canvas);

  // Vélocité radiale d'éjection
  fragment.vx = Math.cos(angle) * rnd(1.5, 3.2);
  fragment.vy = Math.sin(angle) * rnd(1.5, 3.2);

  return fragment;
}
