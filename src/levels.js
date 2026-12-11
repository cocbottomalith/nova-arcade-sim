// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 465,
  playerSpeed: 6.2,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Hyper Arc', orbs: 12, orbSpeed: 3.2, spawnRate: 1.15 },
  { id: 2, name: 'Pulse Wave', orbs: 16, orbSpeed: 3.8, spawnRate: 1.4 },
  { id: 3, name: 'Zenith Orbit', orbs: 20, orbSpeed: 4.5, spawnRate: 1.65 },
  { id: 4, name: 'Apex Drift', orbs: 24, orbSpeed: 4.9, spawnRate: 1.85 },
  { id: 5, name: 'Nova Surge', orbs: 29, orbSpeed: 5.3, spawnRate: 2.05 },
];
