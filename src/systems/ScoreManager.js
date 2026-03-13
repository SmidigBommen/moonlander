import { SCORE } from '../game/Constants.js';

export class ScoreManager {
    constructor() {
        this.totalScore = 0;
    }

    calculateLandingScore(padMultiplier, fuelRemaining) {
        const base = SCORE.BASE_LANDING * padMultiplier;
        const fuelBonus = Math.floor(fuelRemaining * SCORE.FUEL_BONUS_MULTIPLIER);
        const score = base + fuelBonus;
        this.totalScore += score;
        return { base, fuelBonus, total: score };
    }

    getTotal() {
        return this.totalScore;
    }

    reset() {
        this.totalScore = 0;
    }
}
