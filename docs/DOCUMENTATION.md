# Mon Dressing: Technical Documentation

**English** | [Français](DOCUMENTATION.fr.md)

## 1. Overview

Mon Dressing lets a user build a digital wardrobe from photos and generate outfits using only the pieces they own. The frontend talks to Supabase directly for data and to a small stateless FastAPI service for everything AI-related.

```
Browser (React PWA)
   |-- Supabase Auth ........ sign in, JWT
   |-- Supabase Postgres .... garments, outfits, dislikes, style profile (RLS)
   |-- Supabase Storage ..... garment photos (private bucket)
   |-- In-browser model ..... background removal (cutout)
   '-- FastAPI + Gemini ..... photo analysis, outfit generation, stylist chat, usage
```

The API holds no data. It validates the Supabase JWT, receives the garments and the user's taste in each request, and returns results. The Gemini API key never reaches the browser. In production the backend runs as a Vercel Python function (`api/index.py`) mounted under `/api`.

## 2. Data model

Defined in `supabase/schema.sql` (incremental changes in `supabase/migrations/`).

### `garments`

| Column | Notes |
| --- | --- |
| id, user_id | uuid; `user_id` defaults to `auth.uid()` |
| name, brand, size | text |
| category | `tops`, `sweater`, `sweatshirt`, `jacket`, `pants`, `jeans`, `shorts`, `skirt`, `dress`, `coat`, `accessories`, `shoes` |
| subcategory | optional, one of the values allowed for the category (for example `blazer`, `trench`, `sneakers`, `ring`) |
| colors | text[] from a fixed palette |
| formality | 1 (very casual) to 5 (very formal) |
| seasons | text[] of `spring`, `summer`, `autumn`, `winter`; empty means the usual seasons for that type of piece |
| occasions | text[] of `work`, `city`, `evening`, `casual`, `event`, `beach` |
| is_active | inactive pieces are never used in outfits |
| image_path | path in the `garments` bucket |

### `outfits`

`id`, `user_id`, `title`, `description`, `garment_ids uuid[]`, `occasion`, `season`, `score` (0 to 100), `is_favorite`, `source` (`ai` or `manual`), `created_at`.

### `disliked_outfits`

`id`, `user_id`, `garment_ids uuid[]`, `created_at`. Compositions the user rejected.

### `style_profiles`

One row per user: `height`, `build`, `body_shape`, `highlight[]`, `downplay[]` (morphology), plus `hidden_categories[]` and `hidden_subcategories[]` (what the user chose to hide).

### Security

- Row Level Security is enabled on every table: a user only reads and writes rows where `user_id = auth.uid()`.
- Photos live in a private bucket, one folder per user (`<user_id>/<uuid>.jpg`). Storage policies restrict access to the owner's folder; the frontend uses short-lived signed URLs.
- `delete_my_account()` is a `security definer` function that deletes the caller's account and, by cascade, all their data.

## 3. API reference

All endpoints require `Authorization: Bearer <Supabase access token>`. Interactive docs are served at `/docs` (locally) and the API is reachable under `/api` in production.

### `POST /garments/analyze`

Multipart upload (`file`: jpeg, png or webp, 5 MB max). Returns the detected garment:

```json
{ "name": "Brown blazer", "brand": "", "category": "jacket", "subcategory": "blazer",
  "colors": ["marron"], "formality": 4, "seasons": ["autumn", "winter"], "occasions": ["work", "city"] }
```

The brand is filled only when legible on the photo. Errors: `415` unsupported type, `413` too large, `422` no garment recognized, `502` AI unavailable, `429` quota reached.

### `POST /outfits/generate`

```json
{
  "garments": [ { "id": "...", "name": "...", "category": "tops", "colors": ["creme"], "formality": 3, "seasons": [], "occasions": [] } ],
  "occasion": "work", "season": "winter", "count": 3,
  "liked": [["id1", "id2"]], "disliked": [["id3", "id4"]],
  "morphology": { "height": "average", "build": "curvy", "body_shape": "h", "highlight": [], "downplay": ["belly"] },
  "language": "fr",
  "focus_id": "optional garment id that must be in every outfit"
}
```

