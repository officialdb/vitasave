from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.deps import get_current_user, get_db
from app.models.triage import TriageMessage, TriageSession
from app.models.user import User
from app.schemas.triage import (
    TriageMessageCreate,
    TriageMessageRead,
    TriageRecommendationRead,
    TriageSessionCreate,
    TriageSessionRead,
    TriageSessionUpdate,
)

router = APIRouter()


def _session_to_read(session: TriageSession) -> TriageSessionRead:
    return TriageSessionRead.model_validate(session)


def _derive_result(text: str) -> tuple[str, str, str]:
    content = text.lower()
    if any(term in content for term in ["chest pain", "trouble breathing", "shortness of breath", "unconscious"]):
        return (
            "High Urgency",
            "Your symptoms may require immediate medical attention.",
            "Call emergency services immediately and go to the nearest hospital.",
        )
    if any(term in content for term in ["pain", "sharp", "severe", "vomit", "fever", "appendix", "abdomen"]):
        return (
            "Urgent Review",
            "Your symptoms should be assessed by a clinician as soon as possible.",
            "Visit an urgent care clinic or emergency department today.",
        )
    return (
        "Routine Review",
        "Your symptoms do not currently suggest an emergency, but a clinician review is still recommended.",
        "Book a clinic appointment and monitor for worsening symptoms.",
    )


def _assistant_reply(text: str) -> str:
    title, summary, action = _derive_result(text)
    return f"{title}: {summary} {action}"


def _get_session_or_404(db: Session, session_id: str, user_id: str) -> TriageSession:
    session = db.get(TriageSession, session_id)
    if session is None or session.user_id != user_id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Triage session not found")
    return session


@router.post("/sessions")
def create_triage_session(
    payload: TriageSessionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> TriageSessionRead:
    session = TriageSession(
        user_id=current_user.id,
        concern=payload.concern.strip(),
        location=payload.location.strip() if payload.location else None,
        consent_given=payload.consent_given,
        status="active" if payload.consent_given else "draft",
        started_at=datetime.utcnow() if payload.consent_given else None,
    )
    db.add(session)
    db.flush()
    db.add(TriageMessage(triage_session_id=session.id, sender="user", message=payload.concern.strip()))
    db.flush()
    db.commit()
    db.refresh(session)
    return _session_to_read(session)


@router.get("/sessions")
def list_triage_sessions(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[TriageSessionRead]:
    sessions = db.scalars(
        select(TriageSession).where(TriageSession.user_id == current_user.id).order_by(TriageSession.created_at.desc())
    ).all()
    return [_session_to_read(session) for session in sessions]


@router.get("/sessions/{session_id}", response_model=TriageSessionRead)
def read_triage_session(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> TriageSessionRead:
    session = _get_session_or_404(db, session_id, current_user.id)
    return _session_to_read(session)


@router.patch("/sessions/{session_id}", response_model=TriageSessionRead)
def update_triage_session(
    session_id: str,
    payload: TriageSessionUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> TriageSessionRead:
    session = _get_session_or_404(db, session_id, current_user.id)
    for field_name, value in payload.model_dump(exclude_unset=True).items():
        if isinstance(value, str):
            value = value.strip()
        setattr(session, field_name, value)
    db.commit()
    db.refresh(session)
    return _session_to_read(session)


@router.post("/sessions/{session_id}/messages", response_model=TriageMessageRead)
def add_triage_message(
    session_id: str,
    payload: TriageMessageCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> TriageMessage:
    session = _get_session_or_404(db, session_id, current_user.id)
    message = TriageMessage(
        triage_session_id=session.id,
        sender=payload.sender,
        message=payload.message.strip(),
    )
    db.add(message)
    db.flush()
    if payload.sender == "user" and session.status != "completed":
        ai_message = TriageMessage(
            triage_session_id=session.id,
            sender="assistant",
            message=_assistant_reply(payload.message),
        )
        db.add(ai_message)
        db.flush()
    db.commit()
    db.refresh(message)
    return message


@router.get("/sessions/{session_id}/messages")
def list_triage_messages(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[TriageMessageRead]:
    session = _get_session_or_404(db, session_id, current_user.id)
    return [TriageMessageRead.model_validate(message) for message in session.messages]


@router.post("/sessions/{session_id}/consent", response_model=TriageSessionRead)
def add_triage_consent(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> TriageSessionRead:
    session = _get_session_or_404(db, session_id, current_user.id)
    session.consent_given = True
    if session.started_at is None:
        session.started_at = datetime.utcnow()
    if session.status == "draft":
        session.status = "active"
    db.commit()
    db.refresh(session)
    return _session_to_read(session)


@router.post("/sessions/{session_id}/submit", response_model=TriageSessionRead)
def submit_triage_session(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> TriageSessionRead:
    session = _get_session_or_404(db, session_id, current_user.id)
    transcript = " ".join(message.message for message in session.messages) or (session.concern or "")
    title, summary, action = _derive_result(transcript)
    session.status = "completed"
    session.urgency = title
    session.result_title = title
    session.result_summary = summary
    session.recommended_action = action
    session.completed_at = datetime.utcnow()
    db.commit()
    db.refresh(session)
    return _session_to_read(session)


@router.get("/history")
def triage_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[TriageSessionRead]:
    sessions = db.scalars(
        select(TriageSession)
        .where(TriageSession.user_id == current_user.id, TriageSession.status == "completed")
        .order_by(TriageSession.completed_at.desc().nullslast())
    ).all()
    return [_session_to_read(session) for session in sessions]


@router.get("/history/{history_id}", response_model=TriageSessionRead)
def triage_history_detail(
    history_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> TriageSessionRead:
    return read_triage_session(history_id, db=db, current_user=current_user)


@router.get("/recommendations/{triage_id}", response_model=TriageRecommendationRead)
def triage_recommendations(
    triage_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> TriageRecommendationRead:
    session = _get_session_or_404(db, triage_id, current_user.id)
    title, summary, action = _derive_result(" ".join(message.message for message in session.messages))
    facilities = [
        {"name": "Lagos General Hospital", "distance": "1.2 mi"},
        {"name": "City Care Clinic", "distance": "2.8 mi"},
        {"name": "24/7 Pharmacy", "distance": "3.9 mi"},
    ]
    return TriageRecommendationRead(
        triage_id=session.id,
        urgency=session.urgency,
        title=title,
        summary=summary,
        recommended_action=action,
        nearby_facilities=facilities,
    )


@router.get("/nearby-facilities")
def nearby_facilities() -> dict[str, list[dict[str, str]]]:
    return {
        "items": [
            {"name": "Lagos General Hospital", "distance": "1.2 mi", "type": "Emergency"},
            {"name": "City Care Clinic", "distance": "2.8 mi", "type": "Clinic"},
            {"name": "24/7 Pharmacy", "distance": "3.9 mi", "type": "Pharmacy"},
        ]
    }
