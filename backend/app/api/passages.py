from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.passage import (
    PassageCreate,
    PassageResponse,
)

from app.services.passage_service import (
    create_passage,
    get_all_passages,
    get_passage_by_id,
    update_passage,
    delete_passage,
)

router = APIRouter(
    prefix="/passages",
    tags=["Passages"],
)


@router.post(
    "/",
    response_model=PassageResponse,
)
def create_new_passage(
    passage: PassageCreate,
    db: Session = Depends(get_db),
):
    return create_passage(db, passage)


@router.get(
    "/",
    response_model=list[PassageResponse],
)
def read_all_passages(
    db: Session = Depends(get_db),
):
    return get_all_passages(db)


@router.get(
    "/{passage_id}",
    response_model=PassageResponse,
)
def read_passage(
    passage_id: int,
    db: Session = Depends(get_db),
):
    passage = get_passage_by_id(db, passage_id)

    if not passage:
        raise HTTPException(
            status_code=404,
            detail="Passage not found",
        )

    return passage


@router.put(
    "/{passage_id}",
    response_model=PassageResponse,
)
def update_existing_passage(
    passage_id: int,
    updated_passage: PassageCreate,
    db: Session = Depends(get_db),
):
    passage = update_passage(
        db,
        passage_id,
        updated_passage,
    )

    if not passage:
        raise HTTPException(
            status_code=404,
            detail="Passage not found",
        )

    return passage


@router.delete(
    "/{passage_id}",
)
def remove_passage(
    passage_id: int,
    db: Session = Depends(get_db),
):
    result = delete_passage(
        db,
        passage_id,
    )

    if not result:
        raise HTTPException(
            status_code=404,
            detail="Passage not found",
        )

    return result