from sqlalchemy import Column, Integer, String, Text
from sqlalchemy.orm import relationship

from app.database.database import Base


class Passage(Base):
    __tablename__ = "passages"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String, nullable=False)

    content = Column(Text, nullable=False)

    topic = Column(String, nullable=False)

    difficulty = Column(String, nullable=False)

    questions = relationship(
        "Question",
        back_populates="passage",
        cascade="all, delete-orphan",
    )