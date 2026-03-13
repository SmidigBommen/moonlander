import { COLORS } from '../utils/PaletteColors.js';
import { WORLD } from '../game/Constants.js';

export class Terrain {
    constructor(scene, points) {
        this.scene = scene;
        this.points = points;
        this.graphics = scene.add.graphics();
        this.draw();
    }

    draw() {
        const g = this.graphics;
        g.clear();

        // Fill below terrain
        g.fillStyle(COLORS.MOON_FILL, 1);
        g.beginPath();
        g.moveTo(this.points[0].x, this.points[0].y);
        for (let i = 1; i < this.points.length; i++) {
            g.lineTo(this.points[i].x, this.points[i].y);
        }
        g.lineTo(WORLD.WIDTH, WORLD.HEIGHT);
        g.lineTo(0, WORLD.HEIGHT);
        g.closePath();
        g.fillPath();

        // Surface line
        g.lineStyle(2, COLORS.MOON_SURFACE, 1);
        g.beginPath();
        g.moveTo(this.points[0].x, this.points[0].y);
        for (let i = 1; i < this.points.length; i++) {
            g.lineTo(this.points[i].x, this.points[i].y);
        }
        g.strokePath();

        // Add some surface detail dots
        g.fillStyle(COLORS.MOON_DARK, 1);
        for (let i = 0; i < this.points.length; i += 3) {
            const p = this.points[i];
            g.fillRect(p.x + 2, p.y + 8, 2, 2);
            g.fillRect(p.x - 1, p.y + 15, 3, 2);
        }
    }

    destroy() {
        this.graphics.destroy();
    }
}
