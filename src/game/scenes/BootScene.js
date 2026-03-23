import Phaser from 'phaser';
import { LeaderboardManager } from '../../systems/LeaderboardManager.js';

export class BootScene extends Phaser.Scene {
    constructor() {
        super('Boot');
    }

    create() {
        this.game.leaderboard = new LeaderboardManager();
        this.scene.start('Preloader');
    }
}
