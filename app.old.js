const canvas = document.getElementById('world');
const ctx = canvas.getContext('2d');
const energyInput = document.getElementById('energy');
const energyValue = document.getElementById('energyValue');
const energyFill = document.getElementById('energyFill');
const particleCount = document.getElementById('particleCount');
const bondCount = document.getElementById('bondCount');
const moleculeCount = document.getElementById('moleculeCount');
const toast = document.getElementById('toast');

let particles = [];
let bonds = [];
let globalEnergy = Number(energyInput.value);
let lastFragmentation = 0;

const catalogue = [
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

const colors = {
  constante: '#ffd37a',
  irrationnel: '#b296ff',
  fibonacci: '#8cf0c4',
  parfait: '#85b7ff',
  neutre: '#e4e6ff',
  limite: '#ff8fa6',
  fragment: '#c8cadb',
  molecule: '#ffffff'
};

function resize() {
  const wrap = canvas.parentElement.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(wrap.width * dpr);
  canvas.height = Math.floor(wrap.height * dpr);
  canvas.style.width = `${wrap.width}px`;
  canvas.style.height = `${wrap.height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function rnd(min, max) { return min + Math.random() * (max - min); }
function choice(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function makeParticle(seed = choice(catalogue), x, y) {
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

function reset() {
  particles = [];
  bonds = [];
  for (let i = 0; i < 18; i++) particles.push(makeParticle());
  showToast('Naissance du bain numérique : les particules cherchent leurs compatibilités.');
}

function compatibility(a, b) {
  const pair = [a.value, b.value].sort().join('+');
  if (pair === 'π+τ') return { score: .98, label: 'τ = 2π : résonance très forte' };
  if ((a.value === '2' && b.value === 'π') || (a.value === 'π' && b.value === '2')) return { score: .86, label: '2π approche la constante τ' };
  if ((a.value === 'φ' && b.family === 'fibonacci') || (b.value === 'φ' && a.family === 'fibonacci')) return { score: .88, label: 'φ organise la croissance de Fibonacci' };
  if (a.family === 'fibonacci' && b.family === 'fibonacci') return { score: .76, label: 'Suite de Fibonacci : affinité de famille' };
  if (a.family === 'parfait' && b.family === 'parfait') return { score: .82, label: 'Nombres parfaits : structure commune' };
  if (a.family === 'constante' && b.family === 'constante') return { score: .62, label: 'Constantes : association symbolique' };
  if (a.value === '0' || b.value === '0') return { score: .18, label: 'Le zéro neutralise presque la liaison' };
  if (a.family === 'fragment' || b.family === 'fragment') return { score: .22, label: 'Fragment instable' };
  return { score: .34 + Math.random() * .16, label: 'Compatibilité faible mais possible' };
}

function energyStability(a, b) {
  const ideal = 52;
  const spread = Math.abs(globalEnergy - ideal) / 52;
  const local = Math.abs(a.energy - b.energy) / 100;
  return Math.max(0, 1 - spread * .75 - local * .35);
}

function findBond(a, b) {
  return bonds.find(bond => (bond.a === a.id && bond.b === b.id) || (bond.a === b.id && bond.b === a.id));
}

function updatePhysics() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const speedFactor = .45 + globalEnergy / 70;

  particles.forEach(p => {
    const targetEnergy = globalEnergy + rnd(-8, 8);
    p.energy += (targetEnergy - p.energy) * .008;
    p.structure += (p.baseStructure - Math.abs(globalEnergy - 52) * .75 - p.structure) * .012;

    p.x += p.vx * speedFactor / p.mass;
    p.y += p.vy * speedFactor / p.mass;

    if (p.x < p.radius || p.x > w - p.radius) p.vx *= -1;
    if (p.y < p.radius || p.y > h - p.radius) p.vy *= -1;
    p.x = Math.max(p.radius, Math.min(w - p.radius, p.x));
    p.y = Math.max(p.radius, Math.min(h - p.radius, p.y));
  });

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i];
      const b = particles[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 1;
      const comp = compatibility(a, b);
      const stable = energyStability(a, b);
      const force = (comp.score - .42) * stable * .012;

      if (dist < 190 && force > 0) {
        a.vx += dx / dist * force / a.mass;
        a.vy += dy / dist * force / a.mass;
        b.vx -= dx / dist * force / b.mass;
        b.vy -= dy / dist * force / b.mass;
      }

      const shouldBond = dist < a.radius + b.radius + 34 && comp.score * stable > .55;
      const existing = findBond(a, b);

      if (shouldBond && !existing) {
        bonds.push({ a: a.id, b: b.id, strength: comp.score * stable, label: comp.label, born: performance.now() });
        showToast(`Molécule formée : ${a.value} — ${b.value}. ${comp.label}`);
      }
    }
  }

  bonds = bonds.filter(bond => {
    const a = particles.find(p => p.id === bond.a);
    const b = particles.find(p => p.id === bond.b);
    if (!a || !b) return false;
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    bond.strength *= .999;
    bond.strength -= Math.abs(globalEnergy - 52) * .00008;
    return dist < 230 && bond.strength > .22;
  });

  particles.forEach(p => {
    p.vx *= .995;
    p.vy *= .995;
    const max = 3.2;
    p.vx = Math.max(-max, Math.min(max, p.vx));
    p.vy = Math.max(-max, Math.min(max, p.vy));
  });

  maybeFragment();
}

function maybeFragment() {
  const now = performance.now();
  if (now - lastFragmentation < 1500 || particles.length > 48) return;
  const unstable = particles.find(p => p.family !== 'fragment' && (globalEnergy > 86 || globalEnergy < 13) && p.structure < 42 && String(p.value).length > 1);
  if (!unstable) return;
  lastFragmentation = now;
  particles = particles.filter(p => p.id !== unstable.id);
  bonds = bonds.filter(b => b.a !== unstable.id && b.b !== unstable.id);

  const chars = String(unstable.value).replace(/[√]/g, '').split('').slice(0, 5);
  chars.forEach((ch, index) => {
    particles.push(makeParticle({ value: ch, family: 'fragment', structure: 28, mass: .65 }, unstable.x + rnd(-22, 22), unstable.y + rnd(-22, 22)));
    particles[particles.length - 1].vx = Math.cos(index) * rnd(1.5, 3.2);
    particles[particles.length - 1].vy = Math.sin(index) * rnd(1.5, 3.2);
  });
  showToast(`${unstable.value} perd sa structure et se fragmente en chiffres/signes.`);
}

function draw() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(255,255,255,.035)';
  for (let i = 0; i < 70; i++) {
    const x = (i * 131.7 + performance.now() * .006) % w;
    const y = (i * 71.3) % h;
    ctx.beginPath();
    ctx.arc(x, y, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  bonds.forEach(bond => {
    const a = particles.find(p => p.id === bond.a);
    const b = particles.find(p => p.id === bond.b);
    if (!a || !b) return;
    ctx.lineWidth = 1 + bond.strength * 4;
    ctx.strokeStyle = `rgba(255,255,255,${.12 + bond.strength * .5})`;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  });

  particles.forEach(p => {
    const color = colors[p.family] || colors.fragment;
    const heat = p.energy / 100;
    const pulse = Math.sin(performance.now() * .004 + p.x) * 2;

    ctx.shadowColor = color;
    ctx.shadowBlur = 18 + heat * 18;
    ctx.fillStyle = color + '22';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius + pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.fillStyle = 'rgba(8,9,20,.82)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${Math.max(15, 24 - String(p.value).length * 2)}px ui-sans-serif, system-ui`;
    ctx.fillText(p.value, p.x, p.y - 1);

    ctx.fillStyle = 'rgba(255,255,255,.55)';
    ctx.font = '10px ui-sans-serif, system-ui';
    ctx.fillText(Math.round(p.structure), p.x, p.y + p.radius + 12);
  });
}

