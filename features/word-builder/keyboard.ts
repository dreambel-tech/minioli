export const KEYBOARD_ROWS = [
  ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
  ["J", "K", "L", "M", "N", "O", "P", "Q", "R"],
  ["S", "T", "U", "V", "W", "X", "Y", "Z"],
] as const;

export const ACCENT_KEYS = [
  "À",
  "Â",
  "Ä",
  "Æ",
  "Ç",
  "É",
  "È",
  "Ê",
  "Ë",
  "Î",
  "Ï",
  "Ô",
  "Ö",
  "Œ",
  "Ù",
  "Û",
  "Ü",
  "Ÿ",
] as const;

export const MAX_LETTERS = 12;

export const KEY_TONES = ["yellow", "coral", "mint", "sky", "pink"] as const;

export type KeyTone = (typeof KEY_TONES)[number];
