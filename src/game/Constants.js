// All tunable game constants
export const WORLD = {
    WIDTH: 960,
    HEIGHT: 640,
    VIEWPORT_WIDTH: 480,
    VIEWPORT_HEIGHT: 320,
};

export const PHYSICS = {
    DEFAULT_GRAVITY: 30,       // pixels/s² (moon-like, tuned per level)
    THRUST_POWER: 80,          // pixels/s² when thrusting
    ROTATION_SPEED: 150,       // degrees/s
    ROTATION_DAMPING: 0.92,    // angular velocity decay per frame
    MAX_VELOCITY: 200,         // max speed cap
};

export const LANDING = {
    MAX_VY: 1.5,               // max vertical speed for safe landing (px/frame at 60fps → ~90px/s)
    MAX_VX: 0.5,               // max horizontal speed for safe landing
    MAX_ANGLE: 15,             // max degrees from vertical
    // Converted to per-second values used in physics
    MAX_VY_PER_SEC: 90,
    MAX_VX_PER_SEC: 30,
};

export const FUEL = {
    DEFAULT_MAX: 1000,
    BURN_RATE: 150,            // fuel units per second while thrusting
};

export const TERRAIN = {
    SUBDIVISIONS: 7,           // 2^7 = 128 segments
    DEFAULT_ROUGHNESS: 0.3,
    MIN_HEIGHT: 100,           // minimum terrain height from bottom
    MAX_HEIGHT: 450,           // maximum terrain height from bottom
};

export const LANDER = {
    WIDTH: 16,
    HEIGHT: 16,
    START_X_FRACTION: 0.15,    // fraction of world width for start X
    START_Y: 60,               // pixels from top
};

export const SCORE = {
    BASE_LANDING: 100,
    FUEL_BONUS_MULTIPLIER: 0.5, // points per fuel unit remaining
};
