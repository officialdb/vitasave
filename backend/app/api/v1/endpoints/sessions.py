from datetime import datetime, timedelta, timezone
from secrets import token_hex

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.deps import get_current_user, get_db
from app.models.care_session import CareSession
from app.models.user import User
from app.schemas.session import CareSessionCreate, CareSessionRead, CareSessionUpdate, SessionTokenRead
from app.schemas.session_actions import RescheduleRequest

router = APIRouter()


def _session_to_read(session: CareSession) -> CareSessionRead:
    return CareSessionRead.model_validate(session)


def _get_session_or_404(db: Session, session_id: str, user_id: str) -> CareSession:
    session = db.get(CareSession, session_id)
    if session is None or session.user_id != user_id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found")
    return session


def _ensure_token(session: CareSession) -> SessionTokenRead:
    now = datetime.now(timezone.utc)
    expires_at = session.token_expires_at
    if expires_at is not None and expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    if session.token_code is None or expires_at is None or expires_at <= now:
        session.token_code = f"VS-{token_hex(2).upper()}"
        expires_at = now + timedelta(minutes=5)
        session.token_expires_at = expires_at
    remaining = max(int((expires_at - now).total_seconds()), 0)
    return SessionTokenRead(
        session_id=session.id,
        token_code=session.token_code,
        token_expires_at=expires_at,
        countdown_seconds=remaining,
    )


@router.get("")
def list_sessions(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[CareSessionRead]:
    sessions = db.scalars(select(CareSession).where(CareSession.user_id == current_user.id).order_by(CareSession.created_at.desc())).all()
    return [_session_to_read(session) for session in sessions]


@router.get("/active")
def active_sessions(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[CareSessionRead]:
    sessions = db.scalars(
        select(CareSession).where(CareSession.user_id == current_user.id, CareSession.status == "active")
    ).all()
    return [_session_to_read(session) for session in sessions]


@router.post("")
def create_session(
    payload: CareSessionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> CareSessionRead:
    session = CareSession(
        user_id=current_user.id,
        provider_name=payload.provider_name.strip(),
        provider_specialty=payload.provider_specialty.strip() if payload.provider_specialty else None,
        facility_name=payload.facility_name.strip(),
        budget_cents=payload.budget_cents,
        scheduled_at=payload.scheduled_at,
        notes=payload.notes.strip() if payload.notes else None,
        status="scheduled",
    )
    db.add(session)
    db.commit()
    db.refresh(session)
    return _session_to_read(session)


@router.get("/waiting")
def waiting_sessions(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[CareSessionRead]:
    sessions = db.scalars(
        select(CareSession).where(CareSession.user_id == current_user.id, CareSession.status == "waiting")
    ).all()
    return [_session_to_read(session) for session in sessions]


@router.get("/scheduled")
def scheduled_sessions(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[CareSessionRead]:
    sessions = db.scalars(
        select(CareSession).where(CareSession.user_id == current_user.id, CareSession.status == "scheduled")
    ).all()
    return [_session_to_read(session) for session in sessions]


@router.get("/{session_id}", response_model=CareSessionRead)
def read_session(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> CareSessionRead:
    session = _get_session_or_404(db, session_id, current_user.id)
    return _session_to_read(session)


@router.patch("/{session_id}", response_model=CareSessionRead)
def update_session(
    session_id: str,
    payload: CareSessionUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> CareSessionRead:
    session = _get_session_or_404(db, session_id, current_user.id)
    for field_name, value in payload.model_dump(exclude_unset=True).items():
        if isinstance(value, str):
            value = value.strip()
        setattr(session, field_name, value)
    db.commit()
    db.refresh(session)
    return _session_to_read(session)


@router.post("/{session_id}/start", response_model=CareSessionRead)
def start_session(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> CareSessionRead:
    session = _get_session_or_404(db, session_id, current_user.id)
    session.status = "active"
    session.started_at = datetime.utcnow()
    db.commit()
    db.refresh(session)
    return _session_to_read(session)


@router.post("/{session_id}/end", response_model=CareSessionRead)
def end_session(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> CareSessionRead:
    session = _get_session_or_404(db, session_id, current_user.id)
    session.status = "closed"
    session.ended_at = datetime.utcnow()
    db.commit()
    db.refresh(session)
    return _session_to_read(session)


@router.post("/{session_id}/reschedule", response_model=CareSessionRead)
def reschedule_session(
    session_id: str,
    payload: RescheduleRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> CareSessionRead:
    session = _get_session_or_404(db, session_id, current_user.id)
    session.scheduled_at = payload.scheduled_at
    session.status = "scheduled"
    db.commit()
    db.refresh(session)
    return _session_to_read(session)


@router.post("/{session_id}/cancel", response_model=CareSessionRead)
def cancel_session(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> CareSessionRead:
    session = _get_session_or_404(db, session_id, current_user.id)
    session.status = "cancelled"
    db.commit()
    db.refresh(session)
    return _session_to_read(session)


@router.post("/{session_id}/token", response_model=SessionTokenRead)
def create_session_token(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> SessionTokenRead:
    session = _get_session_or_404(db, session_id, current_user.id)
    token = _ensure_token(session)
    db.commit()
    return token


@router.get("/{session_id}/token", response_model=SessionTokenRead)
def read_session_token(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> SessionTokenRead:
    session = _get_session_or_404(db, session_id, current_user.id)
    if session.token_code is None or session.token_expires_at is None:
        token = _ensure_token(session)
        db.commit()
        return token
    token = _ensure_token(session)
    db.commit()
    return token


@router.post("/{session_id}/join")
def join_session(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict[str, str]:
    session = _get_session_or_404(db, session_id, current_user.id)
    session.status = "active"
    db.commit()
    return {"message": f"Joined session {session.id}"}


@router.post("/{session_id}/leave")
def leave_session(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict[str, str]:
    session = _get_session_or_404(db, session_id, current_user.id)
    session.status = "waiting"
    db.commit()
    return {"message": f"Left session {session.id}"}
