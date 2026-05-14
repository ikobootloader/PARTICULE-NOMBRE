/**
 * Module moteur physique
 * Gestion des forces, compatibilités et mouvements
 */

import { PHYSICS } from './config.js';

/**
 * Calcule la compatibilité entre deux particules
 * Basé sur des relations mathématiques réelles
 * @param {Object} a - Première particule
 * @param {Object} b - Seconde particule
 * @returns {Object} {score: number, label: string} - Score de 0 à 1 et explication
 */
export function compatibility(a, b) {
  const pair = [a.value, b.value].sort().join('+');

  // Relation τ = 2π : résonance maximale
  if (pair === 'π+τ') {
    return { score: 0.98, label: 'τ = 2π : résonance très forte' };
  }

  // 2π approche τ
  if ((a.value === '2' && b.value === 'π') || (a.value === 'π' && b.value === '2')) {
    return { score: 0.86, label: '2π approche la constante τ' };
  }

  // φ organise Fibonacci
  if ((a.value === 'φ' && b.family === 'fibonacci') || (b.value === 'φ' && a.family === 'fibonacci')) {
    return { score: 0.88, label: 'φ organise la croissance de Fibonacci' };
  }

  // Suite de Fibonacci
  if (a.family === 'fibonacci' && b.family === 'fibonacci') {
    return { score: 0.76, label: 'Suite de Fibonacci : affinité de famille' };
  }

  // Nombres parfaits
  if (a.family === 'parfait' && b.family === 'parfait') {
    return { score: 0.82, label: 'Nombres parfaits : structure commune' };
  }

  // Constantes mathématiques
  if (a.family === 'constante' && b.family === 'constante') {
    return { score: 0.62, label: 'Constantes : association symbolique' };
  }

  // Zéro neutralise
  if (a.value === '0' || b.value === '0') {
    return { score: 0.18, label: 'Le zéro neutralise presque la liaison' };
  }

  // Fragments instables
  if (a.family === 'fragment' || b.family === 'fragment') {
    return { score: 0.22, label: 'Fragment instable' };
  }

  // Compatibilité faible par défaut
  return {
    score: 0.34 + Math.random() * 0.16,
    label: 'Compatibilité faible mais possible'
  };
}

/**
 * Calcule la stabilité énergétique de deux particules
 * Dépend de l'écart à l'énergie idéale (globale et locale)
 * @param {Object} a - Première particule
 * @param {Object} b - Seconde particule
 * @param {number} globalEnergy - Énergie globale du système
 * @returns {number} Facteur de stabilité de 0 à 1
 */
export function energyStability(a, b, globalEnergy) {
  // Écart à l'énergie idéale globale
  const spread = Math.abs(globalEnergy - PHYSICS.IDEAL_ENERGY) / 52;

  // Écart énergétique local entre les deux particules
  const local = Math.abs(a.energy - b.energy) / 100;

  // Stabilité maximale à l'énergie idéale avec énergies similaires
  return Math.max(0, 1 - spread * 0.75 - local * 0.35);
}

/**
 * Met à jour la physique de toutes les particules
 * Gère mouvements, forces d'attraction, rebonds
 * @param {Array} particles - Tableau de particules
 * @param {number} globalEnergy - Énergie globale du système
 * @param {HTMLCanvasElement} canvas - Canvas pour limites
 */
