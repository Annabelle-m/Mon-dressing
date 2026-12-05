# Mon Dressing

**English** | [Français](README.fr.md)

> A free AI personal stylist: digitize your wardrobe from photos and get outfits built only from the clothes you own.

Mon Dressing is a mobile-first web app, installable as a PWA. Take a photo of a garment, let the AI fill in its details, generate coherent outfits, and chat with a stylist that works from your own wardrobe. The look is Parisian, minimalist and premium, with little text and no needless scrolling on a phone.

## Features

- **Digital wardrobe.** Add a garment from a photo: the AI detects category, subcategory, colors, brand (only if legible), formality, seasons and occasions. Everything stays editable.
- **Photo versions.** The background is removed in the browser (no upload needed). Choose between a studio version (white background, soft shadow), the plain cutout, or the original photo.
- **Outfit generator.** Outfits are built from your pieces and scored on color harmony, formality, season (spring, summer, autumn, winter), occasion, your taste (favorites and dislikes) and your morphology.
- **Outfit around a piece.** A button on each garment generates outfits that include it.
- **Manual composition** and a trend-board collage of each outfit.
- **AI stylist chat.** Ask in plain language. It only uses pieces you own and never pushes you to buy. It can generate outfits (from your request or around one piece) and pre-fill the add-garment form when you say you own a piece.
- **Forgotten pieces.** The app tracks how often each piece lands in your favorites or dislikes, highlights rarely worn pieces during generation and lists forgotten ones, so you can sell or donate them.
- **Morphology profile** used to flatter your silhouette.
- **Hide categories and subcategories** everywhere in the app (Profile).
- **Explicit quota message** when the free AI quota is reached, with the time to wait.
- **Account and settings:** email and password sign-in, name, email, password change, account deletion, light and dark themes, five languages (French, English, Spanish, German, Japanese), terms and privacy policy.

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18, TypeScript, Vite, React Router, TanStack Query, CSS Modules, PWA |
| Backend | Python, FastAPI (stateless), deployed as a Vercel Python function under `/api` |
| Database, auth, storage | Supabase (PostgreSQL, Row Level Security, private bucket) |
| AI | Google Gemini (free tier, text and image input) |
| Cutout | `@imgly/background-removal`, runs in the browser |
| Recommendation engine | Scoring in pure Python |

Everything runs on free tiers.

## Repository structure

```
web/        React + TypeScript app (feature-based architecture)
backend/    FastAPI service: photo analysis, outfit generation, stylist chat, usage
api/        Vercel entry point mounting the backend under /api
supabase/   SQL schema and migrations (RLS, storage)
demo/       Standalone interactive demo (single HTML file)
docs/       Technical documentation
scripts/    Maintenance scripts
```

## Getting started

### Prerequisites

- Node.js 20+ and Python 3.11+
- A Supabase project
- A Gemini API key from https://aistudio.google.com/apikey

### 1. Database

Open the Supabase SQL Editor and run `supabase/schema.sql`. In Authentication, enable the Email provider.

### 2. Backend

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env        # GEMINI_API_KEY, SUPABASE_URL, SUPABASE_ANON_KEY
uvicorn app.main:app --reload   # http://localhost:8000/docs
python -m pytest
```

### 3. Frontend

```bash
cd web
npm install
cp .env.example .env        # VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_API_URL
npm run dev                 # http://localhost:5173
```

## Deployment

The whole project deploys on Vercel from the repository root (`vercel.json`): the frontend is built from `web/` and the FastAPI backend is served by `api/index.py` under `/api`. Set `GEMINI_API_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY` and the `VITE_*` variables in the project settings. Every push to `main` redeploys.

## Documentation

See [docs/DOCUMENTATION.md](docs/DOCUMENTATION.md) for the architecture, data model, API reference and algorithms (also available in [French](docs/DOCUMENTATION.fr.md)). Authentication setup is in [docs/AUTH_SETUP.md](docs/AUTH_SETUP.md).

## Good to know

- The free Gemini tier has rate limits and daily quotas; the app shows how long to wait when one is reached.
- The first photo cutout downloads a model of tens of megabytes; it is then cached by the browser.
- The cutout library is AGPL-licensed; check that this fits your distribution plans.

## Roadmap

- AI retouch of garment photos (needs a paid Gemini image model)
- Weather-aware suggestions and an outfit planner
- Virtual try-on
