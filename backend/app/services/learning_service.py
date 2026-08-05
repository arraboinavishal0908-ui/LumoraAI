from sqlalchemy.orm import Session

from app.models.passage import Passage
from app.services.recommendation_service import recommend_question


def get_learning_session(db: Session, student_id):

    question = recommend_question(db, student_id)

    if not question:
        return None

    passage = question.passage

    return {
        "passage": passage,
        "questions": passage.questions,
    }