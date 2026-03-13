import { COLORS } from './PaletteColors.js';

// Generate all game textures programmatically using Canvas 2D
export function generateTextures(scene) {
    generateLanderTexture(scene);
    generateThrustFrames(scene);
    generateExplosionParticles(scene);
    generateStarsBackground(scene);
    generateBeaconTexture(scene);
    generatePadTexture(scene);
}

function generateLanderTexture(scene) {
    const size = 16;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    const px = (x, y, color) => {
        ctx.fillStyle = '#' + color.toString(16).padStart(6, '0');
        ctx.fillRect(x, y, 1, 1);
    };

    // Body (silver/grey trapezoid shape)
    const body = COLORS.LIGHT_GREY;
    const dark = COLORS.MID_GREY;
    const cockpit = COLORS.LIGHT_BLUE;
    const leg = COLORS.DARK_GREY;

    // Cockpit window (top center)
    px(7, 2, cockpit); px(8, 2, cockpit);
    px(7, 3, cockpit); px(8, 3, cockpit);

    // Main body
    for (let x = 5; x <= 10; x++) { px(x, 4, body); }
    for (let x = 4; x <= 11; x++) { px(x, 5, body); }
    for (let x = 4; x <= 11; x++) { px(x, 6, body); }
    for (let x = 3; x <= 12; x++) { px(x, 7, body); }
    for (let x = 3; x <= 12; x++) { px(x, 8, dark); }
    for (let x = 4; x <= 11; x++) { px(x, 9, dark); }

    // Engine nozzle (bottom center)
    px(7, 10, COLORS.DARK_GREY); px(8, 10, COLORS.DARK_GREY);
    px(7, 11, COLORS.CHARCOAL); px(8, 11, COLORS.CHARCOAL);

    // Landing legs
    px(2, 10, leg); px(3, 10, leg);
    px(1, 11, leg); px(2, 11, leg);
    px(0, 12, leg); px(1, 12, leg);
    px(0, 13, leg);

    px(12, 10, leg); px(13, 10, leg);
    px(13, 11, leg); px(14, 11, leg);
    px(14, 12, leg); px(15, 12, leg);
    px(15, 13, leg);

    // Foot pads
    px(0, 14, COLORS.MID_GREY);
    px(15, 14, COLORS.MID_GREY);

    scene.textures.addCanvas('lander', canvas);
}

function generateThrustFrames(scene) {
    const frames = [
        { colors: [COLORS.YELLOW, COLORS.ORANGE, COLORS.RED], height: 6 },
        { colors: [COLORS.LIGHT_YELLOW, COLORS.YELLOW, COLORS.ORANGE], height: 8 },
        { colors: [COLORS.ORANGE, COLORS.RED, COLORS.DARK_ORANGE], height: 5 },
        { colors: [COLORS.YELLOW, COLORS.ORANGE, COLORS.BRIGHT_RED], height: 7 },
    ];

    frames.forEach((frame, i) => {
        const w = 6;
        const h = frame.height;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');

        for (let y = 0; y < h; y++) {
            const colorIdx = Math.min(Math.floor((y / h) * frame.colors.length), frame.colors.length - 1);
            const color = '#' + frame.colors[colorIdx].toString(16).padStart(6, '0');
            ctx.fillStyle = color;
            // Narrowing flame shape
            const narrowing = Math.floor((y / h) * 2);
            const startX = narrowing;
            const endX = w - narrowing;
            for (let x = startX; x < endX; x++) {
                // Add some randomness to flame edges
                if (x === startX || x === endX - 1) {
                    if (Math.random() > 0.5) ctx.fillRect(x, y, 1, 1);
                } else {
                    ctx.fillRect(x, y, 1, 1);
                }
            }
        }

        scene.textures.addCanvas(`thrust_${i}`, canvas);
    });
}

function generateExplosionParticles(scene) {
    const colors = [COLORS.BRIGHT_RED, COLORS.ORANGE, COLORS.YELLOW, COLORS.WHITE, COLORS.LIGHT_GREY];

    colors.forEach((color, i) => {
        const size = (i < 2) ? 3 : 2;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#' + color.toString(16).padStart(6, '0');
        ctx.fillRect(0, 0, size, size);
        scene.textures.addCanvas(`particle_${i}`, canvas);
    });
}

function generateStarsBackground(scene) {
    const w = 960;
    const h = 640;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    // Dark sky background
    ctx.fillStyle = '#0a0a2a';
    ctx.fillRect(0, 0, w, h);

    // Random stars
    const starColors = ['#fcfcfc', '#bcbcbc', '#7c7c7c', '#3cbcfc', '#fcfc7c'];
    for (let i = 0; i < 200; i++) {
        const x = Math.floor(Math.random() * w);
        const y = Math.floor(Math.random() * (h * 0.7)); // stars only in upper 70%
        const size = Math.random() > 0.8 ? 2 : 1;
        ctx.fillStyle = starColors[Math.floor(Math.random() * starColors.length)];
        ctx.fillRect(x, y, size, size);
    }

    scene.textures.addCanvas('stars', canvas);
}

function generateBeaconTexture(scene) {
    const canvas = document.createElement('canvas');
    canvas.width = 4;
    canvas.height = 4;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#' + COLORS.PAD_BEACON.toString(16).padStart(6, '0');
    ctx.fillRect(1, 0, 2, 4);
    ctx.fillRect(0, 1, 4, 2);
    scene.textures.addCanvas('beacon', canvas);
}

function generatePadTexture(scene) {
    const canvas = document.createElement('canvas');
    canvas.width = 4;
    canvas.height = 2;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#' + COLORS.PAD_COLOR.toString(16).padStart(6, '0');
    ctx.fillRect(0, 0, 4, 2);
    scene.textures.addCanvas('pad_segment', canvas);
}