Returns a list of `{ garment_ids, score, title, description }`. Error `422` if the wardrobe cannot make a new outfit (no top and bottom or dress for the season, or everything was already rejected).

### `POST /stylist/chat`

```json
{ "message": "Three outfits for the office", "garments": [ ... ], "history": [ { "role": "user", "content": "..." } ],
  "liked": [], "disliked": [], "morphology": null, "language": "en" }
```

Returns:

```json
{ "reply": "...", "garment_ids": ["..."],
  "outfits": [ { "garment_ids": ["..."], "score": 82.5 } ],
  "garment_draft": { "name": "Black jeans", "category": "jeans", "subcategory": null, "colors": ["noir"] } }
```

`outfits` is filled when the stylist decides to generate outfits; `garment_draft` when the user says they own a piece and wants to add it. See section 5.

### `POST /usage`

Takes the garments, `liked` and `disliked` compositions and returns, for each piece, its number of favorites and dislikes and a status (`regular`, `underused` or `forgotten`).

### `GET /health`

Returns `{ "status": "ok" }`.

### Quota error

When Gemini answers `429`, the API returns `429` with a structured body so the app can show an explicit message:

```json
{ "detail": { "code": "ai_quota", "retry_after_seconds": 34 } }
```

The delay comes from Google (`RetryInfo`, the message or the `Retry-After` header) and may be `null` when unknown.

## 4. Outfit generation and scoring

Implemented in `backend/app/features/outfits/` as pure functions covered by tests.

**Candidates.** For each of 400 tries the generator picks a base (a dress with 30% probability, otherwise a top and a bottom; in winter a sweater or sweatshirt may be layered over a light top), adds shoes, then an outer layer with a probability that depends on the season (spring 60%, summer 10%, autumn 80%, winter 100%) and at most two accessories of different types. Only active pieces suited to the season are used. With `focus_id`, the chosen piece is always included, even out of season, and only outfits containing it are kept.

**Base score (0 to 100):**

| Criterion | Weight | Rule |
| --- | --- | --- |
| Color harmony | 35% | Distinct non-neutral colors: 0 gives 1.0, 1 gives 0.8, 2 gives 0.4, 3 or more gives 0 |
| Formality consistency | 30% | 1 minus the formality spread divided by 4 |
| Season match | 15% | Share of pieces compatible with the target season |
| Occasion match | 15% | Same rule for the occasion |
| Completeness | 5% | Presence of an outer layer and an accessory |

**Adjustments added to the base score:**

- **Taste.** Pieces, pairs and colors from favorite outfits add points, those from dislikes remove points (up to 20 points). An outfit identical to a rejected one is excluded, and one that is 70% similar or more is penalized.
- **Morphology.** `features/morphology/` scores cut traits (high rise, waist-defining, fluid, volume…) against the user's height, build, body shape and the areas to highlight or downplay. Weights are in `weights.py`.
- **Usage boost.** Once the user has at least 3 favorite outfits, pieces used at most once in favorites get a few points (6 per piece, 12 maximum) so they come back into rotation.

**Selection.** A small random jitter varies the results between generations. The best candidates are kept, preferring different main pieces. Gemini then writes a title and a short description; if it fails (except for a quota error, which is reported), a simple fallback text is used.

**Forgotten pieces.** A piece is "underused" when it appears in at most one favorite and "forgotten" when it was rejected at least 3 times and more often than it was liked. The app lists forgotten pieces so the user can sell or donate them.

## 5. AI usage

- **Photo analysis.** Gemini vision receives the image and a prompt listing the allowed values. The response is sanitized server-side: unknown categories, colors, seasons or occasions are dropped, formality is clamped to 1-5 and the brand is cleaned.
- **Outfit texts.** One Gemini call per generation writes titles and descriptions.
- **Stylist chat.** One Gemini call per message. The prompt contains the wardrobe, the conversation, the morphology and the underused pieces. Gemini answers with JSON including an `action`:
  - `outfits` (with optional `occasion`, `season` and `focus_id`): the backend runs the outfit engine, with no extra AI call, and returns the outfits.
  - `add_garment`: only when the user says they own a piece missing from the wardrobe; the backend returns a validated `garment_draft` that pre-fills the add form.
  - `none`: plain advice.
  The stylist only uses pieces from the wardrobe and never encourages buying. Every value returned by the model (action, occasion, season, ids, category) is validated; unknown values are ignored.
