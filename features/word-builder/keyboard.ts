export const KEYBOARD_ROWS = [
  ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
  ["J", "K", "L", "M", "N", "O", "P", "Q", "R"],
  ["S", "T", "U", "V", "W", "X", "Y", "Z"],
] as const;

export const ACCENT_VARIANTS: Readonly<Record<string, readonly string[]>> = {
  A: ["À", "Â", "Ä", "Æ"],
  C: ["Ç"],
  E: ["É", "È", "Ê", "Ë"],
  I: ["Î", "Ï"],
  O: ["Ô", "Ö", "Œ"],
  U: ["Ù", "Û", "Ü"],
  Y: ["Ÿ"],
};

export const MAX_LETTERS = 12;

export const KEY_TONES = ["yellow", "coral", "mint", "sky", "pink"] as const;

export type KeyTone = (typeof KEY_TONES)[number];
