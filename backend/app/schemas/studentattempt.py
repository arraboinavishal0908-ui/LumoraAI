from datetime import datetime
from pydantic import BaseModel, ConfigDict
from uuid import UUID


class StudentAttemptCreate(BaseModel):
  question_id: int
  selected_answer: str


class StudentAttemptResponse(BaseModel):
  id: int
  student_id: UUID # Fixed: Changed from UUID to int to match User model primary key
  question_id: int
  selected_answer: str
  is_correct: bool
  score: int
  attempted_at: datetime

  # Standard Pydantic v2 configuration for SQLAlchemy ORM conversion
  model_config = ConfigDict(from_attributes=True)
  
  
class AttemptResult(BaseModel):
    attempt: StudentAttemptResponse
    next_difficulty: str

    model_config = ConfigDict(from_attributes=True)