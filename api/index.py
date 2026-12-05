"""Point d'entrée Vercel : expose l'API FastAPI du dossier backend/ sous /api."""
import sys
from pathlib import Path

from fastapi import FastAPI

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "backend"))

from app.main import app as backend_app  # noqa: E402

API_PREFIX = "/api"

app = FastAPI()
app.mount(API_PREFIX, backend_app)
