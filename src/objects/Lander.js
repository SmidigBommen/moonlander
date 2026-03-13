import Phaser from 'phaser';
import { LANDER, FUEL, WORLD } from '../game/Constants.js';

export class Lander {
    constructor(scene, x, y, maxFuel = FUEL.DEFAULT_MAX) {
        this.scene = scene;
        this.sprite = scene.add.image(x, y, 'lander');
        this.sprite.setOrigin(0.5, 0.5);

        this.state = {
            x,
            y,
            vx: 0,
            vy: 0,
            angle: 0,
            angularVel: 0,
            fuel: maxFuel,
            maxFuel: maxFuel,
            thrusting: false,
            rotatingLeft: false,
            rotatingRight: false,
            landed: false,
            crashed: false,
        };

        // Thrust flame
        this.thrustSprite = scene.add.image(x, y + 10, 'thrust_0');
        this.thrustSprite.setOrigin(0.5, 0);
        this.thrustSprite.setVisible(false);
        this.thrustFrame = 0;
        this.thrustTimer = 0;

        // Input
        this.cursors = scene.input.keyboard.createCursorKeys();
        this.wasd = {
            up: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
            left: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
            right: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        };
    }

    handleInput(dt) {
        if (this.state.landed || this.state.crashed) {
            this.state.thrusting = false;
            this.state.rotatingLeft = false;
            this.state.rotatingRight = false;
            return;
        }

        const up = this.cursors.up.isDown || this.wasd.up.isDown;
        const left = this.cursors.left.isDown || this.wasd.left.isDown;
        const right = this.cursors.right.isDown || this.wasd.right.isDown;

        this.state.thrusting = up && this.state.fuel > 0;
        this.state.rotatingLeft = left;
        this.state.rotatingRight = right;

        // Burn fuel
        if (this.state.thrusting) {
            this.state.fuel = Math.max(0, this.state.fuel - FUEL.BURN_RATE * dt);
        }
    }

    updateSprite(dt) {
        this.sprite.x = this.state.x;
        this.sprite.y = this.state.y;
        this.sprite.angle = this.state.angle;

        // Thrust flame
        if (this.state.thrusting) {
            this.thrustSprite.setVisible(true);
            this.thrustTimer += dt;
            if (this.thrustTimer > 0.06) {
                this.thrustTimer = 0;
                this.thrustFrame = (this.thrustFrame + 1) % 4;
                this.thrustSprite.setTexture(`thrust_${this.thrustFrame}`);
            }
            // Position thrust behind lander
            const angleRad = Phaser.Math.DegToRad(this.state.angle);
            const offsetDist = 12;
            this.thrustSprite.x = this.state.x + Math.sin(angleRad + Math.PI) * offsetDist;
            this.thrustSprite.y = this.state.y + Math.cos(angleRad + Math.PI) * -offsetDist;
            this.thrustSprite.angle = this.state.angle;
        } else {
            this.thrustSprite.setVisible(false);
        }

        // Wrap X around world
        if (this.state.x < 0) this.state.x = WORLD.WIDTH;
        if (this.state.x > WORLD.WIDTH) this.state.x = 0;
    }

    getAltitude(terrainY) {
        return Math.max(0, terrainY - this.state.y - LANDER.HEIGHT / 2);
    }

    destroy() {
        this.sprite.destroy();
        this.thrustSprite.destroy();
    }
}
