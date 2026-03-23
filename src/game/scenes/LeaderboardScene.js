import Phaser from 'phaser';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export class LeaderboardScene extends Phaser.Scene {
    constructor() {
        super('Leaderboard');
    }

    init(data) {
        this.returnTo = data.returnTo || 'Title';
        this.enterMode = data.enterMode || false;
        this.newScore = data.score || 0;
        this.newLevel = data.level || 1;
        this.highlightRank = -1;
    }

    create() {
        const { width, height } = this.scale;
        this.add.rectangle(width / 2, height / 2, width, height, 0x000000);

        if (this.enterMode) {
            this.createEntryUI(width, height);
        } else {
            this.createDisplayUI(width, height);
        }
    }

    createEntryUI(width, height) {
        this.add.text(width / 2, 20, 'NEW HIGH SCORE!', {
            fontFamily: 'monospace', fontSize: '14px', color: '#fcfc00',
        }).setOrigin(0.5);

        this.add.text(width / 2, 42, `SCORE: ${this.newScore}`, {
            fontFamily: 'monospace', fontSize: '10px', color: '#fcfcfc',
        }).setOrigin(0.5);

        this.add.text(width / 2, 64, 'ENTER YOUR INITIALS', {
            fontFamily: 'monospace', fontSize: '8px', color: '#bcbcbc',
        }).setOrigin(0.5);

        // 3 character slots
        this.initials = [0, 0, 0]; // indices into ALPHABET
        this.cursorPos = 0;
        this.charTexts = [];

        for (let i = 0; i < 3; i++) {
            const x = width / 2 + (i - 1) * 24;
            const txt = this.add.text(x, 90, ALPHABET[0], {
                fontFamily: 'monospace', fontSize: '20px', color: '#fcfcfc',
            }).setOrigin(0.5);
            this.charTexts.push(txt);
        }

        // Cursor indicator
        this.cursorIndicator = this.add.text(
            width / 2 - 24, 110, '^', {
                fontFamily: 'monospace', fontSize: '10px', color: '#fcfc00',
            }
        ).setOrigin(0.5);

        this.add.text(width / 2, 140, 'UP/DOWN = LETTER   LEFT/RIGHT = MOVE', {
            fontFamily: 'monospace', fontSize: '7px', color: '#7c7c7c',
        }).setOrigin(0.5);

        this.add.text(width / 2, 152, 'ENTER = CONFIRM', {
            fontFamily: 'monospace', fontSize: '7px', color: '#7c7c7c',
        }).setOrigin(0.5);

        this.updateEntryDisplay();

        // Input
        this.upKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP);
        this.downKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN);
        this.leftKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT);
        this.rightKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT);
        this.enterKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER);
        this.entryDone = false;
    }

    updateEntryDisplay() {
        for (let i = 0; i < 3; i++) {
            this.charTexts[i].setText(ALPHABET[this.initials[i]]);
            this.charTexts[i].setColor(i === this.cursorPos ? '#fcfc00' : '#fcfcfc');
        }
        const baseX = this.scale.width / 2 - 24;
        this.cursorIndicator.x = baseX + this.cursorPos * 24;
    }

    confirmEntry() {
        const initials = this.initials.map(i => ALPHABET[i]).join('');
        const rank = this.game.leaderboard.addEntry(initials, this.newScore, this.newLevel);
        this.highlightRank = rank;

        // Clear entry UI and show display
        this.children.removeAll(true);
        const { width, height } = this.scale;
        this.add.rectangle(width / 2, height / 2, width, height, 0x000000);
        this.createDisplayUI(width, height);
    }

    createDisplayUI(width, height) {
        this.add.text(width / 2, 16, 'HIGH SCORES', {
            fontFamily: 'monospace', fontSize: '14px', color: '#3cbcfc',
        }).setOrigin(0.5);

        const entries = this.game.leaderboard.getEntries();
        const startY = 40;
        const rowH = 18;

        // Header
        this.add.text(40, startY, 'RK', {
            fontFamily: 'monospace', fontSize: '8px', color: '#7c7c7c',
        });
        this.add.text(80, startY, 'NAME', {
            fontFamily: 'monospace', fontSize: '8px', color: '#7c7c7c',
        });
        this.add.text(200, startY, 'SCORE', {
            fontFamily: 'monospace', fontSize: '8px', color: '#7c7c7c',
        });
        this.add.text(320, startY, 'LVL', {
            fontFamily: 'monospace', fontSize: '8px', color: '#7c7c7c',
        });

        for (let i = 0; i < 10; i++) {
            const y = startY + (i + 1) * rowH;
            const isHighlight = (i + 1) === this.highlightRank;
            const color = isHighlight ? '#fcfc00' : '#bcbcbc';

            const rank = `${i + 1}.`.padStart(3);
            this.add.text(40, y, rank, {
                fontFamily: 'monospace', fontSize: '8px', color,
            });

            if (entries[i]) {
                this.add.text(80, y, entries[i].initials, {
                    fontFamily: 'monospace', fontSize: '8px', color,
                });
                this.add.text(200, y, String(entries[i].score), {
                    fontFamily: 'monospace', fontSize: '8px', color,
                });
                this.add.text(320, y, String(entries[i].level), {
                    fontFamily: 'monospace', fontSize: '8px', color,
                });
            } else {
                this.add.text(80, y, '---', {
                    fontFamily: 'monospace', fontSize: '8px', color: '#4c4c4c',
                });
            }
        }

        // Prompt
        this.promptText = this.add.text(width / 2, height - 16, 'PRESS ENTER TO CONTINUE', {
            fontFamily: 'monospace', fontSize: '8px', color: '#fcfc00',
        }).setOrigin(0.5);

        this.blinkTimer = 0;
        this.displayReady = false;

        this.time.delayedCall(500, () => {
            this.displayReady = true;
            this.input.keyboard.once('keydown-ENTER', () => {
                this.scene.start(this.returnTo);
            });
            this.input.keyboard.once('keydown-SPACE', () => {
                this.scene.start(this.returnTo);
            });
        });
    }

    update(time, delta) {
        // Entry mode input
        if (this.enterMode && !this.entryDone) {
            if (Phaser.Input.Keyboard.JustDown(this.upKey)) {
                this.initials[this.cursorPos] = (this.initials[this.cursorPos] + 1) % 26;
                this.updateEntryDisplay();
            }
            if (Phaser.Input.Keyboard.JustDown(this.downKey)) {
                this.initials[this.cursorPos] = (this.initials[this.cursorPos] + 25) % 26;
                this.updateEntryDisplay();
            }
            if (Phaser.Input.Keyboard.JustDown(this.leftKey)) {
                this.cursorPos = Math.max(0, this.cursorPos - 1);
                this.updateEntryDisplay();
            }
            if (Phaser.Input.Keyboard.JustDown(this.rightKey)) {
                this.cursorPos = Math.min(2, this.cursorPos + 1);
                this.updateEntryDisplay();
            }
            if (Phaser.Input.Keyboard.JustDown(this.enterKey)) {
                this.entryDone = true;
                this.enterMode = false;
                this.confirmEntry();
            }
            return;
        }

        // Display mode blink
        if (this.promptText && this.displayReady) {
            this.blinkTimer += delta / 1000;
            this.promptText.setVisible(Math.floor(this.blinkTimer * 2) % 2 === 0);
        }
    }
}
