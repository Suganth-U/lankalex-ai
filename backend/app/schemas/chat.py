from typing import Literal

from pydantic import BaseModel, Field

from app.schemas.common import DocumentType, Language


class ChatTurn(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(max_length=8000)


class ChatFilters(BaseModel):
    document_ids: list[str] | None = None
    document_types: list[DocumentType] | None = None


class ChatRequest(BaseModel):
    question: str = Field(min_length=1, max_length=2000)
    language: Language | None = Field(
        default=None, description="Answer language. Detected from the question when omitted."
    )
    history: list[ChatTurn] = Field(default_factory=list, max_length=20)
    filters: ChatFilters | None = None


class Citation(BaseModel):
    """One source passage behind an answer. `index` matches the [n] marker in the answer."""

    index: int = Field(ge=1)
    document_id: str
    document_title: str
    section: str | None = None
    page: int | None = None
    excerpt: str
    source_url: str | None = None
    score: float | None = None


class ChatResponse(BaseModel):
    answer: str
    language: Language
    citations: list[Citation]
    answered: bool = Field(description="False when the documents did not contain an answer.")
    is_mock: bool = False