- **Model.** Configurable with `GEMINI_MODEL`; the default is a current free-tier model (`gemini-3.5-flash-lite`). Older models may not be available to new API keys.

## 6. Frontend architecture

Feature-based clean architecture under `web/src/`:

```
core/       theme tokens, constants (routes, categories, limits, query keys), i18n, API and Supabase clients, utilities
shared/     reusable components: Button, Field, Chip, Switch, Icon, ScreenHeader, BottomNav, Spinner, LoadingPanel…
features/   auth, home, wardrobe, outfits, stylist, favorites, profile, morphology, usage, visibility
            each feature holds its own screens, components, hooks, repository and types
app/        layout and router
```

Conventions:

- Colors, spacing, radii and fonts are CSS variables in `core/theme/tokens.css` (light theme, and dark theme via `:root[data-theme='dark']`).
- No magic strings or numbers: routes, texts, categories and limits are constants.
- Small files and reusable components for buttons, fields and forms.
- Server state with TanStack Query (optimistic updates for toggles).
- i18n: texts live in `core/i18n/locales/<fr|en|es|de|ja>/`; the French file defines the type the other languages must follow.

### Photo versions and cutout

`features/wardrobe/photo/` removes the background in the browser with `@imgly/background-removal` (models fetched on first use, run through `onnxruntime-web`). The mask is cleaned (alpha hardening, largest connected region), then three versions are rendered on a canvas: a studio version (white background, soft contact shadow, slight light correction), the plain cutout, and the original. The chosen version is what gets uploaded. The cutout runs in parallel with the AI analysis. Photos are resized before upload to save storage and quota.

### Outfit board

`features/outfits/collageLayout.ts` places each piece on a trend-board collage: top or sweater in the center with the bottom below, coat top left (with a layered sweater under it), then hat, glasses, jewelry, belt, bag and shoes stacked on the right. The layout is then fitted to the board while keeping the main pieces centered.

## 7. Configuration

### Backend (`backend/.env` or Vercel environment)

| Variable | Description |
| --- | --- |
| GEMINI_API_KEY | Gemini API key (server side only) |
| GEMINI_MODEL | Model name, default `gemini-3.5-flash-lite` |
| SUPABASE_URL | Supabase project URL |
| SUPABASE_ANON_KEY | Supabase publishable key, used to verify tokens |
| ALLOWED_ORIGINS | Comma-separated allowed frontend origins |

### Frontend (`web/.env`)

| Variable | Description |
| --- | --- |
| VITE_SUPABASE_URL | Supabase project URL |
| VITE_SUPABASE_ANON_KEY | Supabase publishable key |
| VITE_API_URL | Base URL of the backend (`/api` in production) |
| VITE_GOOGLE_AUTH_ENABLED | Shows Google sign-in when `true` |

## 8. Deployment

`vercel.json` builds the frontend (`cd web && npm run build`, output `web/dist`) and routes `/api/*` to `api/index.py`, which includes the `backend/` folder; every other path serves the single-page app. Every push to `main` redeploys. Database changes are applied with the SQL files in `supabase/migrations/`.

## 9. Testing

```bash
cd backend && python -m pytest
cd web && npm run typecheck
```

The backend tests cover scoring, taste, morphology, usage, garment analysis cleanup, outfit focus, stylist actions and quota parsing.

## 10. Known limitations

- The free Gemini tier has per-minute and daily limits, and Google may use free-tier content to improve its products.
- The free image-generation models are not available, so there is no AI retouch of photos.
- Vercel Hobby keeps runtime logs for one hour only.
- The first cutout downloads a large model; the cutout library is AGPL-licensed.
- Collage sizes depend on the photos: pieces photographed with a lot of empty space look smaller.
