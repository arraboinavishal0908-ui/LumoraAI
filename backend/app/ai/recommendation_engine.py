from sqlalchemy.orm import Session
from app.models.question import Question


def recommend_question(
    db: Session,
    difficulty: str,
):
    return (
        db.query(Question)
        .filter(
            Question.difficulty == difficulty
        )
        .first()
    )