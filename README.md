# LankaLex AI

Ask questions about Sri Lankan Acts, gazettes and government guides in **සිංහල**, **தமிழ்** or **English**, and get answers that cite the exact document and page they came from.

LankaLex is a multilingual Retrieval-Augmented Generation (RAG) system. It answers only from the documents it has indexed, and says so when they don't cover a question.

**Live demo:** https://lankalex-ai.netlify.app (sample answers until the backend is deployed)

[![CI](https://github.com/Suganth-U/lankalex-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/Suganth-U/lankalex-ai/actions/workflows/ci.yml)

> **Status: Day 1 of 10.** The UI and API contract are in place, and the API returns a clearly labelled sample answer. Document ingestion, retrieval and answer generation land on Days 3–6. See the [10-day roadmap](docs/ROADMAP.md).

## Features

- Chat in Sinhala, Tamil or English, with the interface in all three languages
- Answers with numbered citations that open the source passage in a side panel
- Refuses to guess when the documents don't contain the answer
- Light and dark themes, works on phones
- Typed REST API with OpenAPI docs

Planned: OCR for scanned Sinhala/Tamil PDFs, hybrid search with re-ranking, Singlish queries, document library, admin dashboard and an evaluation report. Full list in [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md).

## Architecture

```
React + Vite UI  ──▶  FastAPI  ──▶  language detection → hybrid search → re-rank → LLM
                          │                      │
                          ▼                      ▼
                   SQLite metadata         Qdrant vectors
                          ▲                      ▲
                          └── ingestion: PDF → OCR → clean → chunk → embed
```

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, Noto Sans Sinhala / Tamil |
| Backend | Python, FastAPI, Pydantic |
| Retrieval | Multilingual embeddings (BGE-M3), Qdrant, BM25, cross-encoder re-ranker |
| Documents | PyMuPDF, Tesseract OCR (`sin`, `tam`, `eng`) |
| LLM | Pluggable: hosted API or local model via Ollama |
| Quality | pytest, ruff, oxlint, GitHub Actions |

## Run locally

Requirements: Python 3.11+, Node 20+.

**Backend**

```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements-dev.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

API docs: http://localhost:8000/api/docs

**Frontend**

```bash
cd frontend
npm install
npm run dev
```

App: http://localhost:5173 (calls to `/api` are proxied to the backend)

**Tests**

```bash
cd backend && pytest
cd frontend && npm run lint && npm run build
```

**Docker** (API + Qdrant)

```bash
docker compose up --build
```

## Project structure

```
backend/
  app/
    api/routes/     HTTP endpoints (health, chat, documents)
    core/           settings and logging
    schemas/        request/response models: the API contract
    services/       RAG pipeline, language detection, ingestion, retrieval, generation
  tests/
frontend/
  src/
    components/     UI components
    hooks/          chat state, theme
    i18n/           Sinhala, Tamil and English interface text
    lib/            API client, storage helpers
docs/               requirements and roadmap
data/               raw and processed documents (not committed)
eval/               evaluation set and reports (Day 9)
```

## Disclaimer

LankaLex provides information only. It is not legal advice. Always check the official text of the law or consult a qualified lawyer.
