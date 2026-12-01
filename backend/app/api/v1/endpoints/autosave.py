from fastapi import APIRouter

router = APIRouter(prefix="/wallet/autosave")


@router.get("")
def read_autosave() -> dict[str, str]:
    return {"message": "autosave overview"}


@router.post("")
def create_autosave() -> dict[str, str]:
    return {"message": "create autosave"}


@router.patch("")
def update_autosave() -> dict[str, str]:
    return {"message": "update autosave"}
