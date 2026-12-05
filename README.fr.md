# Mon Dressing

[English](README.md) | **Français**

> Une styliste personnelle IA gratuite : numérisez votre dressing à partir de photos et obtenez des tenues composées uniquement avec les vêtements que vous possédez.

Mon Dressing est une application web pensée mobile d'abord, installable en PWA. Prenez un vêtement en photo, laissez l'IA remplir sa fiche, générez des tenues cohérentes et discutez avec une styliste qui s'appuie sur votre propre dressing. L'univers est parisien, minimaliste et premium, avec peu de texte et sans défilement inutile sur téléphone.

## Fonctionnalités

- **Dressing numérique.** Ajoutez un vêtement depuis une photo : l'IA détecte la catégorie, la sous-catégorie, les couleurs, la marque (seulement si elle est lisible), la formalité, les saisons et les occasions. Tout reste modifiable.
- **Versions de la photo.** Le détourage se fait dans le navigateur (rien à envoyer). Choisissez entre la version studio (fond blanc, ombre douce), le simple détourage ou la photo originale.
- **Générateur de tenues.** Les tenues sont composées avec vos pièces et notées selon l'harmonie des couleurs, la formalité, la saison (printemps, été, automne, hiver), l'occasion, vos goûts (favoris et « je n'aime pas ») et votre morphologie.
- **Tenue autour d'une pièce.** Un bouton sur chaque vêtement génère des tenues qui l'incluent.
- **Composition manuelle** et collage façon planche de tendance pour chaque tenue.
- **Chat styliste IA.** Demandez en langage naturel. Elle n'utilise que vos pièces et n'incite jamais à acheter. Elle peut générer des tenues (selon votre demande ou autour d'une pièce) et pré-remplir le formulaire d'ajout quand vous dites posséder une pièce.
- **Pièces oubliées.** L'application suit la fréquence de chaque pièce dans vos favoris et vos refus, met en avant les pièces peu portées à la génération et liste les pièces oubliées, pour pouvoir les vendre ou les donner.
- **Profil morphologique** pour mettre votre silhouette en valeur.
- **Masquer des catégories et sous-catégories** partout dans l'application (Profil).
- **Message de quota explicite** quand le quota gratuit de l'IA est atteint, avec le temps d'attente.
- **Compte et réglages :** connexion par e-mail et mot de passe, nom, e-mail, changement de mot de passe, suppression du compte, thèmes clair et sombre, cinq langues (français, anglais, espagnol, allemand, japonais), conditions d'utilisation et politique de confidentialité.

## Technologies

| Couche | Technologie |
| --- | --- |
| Frontend | React 18, TypeScript, Vite, React Router, TanStack Query, CSS Modules, PWA |
| Backend | Python, FastAPI (sans état), déployé en fonction Python Vercel sous `/api` |
| Base de données, auth, stockage | Supabase (PostgreSQL, Row Level Security, bucket privé) |
| IA | Google Gemini (palier gratuit, entrées texte et image) |
| Détourage | `@imgly/background-removal`, exécuté dans le navigateur |
| Moteur de recommandation | Scoring en Python pur |

Tout fonctionne avec des offres gratuites.

## Structure du dépôt

```
web/        Application React + TypeScript (architecture par fonctionnalité)
backend/    Service FastAPI : analyse de photo, génération de tenues, chat styliste, usage
api/        Point d'entrée Vercel qui monte le backend sous /api
supabase/   Schéma SQL et migrations (RLS, stockage)
demo/       Démo interactive autonome (un seul fichier HTML)
docs/       Documentation technique
scripts/    Scripts de maintenance
```

## Démarrage

### Prérequis

- Node.js 20+ et Python 3.11+
- Un projet Supabase
- Une clé API Gemini : https://aistudio.google.com/apikey

### 1. Base de données

Ouvrez l'éditeur SQL de Supabase et exécutez `supabase/schema.sql`. Dans Authentication, activez le fournisseur E-mail.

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

## Déploiement

Le projet entier se déploie sur Vercel depuis la racine du dépôt (`vercel.json`) : le frontend est construit depuis `web/` et le backend FastAPI est servi par `api/index.py` sous `/api`. Renseignez `GEMINI_API_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY` et les variables `VITE_*` dans les réglages du projet. Chaque push sur `main` redéploie.

## Documentation

Voir [docs/DOCUMENTATION.fr.md](docs/DOCUMENTATION.fr.md) pour l'architecture, le modèle de données, la référence de l'API et les algorithmes (aussi disponible en [anglais](docs/DOCUMENTATION.md)). La configuration de l'authentification est dans [docs/AUTH_SETUP.md](docs/AUTH_SETUP.md).

## À savoir

- Le palier gratuit de Gemini a des limites par minute et par jour ; l'application indique le temps d'attente quand l'une est atteinte.
- Le premier détourage télécharge un modèle de plusieurs dizaines de Mo, ensuite mis en cache par le navigateur.
- La bibliothèque de détourage est sous licence AGPL : vérifiez que cela convient à votre diffusion.

## Pistes d'évolution

- Retouche IA des photos de vêtements (nécessite un modèle d'image Gemini payant)
- Suggestions selon la météo et planificateur de tenues
- Essayage virtuel
