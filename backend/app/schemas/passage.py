from pydantic import BaseModel, ConfigDict


class PassageCreate(BaseModel):
    title: str
    content: str
    topic: str
    difficulty: str


class PassageResponse(BaseModel):
    id: int
    title: str
    content: str
    topic: str
    difficulty: str

    model_config = ConfigDict(from_attributes=True)