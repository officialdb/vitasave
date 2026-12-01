from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.deps import get_current_user, get_db
from app.models.user import User
from app.models.wallet import Wallet
from app.schemas.wallet import TopUpRequest, WalletOverview, WalletRead

router = APIRouter()


def _get_or_create_wallet(db: Session, user_id: str) -> Wallet:
    wallet = db.scalar(select(Wallet).where(Wallet.user_id == user_id))
    if wallet is None:
        wallet = Wallet(user_id=user_id)
        db.add(wallet)
        db.commit()
        db.refresh(wallet)
    return wallet


@router.get("", response_model=WalletRead)
def wallet_overview(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> Wallet:
    return _get_or_create_wallet(db, current_user.id)


@router.get("/overview", response_model=WalletOverview)
def wallet_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> WalletOverview:
    wallet = _get_or_create_wallet(db, current_user.id)
    return WalletOverview(wallet=wallet, recent_transactions=[])


@router.get("/transactions")
def list_transactions() -> dict[str, list[dict[str, str]]]:
    return {"items": []}


@router.post("/topups", response_model=WalletRead)
def create_topup(
    request: TopUpRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> Wallet:
    wallet = _get_or_create_wallet(db, current_user.id)
    wallet.available_balance_cents += request.amount_cents
    db.commit()
    db.refresh(wallet)
    return wallet
