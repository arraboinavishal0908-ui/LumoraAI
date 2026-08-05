from pydantic import BaseModel, ConfigDict

from app.schemas.passage import PassageResponse
from app.schemas.question import QuestionResponse


class LearningSessionResponse(BaseModel):

    passage: PassageResponse

    questions: list[QuestionResponse]

    model_config = ConfigDict(from_attributes=True)