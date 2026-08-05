from datetime import datetime
from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func


from app.database.database import Base


class StudentAttempt(Base):
  __tablename__ = "student_attempts"

  id = Column(Integer, primary_key=True, index=True)
  student_id = Column(
    UUID(as_uuid=True),
    ForeignKey("users.id"),
    nullable=False
)
  question_id = Column(Integer, ForeignKey("questions.id"), nullable=False)
  selected_answer = Column(String, nullable=False)
  is_correct = Column(Boolean, nullable=False)
  score = Column(Integer, nullable=False, default=0)
  attempted_at = Column(DateTime, default=datetime.utcnow)

  # Using backref automatically creates .attempts on User and Question models
  student = relationship("User", backref="attempts")
  question = relationship("Question", backref="attempts")