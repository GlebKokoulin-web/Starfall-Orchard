export const GAME_WIDTH = 960;
export const GAME_HEIGHT = 540;

export const ELEMENTS = {
  fire: { color: 0xff6b35, speed: 500, damage: 20, label: "Огонь" },
  ice: { color: 0x7fdbff, speed: 400, damage: 15, label: "Лёд" },
  water: { color: 0x3d5afe, speed: 450, damage: 12, label: "Вода" },
} as const;

export type ElementType = keyof typeof ELEMENTS;
