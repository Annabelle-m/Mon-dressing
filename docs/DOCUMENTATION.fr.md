# Mon Dressing : documentation technique

[English](DOCUMENTATION.md) | **Français**

## 1. Vue d'ensemble

Mon Dressing permet de construire un dressing numérique à partir de photos et de générer des tenues avec uniquement les pièces possédées. Le frontend parle directement à Supabase pour les données et à un petit service FastAPI sans état pour tout ce qui touche à l'IA.

```
Navigateur (PWA React)
   |-- Supabase Auth ........ connexion, JWT
   |-- Supabase Postgres .... vêtements, tenues, refus, profil de style (RLS)
   |-- Supabase Storage ..... photos des vêtements (bucket privé)
   |-- Modèle dans le navigateur ... détourage
   '-- FastAPI + Gemini ..... analyse de photo, génération de tenues, chat styliste, usage
```

L'API ne stocke rien. Elle valide le JWT Supabase, reçoit les vêtements et les goûts de l'utilisatrice à chaque requête, et renvoie des résultats. La clé API Gemini n'atteint jamais le navigateur. En production, le backend tourne en fonction Python Vercel (`api/index.py`) montée sous `/api`.

## 2. Modèle de données

Défini dans `supabase/schema.sql` (évolutions dans `supabase/migrations/`).

### `garments`

| Colonne | Remarques |
| --- | --- |
| id, user_id | uuid ; `user_id` vaut `auth.uid()` par défaut |
| name, brand, size | texte |
| category | `tops`, `sweater`, `sweatshirt`, `jacket`, `pants`, `jeans`, `shorts`, `skirt`, `dress`, `coat`, `accessories`, `shoes` |
| subcategory | optionnelle, une valeur autorisée pour la catégorie (par exemple `blazer`, `trench`, `sneakers`, `ring`) |
| colors | text[] issu d'une palette fixe |
| formality | de 1 (très décontracté) à 5 (très habillé) |
| seasons | text[] de `spring`, `summer`, `autumn`, `winter` ; vide = saisons habituelles de ce type de pièce |
| occasions | text[] de `work`, `city`, `evening`, `casual`, `event`, `beach` |
| is_active | une pièce inactive n'est jamais utilisée dans les tenues |
| image_path | chemin dans le bucket `garments` |

### `outfits`

`id`, `user_id`, `title`, `description`, `garment_ids uuid[]`, `occasion`, `season`, `score` (0 à 100), `is_favorite`, `source` (`ai` ou `manual`), `created_at`.

### `disliked_outfits`

`id`, `user_id`, `garment_ids uuid[]`, `created_at`. Les compositions refusées.

### `style_profiles`

