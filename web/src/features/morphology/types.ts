export const Height = { Petite: 'petite', Average: 'average', Tall: 'tall' } as const;
export type Height = (typeof Height)[keyof typeof Height];

export const Build = { Slim: 'slim', InShape: 'in_shape', Average: 'average', Curvy: 'curvy' } as const;
export type Build = (typeof Build)[keyof typeof Build];

export const BodyShape = { H: 'h', X: 'x', A: 'a', V: 'v', O: 'o', Unknown: 'unknown' } as const;
export type BodyShape = (typeof BodyShape)[keyof typeof BodyShape];

export const BodyPart = {
  Waist: 'waist', Legs: 'legs', Arms: 'arms', Shoulders: 'shoulders', Hips: 'hips', Bust: 'bust', Belly: 'belly', Thighs: 'thighs',
} as const;
export type BodyPart = (typeof BodyPart)[keyof typeof BodyPart];

export interface Morphology {
  height: Height | null;
  build: Build | null;
  bodyShape: BodyShape | null;
  /** Parties que l'on souhaite mettre en valeur. */
  highlight: BodyPart[];
  /** Parties que l'on préfère ne pas accentuer. */
  downplay: BodyPart[];
}

export interface MorphologyRow {
  user_id: string;
  height: Height | null;
  build: Build | null;
  body_shape: BodyShape | null;
  highlight: BodyPart[];
  downplay: BodyPart[];
}

/** Format attendu par l'API de l'IA. */
export interface MorphologyDto {
  height: Height | null;
  build: Build | null;
  body_shape: BodyShape | null;
  highlight: BodyPart[];
  downplay: BodyPart[];
}
