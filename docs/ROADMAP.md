# LankaLex AI — 10-Day Build Plan

Each day is one phase with a clear "done when" check. Requirement IDs refer to [REQUIREMENTS.md](REQUIREMENTS.md).

| Day | Phase | Main output |
|---|---|---|
| 1 | Foundation | Monorepo, FastAPI core, React app shell, CI |
| 2 | UI design system | Full chat UI with 3 languages, working against a mock API |
| 3 | Document ingestion | Upload, metadata DB, PDF text + OCR |
| 4 | Chunking and indexing | Section-aware chunks, multilingual embeddings, vector DB |
| 5 | Retrieval | Hybrid search, re-ranking, relevance threshold |
| 6 | Answer generation | LLM provider layer, grounded answers, citations, streaming |
| 7 | Multilingual intelligence | Language detection, Singlish, follow-ups, cross-lingual search |
| 8 | Sources and documents UI | Citation panel, PDF viewer, document browser, feedback |
| 9 | Admin, security, evaluation | Dashboard, auth, rate limiting, test set and metrics |
| 10 | Polish and ship | Tests, accessibility, deployment, README, demo |

---

## Day 1 — Foundation
**Goal:** a clean, professional base that everything else plugs into.
- Monorepo layout: `backend/`, `frontend/`, `docs/`, `data/`, `eval/`
- FastAPI app factory, settings from `.env`, structured logging, CORS
- Routes: `GET /api/health`, stub `POST /api/chat` (mock answer with citations), stub `GET /api/documents`
- Pydantic schemas for chat, citations and documents (the API contract the UI codes against)
- React + TypeScript + Vite + Tailwind app shell
- Linting (ruff, ESLint), pytest, GitHub Actions CI, `docker-compose.yml`

**Done when:** backend tests pass, the UI loads and gets a mock answer from the API, CI is green. **FRs:** FR-API-05, FR-API-06, NFR-06, NFR-07

## Day 2 — UI design system
**Goal:** the product looks finished before the AI is real.
- Design tokens (colour, type, spacing), light/dark theme
- Noto Sans Sinhala / Tamil fonts, interface translations for සිංහල / தமிழ் / English
- Layout: sidebar (new chat, history), header (language switch, theme), chat area
- Empty state with suggested questions, message bubbles, citation chips, typing indicator, error states
- Composer with keyboard shortcuts, mobile layout, always-visible disclaimer

**Done when:** the whole chat flow works on desktop and mobile against the mock API. **FRs:** FR-UI-01, 02, 04, 07, 08, FR-GEN-08

## Day 3 — Document ingestion
**Goal:** get real Sri Lankan documents into the system.
- SQLite metadata DB (SQLModel): documents, pages, jobs
- `POST /api/documents` upload with type/size checks, hash-based duplicate detection
- PDF text extraction (PyMuPDF), detect scanned pages, OCR with Tesseract `sin`/`tam`/`eng`
- Unicode normalisation, header/footer cleanup
- Background job with status; `GET /api/jobs/{id}`
- Collect the first 20–30 P1 documents (Constitution, key Acts, IRD guides)

**Done when:** uploading a PDF stores clean page text with metadata. **FRs:** FR-ING-01, 03, 04, 05, 06, 07, 08, FR-API-02, 03

## Day 4 — Chunking and indexing
**Goal:** documents become searchable.
- Legal-structure chunker (Part → Section → Subsection) with fallback token chunks
- Chunk metadata: document, pages, section, language, offsets
- Multilingual embeddings (BGE-M3 or multilingual-e5)
- Qdrant collection with payload filters; re-index and delete
- Unit tests for the chunker

**Done when:** all ingested documents have embedded chunks in Qdrant. **FRs:** FR-IDX-01 to 05

## Day 5 — Retrieval
**Goal:** find the right sections reliably.
- Vector search with filters (document type, year, document id)
- BM25 keyword search and reciprocal rank fusion
- Multilingual cross-encoder re-ranker
- Relevance threshold for "no answer found"
- Debug endpoint to inspect retrieved chunks

**Done when:** sample questions in English and Sinhala return the correct section in the top 5. **FRs:** FR-RET-01 to 05, FR-QRY-04

## Day 6 — Answer generation
**Goal:** grounded, cited answers.
- LLM provider interface (hosted API or local Ollama), chosen by config
- Grounding prompt: answer only from context, cite every claim as `[n]`
- Map citations back to document, section and page
- Refusal message when context is insufficient
- Server-sent events streaming for `POST /api/chat`; connect the UI to the real endpoint

**Done when:** the UI streams real answers with working citations and refuses off-corpus questions. **FRs:** FR-GEN-01 to 05, 07, FR-API-01

## Day 7 — Multilingual intelligence
**Goal:** Sinhala, Tamil and Singlish work as well as English.
- Detect query language (including romanised Singlish/Tanglish)
- Rewrite Singlish and follow-up questions into standalone queries
- Cross-lingual retrieval checks (Tamil question → English-only Act)
- Answer in the user's language; input guardrails for off-topic and prompt-injection text

**Done when:** the same question in 4 language forms finds the same source and answers in the right language. **FRs:** FR-QRY-01, 02, 03, 05, FR-RET-04, FR-GEN-02

## Day 8 — Sources and documents UI
**Goal:** users can trust and check every answer.
- Source side panel: chunk text, section, page, link to the original
- In-browser PDF viewer that opens at the cited page
- Document library page with search and filters
- Thumbs up/down feedback, `POST /api/feedback`, copy answer

**Done when:** clicking any citation shows the exact source page. **FRs:** FR-UI-03, 05, 06, FR-DOC-01, 02, FR-API-04

## Day 9 — Admin, security, evaluation
**Goal:** production habits and measurable quality.
- Admin login/API key, upload and re-index UI, usage dashboard
- Query logging with personal-data masking, rate limiting, upload limits
- Evaluation set: 100 questions across 4 language forms, including unanswerable ones
- Script for Recall@k, MRR, faithfulness, citation accuracy; compare 2 configurations

**Done when:** `make eval` produces a results report. **FRs:** FR-ADM-01 to 04, FR-EVAL-01 to 05, NFR-03, NFR-04

## Day 10 — Polish and ship
**Goal:** something you can show in an interview.
- Fix the top failures found by evaluation
- Accessibility and performance pass, loading and empty states everywhere
- Deploy (Hugging Face Spaces / Render / VPS), production config
- README with architecture diagram, evaluation table, screenshots and demo GIF
- Short demo video and LinkedIn post

**Done when:** a public demo URL works and the README tells the full story. **FRs:** NFR-01, NFR-08, portfolio checklist
