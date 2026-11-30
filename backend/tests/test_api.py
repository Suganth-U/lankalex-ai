import pytest
from fastapi.testclient import TestClient

from app.main import create_app
from app.services.language import detect_script_language


@pytest.fixture
def client() -> TestClient:
    return TestClient(create_app())


def test_health(client: TestClient) -> None:
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


@pytest.mark.parametrize(
    ("question", "expected"),
    [
        ("How do I renew my NIC?", "en"),
        ("ජාතික හැඳුනුම්පත අලුත් කරන්නේ කෙසේද?", "si"),
        ("தேசிய அடையாள அட்டையை எப்படிப் புதுப்பிப்பது?", "ta"),
    ],
)
def test_chat_answers_in_question_language(
    client: TestClient, question: str, expected: str
) -> None:
    res = client.post("/api/chat", json={"question": question})
    assert res.status_code == 200
    body = res.json()
    assert body["language"] == expected
    assert body["citations"][0]["index"] == 1


def test_chat_respects_requested_language(client: TestClient) -> None:
    res = client.post("/api/chat", json={"question": "VAT threshold?", "language": "ta"})
    assert res.json()["language"] == "ta"


def test_chat_rejects_empty_question(client: TestClient) -> None:
    assert client.post("/api/chat", json={"question": ""}).status_code == 422


def test_documents_list(client: TestClient) -> None:
    res = client.get("/api/documents")
    assert res.json() == {"items": [], "total": 0}


def test_detect_mixed_defaults_to_majority_script() -> None:
    assert detect_script_language("VAT ගැන කියන්න") == "si"
