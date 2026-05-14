/**
 * Module interface utilisateur
 * Gestion des interactions et statistiques
 */

import { UI } from './config.js';

/**
 * Affiche une notification toast
 * @param {HTMLElement} toastElement - Élément DOM du toast
 * @param {string} message - Message à afficher
 */
export function showToast(toastElement, message) {
  toastElement.textContent = message;
  toastElement.classList.add('show');

  // Clear timeout précédent si existe
  clearTimeout(showToast.timer);

  // Masquer après durée configurée
  showToast.timer = setTimeout(() => {
    toastElement.classList.remove('show');
  }, UI.TOAST_DURATION);
}

/**
 * Met à jour les statistiques affichées
 * @param {Object} elements - Éléments DOM {particleCount, bondCount, moleculeCount}
 * @param {number} particleCount - Nombre de particules
 * @param {number} bondCount - Nombre de liaisons
 * @param {number} moleculeCount - Nombre de molécules
 */
export function updateStats(elements, particleCount, bondCount, moleculeCount) {
  elements.particleCount.textContent = particleCount;
  elements.bondCount.textContent = bondCount;
  elements.moleculeCount.textContent = moleculeCount;
}

/**
 * Met à jour l'affichage de la jauge d'énergie
 * @param {Object} elements - Éléments DOM {energyValue, energyFill}
 * @param {number} energy - Valeur d'énergie (0-100)
 */
export function updateEnergyDisplay(elements, energy) {
  elements.energyValue.textContent = energy;
  elements.energyFill.style.width = `${energy}%`;
}

/**
 * Configure tous les gestionnaires d'événements
 * @param {Object} elements - Éléments DOM
 * @param {Object} callbacks - Fonctions de rappel
 * @returns {Object} Objet avec méthode cleanup pour désinscrire les écouteurs
 */
export function setupEventListeners(elements, callbacks) {
  // Curseur d'énergie
  const energyHandler = () => {
    const energy = Number(elements.energyInput.value);
    updateEnergyDisplay(
      { energyValue: elements.energyValue, energyFill: elements.energyFill },
      energy
    );
    callbacks.onEnergyChange(energy);
  };
  elements.energyInput.addEventListener('input', energyHandler);

  // Bouton ajouter particule
  const addHandler = () => callbacks.onAddParticle();
  elements.addButton.addEventListener('click', addHandler);

  // Bouton impulsion
  const pulseHandler = () => callbacks.onPulse();
  elements.pulseButton.addEventListener('click', pulseHandler);

  // Bouton réinitialiser
  const resetHandler = () => callbacks.onReset();
  elements.resetButton.addEventListener('click', resetHandler);

  // Clic sur canvas
  const canvasClickHandler = (event) => {
    const rect = elements.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    callbacks.onCanvasClick(x, y);
  };
  elements.canvas.addEventListener('click', canvasClickHandler);

  // Redimensionnement
  const resizeHandler = () => callbacks.onResize();
  window.addEventListener('resize', resizeHandler);

  // Fonction de nettoyage
  return {
    cleanup: () => {
      elements.energyInput.removeEventListener('input', energyHandler);
      elements.addButton.removeEventListener('click', addHandler);
      elements.pulseButton.removeEventListener('click', pulseHandler);
      elements.resetButton.removeEventListener('click', resetHandler);
      elements.canvas.removeEventListener('click', canvasClickHandler);
      window.removeEventListener('resize', resizeHandler);
    }
  };
}
