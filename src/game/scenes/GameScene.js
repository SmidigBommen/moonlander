import Phaser from 'phaser';
import { WORLD, LANDER } from '../Constants.js';
import { Lander } from '../../objects/Lander.js';
import { Terrain } from '../../objects/Terrain.js';
import { LandingPad } from '../../objects/LandingPad.js';
import { Explosion } from '../../objects/Explosion.js';
import { Thruster } from '../../objects/Thruster.js';
import { PhysicsSystem } from '../../systems/PhysicsSystem.js';
import { CollisionSystem } from '../../systems/CollisionSystem.js';
import { LevelManager } from '../../systems/LevelManager.js';
import { ScoreManager } from '../../systems/ScoreManager.js';
import { generateTerrain } from '../../utils/TerrainGenerator.js';

export class GameScene extends Phaser.Scene {
    constructor() {
        super('Game');
    }

    init(data) {
        // Persist managers across levels
        if (data.levelManager) {
            this.levelManager = data.levelManager;
            this.scoreManager = data.scoreManager;
        } else {
            this.levelManager = new LevelManager();
            this.scoreManager = new ScoreManager();
            this.scoreManager.reset();
        }
    }

    create() {
        const config = this.levelManager.getConfig();

        // World bounds
        this.cameras.main.setBounds(0, 0, WORLD.WIDTH, WORLD.HEIGHT);

        // Stars background
        if (this.textures.exists('stars')) {
            this.add.image(WORLD.WIDTH / 2, WORLD.HEIGHT / 2, 'stars');
        }

        // Generate terrain
        const terrainData = generateTerrain({
            roughness: config.roughness,
            padCount: config.padCount,
            padWidths: config.padWidths,
            padMultipliers: config.padMultipliers,
            seed: config.seed,
        });

        // Terrain
        this.terrain = new Terrain(this, terrainData.points);

        // Landing pads
        this.landingPads = terrainData.pads.map(pad => new LandingPad(this, pad));

        // Lander
        const startX = WORLD.WIDTH * LANDER.START_X_FRACTION;
        const startY = LANDER.START_Y;
        this.lander = new Lander(this, startX, startY, config.fuel);

        // Systems
        this.physics_sys = new PhysicsSystem(config.gravity);
        this.collision = new CollisionSystem(terrainData.points, terrainData.pads);

        // Thruster particles
        this.thruster = new Thruster(this);

        // Explosion (created on crash)
        this.explosion = null;

        // Game state
        this.gameOver = false;
        this.gameOverTimer = 0;
        this.transitioned = false;
        this.result = null;

        // Camera follow
        this.cameras.main.startFollow(this.lander.sprite, true, 0.08, 0.08);

        // Launch HUD scene in parallel
        this.scene.launch('HUD');

        // Screen shake helper
        this.shakeCamera = (intensity = 0.01, duration = 200) => {
            this.cameras.main.shake(duration, intensity);
        };
    }

    update(time, delta) {
        const dt = delta / 1000;

        if (this.gameOver) {
            // Update explosion if active
            if (this.explosion && this.explosion.alive) {
                this.explosion.update(dt);
            }
            this.gameOverTimer += dt;
            if (this.gameOverTimer >= 2.0 && !this.transitioned) {
                this.transitioned = true;
                this.scene.stop('HUD');
                this.scene.start('GameOver', {
                    result: this.result,
                    levelManager: this.levelManager,
                    scoreManager: this.scoreManager,
                });
            }
            return;
        }

        // Input
        this.lander.handleInput(dt);

        // Physics
        this.physics_sys.update(this.lander, dt);

        // Update lander sprite
        this.lander.updateSprite(dt);

        // Thrust particles
        if (this.lander.state.thrusting) {
            const angleRad = Phaser.Math.DegToRad(this.lander.state.angle);
            const thrustX = this.lander.state.x + Math.sin(angleRad + Math.PI) * 14;
            const thrustY = this.lander.state.y - Math.cos(angleRad + Math.PI) * 14;
            this.thruster.emit(thrustX, thrustY, this.lander.state.angle);
        }
        this.thruster.update(dt);

        // Landing pads update (beacon blink)
        for (const pad of this.landingPads) {
            pad.update(dt);
        }

        // Collision detection
        const hit = this.collision.checkCollision(
            this.lander.state, LANDER.WIDTH, LANDER.HEIGHT
        );

        if (hit.collided) {
            if (hit.onPad && this.physics_sys.checkLandingConditions(this.lander.state)) {
                // Successful landing
                this.lander.state.landed = true;
                this.lander.state.vx = 0;
                this.lander.state.vy = 0;
                this.lander.state.angularVel = 0;
                this.lander.state.thrusting = false;
                this.gameOver = true;

                const scoreBreakdown = this.scoreManager.calculateLandingScore(
                    hit.pad.multiplier,
                    this.lander.state.fuel
                );

                this.result = {
                    success: true,
                    score: scoreBreakdown,
                    padMultiplier: hit.pad.multiplier,
                    fuelRemaining: this.lander.state.fuel,
                    level: this.levelManager.currentLevel,
                };
            } else {
                // Crash
                this.lander.state.crashed = true;
                this.lander.state.vx = 0;
                this.lander.state.vy = 0;
                this.lander.state.thrusting = false;
                this.lander.sprite.setVisible(false);
                this.lander.thrustSprite.setVisible(false);
                this.gameOver = true;

                this.explosion = new Explosion(this, this.lander.state.x, this.lander.state.y);
                this.shakeCamera(0.02, 300);

                this.result = {
                    success: false,
                    level: this.levelManager.currentLevel,
                    score: { base: 0, fuelBonus: 0, total: 0 },
                };
            }
        }

        // Off-screen check (too high or too low)
        if (this.lander.state.y < -100) {
            this.lander.state.y = -100;
            this.lander.state.vy = Math.abs(this.lander.state.vy) * 0.5;
        }

        // Emit HUD data
        this.emitHUDData();
    }

    emitHUDData() {
        const terrainYBelow = this.collision.getTerrainY(this.lander.state.x);
        const altitude = this.lander.getAltitude(terrainYBelow);

        this.game.events.emit('hud-update', {
            fuel: this.lander.state.fuel,
            maxFuel: this.lander.state.maxFuel,
            vx: this.lander.state.vx,
            vy: this.lander.state.vy,
            altitude,
            score: this.scoreManager.getTotal(),
            level: this.levelManager.currentLevel,
            angle: this.lander.state.angle,
        });
    }

    shutdown() {
        if (this.lander) this.lander.destroy();
        if (this.terrain) this.terrain.destroy();
        if (this.thruster) this.thruster.destroy();
        if (this.explosion) this.explosion.destroy();
        for (const pad of this.landingPads) pad.destroy();
    }
}
