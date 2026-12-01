from fastapi import APIRouter

from app.api.v1.endpoints import account, admin, auth, autosave, caregivers, claims, health, kyc, notifications, providers, referrals, sessions, support, triage, users, wallet

api_router = APIRouter()
api_router.include_router(health.router, tags=["health"])
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(kyc.router, prefix="/kyc", tags=["kyc"])
api_router.include_router(wallet.router, prefix="/wallet", tags=["wallet"])
api_router.include_router(autosave.router, tags=["autosave"])
api_router.include_router(notifications.router, tags=["notifications"])
api_router.include_router(triage.router, prefix="/triage", tags=["triage"])
api_router.include_router(admin.router, prefix="/admin", tags=["admin"])
api_router.include_router(providers.router, prefix="/providers", tags=["providers"])
api_router.include_router(claims.router, prefix="/claims", tags=["claims"])
api_router.include_router(sessions.router, prefix="/sessions", tags=["sessions"])
api_router.include_router(referrals.router, prefix="/referrals", tags=["referrals"])
api_router.include_router(caregivers.router, prefix="/caregivers", tags=["caregivers"])
api_router.include_router(support.router, prefix="/support", tags=["support"])
api_router.include_router(account.router, prefix="/account", tags=["account"])
