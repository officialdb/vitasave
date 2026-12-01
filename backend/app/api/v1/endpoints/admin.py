from __future__ import annotations

from collections import Counter
from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.deps import get_current_admin_user, get_db
from app.models.caregiver import Caregiver
from app.models.claim import Claim
from app.models.provider import Provider
from app.models.referral import Referral
from app.models.support import SupportTicket
from app.models.user import User
from app.schemas.admin import (
    AdminCaregiverUpdate,
    AdminClaimUpdate,
    AdminDashboardOverview,
    AdminProviderCreate,
    AdminProviderUpdate,
    AdminReferralUpdate,
    AdminSupportTicketUpdate,
    AdminUserUpdate,
)
from app.schemas.caregiver import CaregiverRead
from app.schemas.claim import ClaimRead
from app.schemas.provider import ProviderRead
from app.schemas.referral import ReferralRead
from app.schemas.support import SupportTicketRead
from app.schemas.user import UserRead

router = APIRouter(dependencies=[Depends(get_current_admin_user)])


def _strip_text(value: str | None) -> str | None:
    return value.strip() if value is not None else None


def _strip_required(value: str) -> str:
    cleaned = value.strip()
    if not cleaned:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Field cannot be empty")
    return cleaned


def _append_audit(trail: list[dict[str, object]] | None, action: str, note: str | None = None) -> list[dict[str, object]]:
    items = list(trail or [])
    items.append({"action": action, "at": datetime.utcnow().isoformat(), "note": note})
    return items


def _get_user_or_404(db: Session, user_id: str) -> User:
    user = db.get(User, user_id)
    if user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return user


def _get_provider_or_404(db: Session, provider_id: str) -> Provider:
    provider = db.get(Provider, provider_id)
    if provider is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Provider not found")
    return provider


def _get_claim_or_404(db: Session, claim_id: str) -> Claim:
    claim = db.get(Claim, claim_id)
    if claim is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Claim not found")
    return claim


def _get_referral_or_404(db: Session, referral_id: str) -> Referral:
    referral = db.get(Referral, referral_id)
    if referral is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Referral not found")
    return referral


def _get_caregiver_or_404(db: Session, caregiver_id: str) -> Caregiver:
    caregiver = db.get(Caregiver, caregiver_id)
    if caregiver is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Caregiver not found")
    return caregiver


def _get_ticket_or_404(db: Session, ticket_id: str) -> SupportTicket:
    ticket = db.get(SupportTicket, ticket_id)
    if ticket is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Support ticket not found")
    return ticket


@router.get("/overview", response_model=AdminDashboardOverview)
def overview(db: Session = Depends(get_db)) -> AdminDashboardOverview:
    users = db.scalars(select(User)).all()
    providers = db.scalars(select(Provider)).all()
    claims = db.scalars(select(Claim)).all()
    referrals = db.scalars(select(Referral)).all()
    caregivers = db.scalars(select(Caregiver)).all()
    support_tickets = db.scalars(select(SupportTicket)).all()

    return AdminDashboardOverview(
        total_users=len(users),
        active_users=sum(1 for user in users if user.is_active),
        verified_users=sum(1 for user in users if user.is_verified),
        total_providers=len(providers),
        claim_status_counts=dict(Counter(claim.status for claim in claims)),
        referral_status_counts=dict(Counter(referral.status for referral in referrals)),
        caregiver_status_counts=dict(Counter(caregiver.status for caregiver in caregivers)),
        support_ticket_status_counts=dict(Counter(ticket.status for ticket in support_tickets)),
    )


@router.get("/users", response_model=list[UserRead])
def list_users(
    db: Session = Depends(get_db),
    q: str | None = Query(default=None),
    role: str | None = Query(default=None),
    is_active: bool | None = Query(default=None),
    is_verified: bool | None = Query(default=None),
) -> list[UserRead]:
    users = db.scalars(select(User).order_by(User.created_at.desc())).all()
    query = q.lower().strip() if q else None
    items = []
    for user in users:
        if role and user.role != role:
            continue
        if is_active is not None and user.is_active != is_active:
            continue
        if is_verified is not None and user.is_verified != is_verified:
            continue
        if query:
            haystack = " ".join([user.email, user.full_name or "", user.phone_number or "", user.role]).lower()
            if query not in haystack:
                continue
        items.append(UserRead.model_validate(user))
    return items


