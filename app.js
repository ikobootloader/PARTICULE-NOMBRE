/**
 * Particule-nombre - Orchestrateur principal
 * Version modulaire professionnelle
 *
 * Architecture :
 * - config.js : Données statiques et constantes
 * - utils.js : Fonctions utilitaires
 * - particle.js : Gestion des particules
 * - physics.js : Moteur physique
 * - bonds.js : Gestion des liaisons
 * - molecules.js : Détection des molécules
 * - renderer.js : Rendu canvas
 * - ui.js : Interface utilisateur
 *
 * @author Expert JavaScript
 * @version 0.4.0 - Architecture modulaire
 */

// ============================================================================
// IMPORTS DES MODULES
// ============================================================================

import { catalogue, UI, PHYSICS } from './modules/config.js';
import { rnd, choice, resizeCanvas } from './modules/utils.js';
import { makeParticle, makeFragment } from './modules/particle.js';
import {
  updateParticlePhysics,
  calculateInteractions,
  applyFriction,
  checkFragmentation
} from './modules/physics.js';
import { addBonds, updateBonds, removeBondsForParticle } from './modules/bonds.js';
import { countMolecules } from './modules/molecules.js';
import { draw } from './modules/renderer.js';
import { setupEventListeners, updateStats, showToast } from './modules/ui.js';

// ============================================================================
// ÉTAT GLOBAL DE L'APPLICATION
// ============================================================================

/**
 * État principal regroupant toutes les données de simulation
 */
const state = {
  particles: [],            // Tableau de particules actives
  bonds: [],                // Tableau de liaisons actives
  globalEnergy: UI.INITIAL_ENERGY,  // Énergie globale du système
  lastFragmentation: 0,     // Timestamp de dernière fragmentation
  isRunning: true           // État de la boucle d'animation
};

// ============================================================================
// ÉLÉMENTS DOM
// ============================================================================

const canvas = document.getElementById('world');
const ctx = canvas.getContext('2d');

const elements = {
  canvas,
  energyInput: document.getElementById('energy'),
  energyValue: document.getElementById('energyValue'),
  energyFill: document.getElementById('energyFill'),
  particleCount: document.getElementById('particleCount'),
  bondCount: document.getElementById('bondCount'),
  moleculeCount: document.getElementById('moleculeCount'),
  toast: document.getElementById('toast'),
  addButton: document.getElementById('addParticle'),
  pulseButton: document.getElementById('pulse'),
  resetButton: document.getElementById('reset')
};

// ============================================================================
// FONCTIONS DE GESTION DE L'ÉTAT
// ============================================================================

/**
 * Réinitialise la simulation avec de nouvelles particules
 */
function reset() {
  state.particles = [];
  state.bonds = [];
  state.lastFragmentation = 0;

  // Créer les particules initiales
  for (let i = 0; i < UI.INITIAL_PARTICLES; i++) {
    state.particles.push(makeParticle(choice(catalogue), null, null, canvas));
  }

  showToast(
    elements.toast,
    'Naissance du bain numérique : les particules cherchent leurs compatibilités.'
  );
}

/**
 * Ajoute une nouvelle particule aléatoire
 */
function addParticle() {
  state.particles.push(makeParticle(choice(catalogue), null, null, canvas));
}

/**
 * Ajoute une particule à une position spécifique
 * @param {number} x - Position X
 * @param {number} y - Position Y
 */
function addParticleAt(x, y) {
  state.particles.push(makeParticle(choice(catalogue), x, y, canvas));
}

/**
 * Crée une impulsion énergétique radiale
 * Perturbe toutes les particules depuis le centre
 */
function pulse() {
  const centerX = canvas.clientWidth / 2;
  const centerY = canvas.clientHeight / 2;

  state.particles.forEach(p => {
    const angle = Math.atan2(p.y - centerY, p.x - centerX);
    p.vx += Math.cos(angle) * rnd(1, 3);
    p.vy += Math.sin(angle) * rnd(1, 3);
    p.structure -= rnd(4, 12);
  });

  showToast(
    elements.toast,
    'Impulsion énergétique : les molécules peuvent se recomposer ou se briser.'
  );
}

