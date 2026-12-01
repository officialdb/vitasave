from pydantic import BaseModel, ConfigDict, Field


class ProviderRead(BaseModel):
    id: str
    name: str
    category: str
    specialty: str | None = None
    description: str | None = None
    address: str | None = None
    city: str | None = None
    distance_km: float | None = None
    rating: float
    review_count: int
    badge: str | None = None
    is_verified: bool
    accepts_vitasave: bool
    phone: str | None = None
    hours: str | None = None
    specialties: list[str] = Field(default_factory=list)
    services: list[str] = Field(default_factory=list)
    facilities: list[str] = Field(default_factory=list)
    coverage: list[str] = Field(default_factory=list)
    reviews: list[dict[str, str]] = Field(default_factory=list)

    model_config = ConfigDict(from_attributes=True)


class ProviderSearchResponse(BaseModel):
    items: list[ProviderRead]


class ProviderCoverageResponse(BaseModel):
    provider_id: str
    coverage: list[str]

