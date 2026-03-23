import Phaser from 'phaser';
import { WORLD } from './Constants.js';
import { BootScene } from './scenes/BootScene.js';
import { PreloaderScene } from './scenes/PreloaderScene.js';
import { TitleScene } from './scenes/TitleScene.js';
import { GameScene } from './scenes/GameScene.js';
import { HUDScene } from './scenes/HUDScene.js';
import { GameOverScene } from './scenes/GameOverScene.js';
import { LeaderboardScene } from './scenes/LeaderboardScene.js';

const config = {
    type: Phaser.AUTO,
    width: WORLD.VIEWPORT_WIDTH,
    height: WORLD.VIEWPORT_HEIGHT,
    parent: 'game-container',
    pixelArt: true,
    roundPixels: true,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    backgroundColor: '#0a0a2a',
    scene: [BootScene, PreloaderScene, TitleScene, GameScene, HUDScene, GameOverScene, LeaderboardScene],
};

export function StartGame() {
    return new Phaser.Game(config);
}
