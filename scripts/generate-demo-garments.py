#!/usr/bin/env python3
"""Génère les illustrations SVG et la liste TypeScript des vêtements d'exemple.

Usage : python3 scripts/generate-demo-garments.py
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SVG_DIR = ROOT / "web" / "public" / "demo"
TS_FILE = ROOT / "web" / "src" / "features" / "wardrobe" / "demoGarments.ts"
BACKGROUND = "#EFE3D6"
STROKE = "rgba(74,44,35,0.35)"

SLEEVELESS = "M110 60 L130 60 Q150 110 170 60 L190 60 L200 130 L210 330 L90 330 L100 130 Z"
SHORT_SLEEVE = "M95 70 L135 55 Q150 75 165 55 L205 70 L255 120 L225 150 L205 135 L205 330 L95 330 L95 135 L75 150 L45 120 Z"
LONG_SLEEVE = "M95 70 L135 55 Q150 75 165 55 L205 70 L265 300 L235 308 L205 170 L205 330 L95 330 L95 170 L65 308 L35 300 Z"
COAT = "M90 60 L135 48 Q150 70 165 48 L210 60 L272 330 L240 338 L210 180 L212 372 L88 372 L90 180 L60 338 L28 330 Z"
PANTS = "M100 50 L200 50 L215 360 L160 360 L150 130 L140 360 L85 360 Z"
SHORTS = "M95 90 L205 90 L215 230 L160 230 L150 160 L140 230 L85 230 Z"
SKIRT = "M105 80 L195 80 L240 320 L60 320 Z"
DRESS = "M120 50 L135 50 Q150 90 165 50 L180 50 L190 150 L250 340 L50 340 L110 150 Z"
SNEAKER = "M50 250 L110 228 L150 250 L230 250 Q272 256 272 292 L272 306 L50 306 Z"
ANKLE_BOOT = "M105 90 L175 90 L175 235 L250 255 Q276 262 276 296 L276 312 L105 312 Z"
BOOT = "M105 40 L178 40 L178 225 L250 250 Q276 258 276 294 L276 312 L105 312 Z"
BALLERINA = "M55 270 Q100 235 150 262 Q215 262 255 280 Q275 290 255 305 L70 305 Q45 300 55 270 Z"
HEEL = "M60 140 L108 140 L120 225 L248 258 Q270 266 262 284 L132 268 L112 335 L92 335 L98 262 L60 246 Z"
SANDAL_SOLE = "M45 290 L255 290 Q282 292 280 306 L45 306 Z"


def shape(d, fill, extra=""):
    return f'<path d="{d}" fill="{fill}" stroke="{STROKE}" stroke-width="3" stroke-linejoin="round"/>{extra}'


def line(d, w=3):
    return f'<path d="{d}" fill="none" stroke="{STROKE}" stroke-width="{w}" stroke-linecap="round"/>'


def art(kind, c):
    if kind == "tshirt_short": return shape(SHORT_SLEEVE, c, line("M135 55 Q150 85 165 55"))
    if kind == "tshirt_long": return shape(LONG_SLEEVE, c, line("M135 55 Q150 85 165 55"))
    if kind == "tank": return shape(SLEEVELESS, c)
    if kind == "sweater": return shape(LONG_SLEEVE, c, line("M95 318 H205") + line("M35 300 L65 308") + line("M135 55 Q150 90 165 55", 5))
    if kind == "sweatshirt": return shape(LONG_SLEEVE, c, line("M120 250 H180 V300 H120 Z") + line("M135 55 Q150 100 165 55", 5))
    if kind == "jacket": return shape(LONG_SLEEVE, c, line("M150 75 V330") + line("M135 55 L150 120 L165 55") + line("M120 200 H140 V230 H120 Z"))
    if kind == "coat": return shape(COAT, c, line("M150 72 V372") + line("M135 52 L150 130 L165 52") + line("M135 190 h5") + line("M135 230 h5"))
    if kind == "pants": return shape(PANTS, c, line("M100 50 L200 50") + line("M150 50 V130"))
    if kind == "jeans": return shape(PANTS, c, line("M100 70 H200") + line("M110 78 Q125 105 140 80") + line("M150 50 V130"))
    if kind == "shorts": return shape(SHORTS, c, line("M150 90 V160"))
    if kind == "skirt": return shape(SKIRT, c, line("M105 100 H195"))
    if kind == "dress": return shape(DRESS, c, line("M112 150 H188"))
    if kind == "bag": return shape("M70 160 H230 V320 H70 Z", c, line("M110 160 Q110 90 150 90 Q190 90 190 160", 6) + '<rect x="135" y="190" width="30" height="22" rx="4" fill="none" stroke="%s" stroke-width="3"/>' % STROKE)
    if kind == "belt": return shape("M30 190 H270 V218 H30 Z", c, '<rect x="125" y="184" width="50" height="40" rx="6" fill="none" stroke="%s" stroke-width="5"/>' % STROKE)
    if kind == "beanie": return shape("M80 235 Q80 105 150 105 Q220 105 220 235 Z", c, '<rect x="78" y="215" width="144" height="40" rx="10" fill="%s" stroke="%s" stroke-width="3"/>' % (c, STROKE) + '<circle cx="150" cy="98" r="14" fill="%s" stroke="%s" stroke-width="3"/>' % (c, STROKE))
    if kind == "cap": return shape("M80 235 Q80 125 150 125 Q220 125 220 235 Z", c, shape("M205 228 Q285 228 290 255 L195 255 Z", c) + line("M150 125 V230"))
    if kind == "glasses": return '<g fill="none" stroke="%s" stroke-width="9"><circle cx="105" cy="200" r="42"/><circle cx="195" cy="200" r="42"/><path d="M147 195 Q150 185 153 195"/></g>' % c
    if kind == "earrings": return '<g fill="%s" stroke="%s" stroke-width="3"><circle cx="110" cy="170" r="10"/><circle cx="110" cy="215" r="22"/><circle cx="190" cy="170" r="10"/><circle cx="190" cy="215" r="22"/></g>' % (c, STROKE)
    if kind == "ring": return '<g fill="none" stroke="%s" stroke-width="14"><ellipse cx="150" cy="235" rx="48" ry="52"/></g><circle cx="150" cy="165" r="22" fill="#F6E7F0" stroke="%s" stroke-width="3"/>' % (c, STROKE)
    if kind == "necklace": return '<path d="M70 110 Q150 330 230 110" fill="none" stroke="%s" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="235" r="20" fill="%s" stroke="%s" stroke-width="3"/>' % (c, c, STROKE)
    if kind == "sneakers": return shape(SNEAKER, c, line("M50 290 H272", 5) + line("M120 236 l14 -8 M140 246 l14 -8"))
    if kind == "ankle_boots": return shape(ANKLE_BOOT, c, line("M105 296 H276", 5))
    if kind == "boots": return shape(BOOT, c, line("M105 296 H276", 5) + line("M105 70 H178"))
    if kind == "ballerinas": return shape(BALLERINA, c, line("M85 272 Q150 250 215 272"))
    if kind == "heels": return shape(HEEL, c)
    if kind == "sandals": return shape(SANDAL_SOLE, c, line("M90 290 Q150 215 215 290", 9) + line("M130 290 V250", 9))
    raise ValueError(kind)


# (slug, nom, marque, taille, catégorie, sous-catégorie, couleur (nom), hex, formalité, saisons, occasions)
ITEMS = [
    ("tee-blanc", "T-shirt blanc basique", "Uniqlo", "M", "tops", "tshirt_short", "blanc", "#FFFFFF", 2, ["summer", "mid_season"], ["casual", "city"]),
    ("tee-marine-ml", "T-shirt marinière", "Petit Bateau", "M", "tops", "tshirt_long", "marine", "#2B3A67", 2, ["mid_season", "winter"], ["casual", "city"]),
    ("debardeur-beige", "Débardeur côtelé", "Zara", "S", "tops", "tank", "beige", "#D9C3A5", 2, ["summer"], ["casual", "beach"]),
    ("pull-camel", "Pull en maille camel", "Maje", "M", "sweater", None, "camel", "#B98A5B", 3, [], ["city", "work"]),
    ("sweat-gris", "Sweat gris chiné", "Nike", "M", "sweatshirt", None, "gris", "#A7A7AD", 1, [], ["casual"]),
    ("veste-noire", "Blazer noir", "Sandro", "38", "jacket", None, "noir", "#262626", 4, [], ["work", "evening"]),
    ("veste-jean", "Veste en jean", "Levi's", "M", "jacket", None, "denim", "#5C7BA6", 2, ["summer", "mid_season"], ["casual", "city"]),
    ("pantalon-noir", "Pantalon tailleur noir", "Zara", "38", "pants", None, "noir", "#2A2A2A", 4, [], ["work", "evening"]),
    ("pantalon-beige", "Pantalon fluide beige", "Mango", "38", "pants", None, "beige", "#D6C2A3", 3, [], ["city", "work"]),
    ("jean-brut", "Jean droit brut", "Levi's", "28", "jeans", None, "denim", "#3F5A82", 2, [], ["casual", "city"]),
    ("short-kaki", "Short kaki", "Gap", "S", "shorts", None, "kaki", "#8A8B5C", 1, ["summer"], ["casual", "beach"]),
    ("jupe-bordeaux", "Jupe midi plissée", "Sézane", "36", "skirt", None, "bordeaux", "#6E1F2E", 3, [], ["city", "evening"]),
    ("robe-rose", "Robe fleurie d'été", "Rouje", "36", "dress", None, "rose", "#E8A9B8", 3, ["summer"], ["city", "event", "beach"]),
    ("robe-noire", "Petite robe noire", "Ba&sh", "36", "dress", None, "noir", "#222222", 4, [], ["evening", "event"]),
    ("manteau-camel", "Manteau long camel", "Max Mara", "38", "coat", None, "camel", "#B08A5E", 4, ["winter"], ["city", "work"]),
    ("sac-marron", "Sac cabas cuir", "Longchamp", "", "accessories", "bag", "marron", "#7A4B2E", 3, [], ["work", "city"]),
    ("ceinture-noire", "Ceinture en cuir", "Zara", "85", "accessories", "belt", "noir", "#2C2C2C", 3, [], ["work", "city"]),
    ("bonnet-creme", "Bonnet en laine", "Uniqlo", "", "accessories", "beanie", "creme", "#EDE2CC", 1, ["winter"], ["casual"]),
    ("casquette-marine", "Casquette", "New Era", "", "accessories", "cap", "marine", "#2B3A67", 1, ["summer", "mid_season"], ["casual", "beach"]),
    ("lunettes-ecaille", "Lunettes de soleil", "Ray-Ban", "", "accessories", "glasses", "marron", "#4A2C23", 2, ["summer", "mid_season"], ["casual", "city", "beach"]),
    ("boucles-or", "Boucles d'oreilles dorées", "Agatha", "", "accessories", "earrings", "jaune", "#D4AF37", 3, [], ["evening", "event"]),
    ("bague-argent", "Bague argentée", "Pandora", "52", "accessories", "ring", "gris", "#C0C0C8", 3, [], ["evening", "city"]),
    ("collier-or", "Collier pendentif", "Agatha", "", "accessories", "necklace", "jaune", "#D4AF37", 3, [], ["evening", "event"]),
    ("baskets-blanches", "Baskets blanches", "Adidas", "38", "shoes", "sneakers", "blanc", "#F8F8F8", 1, [], ["casual", "city"]),
    ("bottines-noires", "Bottines à talon", "Minelli", "38", "shoes", "ankle_boots", "noir", "#262626", 3, [], ["city", "work"]),
    ("bottes-marron", "Bottes en cuir", "Bocage", "38", "shoes", "boots", "marron", "#6B4226", 3, ["winter"], ["city", "casual"]),
    ("ballerines-roses", "Ballerines vernies", "Repetto", "38", "shoes", "ballerinas", "rose", "#E8A9B8", 3, [], ["city", "work"]),
    ("sandales-beiges", "Sandales plates", "Birkenstock", "38", "shoes", "sandals", "beige", "#CDB48E", 1, ["summer"], ["casual", "beach"]),
    ("escarpins-rouges", "Escarpins rouges", "Jonak", "38", "shoes", "heels", "rouge", "#B3202E", 5, [], ["evening", "event"]),
]


def svg(kind, color):
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400">'
        f'<rect width="300" height="400" fill="{BACKGROUND}"/>{art(kind, color)}</svg>'
    )


def main():
    SVG_DIR.mkdir(parents=True, exist_ok=True)
    rows = []
    for slug, name, brand, size, cat, sub, color_name, hexa, formality, seasons, occasions in ITEMS:
        (SVG_DIR / f"{slug}.svg").write_text(svg(sub or cat, hexa), encoding="utf-8")
        rows.append({
            "name": name, "brand": brand, "size": size, "category": cat, "subcategory": sub,
            "colors": [color_name], "formality": formality, "seasons": seasons, "occasions": occasions,
            "imagePath": f"/demo/{slug}.svg",
        })
    body = json.dumps(rows, ensure_ascii=False, indent=2)
    TS_FILE.write_text(
        "// Fichier généré par scripts/generate-demo-garments.py — ne pas modifier à la main.\n"
        "import type { NewGarment } from './types';\n\n"
        "export type DemoGarment = Omit<NewGarment, 'isActive'> & { imagePath: string };\n\n"
        f"export const DEMO_GARMENTS: DemoGarment[] = {body};\n",
        encoding="utf-8",
    )
    print(len(rows), "vêtements générés")


if __name__ == "__main__":
    main()
