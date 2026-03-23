import Phaser from 'phaser';
import { COLORS } from '../../utils/PaletteColors.js';

export class TitleScene extends Phaser.Scene {
    constructor() {
        super('Title');
    }

    create() {
        const { width, height } = this.scale;

        // Star background
        if (this.textures.exists('stars')) {
            this.add.image(width / 2, height / 2, 'stars')
                .setDisplaySize(width, height);
        }

        // Title
        this.add.text(width / 2, height * 0.3, 'MOONLANDER', {
            fontFamily: 'monospace',
            fontSize: '28px',
            color: '#fcfcfc',
            stroke: '#3cbcfc',
            strokeThickness: 2,
        }).setOrigin(0.5);

        // Subtitle
        this.add.text(width / 2, height * 0.45, 'R E T R O', {
            fontFamily: 'monospace',
            fontSize: '12px',
            color: '#3cbcfc',
        }).setOrigin(0.5);

        // Blinking "PRESS START" prompt
        this.startText = this.add.text(width / 2, height * 0.65, 'PRESS  ENTER  TO  START', {
            fontFamily: 'monospace',
            fontSize: '10px',
            color: '#fcfc00',
        }).setOrigin(0.5);

        this.blinkTimer = 0;

        // Controls info
        this.add.text(width / 2, height * 0.82, 'UP/W = THRUST    LEFT/RIGHT = ROTATE', {
            fontFamily: 'monospace',
            fontSize: '7px',
            color: '#7c7c7c',
        }).setOrigin(0.5);

        this.add.text(width / 2, height * 0.90, 'LAND GENTLY ON THE YELLOW PADS', {
            fontFamily: 'monospace',
            fontSize: '7px',
            color: '#7c7c7c',
        }).setOrigin(0.5);

        this.add.text(width / 2, height * 0.96, 'H = HIGH SCORES', {
            fontFamily: 'monospace',
            fontSize: '7px',
            color: '#7c7c7c',
        }).setOrigin(0.5);

        // Input
        this.input.keyboard.once('keydown-ENTER', () => {
            this.scene.start('Game');
        });
        this.input.keyboard.once('keydown-SPACE', () => {
            this.scene.start('Game');
        });
        this.input.keyboard.once('keydown-H', () => {
            this.scene.start('Leaderboard', { returnTo: 'Title' });
        });
    }

    update(time, delta) {
        this.blinkTimer += delta / 1000;
        this.startText.setVisible(Math.floor(this.blinkTimer * 2) % 2 === 0);
    }
}
