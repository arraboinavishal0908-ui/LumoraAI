from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.core.dependencies import get_current_user

from app.models.user import User

from app.schemas.learning import LearningSessionResponse

from app.services.learning_service import get_learning_session

router = APIRouter(
    prefix="/learning",
    tags=["Learning"],
)


@router.get(
    "/session",
    response_model=LearningSessionResponse,
)
def learning_session(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):

    session = get_learning_session(
        db=db,
        student_id=current_user.id,
    )

    if not session:
        raise HTTPException(
            status_code=404,
            detail="No learning session available",
        )

    return session