/**
 * Precision SVG paths for GSAP MorphSVGPlugin choreography.
 * All stage shapes share a normalized 400x400 coordinate space centered at (200, 200).
 */
export const STAGE_SHAPES = {
  // 01 — Circle / Nucleus
  circle:
    'M 200 72 C 270.7 72 328 129.3 328 200 C 328 270.7 270.7 328 200 328 C 129.3 328 72 270.7 72 200 C 72 129.3 129.3 72 200 72 Z',
  // 02 — Soft rounded squircle / Modular grid frame
  squircle:
    'M 200 68 C 304 68 332 96 332 200 C 332 304 304 332 200 332 C 96 332 68 304 68 200 C 68 96 96 68 200 68 Z',
  // 03 — Dynamic 4-point spark star / Motion & speed
  star4:
    'M 200 44 C 218 148 252 182 356 200 C 252 218 218 252 200 356 C 182 252 148 218 44 200 C 148 182 182 148 200 44 Z',
  // 04 — Rounded Hexagon / Production Architecture Shield
  hexagon:
    'M 200 58 C 214 58 310 113 317 125 C 324 137 324 263 317 275 C 310 287 214 342 200 342 C 186 342 90 287 83 275 C 76 263 76 137 83 125 C 90 113 186 58 200 58 Z',
} as const

export const HERO_BLOBS = {
  soft:
    'M 200 38 C 276 28 342 74 360 150 C 378 226 350 318 272 354 C 194 390 100 364 56 292 C 12 220 20 118 82 70 C 124 38 158 44 200 38 Z',
  dynamic:
    'M 204 28 C 294 42 368 98 358 186 C 348 274 294 360 206 372 C 118 384 34 328 28 238 C 22 148 64 56 146 34 C 170 28 186 25 204 28 Z',
  sharp:
    'M 200 20 C 312 20 380 88 380 200 C 380 312 312 380 200 380 C 88 380 20 312 20 200 C 20 88 88 20 200 20 Z',
} as const

/**
 * Full-width section divider paths (viewBox="0 0 1440 120").
 */
export const DIVIDER_PATHS = {
  arcStart: 'M 0 28 Q 720 112 1440 28 L 1440 120 L 0 120 Z',
  arcFlat: 'M 0 78 Q 720 74 1440 78 L 1440 120 L 0 120 Z',
  arcEnd: 'M 0 96 Q 720 12 1440 96 L 1440 120 L 0 120 Z',

  waveStart: 'M 0 54 C 360 118 720 -8 1080 62 C 1260 96 1380 68 1440 48 L 1440 120 L 0 120 Z',
  waveEnd: 'M 0 76 C 360 12 720 116 1080 42 C 1260 8 1380 56 1440 82 L 1440 120 L 0 120 Z',

  notchStart: 'M 0 92 L 560 92 Q 720 18 880 92 L 1440 92 L 1440 120 L 0 120 Z',
  notchEnd: 'M 0 42 L 560 42 Q 720 114 880 42 L 1440 42 L 1440 120 L 0 120 Z',
} as const

/**
 * Normalized 64x64 capability icon frame morph pairs.
 */
export const ICON_FRAME_SHAPES = {
  circle:
    'M 32 6 C 46.36 6 58 17.64 58 32 C 58 46.36 46.36 58 32 58 C 17.64 58 6 46.36 6 32 C 6 17.64 17.64 6 32 6 Z',
  squircle:
    'M 32 5 C 52 5 59 12 59 32 C 59 52 52 59 32 59 C 12 59 5 52 5 32 C 5 12 12 5 32 5 Z',
  diamond:
    'M 32 3 C 36 3 61 28 61 32 C 61 36 36 61 32 61 C 28 61 3 36 3 32 C 3 28 28 3 32 3 Z',
  hex:
    'M 32 4 C 36 4 56 15 58 19 C 60 23 60 41 58 45 C 56 49 36 60 32 60 C 28 60 8 49 6 45 C 4 41 4 23 6 19 C 8 15 28 4 32 4 Z',
} as const

/**
 * Normalized 24x24 scroll-rail marker shapes.
 */
export const RAIL_MARKER_SHAPES = {
  circle: 'M 12 3 C 17 3 21 7 21 12 C 21 17 17 21 12 21 C 7 21 3 17 3 12 C 3 7 7 3 12 3 Z',
  diamond: 'M 12 2 C 13.5 2 22 10.5 22 12 C 22 13.5 13.5 22 12 22 C 10.5 22 2 13.5 2 12 C 2 10.5 10.5 2 12 2 Z',
  squircle: 'M 12 3 C 19 3 21 5 21 12 C 21 19 19 21 12 21 C 5 21 3 19 3 12 C 3 5 5 3 12 3 Z',
  star4: 'M 12 1.5 C 13.5 8.5 15.5 10.5 22.5 12 C 15.5 13.5 13.5 15.5 12 22.5 C 10.5 15.5 8.5 13.5 1.5 12 C 8.5 10.5 10.5 8.5 12 1.5 Z',
} as const

export type StageShapeKey = keyof typeof STAGE_SHAPES
