from sqlalchemy.orm import Session
from app.models.studentattempt import StudentAttempt
from app.models.question import Question
from app.ai.difficulty_engine import get_next_difficulty
from uuid import UUID


def create_attempt(
    db: Session,
    student_id: UUID,
    question_id: int,
    selected_answer: str
):
  # Fetch question to grade the answer
  question = (
      db.query(Question).filter(Question.id == question_id).first()
  )
  if not question:
    raise ValueError("Question not found")

  # Normalize comparison for correctness (case-insensitive and trimmed)
  is_correct = (
      selected_answer.strip().upper() == question.correct_answer.strip().upper()
  )
  score = 1 if is_correct else 0
  next_difficulty = get_next_difficulty(
    score,
    question.difficulty
)

  new_attempt = StudentAttempt(
      student_id=student_id,
      question_id=question_id,
      selected_answer=selected_answer,
      is_correct=is_correct,
      score=score,
  )

  db.add(new_attempt)
  db.commit()
  db.refresh(new_attempt)
  return {
    "attempt": new_attempt,
    "next_difficulty": next_difficulty
}

def get_all_attempts(db: Session):
  return db.query(StudentAttempt).all()


def get_attempt_by_id(db: Session, attempt_id: int):
  return (
      db.query(StudentAttempt)
      .filter(StudentAttempt.id == attempt_id)
      .first()
  )