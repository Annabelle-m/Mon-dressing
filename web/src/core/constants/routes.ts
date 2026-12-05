export const ROUTES = {
  login: '/login',
  resetPassword: '/reset-password',
  home: '/',
  wardrobe: '/wardrobe',
  wardrobeAdd: '/wardrobe/add',
  garmentDetail: '/wardrobe/:id',
  outfits: '/outfits',
  outfitNew: '/outfits/new',
  outfitCompose: '/outfits/compose',
  outfitDetail: '/outfits/:id',
  stylist: '/stylist',
  favorites: '/favorites',
  profile: '/profile',
} as const;

export const garmentDetailPath = (id: string): string => `/wardrobe/${id}`;
export const outfitDetailPath = (id: string): string => `/outfits/${id}`;
