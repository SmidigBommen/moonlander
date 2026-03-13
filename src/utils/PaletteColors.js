// NES-inspired 8-bit color palette
export const COLORS = {
    // Backgrounds
    BLACK:        0x000000,
    DARK_BLUE:    0x0c0c3e,
    NIGHT_SKY:    0x0a0a2a,

    // Greys
    WHITE:        0xfcfcfc,
    LIGHT_GREY:   0xbcbcbc,
    MID_GREY:     0x7c7c7c,
    DARK_GREY:    0x4c4c4c,
    CHARCOAL:     0x2c2c2c,

    // Reds / Oranges
    RED:          0xcc0000,
    BRIGHT_RED:   0xfc0000,
    ORANGE:       0xfc7c00,
    DARK_ORANGE:  0xcc4400,
    YELLOW:       0xfcfc00,
    LIGHT_YELLOW: 0xfcfc7c,

    // Greens
    GREEN:        0x00bc00,
    BRIGHT_GREEN: 0x00fc00,
    DARK_GREEN:   0x007c00,

    // Blues
    BLUE:         0x0000fc,
    LIGHT_BLUE:   0x3cbcfc,
    SKY_BLUE:     0x6888fc,
    CYAN:         0x00fcfc,

    // Other
    PURPLE:       0x8c00bc,
    PINK:         0xfc00fc,
    BROWN:        0x8c4c00,
    TAN:          0xcc9c00,

    // Terrain
    MOON_SURFACE: 0x9c9c9c,
    MOON_FILL:    0x4c4c4c,
    MOON_DARK:    0x2c2c2c,

    // Landing pad
    PAD_COLOR:    0xfcfc00,
    PAD_BEACON:   0xfc0000,
};

// Convert hex to CSS string
export function hexToCSS(hex) {
    return '#' + hex.toString(16).padStart(6, '0');
}
