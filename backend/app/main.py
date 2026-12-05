from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.features.garments.router import router as garments_router
from app.features.outfits.router import router as outfits_router
from app.features.stylist.router import router as stylist_router
from app.features.usage.router import router as usage_router

app = FastAPI(title="Mon Dressing API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=get_settings().origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(garments_router)
app.include_router(outfits_router)
app.include_router(stylist_router)
app.include_router(usage_router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