@router.get("/users/{user_id}", response_model=UserRead)
def read_user(user_id: str, db: Session = Depends(get_db)) -> UserRead:
    return UserRead.model_validate(_get_user_or_404(db, user_id))


@router.patch("/users/{user_id}", response_model=UserRead)
def update_user(
    user_id: str,
    payload: AdminUserUpdate,
    db: Session = Depends(get_db),
) -> UserRead:
    user = _get_user_or_404(db, user_id)
    if payload.full_name is not None:
        user.full_name = _strip_text(payload.full_name)
    if payload.phone_number is not None:
        phone = _strip_text(payload.phone_number)
        if phone:
            existing_phone = db.scalar(select(User).where(User.phone_number == phone, User.id != user.id))
            if existing_phone is not None:
                raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Phone number is already in use")
        user.phone_number = phone
    if payload.role is not None:
        role = _strip_text(payload.role)
        if role not in {"user", "admin", "super_admin"}:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid role")
        user.role = role
    if payload.is_active is not None:
        user.is_active = payload.is_active
    if payload.is_verified is not None:
        user.is_verified = payload.is_verified

    db.commit()
    db.refresh(user)
    return UserRead.model_validate(user)


@router.get("/providers", response_model=list[ProviderRead])
def list_providers(
    db: Session = Depends(get_db),
    q: str | None = Query(default=None),
    category: str | None = Query(default=None),
) -> list[ProviderRead]:
    providers = db.scalars(select(Provider).order_by(Provider.created_at.desc())).all()
    query = q.lower().strip() if q else None
    items = []
    for provider in providers:
        if category and provider.category != category:
            continue
        if query:
            haystack = " ".join(
                [
                    provider.name,
                    provider.category,
                    provider.specialty or "",
                    provider.description or "",
                    provider.address or "",
                    provider.city or "",
                ]
            ).lower()
            if query not in haystack:
                continue
        items.append(ProviderRead.model_validate(provider))
    return items


@router.post("/providers", response_model=ProviderRead, status_code=status.HTTP_201_CREATED)
def create_provider(
    payload: AdminProviderCreate,
    db: Session = Depends(get_db),
) -> ProviderRead:
    provider = Provider(
        name=_strip_required(payload.name),
        category=_strip_required(payload.category),
        specialty=_strip_text(payload.specialty),
        description=_strip_text(payload.description),
        address=_strip_text(payload.address),
        city=_strip_text(payload.city),
        distance_km=payload.distance_km,
        rating=payload.rating,
        review_count=payload.review_count,
        badge=_strip_text(payload.badge),
        is_verified=payload.is_verified,
        accepts_vitasave=payload.accepts_vitasave,
        phone=_strip_text(payload.phone),
        hours=_strip_text(payload.hours),
        specialties=payload.specialties,
        services=payload.services,
        facilities=payload.facilities,
        coverage=payload.coverage,
        reviews=payload.reviews,
    )
    db.add(provider)
    db.commit()
    db.refresh(provider)
    return ProviderRead.model_validate(provider)


@router.get("/providers/{provider_id}", response_model=ProviderRead)
def read_provider(provider_id: str, db: Session = Depends(get_db)) -> ProviderRead:
    return ProviderRead.model_validate(_get_provider_or_404(db, provider_id))


@router.patch("/providers/{provider_id}", response_model=ProviderRead)
def update_provider(
    provider_id: str,
    payload: AdminProviderUpdate,
    db: Session = Depends(get_db),
) -> ProviderRead:
    provider = _get_provider_or_404(db, provider_id)
    updates = payload.model_dump(exclude_unset=True)
    for field_name, value in updates.items():
        if isinstance(value, str):
            value = value.strip()
            if value == "":
                value = None
        setattr(provider, field_name, value)
    db.commit()
    db.refresh(provider)
    return ProviderRead.model_validate(provider)


@router.delete("/providers/{provider_id}")
def delete_provider(provider_id: str, db: Session = Depends(get_db)) -> dict[str, str]:
    provider = _get_provider_or_404(db, provider_id)
    db.delete(provider)
    db.commit()
    return {"message": "provider removed"}


