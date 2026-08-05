from sqlalchemy.orm import Session

from app.models.question import Question
from app.models.studentattempt import StudentAttempt


def recommend_question(db: Session, student_id):

    last_attempt = (
        db.query(StudentAttempt)
        .filter(StudentAttempt.student_id == student_id)
        .order_by(StudentAttempt.id.desc())
        .first()
    )

    if last_attempt is None:
        return (
            db.query(Question)
            .filter(Question.difficulty == "Easy")
            .first()
        )

    if last_attempt.score == 1:

        if last_attempt.question.difficulty == "Easy":
            difficulty = "Medium"

        elif last_attempt.question.difficulty == "Medium":
            difficulty = "Hard"

        else:
            difficulty = "Hard"

    else:

        if last_attempt.question.difficulty == "Hard":
            difficulty = "Medium"

        elif last_attempt.question.difficulty == "Medium":
            difficulty = "Easy"

        else:
            difficulty = "Easy"

    return (
        db.query(Question)
        .filter(Question.difficulty == difficulty)
        .first()
    )