import { COLORS } from '../utils/PaletteColors.js';

export class Explosion {
    constructor(scene, x, y) {
        this.scene = scene;
        this.particles = [];
        this.alive = true;
        this.timer = 0;
        this.duration = 1.5;

        this.spawn(x, y);
    }

    spawn(x, y) {
        const count = 25;
        const colors = [COLORS.BRIGHT_RED, COLORS.ORANGE, COLORS.YELLOW, COLORS.WHITE, COLORS.LIGHT_GREY];

        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 30 + Math.random() * 80;
            const size = Math.random() > 0.5 ? 3 : 2;
            const color = colors[Math.floor(Math.random() * colors.length)];

            const rect = this.scene.add.rectangle(x, y, size, size, color);
            this.particles.push({
                sprite: rect,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 20, // slight upward bias
                life: 0.8 + Math.random() * 0.7,
                age: 0,
            });
        }
    }

    update(dt) {
        this.timer += dt;
        let allDead = true;

        for (const p of this.particles) {
            p.age += dt;
            if (p.age >= p.life) {
                p.sprite.setVisible(false);
                continue;
            }
            allDead = false;
            p.vy += 30 * dt; // gravity on particles
            p.sprite.x += p.vx * dt;
            p.sprite.y += p.vy * dt;
            p.sprite.alpha = 1 - (p.age / p.life);
        }

        if (allDead || this.timer >= this.duration) {
            this.alive = false;
        }
    }

    destroy() {
        for (const p of this.particles) {
            p.sprite.destroy();
        }
        this.particles = [];
    }
}