@router.get("/claims", response_model=list[ClaimRead])
def list_claims(
    db: Session = Depends(get_db),
    status_filter: str | None = Query(default=None, alias="status"),
    authorization_status: str | None = Query(default=None),
    user_id: str | None = Query(default=None),
    provider_id: str | None = Query(default=None),
) -> list[ClaimRead]:
    claims = db.scalars(select(Claim).order_by(Claim.created_at.desc())).all()
    items = []
    for claim in claims:
        if status_filter and claim.status != status_filter:
            continue
        if authorization_status and claim.authorization_status != authorization_status:
            continue
        if user_id and claim.user_id != user_id:
            continue
        if provider_id and claim.provider_id != provider_id:
            continue
        items.append(ClaimRead.model_validate(claim))
    return items


@router.get("/claims/{claim_id}", response_model=ClaimRead)
def read_claim(claim_id: str, db: Session = Depends(get_db)) -> ClaimRead:
    return ClaimRead.model_validate(_get_claim_or_404(db, claim_id))


@router.patch("/claims/{claim_id}", response_model=ClaimRead)
def update_claim(
    claim_id: str,
    payload: AdminClaimUpdate,
    db: Session = Depends(get_db),
) -> ClaimRead:
    claim = _get_claim_or_404(db, claim_id)
    if payload.status is not None:
        claim.status = _strip_required(payload.status)
    if payload.authorization_status is not None:
        claim.authorization_status = _strip_required(payload.authorization_status)
    if payload.receipt_url is not None:
        claim.receipt_url = _strip_text(payload.receipt_url)
    if payload.notes is not None:
        claim.notes = _strip_text(payload.notes)
    if payload.processed_at is not None:
        claim.processed_at = payload.processed_at
    elif claim.status in {"approved", "paid", "processed"} and claim.processed_at is None:
        claim.processed_at = datetime.utcnow()
    claim.audit_trail = _append_audit(claim.audit_trail, "admin_updated", "Admin updated claim")
    db.commit()
    db.refresh(claim)
    return ClaimRead.model_validate(claim)


@router.get("/referrals", response_model=list[ReferralRead])
def list_referrals(
    db: Session = Depends(get_db),
    status_filter: str | None = Query(default=None, alias="status"),
    user_id: str | None = Query(default=None),
    from_provider_id: str | None = Query(default=None),
    to_provider_id: str | None = Query(default=None),
) -> list[ReferralRead]:
    referrals = db.scalars(select(Referral).order_by(Referral.created_at.desc())).all()
    items = []
    for referral in referrals:
        if status_filter and referral.status != status_filter:
            continue
        if user_id and referral.user_id != user_id:
            continue
        if from_provider_id and referral.from_provider_id != from_provider_id:
            continue
        if to_provider_id and referral.to_provider_id != to_provider_id:
            continue
        items.append(ReferralRead.model_validate(referral))
    return items


@router.get("/referrals/{referral_id}", response_model=ReferralRead)
def read_referral(referral_id: str, db: Session = Depends(get_db)) -> ReferralRead:
    return ReferralRead.model_validate(_get_referral_or_404(db, referral_id))


@router.patch("/referrals/{referral_id}", response_model=ReferralRead)
def update_referral(
    referral_id: str,
    payload: AdminReferralUpdate,
    db: Session = Depends(get_db),
) -> ReferralRead:
    referral = _get_referral_or_404(db, referral_id)
    if payload.status is not None:
        referral.status = _strip_required(payload.status)
        now = datetime.utcnow()
        if referral.status == "accepted" and referral.accepted_at is None:
            referral.accepted_at = now
        elif referral.status == "declined" and referral.declined_at is None:
            referral.declined_at = now
        elif referral.status == "fulfilled" and referral.fulfilled_at is None:
            referral.fulfilled_at = now
    if payload.notes is not None:
        referral.notes = _strip_text(payload.notes)
    referral.audit_trail = _append_audit(referral.audit_trail, "admin_updated", "Admin updated referral")
    db.commit()
    db.refresh(referral)
    return ReferralRead.model_validate(referral)


@router.get("/caregivers", response_model=list[CaregiverRead])
def list_caregivers(
    db: Session = Depends(get_db),
    status_filter: str | None = Query(default=None, alias="status"),
    user_id: str | None = Query(default=None),
) -> list[CaregiverRead]:
    caregivers = db.scalars(select(Caregiver).order_by(Caregiver.created_at.desc())).all()
    items = []
    for caregiver in caregivers:
        if status_filter and caregiver.status != status_filter:
            continue
        if user_id and caregiver.user_id != user_id:
            continue
        items.append(CaregiverRead.model_validate(caregiver))
    return items


