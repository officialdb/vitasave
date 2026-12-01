from __future__ import annotations

from datetime import datetime
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.deps import get_current_user, get_db
from app.models.provider import Provider
from app.models.referral import Referral
from app.models.user import User
from app.schemas.referral import ReferralCreate, ReferralRead, ReferralUpdate

router = APIRouter()


def _referral_to_read(referral: Referral) -> ReferralRead:
    return ReferralRead.model_validate(referral)


def _get_referral_or_404(db: Session, referral_id: str, user_id: str) -> Referral:
    referral = db.get(Referral, referral_id)
    if referral is None or referral.user_id != user_id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Referral not found")
    return referral


def _append_audit(referral: Referral, action: str, note: str | None = None) -> None:
    trail = list(referral.audit_trail or [])
    trail.append({"action": action, "at": datetime.utcnow().isoformat(), "note": note})
    referral.audit_trail = trail


@router.get("", response_model=list[ReferralRead])
def list_referrals(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[ReferralRead]:
    referrals = db.scalars(select(Referral).where(Referral.user_id == current_user.id).order_by(Referral.created_at.desc())).all()
    return [_referral_to_read(referral) for referral in referrals]


@router.get("/{referral_id}", response_model=ReferralRead)
def read_referral(
    referral_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> ReferralRead:
    return _referral_to_read(_get_referral_or_404(db, referral_id, current_user.id))


@router.post("", response_model=ReferralRead, status_code=status.HTTP_201_CREATED)
def create_referral(
    payload: ReferralCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> ReferralRead:
    from_provider = db.get(Provider, payload.from_provider_id) if payload.from_provider_id else None
    to_provider = db.get(Provider, payload.to_provider_id) if payload.to_provider_id else None
    if payload.from_provider_id and from_provider is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Origin provider not found")
    if payload.to_provider_id and to_provider is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Target provider not found")

    referral = Referral(
        user_id=current_user.id,
        from_provider_id=from_provider.id if from_provider else None,
        to_provider_id=to_provider.id if to_provider else None,
        from_provider_name=(from_provider.name if from_provider else payload.from_provider_name.strip()),
        to_provider_name=(to_provider.name if to_provider else payload.to_provider_name.strip()),
        service_name=payload.service_name.strip(),
        budget_impact_cents=payload.budget_impact_cents,
        notes=payload.notes.strip() if payload.notes else None,
        status="pending",
        audit_trail=[],
    )
    _append_audit(referral, "created", "Referral created")
    db.add(referral)
    db.commit()
    db.refresh(referral)
    return _referral_to_read(referral)


@router.post("/{referral_id}/accept", response_model=ReferralRead)
def accept_referral(
    referral_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> ReferralRead:
    referral = _get_referral_or_404(db, referral_id, current_user.id)
    referral.status = "accepted"
    referral.accepted_at = datetime.utcnow()
    _append_audit(referral, "accepted", "Referral accepted")
    db.commit()
    db.refresh(referral)
    return _referral_to_read(referral)


@router.post("/{referral_id}/decline", response_model=ReferralRead)
def decline_referral(
    referral_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> ReferralRead:
    referral = _get_referral_or_404(db, referral_id, current_user.id)
    referral.status = "declined"
    referral.declined_at = datetime.utcnow()
    _append_audit(referral, "declined", "Referral declined")
    db.commit()
    db.refresh(referral)
    return _referral_to_read(referral)


@router.post("/{referral_id}/fulfill", response_model=ReferralRead)
def fulfill_referral(
    referral_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> ReferralRead:
    referral = _get_referral_or_404(db, referral_id, current_user.id)
    referral.status = "fulfilled"
    referral.fulfilled_at = datetime.utcnow()
    _append_audit(referral, "fulfilled", "Referral fulfilled")
    db.commit()
    db.refresh(referral)
    return _referral_to_read(referral)
