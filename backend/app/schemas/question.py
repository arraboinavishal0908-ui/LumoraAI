from pydantic import BaseModel, ConfigDict


class QuestionCreate(BaseModel):
    passage_id: int
    question: str
    option_a: str
    option_b: str
    option_c: str
    option_d: str
    correct_answer: str
    difficulty: str
    
class QuestionResponse(BaseModel):
    id: int
    passage_id: int
    question: str
    option_a: str
    option_b: str
    option_c: str
    option_d: str
    correct_answer: str
    difficulty: str

    model_config = ConfigDict(from_attributes=True)  
