// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 475,
  playerSpeed: 6.5,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Hyper Arc', orbs: 12, orbSpeed: 3.3, spawnRate: 1.2 },
  { id: 2, name: 'Pulse Wave', orbs: 16, orbSpeed: 3.9, spawnRate: 1.45 },
  { id: 3, name: 'Zenith Orbit', orbs: 20, orbSpeed: 4.6, spawnRate: 1.7 },
  { id: 4, name: 'Apex Drift', orbs: 24, orbSpeed: 5.0, spawnRate: 1.9 },
  { id: 5, name: 'Nova Surge', orbs: 29, orbSpeed: 5.4, spawnRate: 2.1 },
  { id: 6, name: 'Arcade Apex', orbs: 32, orbSpeed: 5.8, spawnRate: 2.3 },
];
