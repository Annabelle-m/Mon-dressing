export const ROUTES = {
  login: '/login',
  resetPassword: '/reset-password',
  home: '/',
  wardrobe: '/wardrobe',
  wardrobeAdd: '/wardrobe/add',
  wardrobeForgotten: '/wardrobe/forgotten',
  garmentDetail: '/wardrobe/:id',
  outfits: '/outfits',
  outfitNew: '/outfits/new',
  outfitCompose: '/outfits/compose',
  outfitDetail: '/outfits/:id',
  stylist: '/stylist',
  favorites: '/favorites',
  profile: '/profile',
  morphology: '/profile/morphology',
  hiddenCategories: '/profile/categories',
  legal: '/profile/legal/:doc',
} as const;

export const garmentDetailPath = (id: string): string => `/wardrobe/${id}`;
export const outfitDetailPath = (id: string): string => `/outfits/${id}`;

export const LegalDoc = { Terms: 'terms', Privacy: 'privacy' } as const;
export type LegalDoc = (typeof LegalDoc)[keyof typeof LegalDoc];
export const legalPath = (doc: LegalDoc): string => `/profile/legal/${doc}`;
