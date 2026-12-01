from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.deps import get_current_user, get_db
from app.models.kyc import KycProfile
from app.models.user import User
from app.schemas.kyc import KycProfileRead, KycStatusResponse, KycTier1Request, KycTier2Request

router = APIRouter()


def _get_or_create_profile(db: Session, user_id: str) -> KycProfile:
    profile = db.scalar(select(KycProfile).where(KycProfile.user_id == user_id))
    if profile is None:
        profile = KycProfile(user_id=user_id)
        db.add(profile)
        db.flush()
    return profile


def _status_payload(profile: KycProfile) -> KycStatusResponse:
    if profile.tier >= 2:
        tier_label = "Tier 2"
        next_step = "Tier 2 is under review" if profile.status == "pending_review" else "Tier 2 complete"
    elif profile.tier >= 1 and profile.status == "verified":
        next_step = "Upload proof of address for Tier 2"
        tier_label = "Tier 1"
    else:
        next_step = "Submit your identity details to unlock wallet access"
        tier_label = "Not verified"
    return KycStatusResponse(profile=KycProfileRead.model_validate(profile), next_step=next_step, tier_label=tier_label)


@router.get("/status")
def kyc_status(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> KycStatusResponse:
    profile = _get_or_create_profile(db, current_user.id)
    db.commit()
    db.refresh(profile)
    return _status_payload(profile)


@router.get("")
def read_kyc(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> KycStatusResponse:
    return kyc_status(db=db, current_user=current_user)


@router.post("/tier-1", response_model=KycStatusResponse, status_code=status.HTTP_201_CREATED)
def submit_tier_1(
    payload: KycTier1Request,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> KycStatusResponse:
    profile = _get_or_create_profile(db, current_user.id)
    profile.nin = payload.identity_number.strip()
    profile.tier = 1
    profile.status = "verified"
    profile.submitted_at = datetime.utcnow()
    profile.verified_at = datetime.utcnow()
    profile.rejection_reason = None
    if payload.document_name:
        profile.document_name = payload.document_name.strip()
    db.commit()
    db.refresh(profile)
    current_user.is_verified = True
    db.commit()
    return _status_payload(profile)


@router.post("/tier-2", response_model=KycStatusResponse)
def submit_tier_2(
    payload: KycTier2Request,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> KycStatusResponse:
    profile = _get_or_create_profile(db, current_user.id)
    profile.bvn = payload.bvn.strip()
    profile.date_of_birth = payload.date_of_birth
    profile.address = payload.address.strip()
    profile.document_type = payload.document_type.strip()
    profile.document_name = payload.document_name.strip() if payload.document_name else profile.document_name
    profile.tier = 2
    profile.status = "pending_review"
    profile.submitted_at = datetime.utcnow()
    profile.rejection_reason = None
    db.commit()
    db.refresh(profile)
    return _status_payload(profile)


@router.get("/documents")
def list_documents(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict[str, list[dict[str, object]]]:
    profile = _get_or_create_profile(db, current_user.id)
    documents: list[dict[str, object]] = []
    if profile.document_name:
        documents.append(
            {
                "id": profile.id,
                "type": profile.document_type,
                "name": profile.document_name,
                "status": profile.status,
                "submitted_at": profile.submitted_at,
            }
        )
    db.commit()
    return {"items": documents}