function countMolecules() {
  const parent = new Map(particles.map(p => [p.id, p.id]));
  const find = id => parent.get(id) === id ? id : (parent.set(id, find(parent.get(id))), parent.get(id));
  const union = (a, b) => parent.set(find(a), find(b));
  bonds.forEach(b => union(b.a, b.b));
  const groups = new Map();
  particles.forEach(p => groups.set(find(p.id), (groups.get(find(p.id)) || 0) + 1));
  return [...groups.values()].filter(size => size > 1).length;
}

function updateStats() {
  particleCount.textContent = particles.length;
  bondCount.textContent = bonds.length;
  moleculeCount.textContent = countMolecules();
}

function loop() {
  updatePhysics();
  draw();
  updateStats();
  requestAnimationFrame(loop);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 3300);
}

energyInput.addEventListener('input', () => {
  globalEnergy = Number(energyInput.value);
  energyValue.textContent = globalEnergy;
  energyFill.style.width = `${globalEnergy}%`;
});

document.getElementById('addParticle').addEventListener('click', () => particles.push(makeParticle()));

document.getElementById('pulse').addEventListener('click', () => {
  particles.forEach(p => {
    const angle = Math.atan2(p.y - canvas.clientHeight / 2, p.x - canvas.clientWidth / 2);
    p.vx += Math.cos(angle) * rnd(1, 3);
    p.vy += Math.sin(angle) * rnd(1, 3);
    p.structure -= rnd(4, 12);
  });
  showToast('Impulsion énergétique : les molécules peuvent se recomposer ou se briser.');
});

document.getElementById('reset').addEventListener('click', reset);

canvas.addEventListener('click', event => {
  const rect = canvas.getBoundingClientRect();
  particles.push(makeParticle(choice(catalogue), event.clientX - rect.left, event.clientY - rect.top));
});

window.addEventListener('resize', resize);
resize();
reset();
loop();
