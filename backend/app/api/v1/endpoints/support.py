from __future__ import annotations

from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.deps import get_current_user, get_db
from app.models.support import SupportTicket
from app.models.user import User
from app.schemas.support import SupportFaqRead, SupportTicketCreate, SupportTicketRead, SupportTopicRead

router = APIRouter()

FAQS = [
    {
        "title": "How do wallet top-ups work?",
        "body": "Top-ups add funds to your VitaSave wallet and can be reserved for sessions or claims.",
    },
    {
        "title": "How do I start a care session?",
        "body": "Use the triage and session screens to choose a provider, budget, and active session token.",
    },
    {
        "title": "How do I add a caregiver?",
        "body": "Open caregiver settings, invite a trusted person, and choose their access level.",
    },
]

TOPICS = [
    {
        "title": "Account access",
        "description": "PIN resets, biometrics, and sign-in help.",
    },
    {
        "title": "Wallet and claims",
        "description": "Top-ups, payments, reimbursements, and approvals.",
    },
    {
        "title": "Care sessions",
        "description": "Triage, providers, live sessions, and referrals.",
    },
]


def _ticket_to_read(ticket: SupportTicket) -> SupportTicketRead:
    return SupportTicketRead.model_validate(ticket)


def _get_ticket_or_404(db: Session, ticket_id: str, user_id: str) -> SupportTicket:
    ticket = db.get(SupportTicket, ticket_id)
    if ticket is None or ticket.user_id != user_id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Support ticket not found")
    return ticket


def _append_audit(ticket: SupportTicket, action: str, note: str | None = None) -> None:
    trail = list(ticket.audit_trail or [])
    trail.append({"action": action, "at": datetime.utcnow().isoformat(), "note": note})
    ticket.audit_trail = trail


@router.get("/faqs", response_model=list[SupportFaqRead])
def list_faqs() -> list[SupportFaqRead]:
    return [SupportFaqRead.model_validate(item) for item in FAQS]


@router.get("/topics", response_model=list[SupportTopicRead])
def list_topics() -> list[SupportTopicRead]:
    return [SupportTopicRead.model_validate(item) for item in TOPICS]


@router.post("/tickets", response_model=SupportTicketRead, status_code=status.HTTP_201_CREATED)
def create_ticket(
    payload: SupportTicketCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> SupportTicketRead:
    ticket = SupportTicket(
        user_id=current_user.id,
        topic=payload.topic.strip(),
        subject=payload.subject.strip(),
        description=payload.description.strip(),
        priority=payload.priority.strip(),
        category=payload.category.strip(),
        status="open",
        audit_trail=[],
    )
    _append_audit(ticket, "created", "Support ticket created")
    db.add(ticket)
    db.commit()
    db.refresh(ticket)
    return _ticket_to_read(ticket)


@router.get("/tickets", response_model=list[SupportTicketRead])
def list_tickets(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[SupportTicketRead]:
    tickets = db.scalars(select(SupportTicket).where(SupportTicket.user_id == current_user.id).order_by(SupportTicket.created_at.desc())).all()
    return [_ticket_to_read(ticket) for ticket in tickets]


@router.get("/tickets/{ticket_id}", response_model=SupportTicketRead)
def read_ticket(
    ticket_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> SupportTicketRead:
    return _ticket_to_read(_get_ticket_or_404(db, ticket_id, current_user.id))


@router.post("/tickets/{ticket_id}/close", response_model=SupportTicketRead)
def close_ticket(
    ticket_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> SupportTicketRead:
    ticket = _get_ticket_or_404(db, ticket_id, current_user.id)
    ticket.status = "closed"
    ticket.closed_at = datetime.utcnow()
    _append_audit(ticket, "closed", "Support ticket closed")
    db.commit()
    db.refresh(ticket)
    return _ticket_to_read(ticket)
