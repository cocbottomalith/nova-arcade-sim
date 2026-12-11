// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 420,
  playerSpeed: 6.2,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Hyper Arc', orbs: 12, orbSpeed: 3.0, spawnRate: 1.1 },
  { id: 2, name: 'Pulse Wave', orbs: 16, orbSpeed: 3.6, spawnRate: 1.35 },
  { id: 3, name: 'Zenith Orbit', orbs: 20, orbSpeed: 4.3, spawnRate: 1.6 },
  { id: 4, name: 'Apex Drift', orbs: 24, orbSpeed: 4.6, spawnRate: 1.75 },
  { id: 5, name: 'Nova Surge', orbs: 28, orbSpeed: 5.0, spawnRate: 1.9 },
];
// added higher intensity orbit preset
