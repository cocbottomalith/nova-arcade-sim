// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 485,
  playerSpeed: 6.7,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Hyper Arc', orbs: 13, orbSpeed: 3.4, spawnRate: 1.25 },
  { id: 2, name: 'Pulse Wave', orbs: 17, orbSpeed: 4.0, spawnRate: 1.5 },
  { id: 3, name: 'Zenith Orbit', orbs: 21, orbSpeed: 4.7, spawnRate: 1.75 },
  { id: 4, name: 'Apex Drift', orbs: 25, orbSpeed: 5.1, spawnRate: 1.95 },
  { id: 5, name: 'Nova Surge', orbs: 30, orbSpeed: 5.5, spawnRate: 2.15 },
  { id: 6, name: 'Arcade Apex', orbs: 33, orbSpeed: 5.9, spawnRate: 2.35 },
  { id: 7, name: 'Surge Gate', orbs: 36, orbSpeed: 6.2, spawnRate: 2.5 },
];
