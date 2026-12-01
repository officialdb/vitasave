from pydantic import BaseModel, ConfigDict, Field


class WalletRead(BaseModel):
    id: str
    user_id: str
    currency_code: str
    available_balance_cents: int
    pending_balance_cents: int
    autosave_enabled: bool

    model_config = ConfigDict(from_attributes=True)


class WalletOverview(BaseModel):
    wallet: WalletRead
    recent_transactions: list[dict[str, object]] = Field(default_factory=list)

class TopUpRequest(BaseModel):
    amount_cents: int = Field(gt=0)
