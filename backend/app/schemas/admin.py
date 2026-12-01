from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class AdminDashboardOverview(BaseModel):
    total_users: int
    active_users: int
    verified_users: int
    total_providers: int
    claim_status_counts: dict[str, int] = Field(default_factory=dict)
    referral_status_counts: dict[str, int] = Field(default_factory=dict)
    caregiver_status_counts: dict[str, int] = Field(default_factory=dict)
    support_ticket_status_counts: dict[str, int] = Field(default_factory=dict)


class AdminUserUpdate(BaseModel):
    full_name: str | None = Field(default=None, max_length=255)
    phone_number: str | None = Field(default=None, max_length=32)
    role: str | None = Field(default=None, max_length=32)
    is_active: bool | None = None
    is_verified: bool | None = None


class AdminProviderCreate(BaseModel):
    name: str = Field(min_length=2, max_length=255)
    category: str = Field(min_length=2, max_length=64)
    specialty: str | None = Field(default=None, max_length=255)
    description: str | None = None
    address: str | None = Field(default=None, max_length=255)
    city: str | None = Field(default=None, max_length=128)
    distance_km: float | None = Field(default=None, ge=0)
    rating: float = Field(default=4.8, ge=0)
    review_count: int = Field(default=0, ge=0)
    badge: str | None = Field(default=None, max_length=64)
    is_verified: bool = True
    accepts_vitasave: bool = True
    phone: str | None = Field(default=None, max_length=32)
    hours: str | None = Field(default=None, max_length=255)
    specialties: list[str] = Field(default_factory=list)
    services: list[str] = Field(default_factory=list)
    facilities: list[str] = Field(default_factory=list)
    coverage: list[str] = Field(default_factory=list)
    reviews: list[dict[str, str]] = Field(default_factory=list)


class AdminProviderUpdate(BaseModel):
    name: str | None = Field(default=None, max_length=255)
    category: str | None = Field(default=None, max_length=64)
    specialty: str | None = Field(default=None, max_length=255)
    description: str | None = None
    address: str | None = Field(default=None, max_length=255)
    city: str | None = Field(default=None, max_length=128)
    distance_km: float | None = Field(default=None, ge=0)
    rating: float | None = Field(default=None, ge=0)
    review_count: int | None = Field(default=None, ge=0)
    badge: str | None = Field(default=None, max_length=64)
    is_verified: bool | None = None
    accepts_vitasave: bool | None = None
    phone: str | None = Field(default=None, max_length=32)
    hours: str | None = Field(default=None, max_length=255)
    specialties: list[str] | None = None
    services: list[str] | None = None
    facilities: list[str] | None = None
    coverage: list[str] | None = None
    reviews: list[dict[str, str]] | None = None


class AdminClaimUpdate(BaseModel):
    status: str | None = Field(default=None, max_length=32)
    authorization_status: str | None = Field(default=None, max_length=32)
    receipt_url: str | None = Field(default=None, max_length=512)
    notes: str | None = None
    processed_at: datetime | None = None


class AdminReferralUpdate(BaseModel):
    status: str | None = Field(default=None, max_length=32)
    notes: str | None = None


class AdminCaregiverUpdate(BaseModel):
    name: str | None = Field(default=None, max_length=255)
    relationship_type: str | None = Field(default=None, max_length=64)
    phone: str | None = Field(default=None, max_length=32)
    email: str | None = Field(default=None, max_length=255)
    access_level: str | None = Field(default=None, max_length=64)
    status: str | None = Field(default=None, max_length=32)
    notes: str | None = None


class AdminSupportTicketUpdate(BaseModel):
    topic: str | None = Field(default=None, max_length=255)
    subject: str | None = Field(default=None, max_length=255)
    description: str | None = None
    priority: str | None = Field(default=None, max_length=32)
    status: str | None = Field(default=None, max_length=32)
    category: str | None = Field(default=None, max_length=64)

