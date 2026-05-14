/**
 * Module de détection des molécules
 * Utilise l'algorithme Union-Find pour détecter les composantes connexes
 */

/**
 * Compte le nombre de molécules (groupes de particules liées)
 * Algorithme Union-Find avec compression de chemin
 * Complexité : O(n × α(n)) ≈ O(n) où α est la fonction inverse d'Ackermann
 * @param {Array} particles - Tableau de particules
 * @param {Array} bonds - Tableau de liaisons
 * @returns {number} Nombre de molécules (groupes > 1 particule)
 */
export function countMolecules(particles, bonds) {
  // Initialisation : chaque particule est son propre parent
  const parent = new Map(particles.map(p => [p.id, p.id]));

  /**
   * Trouve la racine d'un nœud avec compression de chemin
   * @param {string} id - ID de la particule
   * @returns {string} ID de la racine
   */
  const find = id => {
    if (parent.get(id) === id) {
      return id;
    }
    // Compression de chemin : rattacher directement à la racine
    const root = find(parent.get(id));
    parent.set(id, root);
    return root;
  };

  /**
   * Union de deux ensembles
   * @param {string} a - ID première particule
   * @param {string} b - ID seconde particule
   */
  const union = (a, b) => {
    parent.set(find(a), find(b));
  };

  // Union de toutes les liaisons
  bonds.forEach(b => union(b.a, b.b));

  // Comptage des tailles de groupes
  const groups = new Map();
  particles.forEach(p => {
    const root = find(p.id);
    groups.set(root, (groups.get(root) || 0) + 1);
  });

  // Une molécule = groupe de 2 particules ou plus
  return [...groups.values()].filter(size => size > 1).length;
}

/**
 * Retourne la liste détaillée des molécules
 * @param {Array} particles - Tableau de particules
 * @param {Array} bonds - Tableau de liaisons
 * @returns {Array} Tableau d'objets {id: string, particles: Array, size: number}
 */
export function getMolecules(particles, bonds) {
  const parent = new Map(particles.map(p => [p.id, p.id]));

  const find = id => {
    if (parent.get(id) === id) return id;
    const root = find(parent.get(id));
    parent.set(id, root);
    return root;
  };

  const union = (a, b) => parent.set(find(a), find(b));

  bonds.forEach(b => union(b.a, b.b));

  // Grouper les particules par molécule
  const moleculeMap = new Map();
  particles.forEach(p => {
    const root = find(p.id);
    if (!moleculeMap.has(root)) {
      moleculeMap.set(root, []);
    }
    moleculeMap.get(root).push(p);
  });

  // Filtrer et formater les molécules (> 1 particule)
  return [...moleculeMap.values()]
    .filter(group => group.length > 1)
    .map(group => ({
      id: group[0].id, // ID de la première particule comme ID de molécule
      particles: group,
      size: group.length
    }));
}