Une ligne par utilisatrice : `height`, `build`, `body_shape`, `highlight[]`, `downplay[]` (morphologie), plus `hidden_categories[]` et `hidden_subcategories[]` (ce qu'elle a choisi de masquer).

### Sécurité

- Le Row Level Security est activé sur toutes les tables : chaque utilisatrice ne lit et n'écrit que les lignes où `user_id = auth.uid()`.
- Les photos sont dans un bucket privé, un dossier par utilisatrice (`<user_id>/<uuid>.jpg`). Les politiques de stockage limitent l'accès à son dossier ; le frontend utilise des URL signées à courte durée.
- `delete_my_account()` est une fonction `security definer` qui supprime le compte de l'appelante et, en cascade, toutes ses données.

## 3. Référence de l'API

Tous les points d'accès exigent `Authorization: Bearer <jeton d'accès Supabase>`. La documentation interactive est servie sur `/docs` (en local) et l'API est accessible sous `/api` en production.

### `POST /garments/analyze`

Envoi multipart (`file` : jpeg, png ou webp, 5 Mo max). Renvoie le vêtement détecté :

```json
{ "name": "Blazer marron", "brand": "", "category": "jacket", "subcategory": "blazer",
  "colors": ["marron"], "formality": 4, "seasons": ["autumn", "winter"], "occasions": ["work", "city"] }
```

La marque n'est remplie que si elle est lisible sur la photo. Erreurs : `415` type non supporté, `413` trop lourd, `422` vêtement non reconnu, `502` IA indisponible, `429` quota atteint.

### `POST /outfits/generate`

```json
{
  "garments": [ { "id": "...", "name": "...", "category": "tops", "colors": ["creme"], "formality": 3, "seasons": [], "occasions": [] } ],
  "occasion": "work", "season": "winter", "count": 3,
  "liked": [["id1", "id2"]], "disliked": [["id3", "id4"]],
  "morphology": { "height": "average", "build": "curvy", "body_shape": "h", "highlight": [], "downplay": ["belly"] },
  "language": "fr",
  "focus_id": "identifiant optionnel d'une pièce présente dans chaque tenue"
}
```

Renvoie une liste de `{ garment_ids, score, title, description }`. Erreur `422` si le dressing ne permet pas de nouvelle tenue (pas de haut et de bas ou de robe pour la saison, ou tout a déjà été refusé).

### `POST /stylist/chat`

```json
{ "message": "Trois tenues pour le bureau", "garments": [ ... ], "history": [ { "role": "user", "content": "..." } ],
  "liked": [], "disliked": [], "morphology": null, "language": "fr" }
```

Renvoie :

```json
{ "reply": "...", "garment_ids": ["..."],
  "outfits": [ { "garment_ids": ["..."], "score": 82.5 } ],
  "garment_draft": { "name": "Jean noir", "category": "jeans", "subcategory": null, "colors": ["noir"] } }
```

`outfits` est rempli quand la styliste décide de générer des tenues ; `garment_draft` quand l'utilisatrice dit posséder une pièce et veut l'ajouter. Voir la section 5.

### `POST /usage`

Prend les vêtements, les compositions `liked` et `disliked`, et renvoie pour chaque pièce son nombre de favoris et de refus et un statut (`regular`, `underused` ou `forgotten`).

### `GET /health`

Renvoie `{ "status": "ok" }`.

### Erreur de quota

Quand Gemini répond `429`, l'API renvoie `429` avec un corps structuré pour que l'application affiche un message explicite :

```json
{ "detail": { "code": "ai_quota", "retry_after_seconds": 34 } }
```

Le délai vient de Google (`RetryInfo`, le message ou l'en-tête `Retry-After`) et vaut `null` s'il est inconnu.

## 4. Génération de tenues et scoring

Implémentés dans `backend/app/features/outfits/` sous forme de fonctions pures couvertes par des tests.

**Candidats.** À chaque essai (400 au total), le générateur choisit une base (une robe avec 30 % de probabilité, sinon un haut et un bas ; en hiver un pull ou un sweat peut être superposé à un haut léger), ajoute des chaussures, puis une couche extérieure avec une probabilité selon la saison (printemps 60 %, été 10 %, automne 80 %, hiver 100 %) et au plus deux accessoires de types différents. Seules les pièces actives adaptées à la saison sont utilisées. Avec `focus_id`, la pièce choisie est toujours incluse, même hors saison, et seules les tenues qui la contiennent sont gardées.

**Note de base (0 à 100) :**

| Critère | Poids | Règle |
| --- | --- | --- |
| Harmonie des couleurs | 35 % | Couleurs vives distinctes : 0 donne 1,0, 1 donne 0,8, 2 donne 0,4, 3 ou plus donne 0 |
| Cohérence de formalité | 30 % | 1 moins l'écart de formalité divisé par 4 |
| Adéquation à la saison | 15 % | Part des pièces compatibles avec la saison visée |
| Adéquation à l'occasion | 15 % | Même règle pour l'occasion |
| Complétude | 5 % | Présence d'une couche extérieure et d'un accessoire |

**Ajustements ajoutés à la note de base :**

- **Goûts.** Les pièces, les paires et les couleurs des tenues favorites ajoutent des points, celles des refus en retirent (jusqu'à 20 points). Une tenue identique à une tenue refusée est exclue, et une tenue similaire à 70 % ou plus est pénalisée.
- **Morphologie.** `features/morphology/` note des traits de coupe (taille haute, marque la taille, fluide, volume…) selon la taille, le gabarit, la forme du corps et les zones à valoriser ou à adoucir. Les barèmes sont dans `weights.py`.
- **Mise en avant des pièces peu portées.** Dès que l'utilisatrice a au moins 3 tenues favorites, les pièces utilisées au plus une fois dans les favoris gagnent quelques points (6 par pièce, 12 au maximum) pour revenir en rotation.

**Sélection.** Un léger aléa varie les résultats d'une génération à l'autre. Les meilleurs candidats sont gardés, en privilégiant des pièces principales différentes. Gemini rédige ensuite un titre et une courte description ; en cas d'échec (sauf quota atteint, qui est signalé), un texte simple de repli est utilisé.

**Pièces oubliées.** Une pièce est « peu portée » si elle apparaît dans au plus un favori, et « oubliée » si elle a été refusée au moins 3 fois et plus souvent qu'aimée. L'application liste les pièces oubliées pour pouvoir les vendre ou les donner.

## 5. Utilisation de l'IA

- **Analyse de photo.** Gemini vision reçoit l'image et un prompt listant les valeurs autorisées. La réponse est nettoyée côté serveur : catégories, couleurs, saisons ou occasions inconnues supprimées, formalité bornée de 1 à 5, marque nettoyée.
- **Textes des tenues.** Un appel Gemini par génération rédige les titres et descriptions.
- **Chat styliste.** Un appel Gemini par message. Le prompt contient le dressing, la conversation, la morphologie et les pièces peu portées. Gemini répond en JSON avec une `action` :
  - `outfits` (avec `occasion`, `season` et `focus_id` optionnels) : le backend lance le moteur de tenues, sans appel IA supplémentaire, et renvoie les tenues.
  - `add_garment` : uniquement quand l'utilisatrice dit posséder une pièce absente du dressing ; le backend renvoie un `garment_draft` validé qui pré-remplit le formulaire d'ajout.
  - `none` : simple conseil.
  La styliste n'utilise que les pièces du dressing et n'incite jamais à acheter. Toutes les valeurs renvoyées par le modèle (action, occasion, saison, identifiants, catégorie) sont validées ; les valeurs inconnues sont ignorées.
- **Modèle.** Configurable avec `GEMINI_MODEL` ; la valeur par défaut est un modèle actuel du palier gratuit (`gemini-3.5-flash-lite`). Les anciens modèles peuvent être indisponibles pour les nouvelles clés API.

## 6. Architecture du frontend

Clean architecture par fonctionnalité sous `web/src/` :

```
core/       tokens de thème, constantes (routes, catégories, limites, clés de requêtes), i18n, clients API et Supabase, utilitaires
shared/     composants réutilisables : Button, Field, Chip, Switch, Icon, ScreenHeader, BottomNav, Spinner, LoadingPanel…
features/   auth, home, wardrobe, outfits, stylist, favorites, profile, morphology, usage, visibility
            chaque fonctionnalité contient ses écrans, composants, hooks, repository et types
app/        layout et routeur
```

Conventions :

- Couleurs, espacements, rayons et polices sont des variables CSS dans `core/theme/tokens.css` (thème clair, et thème sombre via `:root[data-theme='dark']`).
- Pas de chaînes ni de nombres magiques : routes, textes, catégories et limites sont des constantes.
- Petits fichiers et composants réutilisables pour les boutons, champs et formulaires.
- État serveur avec TanStack Query (mises à jour optimistes pour les bascules).
- i18n : les textes sont dans `core/i18n/locales/<fr|en|es|de|ja>/` ; le fichier français définit le type que les autres langues doivent respecter.

### Versions de la photo et détourage

`features/wardrobe/photo/` retire le fond dans le navigateur avec `@imgly/background-removal` (modèles téléchargés à la première utilisation, exécutés via `onnxruntime-web`). Le masque est nettoyé (durcissement de l'alpha, plus grande région connexe), puis trois versions sont rendues sur un canvas : une version studio (fond blanc, ombre de contact douce, légère correction de lumière), le détourage simple et l'original. La version choisie est celle qui est envoyée. Le détourage s'exécute en parallèle de l'analyse IA. Les photos sont redimensionnées avant l'envoi pour économiser le stockage et le quota.

### Planche de tenue

`features/outfits/collageLayout.ts` place chaque pièce sur un collage façon planche de tendance : haut ou pull au centre avec le bas en dessous, manteau en haut à gauche (avec un pull superposé sous lui), puis chapeau, lunettes, bijoux, ceinture, sac et chaussures empilés à droite. La disposition est ensuite ajustée à la planche en gardant les pièces principales centrées.

## 7. Configuration

### Backend (`backend/.env` ou variables d'environnement Vercel)

| Variable | Description |
| --- | --- |
| GEMINI_API_KEY | Clé API Gemini (côté serveur uniquement) |
| GEMINI_MODEL | Nom du modèle, par défaut `gemini-3.5-flash-lite` |
| SUPABASE_URL | URL du projet Supabase |
| SUPABASE_ANON_KEY | Clé publique Supabase, utilisée pour vérifier les jetons |
| ALLOWED_ORIGINS | Origines du frontend autorisées, séparées par des virgules |

### Frontend (`web/.env`)

| Variable | Description |
| --- | --- |
| VITE_SUPABASE_URL | URL du projet Supabase |
| VITE_SUPABASE_ANON_KEY | Clé publique Supabase |
| VITE_API_URL | URL de base du backend (`/api` en production) |
| VITE_GOOGLE_AUTH_ENABLED | Affiche la connexion Google si `true` |

## 8. Déploiement

`vercel.json` construit le frontend (`cd web && npm run build`, sortie `web/dist`) et route `/api/*` vers `api/index.py`, qui inclut le dossier `backend/` ; tous les autres chemins servent l'application monopage. Chaque push sur `main` redéploie. Les changements de base de données s'appliquent avec les fichiers SQL de `supabase/migrations/`.

## 9. Tests

```bash
cd backend && python -m pytest
cd web && npm run typecheck
```

Les tests du backend couvrent le scoring, les goûts, la morphologie, l'usage, le nettoyage de l'analyse de vêtement, la pièce imposée, les actions de la styliste et la lecture du quota.

## 10. Limites connues

- Le palier gratuit de Gemini a des limites par minute et par jour, et Google peut utiliser le contenu du palier gratuit pour améliorer ses produits.
- Les modèles de génération d'images gratuits ne sont pas disponibles : il n'y a donc pas de retouche IA des photos.
- Vercel Hobby ne conserve les journaux d'exécution qu'une heure.
- Le premier détourage télécharge un gros modèle ; la bibliothèque de détourage est sous licence AGPL.
- La taille des pièces sur la planche dépend des photos : une pièce photographiée avec beaucoup de vide autour paraît plus petite.
