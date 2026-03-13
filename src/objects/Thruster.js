import { COLORS } from '../utils/PaletteColors.js';

// Thrust trail particles (small dots left behind the main flame)
export class Thruster {
    constructor(scene) {
        this.scene = scene;
        this.particles = [];
    }

    emit(x, y, angle) {
        const angleRad = Phaser.Math.DegToRad(angle);
        const spread = 0.3;
        const colors = [COLORS.ORANGE, COLORS.YELLOW, COLORS.RED];

        for (let i = 0; i < 2; i++) {
            const a = angleRad + Math.PI + (Math.random() - 0.5) * spread;
            const speed = 20 + Math.random() * 40;
            const color = colors[Math.floor(Math.random() * colors.length)];

            const rect = this.scene.add.rectangle(x, y, 1, 1, color);
            this.particles.push({
                sprite: rect,
                vx: Math.sin(a) * speed,
                vy: -Math.cos(a) * speed,
                life: 0.2 + Math.random() * 0.3,
                age: 0,
            });
        }
    }

    update(dt) {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.age += dt;
            if (p.age >= p.life) {
                p.sprite.destroy();
                this.particles.splice(i, 1);
                continue;
            }
            p.sprite.x += p.vx * dt;
            p.sprite.y += p.vy * dt;
            p.sprite.alpha = 1 - (p.age / p.life);
        }
    }

    destroy() {
        for (const p of this.particles) {
            p.sprite.destroy();
        }
        this.particles = [];
    }
}
