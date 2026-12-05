# Mon Dressing 👗

Web app mobile-first (installable en PWA) : dressing numérique, tenues générées, styliste IA. 100 % gratuit.

- **Front** : React + TypeScript + Vite (`web/`)
- **Back** : Python + FastAPI (`backend/`) — analyse photo, génération de tenues, styliste (Gemini)
- **Données/Auth/Photos** : Supabase (`supabase/schema.sql`)

## 1. Supabase (≈10 min)
1. Dans ton projet : **SQL Editor** → colle `supabase/schema.sql` → Run.
2. **Authentication → Providers** : *Email* est actif ; active *Google* (crée un « OAuth Client ID » dans Google Cloud Console, type Web, et colle l'ID + secret dans Supabase ; l'URI de redirection à autoriser est affichée dans Supabase).
3. **Authentication → URL Configuration** : Site URL = `http://localhost:5173` (puis ton URL Netlify en prod, à ajouter aussi dans *Redirect URLs*).
4. **Project Settings → API** : note `Project URL` et la clé `anon public`.

## 2. Clé Gemini gratuite
1. Va sur https://aistudio.google.com/apikey, connecte-toi avec ton compte Google.
2. **Create API key** → copie-la (ne la mets jamais dans le front).
3. Vérifie le nom du modèle gratuit disponible dans AI Studio et ajuste `GEMINI_MODEL` si besoin.
> Sur l'offre gratuite, Google peut utiliser les contenus envoyés pour améliorer ses produits : ici, ce sont des photos de vêtements.

## 3. Lancer en local
```bash
# Backend
cd backend && python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # remplis GEMINI_API_KEY, SUPABASE_URL, SUPABASE_ANON_KEY
uvicorn app.main:app --reload      # http://localhost:8000/docs
python -m pytest                   # tests du scoring

# Front (autre terminal)
cd web && npm install
cp .env.example .env   # VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_API_URL
npm run dev            # http://localhost:5173
```

## 4. Déployer gratuitement
- **Front** : Netlify ou Vercel (build `npm run build`, dossier `dist`, dossier de base `web`). Ajoute les 3 variables `VITE_*`.
- **Back** : Render (Web Service gratuit, racine `backend`, start `uvicorn app.main:app --host 0.0.0.0 --port $PORT`). Il se met en veille après inactivité : la 1re requête peut prendre ~30 s. Mets l'URL du front dans `ALLOWED_ORIGINS`.

## Architecture
```
web/src/core        thème (tokens.css), constantes (routes, textes, catégories), clients API
web/src/shared      composants réutilisables (Button, Field, Chip, Tabs, Icon…)
web/src/features    auth · wardrobe · outfits · stylist · favorites · profile · home
backend/app/core    config, auth Supabase, client Gemini, constantes
backend/app/features garments · outfits (scoring/generator) · stylist
```
Le style se modifie à un seul endroit : `web/src/core/theme/tokens.css`. Les textes : `core/constants/texts.ts`.

## Évolutions prévues
Détourage des vêtements (fond transparent), météo, planning de tenues, essayage virtuel, plus d'utilisateurs.
