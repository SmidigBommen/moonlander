import { WORLD, TERRAIN } from '../game/Constants.js';

// Midpoint displacement terrain generation
export function generateTerrain(config = {}) {
    const {
        roughness = TERRAIN.DEFAULT_ROUGHNESS,
        subdivisions = TERRAIN.SUBDIVISIONS,
        padCount = 2,
        padWidths = [60, 40],
        padMultipliers = [2, 3],
        seed = Date.now(),
    } = config;

    // Simple seeded PRNG
    let s = seed;
    const random = () => {
        s = (s * 16807 + 0) % 2147483647;
        return (s - 1) / 2147483646;
    };

    const segmentCount = Math.pow(2, subdivisions); // 128
    const segmentWidth = WORLD.WIDTH / segmentCount;

    // Start with two endpoints
    const baseY = WORLD.HEIGHT * 0.6;
    let points = [
        { x: 0, y: baseY + (random() - 0.5) * 80 },
        { x: WORLD.WIDTH, y: baseY + (random() - 0.5) * 80 },
    ];

    // Midpoint displacement
    let scale = WORLD.HEIGHT * 0.3;
    for (let i = 0; i < subdivisions; i++) {
        const newPoints = [];
        for (let j = 0; j < points.length - 1; j++) {
            const p1 = points[j];
            const p2 = points[j + 1];
            const midX = (p1.x + p2.x) / 2;
            const midY = (p1.y + p2.y) / 2 + (random() - 0.5) * scale * roughness;
            newPoints.push(p1);
            newPoints.push({ x: midX, y: midY });
        }
        newPoints.push(points[points.length - 1]);
        points = newPoints;
        scale *= 0.5;
    }

    // Clamp Y values
    points = points.map(p => ({
        x: p.x,
        y: Math.max(WORLD.HEIGHT - TERRAIN.MAX_HEIGHT, Math.min(WORLD.HEIGHT - TERRAIN.MIN_HEIGHT, p.y)),
    }));

    // Select landing pad positions (avoid edges)
    const pads = [];
    const minPadSegment = 10;
    const maxPadSegment = segmentCount - 10;
    const usedRanges = [];

    for (let p = 0; p < padCount; p++) {
        const padWidthInSegments = Math.ceil(padWidths[p] / segmentWidth);
        let attempts = 0;
        let bestStart = -1;

        while (attempts < 100) {
            const start = Math.floor(random() * (maxPadSegment - minPadSegment - padWidthInSegments)) + minPadSegment;
            const end = start + padWidthInSegments;

            // Check no overlap with existing pads (with buffer)
            const buffer = 8;
            const overlaps = usedRanges.some(r =>
                start - buffer < r.end && end + buffer > r.start
            );

            if (!overlaps) {
                bestStart = start;
                break;
            }
            attempts++;
        }

        if (bestStart === -1) {
            // Fallback: place evenly
            bestStart = Math.floor((p + 1) * segmentCount / (padCount + 1)) - Math.floor(padWidthInSegments / 2);
        }

        const padEnd = bestStart + padWidthInSegments;
        usedRanges.push({ start: bestStart, end: padEnd });

        // Flatten the terrain at pad location
        let avgY = 0;
        for (let i = bestStart; i <= padEnd; i++) {
            avgY += points[i].y;
        }
        avgY /= (padEnd - bestStart + 1);

        for (let i = bestStart; i <= padEnd; i++) {
            points[i].y = avgY;
        }

        pads.push({
            startIdx: bestStart,
            endIdx: padEnd,
            x: points[bestStart].x,
            y: avgY,
            width: points[padEnd].x - points[bestStart].x,
            multiplier: padMultipliers[p] || 2,
        });
    }

    return { points, pads };
}
