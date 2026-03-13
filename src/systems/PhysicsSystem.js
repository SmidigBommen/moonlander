import Phaser from 'phaser';
import { PHYSICS, LANDING } from '../game/Constants.js';

export class PhysicsSystem {
    constructor(gravity = PHYSICS.DEFAULT_GRAVITY) {
        this.gravity = gravity;
    }

    update(lander, dt) {
        // dt in seconds
        const { state } = lander;

        if (state.landed || state.crashed) return;

        // Apply gravity
        state.vy += this.gravity * dt;

        // Apply thrust
        if (state.thrusting && state.fuel > 0) {
            const angleRad = Phaser.Math.DegToRad(state.angle);
            state.vx += Math.sin(angleRad) * PHYSICS.THRUST_POWER * dt;
            state.vy -= Math.cos(angleRad) * PHYSICS.THRUST_POWER * dt;
        }

        // Apply rotation
        if (state.rotatingLeft) {
            state.angularVel -= PHYSICS.ROTATION_SPEED * dt;
        }
        if (state.rotatingRight) {
            state.angularVel += PHYSICS.ROTATION_SPEED * dt;
        }

        // Damp angular velocity
        state.angularVel *= PHYSICS.ROTATION_DAMPING;

        // Update angle
        state.angle += state.angularVel * dt;

        // Clamp velocity
        const speed = Math.sqrt(state.vx * state.vx + state.vy * state.vy);
        if (speed > PHYSICS.MAX_VELOCITY) {
            const scale = PHYSICS.MAX_VELOCITY / speed;
            state.vx *= scale;
            state.vy *= scale;
        }

        // Update position
        state.x += state.vx * dt;
        state.y += state.vy * dt;
    }

    // Check if landing conditions are met
    checkLandingConditions(state) {
        return (
            Math.abs(state.vy) <= LANDING.MAX_VY_PER_SEC &&
            Math.abs(state.vx) <= LANDING.MAX_VX_PER_SEC &&
            Math.abs(this.normalizeAngle(state.angle)) <= LANDING.MAX_ANGLE
        );
    }

    normalizeAngle(angle) {
        let a = angle % 360;
        if (a > 180) a -= 360;
        if (a < -180) a += 360;
        return a;
    }
}
