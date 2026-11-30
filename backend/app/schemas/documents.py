from datetime import date

from pydantic import BaseModel

from app.schemas.common import DocumentType, Language


class DocumentSummary(BaseModel):
    id: str
    title: str
    doc_type: DocumentType
    number: str | None = None
    year: int | None = None
    language: Language
    source_url: str | None = None
    published_on: date | None = None
    page_count: int | None = None
    status: str = "indexed"


class DocumentList(BaseModel):
    items: list[DocumentSummary]
    total: int
