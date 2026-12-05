// Fichier généré par scripts/generate-demo-garments.py — ne pas modifier à la main.
import type { NewGarment } from './types';

export type DemoGarment = Omit<NewGarment, 'isActive'> & { imagePath: string };

export const DEMO_GARMENTS: DemoGarment[] = [
  {
    "name": "T-shirt blanc basique",
    "brand": "Uniqlo",
    "size": "M",
    "category": "tops",
    "subcategory": "tshirt_short",
    "colors": [
      "blanc"
    ],
    "formality": 2,
    "seasons": [
      "summer",
      "spring", "autumn"
    ],
    "occasions": [
      "casual",
      "city"
    ],
    "imagePath": "/demo/tee-blanc.svg"
  },
  {
    "name": "T-shirt marinière",
    "brand": "Petit Bateau",
    "size": "M",
    "category": "tops",
    "subcategory": "tshirt_long",
    "colors": [
      "marine"
    ],
    "formality": 2,
    "seasons": [
      "spring", "autumn",
      "winter"
    ],
    "occasions": [
      "casual",
      "city"
    ],
    "imagePath": "/demo/tee-marine-ml.svg"
  },
  {
    "name": "Débardeur côtelé",
    "brand": "Zara",
    "size": "S",
    "category": "tops",
    "subcategory": "tank",
    "colors": [
      "beige"
    ],
    "formality": 2,
    "seasons": [
      "summer"
    ],
    "occasions": [
      "casual",
      "beach"
    ],
    "imagePath": "/demo/debardeur-beige.svg"
  },
  {
    "name": "Pull en maille camel",
    "brand": "Maje",
    "size": "M",
    "category": "sweater",
    "subcategory": null,
    "colors": [
      "camel"
    ],
    "formality": 3,
    "seasons": [],
    "occasions": [
      "city",
      "work"
    ],
    "imagePath": "/demo/pull-camel.svg"
  },
  {
    "name": "Sweat gris chiné",
    "brand": "Nike",
    "size": "M",
    "category": "sweatshirt",
    "subcategory": null,
    "colors": [
      "gris"
    ],
    "formality": 1,
    "seasons": [],
    "occasions": [
      "casual"
    ],
    "imagePath": "/demo/sweat-gris.svg"
  },
  {
    "name": "Blazer noir",
    "brand": "Sandro",
    "size": "38",
    "category": "jacket",
    "subcategory": null,
    "colors": [
      "noir"
    ],
    "formality": 4,
    "seasons": [],
    "occasions": [
      "work",
      "evening"
    ],
    "imagePath": "/demo/veste-noire.svg"
  },
  {
    "name": "Veste en jean",
    "brand": "Levi's",
    "size": "M",
    "category": "jacket",
    "subcategory": null,
    "colors": [
      "denim"
    ],
    "formality": 2,
    "seasons": [
      "summer",
      "spring", "autumn"
    ],
    "occasions": [
      "casual",
      "city"
    ],
    "imagePath": "/demo/veste-jean.svg"
  },
  {
    "name": "Pantalon tailleur noir",
    "brand": "Zara",
    "size": "38",
    "category": "pants",
    "subcategory": null,
    "colors": [
      "noir"
    ],
    "formality": 4,
    "seasons": [],
    "occasions": [
      "work",
      "evening"
    ],
    "imagePath": "/demo/pantalon-noir.svg"
  },
  {
    "name": "Pantalon fluide beige",
    "brand": "Mango",
    "size": "38",
    "category": "pants",
    "subcategory": null,
    "colors": [
      "beige"
    ],
    "formality": 3,
    "seasons": [],
    "occasions": [
      "city",
      "work"
    ],
    "imagePath": "/demo/pantalon-beige.svg"
  },
  {
    "name": "Jean droit brut",
    "brand": "Levi's",
    "size": "28",
    "category": "jeans",
    "subcategory": null,
    "colors": [
      "denim"
    ],
    "formality": 2,
    "seasons": [],
    "occasions": [
      "casual",
      "city"
    ],
    "imagePath": "/demo/jean-brut.svg"
  },
  {
    "name": "Short kaki",
    "brand": "Gap",
    "size": "S",
    "category": "shorts",
    "subcategory": null,
    "colors": [
      "kaki"
    ],
    "formality": 1,
    "seasons": [
      "summer"
    ],
    "occasions": [
      "casual",
      "beach"
    ],
    "imagePath": "/demo/short-kaki.svg"
  },
  {
    "name": "Jupe midi plissée",
    "brand": "Sézane",
    "size": "36",
    "category": "skirt",
    "subcategory": null,
    "colors": [
      "bordeaux"
    ],
    "formality": 3,
    "seasons": [],
    "occasions": [
      "city",
      "evening"
    ],
    "imagePath": "/demo/jupe-bordeaux.svg"
  },
  {
    "name": "Robe fleurie d'été",
    "brand": "Rouje",
    "size": "36",
    "category": "dress",
    "subcategory": null,
    "colors": [
      "rose"
    ],
    "formality": 3,
    "seasons": [
      "summer"
    ],
    "occasions": [
      "city",
      "event",
      "beach"
    ],
    "imagePath": "/demo/robe-rose.svg"
  },
  {
    "name": "Petite robe noire",
    "brand": "Ba&sh",
    "size": "36",
    "category": "dress",
    "subcategory": null,
    "colors": [
      "noir"
    ],
    "formality": 4,
    "seasons": [],
    "occasions": [
      "evening",
      "event"
    ],
    "imagePath": "/demo/robe-noire.svg"
  },
  {
    "name": "Manteau long camel",
    "brand": "Max Mara",
    "size": "38",
    "category": "coat",
    "subcategory": null,
    "colors": [
      "camel"
    ],
    "formality": 4,
    "seasons": [
      "winter"
    ],
    "occasions": [
      "city",
      "work"
    ],
    "imagePath": "/demo/manteau-camel.svg"
  },
  {
    "name": "Sac cabas cuir",
    "brand": "Longchamp",
    "size": "",
    "category": "accessories",
    "subcategory": "bag",
    "colors": [
      "marron"
    ],
    "formality": 3,
    "seasons": [],
    "occasions": [
      "work",
      "city"
    ],
    "imagePath": "/demo/sac-marron.svg"
  },
  {
    "name": "Ceinture en cuir",
    "brand": "Zara",
    "size": "85",
    "category": "accessories",
    "subcategory": "belt",
    "colors": [
      "noir"
    ],
    "formality": 3,
    "seasons": [],
    "occasions": [
      "work",
      "city"
    ],
    "imagePath": "/demo/ceinture-noire.svg"
  },
  {
    "name": "Bonnet en laine",
    "brand": "Uniqlo",
    "size": "",
    "category": "accessories",
    "subcategory": "beanie",
    "colors": [
      "creme"
    ],
    "formality": 1,
    "seasons": [
      "winter"
    ],
    "occasions": [
      "casual"
    ],
    "imagePath": "/demo/bonnet-creme.svg"
  },
  {
    "name": "Casquette",
    "brand": "New Era",
    "size": "",
    "category": "accessories",
    "subcategory": "cap",
    "colors": [
      "marine"
    ],
    "formality": 1,
    "seasons": [
      "summer",
      "spring", "autumn"
    ],
    "occasions": [
      "casual",
      "beach"
    ],
    "imagePath": "/demo/casquette-marine.svg"
  },
  {
    "name": "Lunettes de soleil",
    "brand": "Ray-Ban",
    "size": "",
    "category": "accessories",
    "subcategory": "glasses",
    "colors": [
      "marron"
    ],
    "formality": 2,
    "seasons": [
      "summer",
      "spring", "autumn"
    ],
    "occasions": [
      "casual",
      "city",
      "beach"
    ],
    "imagePath": "/demo/lunettes-ecaille.svg"
  },
  {
    "name": "Boucles d'oreilles dorées",
    "brand": "Agatha",
    "size": "",
    "category": "accessories",
    "subcategory": "earrings",
    "colors": [
      "jaune"
    ],
    "formality": 3,
    "seasons": [],
    "occasions": [
      "evening",
      "event"
    ],
    "imagePath": "/demo/boucles-or.svg"
  },
  {
    "name": "Bague argentée",
    "brand": "Pandora",
    "size": "52",
    "category": "accessories",
    "subcategory": "ring",
    "colors": [
      "gris"
    ],
    "formality": 3,
    "seasons": [],
    "occasions": [
      "evening",
      "city"
    ],
    "imagePath": "/demo/bague-argent.svg"
  },
  {
    "name": "Collier pendentif",
    "brand": "Agatha",
    "size": "",
    "category": "accessories",
    "subcategory": "necklace",
    "colors": [
      "jaune"
    ],
    "formality": 3,
    "seasons": [],
    "occasions": [
      "evening",
      "event"
    ],
    "imagePath": "/demo/collier-or.svg"
  },
  {
    "name": "Baskets blanches",
    "brand": "Adidas",
    "size": "38",
    "category": "shoes",
    "subcategory": "sneakers",
    "colors": [
      "blanc"
    ],
    "formality": 1,
    "seasons": [],
    "occasions": [
      "casual",
      "city"
    ],
    "imagePath": "/demo/baskets-blanches.svg"
  },
  {
    "name": "Bottines à talon",
    "brand": "Minelli",
    "size": "38",
    "category": "shoes",
    "subcategory": "ankle_boots",
    "colors": [
      "noir"
    ],
    "formality": 3,
    "seasons": [],
    "occasions": [
      "city",
      "work"
    ],
    "imagePath": "/demo/bottines-noires.svg"
  },
  {
    "name": "Bottes en cuir",
    "brand": "Bocage",
    "size": "38",
    "category": "shoes",
    "subcategory": "boots",
    "colors": [
      "marron"
    ],
    "formality": 3,
    "seasons": [
      "winter"
    ],
    "occasions": [
      "city",
      "casual"
    ],
    "imagePath": "/demo/bottes-marron.svg"
  },
  {
    "name": "Ballerines vernies",
    "brand": "Repetto",
    "size": "38",
    "category": "shoes",
    "subcategory": "ballerinas",
    "colors": [
      "rose"
    ],
    "formality": 3,
    "seasons": [],
    "occasions": [
      "city",
      "work"
    ],
    "imagePath": "/demo/ballerines-roses.svg"
  },
  {
    "name": "Sandales plates",
    "brand": "Birkenstock",
    "size": "38",
    "category": "shoes",
    "subcategory": "sandals",
    "colors": [
      "beige"
    ],
    "formality": 1,
    "seasons": [
      "summer"
    ],
    "occasions": [
      "casual",
      "beach"
    ],
    "imagePath": "/demo/sandales-beiges.svg"
  },
  {
    "name": "Escarpins rouges",
    "brand": "Jonak",
    "size": "38",
    "category": "shoes",
    "subcategory": "heels",
    "colors": [
      "rouge"
    ],
    "formality": 5,
    "seasons": [],
    "occasions": [
      "evening",
      "event"
    ],
    "imagePath": "/demo/escarpins-rouges.svg"
  }
];
