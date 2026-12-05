# Mon Dressing: Technical Documentation

## 1. Overview

Mon Dressing lets a user build a digital wardrobe from photos and generate outfits using only the pieces they own. The frontend talks to Supabase directly for data and to a small stateless FastAPI service for everything AI-related.

```
Browser (React PWA)
   |-- Supabase Auth ........ sign in (email / Google), JWT
   |-- Supabase Postgres .... garments, outfits (protected by RLS)
   |-- Supabase Storage ..... garment photos (private bucket)
   '-- FastAPI + Gemini ..... photo analysis, outfit generation, stylist chat
```

The API holds no data. It validates the Supabase JWT, receives the garments in each request, and returns results. The Gemini API key never reaches the browser.

## 2. Data model

Defined in `supabase/schema.sql`.

### `garments`

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid | primary key |
| user_id | uuid | defaults to `auth.uid()` |
| name | text | |
| category | text | `top`, `bottom`, `dress`, `outerwear`, `shoes`, `bag` |
| colors | text[] | values from a fixed palette |
| formality | smallint | 1 (very casual) to 5 (very formal) |
| seasons | text[] | `spring`, `summer`, `autumn`, `winter` |
| occasions | text[] | `work`, `city`, `evening`, `casual`, `event` |
| image_path | text | path in the `garments` bucket |
| created_at | timestamptz | |

### `outfits`

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid | primary key |
| user_id | uuid | defaults to `auth.uid()` |
| title, description | text | |
| garment_ids | uuid[] | pieces of the outfit |
| occasion, season | text | optional targets used at generation time |
| score | numeric | 0 to 100 |
| is_favorite | boolean | |
| created_at | timestamptz | |

### Security

- Row Level Security is enabled on both tables: a user can only read and write rows where `user_id = auth.uid()`.
- Photos live in a private bucket, one folder per user (`<user_id>/<uuid>.jpg`). Storage policies restrict access to the owner's folder. The frontend uses short-lived signed URLs.

## 3. API reference

All endpoints require `Authorization: Bearer <Supabase access token>`. Interactive docs are available at `/docs`.

### `POST /garments/analyze`

Multipart upload (`file`: jpeg, png or webp, 5 MB max). Returns the detected garment:

```json
{
  "name": "Brown blazer",
  "category": "outerwear",
  "colors": ["marron"],
  "formality": 4,
  "seasons": ["autumn", "winter"],
  "occasions": ["work", "city"]
}
```

Errors: `415` unsupported type, `413` too large, `422` no garment recognized, `502` AI unavailable.

### `POST /outfits/generate`

```json
{
  "garments": [{ "id": "...", "name": "...", "category": "top", "colors": ["creme"], "formality": 3, "seasons": [], "occasions": [] }],
  "occasion": "work",
  "season": "winter",
  "count": 3
}
```

Returns a list of `{ garment_ids, score, title, description }`. Error `422` if the wardrobe has neither a top and a bottom nor a dress.

### `POST /stylist/chat`

```json
{ "message": "Something for the office", "garments": [ ... ], "history": [{ "role": "user", "content": "..." }] }
```

Returns `{ "reply": "...", "garment_ids": ["..."] }`. The reply only references garments present in the request.

### `GET /health`

Returns `{ "status": "ok" }`.

## 4. Outfit generation and scoring

Implemented in `backend/app/features/outfits/` (`generator.py`, `scoring.py`), as pure functions covered by tests.

**Candidate generation.** For each of 400 tries, the generator picks a base (a dress, or a top and a bottom), adds shoes when available, and adds an outerwear piece and a bag each with 50% probability. Duplicates are discarded.

**Score (0 to 100)**, a weighted sum:

| Criterion | Weight | Rule |
| --- | --- | --- |
| Color harmony | 35% | Counts distinct non-neutral colors: 0 gives 1.0, 1 gives 0.8, 2 gives 0.4, 3 or more gives 0 |
| Formality consistency | 30% | 1 minus the spread between the most and least formal pieces, divided by 4 |
| Season match | 15% | Share of pieces compatible with the target season (pieces with no season match all) |
| Occasion match | 15% | Same rule for the target occasion |
| Completeness | 5% | Presence of outerwear and a bag |

**Selection.** The three best candidates are kept, preferring different main pieces so the results are varied. Gemini then writes a short title and description for each outfit; if it fails, a simple fallback text is used.

## 5. AI usage

- **Photo analysis**: Gemini vision receives the image and a prompt listing the allowed values. The response is sanitized server-side: unknown categories, colors, seasons or occasions are dropped and formality is clamped to 1-5.
- **Stylist chat**: the wardrobe is sent in the prompt, and returned garment ids are filtered against it.
- The model is configurable with `GEMINI_MODEL`.

## 6. Frontend architecture

Feature-based clean architecture under `web/src/`:

```
core/       theme tokens, constants (routes, texts, categories, limits), API and Supabase clients, utilities
shared/     reusable components: Button, Field, Chip, Tabs, Icon, ScreenHeader, BottomNav
features/   auth, home, wardrobe, outfits, stylist, favorites, profile
            each feature holds its own screens, components, hooks, repository and types
app/        layout and router
```

Conventions:

- All colors, spacing, radii and fonts are CSS variables in `core/theme/tokens.css`. Change the look in one place.
- No magic strings or numbers: routes, UI texts, categories and limits are constants.
- Small files, reusable components for buttons, fields and forms.
- Photos are resized to 1024 px and compressed before upload to save free-tier storage and AI quota.

## 7. Configuration

### Backend (`backend/.env`)

| Variable | Description |
| --- | --- |
| GEMINI_API_KEY | Gemini API key (server side only) |
| GEMINI_MODEL | Model name, default `gemini-2.5-flash` |
| SUPABASE_URL | Supabase project URL |
| SUPABASE_ANON_KEY | Supabase publishable key, used to verify tokens |
| ALLOWED_ORIGINS | Comma-separated list of allowed frontend origins |

### Frontend (`web/.env`)

| Variable | Description |
| --- | --- |
| VITE_SUPABASE_URL | Supabase project URL |
| VITE_SUPABASE_ANON_KEY | Supabase publishable key |
| VITE_API_URL | Base URL of the backend |

## 8. Testing

```bash
cd backend && python -m pytest
```

The tests cover the scoring rules (color, formality, season and occasion) and outfit generation (valid combinations and variety).

## 9. Known limitations

- The free Gemini tier has rate limits, and Google may use free-tier content to improve its products.
- Free backend hosts may sleep after inactivity, so the first request can be slow.
- Garment photos are displayed as taken (no background removal yet).
- Single-language UI (French).
