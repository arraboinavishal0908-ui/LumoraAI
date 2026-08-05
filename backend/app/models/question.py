from sqlalchemy import Column, Integer, String, Text, ForeignKey
from sqlalchemy.orm import relationship

from app.database.database import Base


class Question(Base):
    __tablename__ = "questions"

    id = Column(Integer, primary_key=True, index=True)

    passage_id = Column(
        Integer,
        ForeignKey("passages.id"),
        nullable=False,
    )

    question = Column(Text, nullable=False)

    option_a = Column(String, nullable=False)
    option_b = Column(String, nullable=False)
    option_c = Column(String, nullable=False)
    option_d = Column(String, nullable=False)

    correct_answer = Column(String, nullable=False)

    difficulty = Column(String, nullable=False)

    passage = relationship(
        "Passage",
        back_populates="questions",
    )