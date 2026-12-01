from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field


class ClaimCreate(BaseModel):
    provider_id: str | None = None
    provider_name: str = Field(min_length=2, max_length=255)
    service_name: str = Field(min_length=2, max_length=255)
    patient_name: str | None = Field(default=None, max_length=255)
    amount_cents: int = Field(ge=0)
    processing_fee_cents: int = Field(default=0, ge=0)
    date_of_service: date | None = None
    notes: str | None = None


class ClaimUpdate(BaseModel):
    status: str | None = Field(default=None, max_length=32)
    authorization_status: str | None = Field(default=None, max_length=32)
    receipt_url: str | None = Field(default=None, max_length=512)
    notes: str | None = None


class ClaimDocumentCreate(BaseModel):
    title: str = Field(min_length=2, max_length=255)
    url: str = Field(min_length=3, max_length=512)
    document_type: str = Field(default="receipt", max_length=64)


class ClaimRead(BaseModel):
    id: str
    user_id: str
    provider_id: str | None = None
    provider_name: str
    service_name: str
    patient_name: str | None = None
    claim_number: str
    amount_cents: int
    processing_fee_cents: int
    net_payout_cents: int
    status: str
    authorization_status: str
    date_of_service: date | None = None
    processed_at: datetime | None = None
    receipt_url: str | None = None
    notes: str | None = None
    documents: list[dict[str, str]] = Field(default_factory=list)
    audit_trail: list[dict[str, object]] = Field(default_factory=list)

    model_config = ConfigDict(from_attributes=True)


class ClaimDocumentRead(BaseModel):
    title: str
    url: str
    document_type: str


class ClaimAuditEntry(BaseModel):
    action: str
    at: datetime
    note: str | None = None

