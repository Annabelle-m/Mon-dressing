"""Morphologie déclarée par l'utilisatrice (profil) : taille, gabarit, forme du corps, parties à valoriser ou adoucir."""
from enum import Enum

from pydantic import BaseModel, Field

MAX_PARTS = 8


class Height(str, Enum):
    PETITE = "petite"
    AVERAGE = "average"
    TALL = "tall"


class Build(str, Enum):
    SLIM = "slim"
    IN_SHAPE = "in_shape"
    AVERAGE = "average"
    CURVY = "curvy"


class BodyShape(str, Enum):
    H = "h"
    X = "x"
    A = "a"
    V = "v"
    O = "o"
    UNKNOWN = "unknown"


class BodyPart(str, Enum):
    WAIST = "waist"
    LEGS = "legs"
    ARMS = "arms"
    SHOULDERS = "shoulders"
    HIPS = "hips"
    BUST = "bust"
    BELLY = "belly"
    THIGHS = "thighs"


class Morphology(BaseModel):
    height: Height | None = None
    build: Build | None = None
    body_shape: BodyShape | None = None
    highlight: list[BodyPart] = Field(default_factory=list, max_length=MAX_PARTS)
    downplay: list[BodyPart] = Field(default_factory=list, max_length=MAX_PARTS)

    @property
    def is_empty(self) -> bool:
        return not (self.height or self.build or self.body_shape or self.highlight or self.downplay)
