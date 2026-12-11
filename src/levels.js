// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 440,
  playerSpeed: 6.4,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Hyper Arc', orbs: 12, orbSpeed: 3.1, spawnRate: 1.15 },
  { id: 2, name: 'Pulse Wave', orbs: 16, orbSpeed: 3.7, spawnRate: 1.4 },
  { id: 3, name: 'Zenith Orbit', orbs: 20, orbSpeed: 4.4, spawnRate: 1.65 },
  { id: 4, name: 'Apex Drift', orbs: 24, orbSpeed: 4.7, spawnRate: 1.8 },
  { id: 5, name: 'Nova Surge', orbs: 28, orbSpeed: 5.1, spawnRate: 1.95 },
];
