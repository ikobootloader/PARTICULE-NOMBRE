/**
 * Module utilitaire
 * Fonctions génériques réutilisables
 */

/**
 * Génère un nombre aléatoire dans un intervalle
 * @param {number} min - Valeur minimale (incluse)
 * @param {number} max - Valeur maximale (exclue)
 * @returns {number} Nombre aléatoire entre min et max
 */
export function rnd(min, max) {
  return min + Math.random() * (max - min);
}

/**
 * Sélectionne un élément aléatoire dans un tableau
 * @param {Array} arr - Tableau source
 * @returns {*} Élément aléatoire du tableau
 */
export function choice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Redimensionne le canvas selon la taille du conteneur
 * Gère le Device Pixel Ratio pour les écrans Retina
 * @param {HTMLCanvasElement} canvas - Élément canvas
 * @param {CanvasRenderingContext2D} ctx - Contexte 2D
 */
export function resizeCanvas(canvas, ctx) {
  const wrap = canvas.parentElement.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.floor(wrap.width * dpr);
  canvas.height = Math.floor(wrap.height * dpr);
  canvas.style.width = `${wrap.width}px`;
  canvas.style.height = `${wrap.height}px`;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
