import { BRAND_SUGGEST_MAX, BRAND_SUGGEST_MIN_CHARS, KNOWN_BRANDS } from '@/core/constants/brands';
import { normalizeText } from '@/core/utils/text';

export interface BrandSuggestion {
  name: string;
  /** Vrai si la marque est déjà utilisée dans le dressing. */
  fromWardrobe: boolean;
}

const rank = (name: string, query: string): number => {
  const normalized = normalizeText(name);
  if (normalized.startsWith(query)) return 0;
  return normalized.split(/\s+/).some((word) => word.startsWith(query)) ? 1 : 2;
};

/**
 * Suggestions à partir de 2 lettres : d'abord les marques déjà renseignées,
 * puis les marques connues ; celles qui commencent par la saisie passent en premier.
 */
export function suggestBrands(input: string, wardrobeBrands: string[]): BrandSuggestion[] {
  const query = normalizeText(input);
  if (query.length < BRAND_SUGGEST_MIN_CHARS) return [];

  const own = [...new Set(wardrobeBrands.map((b) => b.trim()).filter(Boolean))];
  const ownKeys = new Set(own.map(normalizeText));
  const candidates: BrandSuggestion[] = [
    ...own.map((name) => ({ name, fromWardrobe: true })),
    ...KNOWN_BRANDS.filter((name) => !ownKeys.has(normalizeText(name))).map((name) => ({ name, fromWardrobe: false })),
  ];

  return candidates
    .filter((c) => normalizeText(c.name).includes(query) && normalizeText(c.name) !== query)
    .sort((a, b) => Number(b.fromWardrobe) - Number(a.fromWardrobe) || rank(a.name, query) - rank(b.name, query) || a.name.localeCompare(b.name))
    .slice(0, BRAND_SUGGEST_MAX);
}
