from sqlalchemy.orm import Session

from app.models.passage import Passage
from app.schemas.passage import PassageCreate


def create_passage(db: Session, passage: PassageCreate):
    new_passage = Passage(**passage.model_dump())

    db.add(new_passage)
    db.commit()
    db.refresh(new_passage)

    return new_passage


def get_all_passages(db: Session):
    return db.query(Passage).all()


def get_passage_by_id(db: Session, passage_id: int):
    return (
        db.query(Passage)
        .filter(Passage.id == passage_id)
        .first()
    )


def update_passage(
    db: Session,
    passage_id: int,
    updated_passage: PassageCreate,
):
    passage = get_passage_by_id(db, passage_id)

    if not passage:
        return None

    for key, value in updated_passage.model_dump().items():
        setattr(passage, key, value)

    db.commit()
    db.refresh(passage)

    return passage


def delete_passage(db: Session, passage_id: int):
    passage = get_passage_by_id(db, passage_id)

    if not passage:
        return None

    db.delete(passage)
    db.commit()

    return {"message": "Passage deleted successfully"}