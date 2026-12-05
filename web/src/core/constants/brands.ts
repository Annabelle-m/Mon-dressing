/** Marques connues proposées en auto-complétion (en plus de celles déjà saisies). */
export const KNOWN_BRANDS: readonly string[] = [
  'Adidas', 'Agatha', 'Aigle', 'Alexander McQueen', 'American Vintage', 'Armani', 'Asos', 'Ba&sh', 'Balenciaga', 'Balmain',
  'Barbour', 'Bershka', 'Birkenstock', 'Bocage', 'Bonpoint', 'Bottega Veneta', 'Burberry', 'Bulgari', 'Calvin Klein', 'Camper',
  'Carhartt', 'Cartier', 'Celine', 'Chanel', 'Chloé', 'Christian Louboutin', 'Clarks', 'Closed', 'Comptoir des Cotonniers', 'Converse',
  'COS', 'Dior', 'Desigual', 'Dr. Martens', 'Eden Park', 'Etam', 'Etro', 'Fendi', 'Fila', 'Fred Perry',
  'Furla', 'Gap', 'Givenchy', 'Gucci', 'Guess', 'H&M', 'Hermès', 'Hugo Boss', 'IKKS', 'Isabel Marant',
  'Jacquemus', 'Jonak', 'Kaporal', 'Kenzo', 'Kiabi', 'Lacoste', "Le Slip Français", "Levi's", 'Longchamp', 'Louis Vuitton',
  'Mango', 'Marc Jacobs', 'Marella', 'Max Mara', 'Maje', 'Michael Kors', 'Minelli', 'Miu Miu', 'Monoprix', 'Monki',
  'Moncler', 'Mulberry', 'New Balance', 'New Era', 'Nike', 'Noisy May', 'Only', 'Pandora', 'Patagonia', 'Petit Bateau',
  'Pimkie', 'Prada', 'Primark', 'Promod', 'Puma', 'Ralph Lauren', 'Ray-Ban', 'Reebok', 'Repetto', 'Reiss',
  'Rouje', 'Sandro', 'Salomon', 'Saint Laurent', 'Sézane', 'Shein', 'Stradivarius', 'Stella McCartney', 'Superga', 'Superdry',
  'The Kooples', 'Timberland', 'Tommy Hilfiger', 'Toms', 'Uniqlo', 'Vans', 'Veja', 'Vero Moda', 'Versace', 'Weekday',
  'Zadig & Voltaire', 'Zara', 'Zalando',
];
export const BRAND_SUGGEST_MIN_CHARS = 2;
export const BRAND_SUGGEST_MAX = 6;
/** Hauteur estimée d'une ligne de suggestion et de la barre de navigation, pour décider d'ouvrir la liste vers le haut. */
export const BRAND_OPTION_HEIGHT_PX = 48;
export const BRAND_LIST_PADDING_PX = 16;
export const BOTTOM_NAV_HEIGHT_PX = 64;
/** Délai avant de refermer la liste quand le champ perd le focus : laisse le temps de toucher une suggestion. */
export const BRAND_BLUR_CLOSE_DELAY_MS = 150;
