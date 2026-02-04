// Application constants
export const APP_NAME = "Constellation of Good";
export const APP_VERSION = "0.1.0";

// API
export const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";
export const API_TIMEOUT = 30000; // 30 seconds

// Galaxy
export const GALAXY_CAMERA_POSITION: [number, number, number] = [0, 2.5, 8];
export const GALAXY_CAMERA_FOV = 55;
export const GALAXY_BACKGROUND_COLOR = "#000010";

// Stars
export const DEFAULT_STAR_SIZE = 0.35;
export const DEFAULT_STAR_COLOR = "#FFD966";
export const HERO_STARS_COUNT = 3;
export const INSTANCED_STARS_COUNT = 5;
export const BACKGROUND_STARS_COUNT = 800;
export const SPACE_DUST_COUNT = 150;
export const COMETS_COUNT = 3;

// Categories
export const DEED_CATEGORIES = [
  "care",
  "empathy",
  "responsibility",
  "ecology",
  "generosity",
  "self_control",
  "emotional_support",
  "leadership",
  "community",
] as const;

// UI
export const TOAST_DURATION = 3000; // 3 seconds
export const ANIMATION_DURATION = 300; // 300ms
