export const ROUTES = {
  login: '/login',
  resetPassword: '/reset-password',
  home: '/',
  wardrobe: '/wardrobe',
  wardrobeAdd: '/wardrobe/add',
  outfits: '/outfits',
  outfitNew: '/outfits/new',
  outfitCompose: '/outfits/compose',
  outfitDetail: '/outfits/:id',
  stylist: '/stylist',
  favorites: '/favorites',
  profile: '/profile',
} as const;

export const outfitDetailPath = (id: string): string => `/outfits/${id}`;
