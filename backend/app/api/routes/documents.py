from fastapi import APIRouter

from app.schemas.documents import DocumentList

router = APIRouter(prefix="/documents", tags=["documents"])


@router.get("", response_model=DocumentList)
def list_documents() -> DocumentList:
    """List indexed documents. Backed by the metadata database from Day 3."""
    return DocumentList(items=[], total=0)
