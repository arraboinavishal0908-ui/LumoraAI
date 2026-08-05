from sqlalchemy.orm import Session

from app.models.question import Question
from app.schemas.question import QuestionCreate


def create_question(db: Session, question: QuestionCreate):
    new_question = Question(
        passage_id=question.passage_id,
        question=question.question,
        option_a=question.option_a,
        option_b=question.option_b,
        option_c=question.option_c,
        option_d=question.option_d,
        correct_answer=question.correct_answer,
        difficulty=question.difficulty,
    )

    db.add(new_question)
    db.commit()
    db.refresh(new_question)

    return new_question


def get_all_questions(db: Session):
    return db.query(Question).all()


def get_question_by_id(db: Session, question_id: int):
    return (
        db.query(Question)
        .filter(Question.id == question_id)
        .first()
    )


def update_question(
    db: Session,
    question_id: int,
    updated_question: QuestionCreate,
):
    question = get_question_by_id(db, question_id)

    if not question:
        return None

    question.passage_id = updated_question.passage_id
    question.question = updated_question.question
    question.option_a = updated_question.option_a
    question.option_b = updated_question.option_b
    question.option_c = updated_question.option_c
    question.option_d = updated_question.option_d
    question.correct_answer = updated_question.correct_answer
    question.difficulty = updated_question.difficulty

    db.commit()
    db.refresh(question)

    return question


def delete_question(db: Session, question_id: int):
    question = get_question_by_id(db, question_id)

    if not question:
        return None

    db.delete(question)
    db.commit()

    return {"message": "Question deleted successfully"}