# Mon Dressing

> AI-powered personal stylist: digitize your wardrobe from photos and get outfit suggestions built only from the clothes you own.

Mon Dressing is a mobile-first web app (installable as a PWA). Take a photo of a garment, let the AI recognize it, and generate coherent outfits, save your favorites, or ask the chat stylist for advice in natural language.

## Features

- **Digital wardrobe**: add garments from a photo; category, colors, formality, seasons and occasions are detected automatically and stay editable.
- **Outfit generator**: three outfits built from your own pieces, scored on color harmony, formality consistency, season and occasion.
- **AI stylist**: ask for advice in plain language ("something for the office", "a casual weekend look").
- **Favorites**: save outfits and revisit them later.
- **Sign in** with email and password or Google.

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React, TypeScript, Vite, React Router, TanStack Query, PWA |
| Backend | Python, FastAPI |
| Database, auth, storage | Supabase (PostgreSQL, Row Level Security, private bucket) |
| AI | Google Gemini (free tier) with vision |
| Recommendation engine | Stylistic scoring in pure Python |

Everything runs on free tiers.

## Repository structure

```
web/        React + TypeScript app (feature-based architecture)
backend/    FastAPI service: photo analysis, outfit generation, stylist chat
supabase/   SQL schema, RLS policies and storage setup
demo/       Standalone interactive demo (single HTML file)
docs/       Technical documentation
```

## Getting started

### Prerequisites

- Node.js 20+ and Python 3.11+
- A Supabase project
- A Gemini API key from https://aistudio.google.com/apikey

### 1. Database

Open the Supabase SQL Editor and run `supabase/schema.sql`. In Authentication, enable the Email provider and, optionally, Google.

### 2. Backend

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env        # fill in GEMINI_API_KEY, SUPABASE_URL, SUPABASE_ANON_KEY
uvicorn app.main:app --reload   # http://localhost:8000/docs
python -m pytest                # scoring tests
```

### 3. Frontend

```bash
cd web
npm install
cp .env.example .env        # VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_API_URL
npm run dev                 # http://localhost:5173
```

## Deployment

- **Frontend**: Vercel. Import the repository, set the root directory to `web`, and add the three `VITE_*` environment variables. `web/vercel.json` handles client-side routing.
- **Backend**: any Python host (for example Render's free tier). Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`. Set `ALLOWED_ORIGINS` to the frontend URL.

## Documentation

See [docs/DOCUMENTATION.md](docs/DOCUMENTATION.md) for the architecture, data model, API reference and scoring algorithm.

## Roadmap

- Garment background removal
- Weather-aware suggestions and an outfit planner
- Virtual try-on
- Smart shopping suggestions
