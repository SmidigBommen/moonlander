import Phaser from 'phaser';

export class CollisionSystem {
    constructor(terrainPoints, pads) {
        this.points = terrainPoints;
        this.pads = pads;
    }

    // Get terrain Y at a given X coordinate using binary search + interpolation
    getTerrainY(x) {
        const pts = this.points;
        if (x <= pts[0].x) return pts[0].y;
        if (x >= pts[pts.length - 1].x) return pts[pts.length - 1].y;

        // Binary search for segment
        let lo = 0;
        let hi = pts.length - 1;
        while (hi - lo > 1) {
            const mid = (lo + hi) >> 1;
            if (pts[mid].x <= x) lo = mid;
            else hi = mid;
        }

        // Interpolate Y
        const p1 = pts[lo];
        const p2 = pts[hi];
        const t = (x - p1.x) / (p2.x - p1.x);
        return p1.y + t * (p2.y - p1.y);
    }

    // Get hull points of lander (transformed by position + rotation)
    getLanderHullPoints(state, width, height) {
        const cx = state.x;
        const cy = state.y;
        const angleRad = Phaser.Math.DegToRad(state.angle);
        const cos = Math.cos(angleRad);
        const sin = Math.sin(angleRad);

        // Hull points relative to center (bottom-heavy for landing detection)
        const hullLocal = [
            { x: 0, y: -height / 2 },        // top center
            { x: -width / 2, y: height / 2 }, // bottom left (foot)
            { x: width / 2, y: height / 2 },  // bottom right (foot)
            { x: 0, y: height / 2 + 2 },      // bottom center (slightly below)
        ];

        return hullLocal.map(p => ({
            x: cx + p.x * cos - p.y * sin,
            y: cy + p.x * sin + p.y * cos,
        }));
    }

    // Check collision: returns { collided, onPad, pad }
    checkCollision(state, width, height) {
        const hullPoints = this.getLanderHullPoints(state, width, height);

        for (const point of hullPoints) {
            const terrainY = this.getTerrainY(point.x);

            if (point.y >= terrainY) {
                // Collision detected — check if on a pad
                const pad = this.getPadAt(point.x);
                return {
                    collided: true,
                    onPad: pad !== null,
                    pad,
                    contactPoint: point,
                };
            }
        }

        return { collided: false, onPad: false, pad: null };
    }

    // Check if X coordinate is within a landing pad
    getPadAt(x) {
        for (const pad of this.pads) {
            if (x >= pad.x && x <= pad.x + pad.width) {
                return pad;
            }
        }
        return null;
    }
}
