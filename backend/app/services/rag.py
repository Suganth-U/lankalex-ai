"""RAG pipeline entry point.

Day 1 ships a mock so the UI and API contract can be built first. The real pipeline
(retrieve -> re-rank -> generate with citations) replaces `MockRagPipeline` on Days 5-6
behind the same `RagPipeline` interface.
"""

from typing import Protocol

from app.schemas.chat import ChatRequest, ChatResponse, Citation
from app.services.language import detect_script_language

_MOCK_ANSWERS = {
    "en": (
        "This is a sample answer. The document index isn't connected yet, so nothing here "
        "comes from a real Act. Once documents are indexed, answers will quote Sri Lankan "
        "Acts and gazettes and cite each source like this [1]."
    ),
    "si": (
        "මෙය නියැදි පිළිතුරකි. ලේඛන දර්ශකය තවම සම්බන්ධ කර නැත. ලේඛන ඇතුළත් කළ පසු, "
        "පිළිතුරු ශ්‍රී ලංකා පනත් සහ ගැසට් පත්‍ර මත පදනම් වී මෙලෙස මූලාශ්‍ර දක්වයි [1]."
    ),
    "ta": (
        "இது ஒரு மாதிரிப் பதில். ஆவணக் குறியீடு இன்னும் இணைக்கப்படவில்லை. ஆவணங்கள் "
        "சேர்க்கப்பட்ட பின், பதில்கள் இலங்கைச் சட்டங்கள் மற்றும் வர்த்தமானிகளை "
        "அடிப்படையாகக் கொண்டு இவ்வாறு மூலங்களைக் குறிப்பிடும் [1]."
    ),
}


class RagPipeline(Protocol):
    async def answer(self, request: ChatRequest) -> ChatResponse: ...


class MockRagPipeline:
    async def answer(self, request: ChatRequest) -> ChatResponse:
        language = request.language or detect_script_language(request.question)
        return ChatResponse(
            answer=_MOCK_ANSWERS[language],
            language=language,
            citations=[
                Citation(
                    index=1,
                    document_id="sample-pdpa-2022",
                    document_title="Personal Data Protection Act, No. 9 of 2022",
                    section="Sample section",
                    page=1,
                    excerpt="The matching passage from the Act will appear here after indexing.",
                    source_url=None,
                )
            ],
            answered=True,
            is_mock=True,
        )


def get_rag_pipeline() -> RagPipeline:
    return MockRagPipeline()
