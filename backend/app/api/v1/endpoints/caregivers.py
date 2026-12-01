from __future__ import annotations

from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.deps import get_current_user, get_db
from app.models.caregiver import Caregiver
from app.models.user import User
from app.schemas.caregiver import CaregiverCreate, CaregiverRead, CaregiverUpdate

router = APIRouter()


def _caregiver_to_read(caregiver: Caregiver) -> CaregiverRead:
    return CaregiverRead.model_validate(caregiver)


def _get_caregiver_or_404(db: Session, caregiver_id: str, user_id: str) -> Caregiver:
    caregiver = db.get(Caregiver, caregiver_id)
    if caregiver is None or caregiver.user_id != user_id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Caregiver not found")
    return caregiver


def _append_audit(caregiver: Caregiver, action: str, note: str | None = None) -> None:
    trail = list(caregiver.audit_trail or [])
    trail.append({"action": action, "at": datetime.utcnow().isoformat(), "note": note})
    caregiver.audit_trail = trail


@router.get("", response_model=list[CaregiverRead])
def list_caregivers(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[CaregiverRead]:
    caregivers = db.scalars(select(Caregiver).where(Caregiver.user_id == current_user.id).order_by(Caregiver.created_at.desc())).all()
    return [_caregiver_to_read(caregiver) for caregiver in caregivers]


@router.get("/invitations")
def list_invitations(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict[str, list[CaregiverRead]]:
    caregivers = db.scalars(
        select(Caregiver).where(Caregiver.user_id == current_user.id, Caregiver.status.in_(["invited", "pending"]))
    ).all()
    return {"items": [_caregiver_to_read(caregiver) for caregiver in caregivers]}


@router.post("", response_model=CaregiverRead, status_code=status.HTTP_201_CREATED)
@router.post("/invitations", response_model=CaregiverRead, status_code=status.HTTP_201_CREATED)
def invite_caregiver(
    payload: CaregiverCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> CaregiverRead:
    caregiver = Caregiver(
        user_id=current_user.id,
        name=payload.name.strip(),
        relationship_type=payload.relationship_type.strip(),
        phone=payload.phone.strip() if payload.phone else None,
        email=payload.email.strip() if payload.email else None,
        access_level=payload.access_level.strip(),
        status="invited",
        invited_at=datetime.utcnow(),
        notes=payload.notes.strip() if payload.notes else None,
        audit_trail=[],
    )
    _append_audit(caregiver, "invited", "Caregiver invitation sent")
    db.add(caregiver)
    db.commit()
    db.refresh(caregiver)
    return _caregiver_to_read(caregiver)


@router.get("/{caregiver_id}", response_model=CaregiverRead)
def read_caregiver(
    caregiver_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> CaregiverRead:
    return _caregiver_to_read(_get_caregiver_or_404(db, caregiver_id, current_user.id))


@router.patch("/{caregiver_id}", response_model=CaregiverRead)
def update_caregiver(
    caregiver_id: str,
    payload: CaregiverUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> CaregiverRead:
    caregiver = _get_caregiver_or_404(db, caregiver_id, current_user.id)
    for field_name, value in payload.model_dump(exclude_unset=True).items():
        if isinstance(value, str):
            value = value.strip()
        setattr(caregiver, field_name, value)
    _append_audit(caregiver, "updated", "Caregiver updated")
    db.commit()
    db.refresh(caregiver)
    return _caregiver_to_read(caregiver)


@router.delete("/{caregiver_id}")
def delete_caregiver(
    caregiver_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict[str, str]:
    caregiver = _get_caregiver_or_404(db, caregiver_id, current_user.id)
    db.delete(caregiver)
    db.commit()
    return {"message": "caregiver removed"}


@router.post("/invitations/{invitation_id}/accept", response_model=CaregiverRead)
def accept_invitation(
    invitation_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> CaregiverRead:
    caregiver = _get_caregiver_or_404(db, invitation_id, current_user.id)
    caregiver.status = "active"
    caregiver.responded_at = datetime.utcnow()
    _append_audit(caregiver, "accepted", "Caregiver invitation accepted")
    db.commit()
    db.refresh(caregiver)
    return _caregiver_to_read(caregiver)


@router.post("/invitations/{invitation_id}/decline", response_model=CaregiverRead)
def decline_invitation(
    invitation_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> CaregiverRead:
    caregiver = _get_caregiver_or_404(db, invitation_id, current_user.id)
    caregiver.status = "declined"
    caregiver.responded_at = datetime.utcnow()
    _append_audit(caregiver, "declined", "Caregiver invitation declined")
    db.commit()
    db.refresh(caregiver)
    return _caregiver_to_read(caregiver)


@router.post("/invitations/{invitation_id}/resend", response_model=CaregiverRead)
def resend_invitation(
    invitation_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> CaregiverRead:
    caregiver = _get_caregiver_or_404(db, invitation_id, current_user.id)
    caregiver.status = "invited"
    caregiver.invited_at = datetime.utcnow()
    _append_audit(caregiver, "resent", "Caregiver invitation resent")
    db.commit()
    db.refresh(caregiver)
    return _caregiver_to_read(caregiver)
