import Phaser from 'phaser';
import { WORLD, LANDING } from '../Constants.js';
import { COLORS } from '../../utils/PaletteColors.js';

export class HUDScene extends Phaser.Scene {
    constructor() {
        super('HUD');
    }

    create() {
        const pad = 6;
        const fontSize = '8px';
        const color = '#bcbcbc';
        const style = { fontFamily: 'monospace', fontSize, color };

        // Left side — altitude, velocity
        this.altLabel = this.add.text(pad, pad, 'ALT:', style);
        this.altValue = this.add.text(pad + 30, pad, '0', { ...style, color: '#fcfcfc' });

        this.vyLabel = this.add.text(pad, pad + 12, 'VEL:', style);
        this.vyValue = this.add.text(pad + 30, pad + 12, '0', { ...style, color: '#fcfcfc' });

        this.vxLabel = this.add.text(pad, pad + 24, 'H-V:', style);
        this.vxValue = this.add.text(pad + 30, pad + 24, '0', { ...style, color: '#fcfcfc' });

        // Right side — fuel, score, level
        const rX = WORLD.VIEWPORT_WIDTH - pad;

        this.fuelLabel = this.add.text(rX - 70, pad, 'FUEL:', style);
        this.fuelBar = this.add.graphics();
        this.fuelBarX = rX - 40;
        this.fuelBarY = pad + 1;
        this.fuelBarWidth = 36;
        this.fuelBarHeight = 6;

        this.scoreLabel = this.add.text(rX, pad + 12, 'SCORE: 0', style).setOrigin(1, 0);
        this.levelLabel = this.add.text(rX, pad + 24, 'LVL: 1', style).setOrigin(1, 0);

        // Angle indicator at bottom center
        this.angleLabel = this.add.text(
            WORLD.VIEWPORT_WIDTH / 2, WORLD.VIEWPORT_HEIGHT - pad - 10,
            'ANGLE: 0°', { ...style, fontSize: '7px' }
        ).setOrigin(0.5);

        // Landing status indicators at bottom
        this.statusText = this.add.text(
            WORLD.VIEWPORT_WIDTH / 2, WORLD.VIEWPORT_HEIGHT - pad,
            '', { fontFamily: 'monospace', fontSize: '7px', color: '#00fc00' }
        ).setOrigin(0.5);

        // Listen for HUD updates
        this.game.events.on('hud-update', this.updateHUD, this);
    }

    updateHUD(data) {
        const { fuel, maxFuel, vx, vy, altitude, score, level, angle } = data;

        // Altitude
        this.altValue.setText(Math.floor(altitude).toString());

        // Vertical velocity (positive = falling)
        const vyDisplay = Math.abs(vy).toFixed(1);
        this.vyValue.setText(vyDisplay);
        this.vyValue.setColor(Math.abs(vy) > LANDING.MAX_VY_PER_SEC ? '#fc0000' : '#00fc00');

        // Horizontal velocity
        const vxDisplay = Math.abs(vx).toFixed(1);
        this.vxValue.setText(vxDisplay);
        this.vxValue.setColor(Math.abs(vx) > LANDING.MAX_VX_PER_SEC ? '#fc0000' : '#00fc00');

        // Fuel bar
        this.fuelBar.clear();
        this.fuelBar.fillStyle(0x4c4c4c, 1);
        this.fuelBar.fillRect(this.fuelBarX, this.fuelBarY, this.fuelBarWidth, this.fuelBarHeight);
        const fuelFrac = fuel / maxFuel;
        const fuelColor = fuelFrac > 0.3 ? 0x00fc00 : (fuelFrac > 0.1 ? 0xfcfc00 : 0xfc0000);
        this.fuelBar.fillStyle(fuelColor, 1);
        this.fuelBar.fillRect(this.fuelBarX, this.fuelBarY, this.fuelBarWidth * fuelFrac, this.fuelBarHeight);

        // Score & Level
        this.scoreLabel.setText(`SCORE: ${score}`);
        this.levelLabel.setText(`LVL: ${level}`);

        // Angle
        const normAngle = ((angle % 360) + 360) % 360;
        const displayAngle = normAngle > 180 ? normAngle - 360 : normAngle;
        this.angleLabel.setText(`ANGLE: ${Math.floor(displayAngle)}°`);

        const angleOK = Math.abs(displayAngle) <= 15;
        this.angleLabel.setColor(angleOK ? '#00fc00' : '#fc0000');

        // Status text
        const velOK = Math.abs(vy) <= LANDING.MAX_VY_PER_SEC && Math.abs(vx) <= LANDING.MAX_VX_PER_SEC;
        if (altitude < 80) {
            if (velOK && angleOK) {
                this.statusText.setText('SAFE TO LAND');
                this.statusText.setColor('#00fc00');
            } else {
                this.statusText.setText('TOO FAST / BAD ANGLE');
                this.statusText.setColor('#fc0000');
            }
        } else {
            this.statusText.setText('');
        }
    }

    shutdown() {
        this.game.events.off('hud-update', this.updateHUD, this);
    }
}
