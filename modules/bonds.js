/**
 * Module de gestion des liaisons
 * Formation, maintenance et rupture des liaisons entre particules
 */

import { PHYSICS } from './config.js';

/**
 * Recherche une liaison existante entre deux particules
 * @param {Array} bonds - Tableau de liaisons
 * @param {Object} a - Première particule
 * @param {Object} b - Seconde particule
 * @returns {Object|undefined} Liaison trouvée ou undefined
 */
export function findBond(bonds, a, b) {
  return bonds.find(bond =>
    (bond.a === a.id && bond.b === b.id) ||
    (bond.a === b.id && bond.b === a.id)
  );
}

/**
 * Ajoute des liaisons en évitant les doublons
 * @param {Array} bonds - Tableau de liaisons existantes (modifié)
 * @param {Array} newBonds - Nouvelles liaisons candidates
 * @returns {Array} Liaisons effectivement ajoutées
 */
export function addBonds(bonds, newBonds) {
  const added = [];

  newBonds.forEach(newBond => {
    // Vérifier qu'elle n'existe pas déjà
    const exists = bonds.find(b =>
      (b.a === newBond.a && b.b === newBond.b) ||
      (b.a === newBond.b && b.b === newBond.a)
    );

    if (!exists) {
      bonds.push(newBond);
      added.push(newBond);
    }
  });

  return added;
}

/**
 * Filtre et met à jour les liaisons
 * Supprime les liaisons trop faibles ou trop distantes
 * @param {Array} bonds - Tableau de liaisons (modifié)
 * @param {Array} particles - Tableau de particules
 * @param {number} globalEnergy - Énergie globale
 * @returns {Array} Liaisons maintenues
 */
export function updateBonds(bonds, particles, globalEnergy) {
  return bonds.filter(bond => {
    const a = particles.find(p => p.id === bond.a);
    const b = particles.find(p => p.id === bond.b);

    // Supprimer si particule manquante
    if (!a || !b) return false;

    const dist = Math.hypot(b.x - a.x, b.y - a.y);

    // Dégradation naturelle de la force
    bond.strength *= 0.999;

    // Dégradation selon écart à l'énergie idéale
    bond.strength -= Math.abs(globalEnergy - PHYSICS.IDEAL_ENERGY) * 0.00008;

    // Maintenir si distance et force suffisantes
    return dist < PHYSICS.MAX_BOND_DISTANCE &&
           bond.strength > PHYSICS.MIN_BOND_STRENGTH;
  });
}

/**
 * Supprime toutes les liaisons impliquant une particule
 * @param {Array} bonds - Tableau de liaisons (modifié)
 * @param {string} particleId - ID de la particule
 * @returns {Array} Liaisons restantes
 */
export function removeBondsForParticle(bonds, particleId) {
  return bonds.filter(b => b.a !== particleId && b.b !== particleId);
}
