import { COLORS } from '../utils/PaletteColors.js';

export class LandingPad {
    constructor(scene, padData) {
        this.scene = scene;
        this.data = padData;

        this.graphics = scene.add.graphics();
        this.beaconVisible = true;
        this.beaconTimer = 0;

        this.draw();
        this.createLabel();
    }

    draw() {
        const g = this.graphics;
        const { x, y, width } = this.data;

        // Pad surface (bright yellow line)
        g.lineStyle(3, COLORS.PAD_COLOR, 1);
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + width, y);
        g.strokePath();

        // Beacon posts at each end
        g.fillStyle(COLORS.MID_GREY, 1);
        g.fillRect(x - 2, y - 12, 3, 12);
        g.fillRect(x + width - 1, y - 12, 3, 12);
    }

    createLabel() {
        const { x, y, width, multiplier } = this.data;
        this.label = this.scene.add.text(
            x + width / 2,
            y + 8,
            `×${multiplier}`,
            {
                fontFamily: 'monospace',
                fontSize: '8px',
                color: '#fcfc00',
                align: 'center',
            }
        );
        this.label.setOrigin(0.5, 0);
    }

    update(dt) {
        this.beaconTimer += dt;
        if (this.beaconTimer > 0.5) {
            this.beaconTimer = 0;
            this.beaconVisible = !this.beaconVisible;
            this.drawBeacons();
        }
    }

    drawBeacons() {
        const { x, y, width } = this.data;
        // Redraw beacon lights
        if (this.beaconVisible) {
            this.graphics.fillStyle(COLORS.PAD_BEACON, 1);
        } else {
            this.graphics.fillStyle(COLORS.DARK_GREY, 1);
        }
        this.graphics.fillRect(x - 2, y - 14, 4, 4);
        this.graphics.fillRect(x + width - 1, y - 14, 4, 4);
    }

    destroy() {
        this.graphics.destroy();
        this.label.destroy();
    }
}