/**
 * Change l'énergie globale du système
 * @param {number} energy - Nouvelle énergie (0-100)
 */
function setEnergy(energy) {
  state.globalEnergy = energy;
}

// ============================================================================
// BOUCLE PRINCIPALE
// ============================================================================

/**
 * Met à jour la physique de la simulation
 * Appelée à chaque frame
 */
function updatePhysics() {
  // 1. Mise à jour des mouvements et propriétés physiques
  updateParticlePhysics(state.particles, state.globalEnergy, canvas);

  // 2. Calcul des interactions et nouvelles liaisons potentielles
  const newBonds = calculateInteractions(state.particles, state.globalEnergy);

  // 3. Ajout des nouvelles liaisons (si pas déjà existantes)
  const addedBonds = addBonds(state.bonds, newBonds);

  // 4. Notifications pour nouvelles molécules
  addedBonds.forEach(bond => {
    const a = state.particles.find(p => p.id === bond.a);
    const b = state.particles.find(p => p.id === bond.b);
    if (a && b) {
      showToast(
        elements.toast,
        `Molécule formée : ${a.value} — ${b.value}. ${bond.label}`
      );
    }
  });

  // 5. Mise à jour et filtrage des liaisons
  state.bonds = updateBonds(state.bonds, state.particles, state.globalEnergy);

  // 6. Application de la friction
  applyFriction(state.particles);

  // 7. Vérification de fragmentation
  const fragmentation = checkFragmentation(
    state.particles,
    state.globalEnergy,
    state.lastFragmentation,
    canvas
  );

  if (fragmentation) {
    // Supprimer la particule instable
    state.particles = state.particles.filter(p => p.id !== fragmentation.particle.id);

    // Supprimer ses liaisons
    state.bonds = removeBondsForParticle(state.bonds, fragmentation.particle.id);

    // Créer les fragments
    fragmentation.chars.forEach((ch, index) => {
      const fragment = makeFragment(
        ch,
        fragmentation.particle.x,
        fragmentation.particle.y,
        index,
        canvas
      );
      state.particles.push(fragment);
    });

    // Mettre à jour le timestamp
    state.lastFragmentation = fragmentation.timestamp;

    // Notification
    showToast(
      elements.toast,
      `${fragmentation.particle.value} perd sa structure et se fragmente en chiffres/signes.`
    );
  }
}

/**
 * Boucle d'animation principale (60 FPS)
 */
function loop() {
  if (!state.isRunning) return;

  // Mise à jour de la physique
  updatePhysics();

  // Rendu graphique
  draw(canvas, ctx, state.particles, state.bonds);

  // Mise à jour des statistiques
  const moleculeCount = countMolecules(state.particles, state.bonds);
  updateStats(
    {
      particleCount: elements.particleCount,
      bondCount: elements.bondCount,
      moleculeCount: elements.moleculeCount
    },
    state.particles.length,
    state.bonds.length,
    moleculeCount
  );

  // Frame suivante
  requestAnimationFrame(loop);
}

// ============================================================================
// INITIALISATION
// ============================================================================

/**
 * Configure les callbacks pour l'interface utilisateur
 */
const callbacks = {
  onEnergyChange: setEnergy,
  onAddParticle: addParticle,
  onPulse: pulse,
  onReset: reset,
  onCanvasClick: addParticleAt,
  onResize: () => resizeCanvas(canvas, ctx)
};

/**
 * Point d'entrée de l'application
 */
function init() {
  // Configuration du canvas
  resizeCanvas(canvas, ctx);

  // Configuration des événements
  setupEventListeners(elements, callbacks);

  // État initial
  reset();

  // Démarrage de la boucle
  loop();

  console.log('🎨 Particule-nombre initialisé');
  console.log(`📦 ${state.particles.length} particules créées`);
  console.log('⚡ Architecture modulaire active');
}

// Démarrage automatique
init();
