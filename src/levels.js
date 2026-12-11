// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 450,
  playerSpeed: 6.5,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Hyper Arc', orbs: 12, orbSpeed: 3.2, spawnRate: 1.2 },
  { id: 2, name: 'Pulse Wave', orbs: 16, orbSpeed: 3.8, spawnRate: 1.45 },
  { id: 3, name: 'Zenith Orbit', orbs: 20, orbSpeed: 4.5, spawnRate: 1.7 },
  { id: 4, name: 'Apex Drift', orbs: 24, orbSpeed: 4.8, spawnRate: 1.85 },
  { id: 5, name: 'Nova Surge', orbs: 28, orbSpeed: 5.2, spawnRate: 2.0 },
];
