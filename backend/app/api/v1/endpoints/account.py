from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.core.deps import get_current_user, get_db
from app.models.notification import Notification
from app.models.user import User
from app.models.wallet import Wallet

router = APIRouter()


@router.get("/status")
def account_status(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict[str, object]:
    wallet = db.scalar(select(Wallet).where(Wallet.user_id == current_user.id))
    unread_count = db.scalar(
        select(func.count()).select_from(Notification).where(
            Notification.user_id == current_user.id,
            Notification.is_read.is_(False),
        )
    )
    return {
        "account_active": current_user.is_active,
        "verified": current_user.is_verified,
        "wallet_exists": wallet is not None,
        "unread_notifications": int(unread_count or 0),
    }


@router.get("/health")
def system_health() -> dict[str, str]:
    return {"status": "healthy"}
