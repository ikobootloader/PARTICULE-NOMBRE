/**
 * Module de rendu graphique
 * Gestion de l'affichage canvas
 */

import { colors } from './config.js';

/**
 * Dessine le fond animé avec points défilants
 * @param {CanvasRenderingContext2D} ctx - Contexte 2D
 * @param {number} w - Largeur
 * @param {number} h - Hauteur
 */
export function drawBackground(ctx, w, h) {
  ctx.fillStyle = 'rgba(255,255,255,.035)';
  for (let i = 0; i < 70; i++) {
    const x = (i * 131.7 + performance.now() * 0.006) % w;
    const y = (i * 71.3) % h;
    ctx.beginPath();
    ctx.arc(x, y, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * Dessine toutes les liaisons entre particules
 * @param {CanvasRenderingContext2D} ctx - Contexte 2D
 * @param {Array} bonds - Tableau de liaisons
 * @param {Array} particles - Tableau de particules
 */
export function drawBonds(ctx, bonds, particles) {
  bonds.forEach(bond => {
    const a = particles.find(p => p.id === bond.a);
    const b = particles.find(p => p.id === bond.b);

    if (!a || !b) return;

    // Épaisseur et opacité proportionnelles à la force
    ctx.lineWidth = 1 + bond.strength * 4;
    ctx.strokeStyle = `rgba(255,255,255,${0.12 + bond.strength * 0.5})`;

    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  });
}

/**
 * Dessine une particule avec halo, contour et valeur
 * @param {CanvasRenderingContext2D} ctx - Contexte 2D
 * @param {Object} particle - Particule à dessiner
 */
export function drawParticle(ctx, particle) {
  const color = colors[particle.family] || colors.fragment;
  const heat = particle.energy / 100;
  const pulse = Math.sin(performance.now() * 0.004 + particle.x) * 2;

  // Halo lumineux externe
  ctx.shadowColor = color;
  ctx.shadowBlur = 18 + heat * 18;
  ctx.fillStyle = color + '22'; // Opacité 22 en hexa
  ctx.beginPath();
  ctx.arc(particle.x, particle.y, particle.radius + pulse, 0, Math.PI * 2);
  ctx.fill();

  // Corps de la particule
  ctx.shadowBlur = 0;
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.fillStyle = 'rgba(8,9,20,.82)';
  ctx.beginPath();
  ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Valeur mathématique centrée
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const fontSize = Math.max(15, 24 - String(particle.value).length * 2);
  ctx.font = `700 ${fontSize}px ui-sans-serif, system-ui`;
  ctx.fillText(particle.value, particle.x, particle.y - 1);

  // Structure affichée en dessous
  ctx.fillStyle = 'rgba(255,255,255,.55)';
  ctx.font = '10px ui-sans-serif, system-ui';
  ctx.fillText(
    Math.round(particle.structure),
    particle.x,
    particle.y + particle.radius + 12
  );
}

/**
 * Dessine toutes les particules
 * @param {CanvasRenderingContext2D} ctx - Contexte 2D
 * @param {Array} particles - Tableau de particules
 */
export function drawParticles(ctx, particles) {
  particles.forEach(p => drawParticle(ctx, p));
}

/**
 * Fonction de rendu principale
 * Dessine l'intégralité de la scène
 * @param {HTMLCanvasElement} canvas - Canvas
 * @param {CanvasRenderingContext2D} ctx - Contexte 2D
 * @param {Array} particles - Tableau de particules
 * @param {Array} bonds - Tableau de liaisons
 */
export function draw(canvas, ctx, particles, bonds) {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;

  // Clear
  ctx.clearRect(0, 0, w, h);

  // Fond animé
  drawBackground(ctx, w, h);

  // Liaisons
  drawBonds(ctx, bonds, particles);

  // Particules
  drawParticles(ctx, particles);
}
