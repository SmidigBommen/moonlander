// Level difficulty configuration
const LEVEL_CONFIGS = [
    // Level 1-3: Easy
    { gravity: 30, fuel: 1000, padWidths: [60, 50], padMultipliers: [2, 3], roughness: 0.25, padCount: 2 },
    { gravity: 30, fuel: 950,  padWidths: [55, 45], padMultipliers: [2, 3], roughness: 0.28, padCount: 2 },
    { gravity: 32, fuel: 900,  padWidths: [50, 40], padMultipliers: [2, 4], roughness: 0.30, padCount: 2 },

    // Level 4-6: Medium
    { gravity: 39, fuel: 850,  padWidths: [50, 35], padMultipliers: [2, 4], roughness: 0.40, padCount: 2 },
    { gravity: 42, fuel: 800,  padWidths: [40, 30], padMultipliers: [3, 5], roughness: 0.45, padCount: 2 },
    { gravity: 45, fuel: 750,  padWidths: [35, 25], padMultipliers: [3, 5], roughness: 0.50, padCount: 2 },

    // Level 7-9: Hard
    { gravity: 48, fuel: 650,  padWidths: [40, 20], padMultipliers: [3, 5], roughness: 0.55, padCount: 2 },
    { gravity: 51, fuel: 600,  padWidths: [30, 18], padMultipliers: [4, 6], roughness: 0.60, padCount: 2 },
    { gravity: 54, fuel: 550,  padWidths: [25, 15], padMultipliers: [4, 7], roughness: 0.65, padCount: 2 },

    // Level 10+: Max difficulty
    { gravity: 55, fuel: 500,  padWidths: [22, 14], padMultipliers: [5, 8], roughness: 0.68, padCount: 2 },
];

export class LevelManager {
    constructor() {
        this.currentLevel = 1;
    }

    getConfig(level = this.currentLevel) {
        const idx = Math.min(level - 1, LEVEL_CONFIGS.length - 1);
        const config = { ...LEVEL_CONFIGS[idx] };
        config.seed = Date.now() + level * 9999;
        return config;
    }

    nextLevel() {
        this.currentLevel++;
        return this.getConfig();
    }

    reset() {
        this.currentLevel = 1;
    }
}
