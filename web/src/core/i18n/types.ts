import type { GarmentCategory, Occasion, Season, Subcategory } from '../constants/garment';

/** Libellés des valeurs métier (catégories, types, couleurs, saisons, styles). */
export interface Labels {
  category: Record<GarmentCategory, string>;
  subcategory: Record<Subcategory, string>;
  /** Clé = identifiant de couleur envoyé au serveur (ex. « noir »). */
  color: Record<string, string>;
  season: Record<Season, string>;
  occasion: Record<Occasion, string>;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  title: string;
  updated: string;
  sections: LegalSection[];
}

export interface LegalDocuments {
  terms: LegalDocument;
  privacy: LegalDocument;
}
