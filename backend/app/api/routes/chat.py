from typing import Annotated

from fastapi import APIRouter, Depends

from app.schemas.chat import ChatRequest, ChatResponse
from app.services.rag import RagPipeline, get_rag_pipeline

router = APIRouter(tags=["chat"])


@router.post("/chat", response_model=ChatResponse)
async def chat(
    request: ChatRequest, pipeline: Annotated[RagPipeline, Depends(get_rag_pipeline)]
) -> ChatResponse:
    """Answer a question from the indexed documents, with citations."""
    return await pipeline.answer(request)
