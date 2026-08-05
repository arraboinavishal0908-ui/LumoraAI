from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.core.dependencies import get_current_user

from app.models.user import User

from app.services.progress_service import get_student_progress

router = APIRouter(
    prefix="/progress",
    tags=["Progress"],
)


@router.get("/me")
def my_progress(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return get_student_progress(
        db,
        current_user.id
    )