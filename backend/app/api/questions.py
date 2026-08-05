from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.schemas.question import QuestionCreate, QuestionResponse
from app.services.recommendation_service import recommend_question
from app.core.dependencies import get_current_user
from app.models.user import User
from app.services.question_service import (
    create_question,
    get_all_questions,
    get_question_by_id,
    update_question,
    delete_question,
)

router = APIRouter(
    prefix="/questions",
    tags=["Questions"],
)


@router.post(
    "/",
    response_model=QuestionResponse
)
def create_new_question(
    question: QuestionCreate,
    db: Session = Depends(get_db),
):
    return create_question(db, question)


@router.get(
    "/",
    response_model=list[QuestionResponse]
)
def read_all_questions(
    db: Session = Depends(get_db),
):
    return get_all_questions(db)


@router.get("/recommend")
def recommend_next_question(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return recommend_question(
        db=db,
        student_id=current_user.id,
    )

@router.get(
    "/{question_id}",
    response_model=QuestionResponse
)
def read_question(
    question_id: int,
    db: Session = Depends(get_db),
):
    question = get_question_by_id(db, question_id)

    if not question:
        raise HTTPException(
            status_code=404,
            detail="Question not found"
        )

    return question


@router.put(
    "/{question_id}",
    response_model=QuestionResponse
)
def update_existing_question(
    question_id: int,
    updated_question: QuestionCreate,
    db: Session = Depends(get_db),
):
    question = update_question(
        db,
        question_id,
        updated_question
    )

    if not question:
        raise HTTPException(
            status_code=404,
            detail="Question not found"
        )

    return question


@router.delete(
    "/{question_id}"
)
def remove_question(
    question_id: int,
    db: Session = Depends(get_db),
):
    result = delete_question(
        db,
        question_id
    )

    if not result:
        raise HTTPException(
            status_code=404,
            detail="Question not found"
        )

    return result

