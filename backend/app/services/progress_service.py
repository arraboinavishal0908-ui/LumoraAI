from sqlalchemy.orm import Session
from app.models.studentattempt import StudentAttempt


def get_student_progress(db: Session, student_id):
    attempts = (
        db.query(StudentAttempt)
        .filter(StudentAttempt.student_id == student_id)
        .all()
    )

    total_attempts = len(attempts)

    correct_answers = sum(
        1 for attempt in attempts if attempt.is_correct
    )

    wrong_answers = total_attempts - correct_answers

    total_score = sum(
        attempt.score for attempt in attempts
    )

    accuracy = (
        (correct_answers / total_attempts) * 100
        if total_attempts > 0
        else 0
    )

    return {
        "student_id": student_id,
        "total_attempts": total_attempts,
        "correct_answers": correct_answers,
        "wrong_answers": wrong_answers,
        "accuracy": round(accuracy, 2),
        "total_score": total_score,
    }