export function updateParticlePhysics(particles, globalEnergy, canvas) {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const speedFactor = 0.45 + globalEnergy / 70;

  particles.forEach(p => {
    // Convergence vers l'énergie cible avec variation
    const targetEnergy = globalEnergy + (Math.random() - 0.5) * 16;
    p.energy += (targetEnergy - p.energy) * 0.008;

    // Dégradation de structure selon écart à l'énergie idéale
    const structureLoss = Math.abs(globalEnergy - PHYSICS.IDEAL_ENERGY) * 0.75;
    p.structure += (p.baseStructure - structureLoss - p.structure) * 0.012;

    // Mouvement selon vélocité et masse
    p.x += p.vx * speedFactor / p.mass;
    p.y += p.vy * speedFactor / p.mass;

    // Rebonds sur les bords
    if (p.x < p.radius || p.x > w - p.radius) p.vx *= -1;
    if (p.y < p.radius || p.y > h - p.radius) p.vy *= -1;

    // Contraintes de position
    p.x = Math.max(p.radius, Math.min(w - p.radius, p.x));
    p.y = Math.max(p.radius, Math.min(h - p.radius, p.y));
  });
}

/**
 * Calcule et applique les forces d'interaction entre particules
 * @param {Array} particles - Tableau de particules
 * @param {number} globalEnergy - Énergie globale du système
 * @returns {Array} Nouvelles liaisons formées
 */
export function calculateInteractions(particles, globalEnergy) {
  const newBonds = [];

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i];
      const b = particles[j];

      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 1;

      const comp = compatibility(a, b);
      const stable = energyStability(a, b, globalEnergy);
      const force = (comp.score - 0.42) * stable * 0.012;

      // Force d'attraction à distance
      if (dist < PHYSICS.ATTRACTION_DISTANCE && force > 0) {
        a.vx += dx / dist * force / a.mass;
        a.vy += dy / dist * force / a.mass;
        b.vx -= dx / dist * force / b.mass;
        b.vy -= dy / dist * force / b.mass;
      }

      // Détection de formation de liaison
      const shouldBond = dist < a.radius + b.radius + PHYSICS.BOND_DISTANCE &&
                         comp.score * stable > PHYSICS.BOND_THRESHOLD;

      if (shouldBond) {
        newBonds.push({
          a: a.id,
          b: b.id,
          strength: comp.score * stable,
          label: comp.label,
          born: performance.now()
        });
      }
    }
  }

  return newBonds;
}

/**
 * Applique la friction et limite les vitesses
 * @param {Array} particles - Tableau de particules
 */
export function applyFriction(particles) {
  particles.forEach(p => {
    p.vx *= PHYSICS.FRICTION;
    p.vy *= PHYSICS.FRICTION;

    // Limite de vitesse
    p.vx = Math.max(-PHYSICS.MAX_VELOCITY, Math.min(PHYSICS.MAX_VELOCITY, p.vx));
    p.vy = Math.max(-PHYSICS.MAX_VELOCITY, Math.min(PHYSICS.MAX_VELOCITY, p.vy));
  });
}

/**
 * Détecte et fragmente les particules instables
 * @param {Array} particles - Tableau de particules (modifié)
 * @param {number} globalEnergy - Énergie globale
 * @param {number} lastFragmentation - Timestamp de dernière fragmentation
 * @param {HTMLCanvasElement} canvas - Canvas
 * @returns {Object|null} {particle: Object, fragments: Array} ou null
 */
export function checkFragmentation(particles, globalEnergy, lastFragmentation, canvas) {
  const now = performance.now();

  // Cooldown et limite de particules
  if (now - lastFragmentation < PHYSICS.FRAGMENTATION_COOLDOWN ||
      particles.length > PHYSICS.MAX_PARTICLES) {
    return null;
  }

  // Recherche de particule instable
  const unstable = particles.find(p =>
    p.family !== 'fragment' &&
    (globalEnergy > PHYSICS.FRAGMENTATION_ENERGY_HIGH ||
     globalEnergy < PHYSICS.FRAGMENTATION_ENERGY_LOW) &&
    p.structure < PHYSICS.FRAGMENTATION_STRUCTURE &&
    String(p.value).length > 1
  );

  if (!unstable) return null;

  // Fragmentation
  const chars = String(unstable.value)
    .replace(/[√]/g, '')
    .split('')
    .slice(0, 5);

  return { particle: unstable, chars, timestamp: now };
}
