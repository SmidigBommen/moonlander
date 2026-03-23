import Phaser from 'phaser';

export class GameOverScene extends Phaser.Scene {
    constructor() {
        super('GameOver');
    }

    init(data) {
        this.result = data.result;
        this.levelManager = data.levelManager;
        this.scoreManager = data.scoreManager;
    }

    create() {
        const { width, height } = this.scale;

        // Background
        this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.85);

        if (this.result.success) {
            this.showSuccess(width, height);
        } else {
            this.showCrash(width, height);
        }

        // Blinking prompt
        this.promptText = this.add.text(width / 2, height * 0.88, '', {
            fontFamily: 'monospace',
            fontSize: '8px',
            color: '#fcfc00',
        }).setOrigin(0.5);

        // Secondary prompt for H key
        this.secondaryText = this.add.text(width / 2, height * 0.94, '', {
            fontFamily: 'monospace',
            fontSize: '7px',
            color: '#7c7c7c',
        }).setOrigin(0.5);

        this.blinkTimer = 0;
        this.inputReady = false;

        // Check high score on crash (end of run)
        const totalScore = this.scoreManager.getTotal();
        this.isNewHighScore = !this.result.success && this.game.leaderboard.isHighScore(totalScore);

        // Delay input to prevent accidental skip
        this.time.delayedCall(800, () => {
            this.inputReady = true;

            if (this.result.success) {
                this.promptText.setText('PRESS ENTER FOR NEXT LEVEL');
                this.secondaryText.setText('H = HIGH SCORES');
            } else if (this.isNewHighScore) {
                this.promptText.setText('NEW HIGH SCORE!  PRESS ENTER');
            } else {
                this.promptText.setText('PRESS ENTER TO RETRY');
                this.secondaryText.setText('H = HIGH SCORES');
            }

            this.input.keyboard.once('keydown-ENTER', () => this.proceed());
            this.input.keyboard.once('keydown-SPACE', () => this.proceed());
            this.input.keyboard.once('keydown-H', () => this.showLeaderboard());
        });
    }

    showSuccess(width, height) {
        this.add.text(width / 2, height * 0.18, 'LANDING SUCCESSFUL', {
            fontFamily: 'monospace',
            fontSize: '16px',
            color: '#00fc00',
        }).setOrigin(0.5);

        const s = this.result.score;
        const lines = [
            `LEVEL ${this.result.level} COMPLETE`,
            '',
            `PAD MULTIPLIER:  x${this.result.padMultiplier}`,
            `BASE SCORE:     ${s.base}`,
            `FUEL BONUS:     ${s.fuelBonus}`,
            `─────────────────`,
            `LEVEL SCORE:    ${s.total}`,
            '',
            `TOTAL SCORE:    ${this.scoreManager.getTotal()}`,
        ];

        this.add.text(width / 2, height * 0.50, lines.join('\n'), {
            fontFamily: 'monospace',
            fontSize: '8px',
            color: '#bcbcbc',
            lineSpacing: 4,
            align: 'left',
        }).setOrigin(0.5);
    }

    showCrash(width, height) {
        this.add.text(width / 2, height * 0.25, 'CRASH!', {
            fontFamily: 'monospace',
            fontSize: '24px',
            color: '#fc0000',
        }).setOrigin(0.5);

        this.add.text(width / 2, height * 0.45, `LEVEL ${this.result.level}`, {
            fontFamily: 'monospace',
            fontSize: '12px',
            color: '#bcbcbc',
        }).setOrigin(0.5);

        this.add.text(width / 2, height * 0.58, 'LAND GENTLY ON THE YELLOW PADS\nWATCH YOUR SPEED AND ANGLE', {
            fontFamily: 'monospace',
            fontSize: '7px',
            color: '#7c7c7c',
            align: 'center',
            lineSpacing: 4,
        }).setOrigin(0.5);

        this.add.text(width / 2, height * 0.72, `TOTAL SCORE: ${this.scoreManager.getTotal()}`, {
            fontFamily: 'monospace',
            fontSize: '9px',
            color: '#fcfc00',
        }).setOrigin(0.5);
    }

    showLeaderboard() {
        if (!this.inputReady) return;
        this.scene.start('Leaderboard', { returnTo: 'Title' });
    }

    proceed() {
        if (!this.inputReady) return;

        if (this.result.success) {
            // Next level
            this.levelManager.nextLevel();
            this.scene.start('Game', {
                levelManager: this.levelManager,
                scoreManager: this.scoreManager,
            });
        } else if (this.isNewHighScore) {
            // High score entry then back to title
            const totalScore = this.scoreManager.getTotal();
            this.scene.start('Leaderboard', {
                enterMode: true,
                score: totalScore,
                level: this.result.level,
                returnTo: 'Title',
            });
        } else {
            // Retry
            this.scoreManager.reset();
            this.levelManager.reset();
            this.scene.start('Game', {
                levelManager: this.levelManager,
                scoreManager: this.scoreManager,
            });
        }
    }

    update(time, delta) {
        if (this.inputReady) {
            this.blinkTimer += delta / 1000;
            this.promptText.setVisible(Math.floor(this.blinkTimer * 2) % 2 === 0);
        }
    }
}