@router.get("/caregivers/{caregiver_id}", response_model=CaregiverRead)
def read_caregiver(caregiver_id: str, db: Session = Depends(get_db)) -> CaregiverRead:
    return CaregiverRead.model_validate(_get_caregiver_or_404(db, caregiver_id))


@router.patch("/caregivers/{caregiver_id}", response_model=CaregiverRead)
def update_caregiver(
    caregiver_id: str,
    payload: AdminCaregiverUpdate,
    db: Session = Depends(get_db),
) -> CaregiverRead:
    caregiver = _get_caregiver_or_404(db, caregiver_id)
    if payload.name is not None:
        caregiver.name = _strip_required(payload.name)
    if payload.relationship_type is not None:
        caregiver.relationship_type = _strip_required(payload.relationship_type)
    if payload.phone is not None:
        caregiver.phone = _strip_text(payload.phone)
    if payload.email is not None:
        caregiver.email = _strip_text(payload.email)
    if payload.access_level is not None:
        caregiver.access_level = _strip_required(payload.access_level)
    if payload.status is not None:
        caregiver.status = _strip_required(payload.status)
        now = datetime.utcnow()
        if caregiver.status == "invited" and caregiver.invited_at is None:
            caregiver.invited_at = now
        elif caregiver.status in {"active", "declined"} and caregiver.responded_at is None:
            caregiver.responded_at = now
    if payload.notes is not None:
        caregiver.notes = _strip_text(payload.notes)
    caregiver.audit_trail = _append_audit(caregiver.audit_trail, "admin_updated", "Admin updated caregiver")
    db.commit()
    db.refresh(caregiver)
    return CaregiverRead.model_validate(caregiver)


@router.get("/support/tickets", response_model=list[SupportTicketRead])
def list_tickets(
    db: Session = Depends(get_db),
    status_filter: str | None = Query(default=None, alias="status"),
    priority: str | None = Query(default=None),
    user_id: str | None = Query(default=None),
) -> list[SupportTicketRead]:
    tickets = db.scalars(select(SupportTicket).order_by(SupportTicket.created_at.desc())).all()
    items = []
    for ticket in tickets:
        if status_filter and ticket.status != status_filter:
            continue
        if priority and ticket.priority != priority:
            continue
        if user_id and ticket.user_id != user_id:
            continue
        items.append(SupportTicketRead.model_validate(ticket))
    return items


@router.get("/support/tickets/{ticket_id}", response_model=SupportTicketRead)
def read_ticket(ticket_id: str, db: Session = Depends(get_db)) -> SupportTicketRead:
    return SupportTicketRead.model_validate(_get_ticket_or_404(db, ticket_id))


@router.patch("/support/tickets/{ticket_id}", response_model=SupportTicketRead)
def update_ticket(
    ticket_id: str,
    payload: AdminSupportTicketUpdate,
    db: Session = Depends(get_db),
) -> SupportTicketRead:
    ticket = _get_ticket_or_404(db, ticket_id)
    if payload.topic is not None:
        ticket.topic = _strip_required(payload.topic)
    if payload.subject is not None:
        ticket.subject = _strip_required(payload.subject)
    if payload.description is not None:
        ticket.description = _strip_text(payload.description) or ticket.description
    if payload.priority is not None:
        ticket.priority = _strip_required(payload.priority)
    if payload.category is not None:
        ticket.category = _strip_required(payload.category)
    if payload.status is not None:
        ticket.status = _strip_required(payload.status)
        ticket.closed_at = datetime.utcnow() if ticket.status == "closed" and ticket.closed_at is None else ticket.closed_at
        if ticket.status != "closed":
            ticket.closed_at = None
    ticket.audit_trail = _append_audit(ticket.audit_trail, "admin_updated", "Admin updated support ticket")
    db.commit()
    db.refresh(ticket)
    return SupportTicketRead.model_validate(ticket)


@router.post("/support/tickets/{ticket_id}/close", response_model=SupportTicketRead)
def close_ticket(ticket_id: str, db: Session = Depends(get_db)) -> SupportTicketRead:
    ticket = _get_ticket_or_404(db, ticket_id)
    ticket.status = "closed"
    ticket.closed_at = datetime.utcnow()
    ticket.audit_trail = _append_audit(ticket.audit_trail, "closed", "Admin closed support ticket")
    db.commit()
    db.refresh(ticket)
    return SupportTicketRead.model_validate(ticket)
