from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.deps import get_db
from app.models.provider import Provider
from app.schemas.provider import ProviderCoverageResponse, ProviderRead, ProviderSearchResponse

router = APIRouter()


def _seed_providers(db: Session) -> None:
    if db.scalar(select(Provider.id).limit(1)) is not None:
        return

    db.add_all(
        [
            Provider(
                name="General Hospital Lagos",
                category="Hospitals",
                specialty="General Medicine",
                description="Large teaching hospital with emergency care and multidisciplinary specialists.",
                address="1 Hospital Way, Victoria Island",
                city="Lagos",
                distance_km=1.3,
                rating=4.8,
                review_count=1204,
                badge="Verified",
                phone="+234-700-000-0001",
                hours="Open 24/7",
                specialties=["General Surgery", "Cardiology", "Pediatrics"],
                services=["Emergency", "Outpatient", "Imaging"],
                facilities=["Emergency Unit", "Imaging Center", "Pharmacy"],
                coverage=["Consultation", "Diagnostics", "Emergency Care"],
                reviews=[{"author": "Amina", "rating": "5", "comment": "Fast and professional."}],
            ),
            Provider(
                name="Synlab Diagnostics",
                category="Labs",
                specialty="Diagnostics",
                description="Comprehensive lab services and fast turnaround on test results.",
                address="10 Ikoyi Crescent, Ikoyi",
                city="Lagos",
                distance_km=2.9,
                rating=4.7,
                review_count=842,
                badge="Open Now",
                phone="+234-700-000-0002",
                hours="Open until 8:00 PM",
                specialties=["Pathology", "Hematology", "Microbiology"],
                services=["Blood Panel", "Urinalysis", "PCR"],
                facilities=["Sample Collection", "Laboratory", "Result Pickup"],
                coverage=["Lab Tests", "Screening"],
                reviews=[{"author": "Tunde", "rating": "5", "comment": "Quick results."}],
            ),
            Provider(
                name="HealthPlus Pharmacy",
                category="Pharmacies",
                specialty="Pharmacy",
                description="Neighborhood pharmacy with medication fulfilment and pharmacist support.",
                address="22 Lekki Phase 1 Road, Lekki",
                city="Lagos",
                distance_km=3.8,
                rating=4.9,
                review_count=976,
                badge="24/7",
                phone="+234-700-000-0003",
                hours="Open 24/7",
                specialties=["Prescription", "OTC", "Wellness"],
                services=["Medication Fulfilment", "Refills", "Counselling"],
                facilities=["Pharmacy Counter", "Pickup Window"],
                coverage=["Medication", "Refills"],
                reviews=[{"author": "Sade", "rating": "5", "comment": "Always stocked."}],
            ),
            Provider(
                name="Dr. Adeyemi Cardiology",
                category="Specialists",
                specialty="Cardiology",
                description="Private cardiology practice focused on diagnostics and treatment plans.",
                address="7 Yaba Road, Yaba",
                city="Lagos",
                distance_km=5.1,
                rating=4.9,
                review_count=530,
                badge="Top Rated",
                phone="+234-700-000-0004",
                hours="Mon-Sat 9:00 AM - 5:00 PM",
                specialties=["Cardiology", "Hypertension", "ECG"],
                services=["Consultation", "ECG", "Follow-up"],
                facilities=["Consultation Room", "ECG Lab"],
                coverage=["Specialist Consult", "Follow-up"],
                reviews=[{"author": "Kunle", "rating": "5", "comment": "Clear and calm."}],
            ),
        ]
    )
    db.commit()


def _provider_matches(provider: Provider, query: str, category: str | None) -> bool:
    if category and category != "All" and provider.category != category:
        return False
    if not query:
        return True
    haystack = " ".join(
        [
            provider.name,
            provider.category,
            provider.specialty or "",
            provider.description or "",
            provider.address or "",
            provider.city or "",
            " ".join(provider.specialties or []),
            " ".join(provider.services or []),
        ]
    ).lower()
    return query.lower() in haystack


def _get_provider_or_404(db: Session, provider_id: str) -> Provider:
    provider = db.get(Provider, provider_id)
    if provider is None:
        provider = db.scalar(select(Provider).where(Provider.name == provider_id))
    if provider is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Provider not found")
    return provider


@router.get("", response_model=ProviderSearchResponse)
def list_providers(
    db: Session = Depends(get_db),
    q: str | None = Query(default=None),
    category: str | None = Query(default=None),
) -> ProviderSearchResponse:
    _seed_providers(db)
    providers = db.scalars(select(Provider).order_by(Provider.rating.desc(), Provider.review_count.desc())).all()
    items = [ProviderRead.model_validate(provider) for provider in providers if _provider_matches(provider, q or "", category)]
    return ProviderSearchResponse(items=items)


@router.get("/search", response_model=ProviderSearchResponse)
def search_providers(
    db: Session = Depends(get_db),
    q: str | None = Query(default=None),
    category: str | None = Query(default=None),
) -> ProviderSearchResponse:
    return list_providers(db=db, q=q, category=category)


@router.get("/{provider_id}", response_model=ProviderRead)
def read_provider(provider_id: str, db: Session = Depends(get_db)) -> ProviderRead:
    _seed_providers(db)
    provider = _get_provider_or_404(db, provider_id)
    return ProviderRead.model_validate(provider)


@router.get("/{provider_id}/facilities")
def provider_facilities(provider_id: str, db: Session = Depends(get_db)) -> dict[str, list[str]]:
    provider = _get_provider_or_404(db, provider_id)
    return {"items": provider.facilities}


@router.get("/{provider_id}/services")
def provider_services(provider_id: str, db: Session = Depends(get_db)) -> dict[str, list[str]]:
    provider = _get_provider_or_404(db, provider_id)
    return {"items": provider.services}


@router.get("/{provider_id}/reviews")
def provider_reviews(provider_id: str, db: Session = Depends(get_db)) -> dict[str, list[dict[str, str]]]:
    provider = _get_provider_or_404(db, provider_id)
    return {"items": provider.reviews}


@router.get("/{provider_id}/coverage", response_model=ProviderCoverageResponse)
def provider_coverage(provider_id: str, db: Session = Depends(get_db)) -> ProviderCoverageResponse:
    provider = _get_provider_or_404(db, provider_id)
    return ProviderCoverageResponse(provider_id=provider.id, coverage=provider.coverage)
