from __future__ import annotations

from datetime import datetime
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.deps import get_current_user, get_db
from app.models.claim import Claim
from app.models.provider import Provider
from app.models.user import User
from app.schemas.claim import ClaimAuditEntry, ClaimCreate, ClaimDocumentCreate, ClaimDocumentRead, ClaimRead, ClaimUpdate

router = APIRouter()


def _claim_to_read(claim: Claim) -> ClaimRead:
    return ClaimRead.model_validate(claim)


def _get_claim_or_404(db: Session, claim_id: str, user_id: str) -> Claim:
    claim = db.get(Claim, claim_id)
    if claim is None or claim.user_id != user_id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Claim not found")
    return claim


def _append_audit(claim: Claim, action: str, note: str | None = None) -> None:
    trail = list(claim.audit_trail or [])
    trail.append({"action": action, "at": datetime.utcnow().isoformat(), "note": note})
    claim.audit_trail = trail


@router.get("", response_model=list[ClaimRead])
def list_claims(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[ClaimRead]:
    claims = db.scalars(select(Claim).where(Claim.user_id == current_user.id).order_by(Claim.created_at.desc())).all()
    return [_claim_to_read(claim) for claim in claims]


@router.get("/{claim_id}", response_model=ClaimRead)
def read_claim(
    claim_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> ClaimRead:
    return _claim_to_read(_get_claim_or_404(db, claim_id, current_user.id))


@router.post("", response_model=ClaimRead, status_code=status.HTTP_201_CREATED)
def create_claim(
    payload: ClaimCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> ClaimRead:
    provider = None
    if payload.provider_id is not None:
        provider = db.get(Provider, payload.provider_id)
        if provider is None:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Provider not found")

    amount_cents = payload.amount_cents
    processing_fee_cents = payload.processing_fee_cents
    claim = Claim(
        user_id=current_user.id,
        provider_id=provider.id if provider else None,
        provider_name=provider.name if provider else payload.provider_name.strip(),
        service_name=payload.service_name.strip(),
        patient_name=payload.patient_name.strip() if payload.patient_name else None,
        claim_number=f"CLM-{uuid4().hex[:10].upper()}",
        amount_cents=amount_cents,
        processing_fee_cents=processing_fee_cents,
        net_payout_cents=max(amount_cents - processing_fee_cents, 0),
        date_of_service=payload.date_of_service,
        notes=payload.notes.strip() if payload.notes else None,
        status="pending",
        authorization_status="pending",
        audit_trail=[],
        documents=[],
    )
    _append_audit(claim, "created", "Claim created")
    db.add(claim)
    db.commit()
    db.refresh(claim)
    return _claim_to_read(claim)


@router.post("/{claim_id}/authorize", response_model=ClaimRead)
def authorize_claim(
    claim_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> ClaimRead:
    claim = _get_claim_or_404(db, claim_id, current_user.id)
    claim.authorization_status = "authorized"
    claim.status = "authorized"
    _append_audit(claim, "authorized", "Authorization granted")
    db.commit()
    db.refresh(claim)
    return _claim_to_read(claim)


@router.post("/{claim_id}/approve", response_model=ClaimRead)
def approve_claim(
    claim_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> ClaimRead:
    claim = _get_claim_or_404(db, claim_id, current_user.id)
    claim.status = "approved"
    _append_audit(claim, "approved", "Claim approved")
    db.commit()
    db.refresh(claim)
    return _claim_to_read(claim)


@router.post("/{claim_id}/decline", response_model=ClaimRead)
def decline_claim(
    claim_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> ClaimRead:
    claim = _get_claim_or_404(db, claim_id, current_user.id)
    claim.status = "declined"
    _append_audit(claim, "declined", "Claim declined")
    db.commit()
    db.refresh(claim)
    return _claim_to_read(claim)


@router.post("/{claim_id}/receipt", response_model=ClaimRead)
def attach_receipt(
    claim_id: str,
    payload: ClaimUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> ClaimRead:
    claim = _get_claim_or_404(db, claim_id, current_user.id)
    if payload.receipt_url:
        claim.receipt_url = payload.receipt_url.strip()
    if payload.notes is not None:
        claim.notes = payload.notes.strip() if payload.notes else None
    _append_audit(claim, "receipt_uploaded", "Receipt attached")
    db.commit()
    db.refresh(claim)
    return _claim_to_read(claim)


@router.post("/{claim_id}/documents", response_model=list[ClaimDocumentRead])
def add_claim_document(
    claim_id: str,
    payload: ClaimDocumentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[ClaimDocumentRead]:
    claim = _get_claim_or_404(db, claim_id, current_user.id)
    documents = list(claim.documents or [])
    documents.append(payload.model_dump())
    claim.documents = documents
    _append_audit(claim, "document_added", payload.title)
    db.commit()
    db.refresh(claim)
    return [ClaimDocumentRead.model_validate(document) for document in claim.documents]


@router.get("/{claim_id}/documents", response_model=list[ClaimDocumentRead])
def list_claim_documents(
    claim_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[ClaimDocumentRead]:
    claim = _get_claim_or_404(db, claim_id, current_user.id)
    return [ClaimDocumentRead.model_validate(document) for document in claim.documents]


@router.get("/{claim_id}/audit", response_model=list[ClaimAuditEntry])
def claim_audit(
    claim_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[ClaimAuditEntry]:
    claim = _get_claim_or_404(db, claim_id, current_user.id)
    return [ClaimAuditEntry.model_validate(entry) for entry in claim.audit_trail]
