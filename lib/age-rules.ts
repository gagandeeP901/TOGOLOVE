// CLIENT KA NAYA RULE (contract mein abhi nahi hai).
// Contract mein min_age = 26 sabke liye hai.
// Client ne bola: women 23+, men 26+.
// Jab contract update ho jaye, ye values /config se aani chahiye
// aur ye file hata di jayegi.
export const MIN_AGE_BY_GENDER = { female: 23, male: 26 } as const;

export const LOWEST_MIN_AGE = Math.min(...Object.values(MIN_AGE_BY_GENDER));

export function minAgeFor(gender: string, fallback: number): number {
  if (gender === "female") return MIN_AGE_BY_GENDER.female;
  if (gender === "male") return MIN_AGE_BY_GENDER.male;
  return fallback;
}