from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.core.dependencies import get_current_user

from app.models.user import User

from app.schemas.studentattempt import (
    StudentAttemptCreate,
    StudentAttemptResponse,
    AttemptResult
)

from app.services.attempt_service import (
    create_attempt,
    get_all_attempts,
    get_attempt_by_id,
)

router = APIRouter(
    prefix="/attempts",
    tags=["Student Attempts"],
)


@router.post(
    "/",
    response_model=AttemptResult,
)
def submit_attempt(
    attempt: StudentAttemptCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return create_attempt(
        db=db,
        student_id=current_user.id,
        question_id=attempt.question_id,
        selected_answer=attempt.selected_answer,
    )


@router.get(
    "/",
    response_model=list[StudentAttemptResponse],
)
def read_attempts(
    db: Session = Depends(get_db),
):
    return get_all_attempts(db)


@router.get(
    "/{attempt_id}",
    response_model=StudentAttemptResponse,
)
def read_attempt(
    attempt_id: int,
    db: Session = Depends(get_db),
):
    attempt = get_attempt_by_id(db, attempt_id)

    if not attempt:
        raise HTTPException(
            status_code=404,
            detail="Attempt not found",
        )

    return attempt