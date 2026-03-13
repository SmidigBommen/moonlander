import Phaser from 'phaser';
import { generateTextures } from '../../utils/TextureGenerator.js';

export class PreloaderScene extends Phaser.Scene {
    constructor() {
        super('Preloader');
    }

    create() {
        const { width, height } = this.scale;

        // Loading text
        const text = this.add.text(width / 2, height / 2, 'LOADING...', {
            fontFamily: 'monospace',
            fontSize: '12px',
            color: '#bcbcbc',
        }).setOrigin(0.5);

        // Generate all textures
        generateTextures(this);

        // Short delay so loading screen is visible
        this.time.delayedCall(300, () => {
            this.scene.start('Title');
        });
    }
}
