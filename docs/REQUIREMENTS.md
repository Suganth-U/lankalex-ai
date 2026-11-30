# LankaLex AI — Requirements Specification

> Working name. A multilingual (Sinhala / Tamil / English / Singlish) question-answering assistant over Sri Lankan government and legal documents, built with Retrieval-Augmented Generation (RAG). Every answer cites its source page.

**Version:** 0.1 (draft) · **Date:** 2026-11-30

---

## 1. Problem and goal

Sri Lankan Acts, gazettes, tax rules and circulars are public but hard to use:

- They are scattered across government websites, often as scanned PDFs.
- Many exist in only one language, while citizens may read only Sinhala or Tamil.
- Legal wording is hard for non-lawyers to follow.

**Goal:** let a user ask a plain-language question in any of the three languages (or Singlish) and get a short, accurate answer in that language, with clickable citations to the exact document and page. When the documents don't contain the answer, the assistant says so instead of guessing.

**Portfolio goal:** show end-to-end AI engineering: data ingestion, OCR, multilingual NLP, retrieval, LLM integration, evaluation, an API, a UI, Docker and deployment.

## 2. Users

| Persona | Need |
|---|---|
| **Citizen** | "What do I need to renew my NIC?" or "Am I liable for APIT on my salary?" in their own language |
| **Student / law student** | Find the section of an Act quickly and read the original text |
| **Small business owner** | Understand tax, registration and labour rules (EPF/ETF, VAT thresholds) |
| **Admin (you)** | Add documents, re-index, view usage and answer quality |

## 3. Scope

### 3.1 Document corpus (MVP: about 50–150 documents)

Start with one narrow, high-value domain and expand later.

| Priority | Domain | Examples | Candidate sources* |
|---|---|---|---|
| P1 | Constitution and key Acts | Constitution, Personal Data Protection Act No. 9 of 2022, Inland Revenue Act, Shop and Office Employees Act, EPF/ETF Acts | documents.gov.lk, lawnet.gov.lk, parliament.lk |
| P1 | Tax guides | IRD guides and circulars (APIT, VAT, SSCL) | ird.gov.lk |
| P2 | Gazettes | Extraordinary gazettes on regulations | documents.gov.lk |
| P3 | Citizen services | Department of Registration of Persons (NIC), Department of Motor Traffic, passport procedures | Relevant department sites |

\*Check each site's terms and `robots.txt` before scraping. Keep the source URL and download date for every file.

### 3.2 Out of scope (for v1)

- Giving legal advice or replacing a lawyer. The UI shows a disclaimer.
- Case law and court judgments (possible phase 3).
- User accounts and payments.
- Voice input and output (stretch goal).

---

## 4. Functional requirements

Priority: **M** = Must (MVP), **S** = Should, **C** = Could (stretch).

### 4.1 Document ingestion

| ID | Requirement | Pri |
|---|---|---|
| FR-ING-01 | Admin can upload PDF, DOCX or HTML documents through the API and an admin page. | M |
| FR-ING-02 | A scraper/downloader script fetches documents from a configured list of URLs and skips files it already has (compared by content hash). | S |
| FR-ING-03 | Each document stores metadata: title, document type (Act / Gazette / Circular / Guide), number and year (e.g. "Act No. 9 of 2022"), language, source URL, publish date, download date. | M |
| FR-ING-04 | The system detects whether a PDF has a text layer or is scanned. | M |
| FR-ING-05 | Scanned pages go through OCR with Sinhala, Tamil and English language packs (Tesseract `sin`, `tam`, `eng`). | M |
| FR-ING-06 | Text is normalised: Unicode NFC, legacy Sinhala font encodings (e.g. FM-Abhaya) converted to Unicode where detected, extra headers/footers and page numbers removed. | S |
| FR-ING-07 | Ingestion runs as a background job with status (queued / processing / done / failed) and an error log. | S |
| FR-ING-08 | Admin can delete a document or re-index it, which removes or replaces its chunks. | M |

### 4.2 Document processing and indexing

| ID | Requirement | Pri |
|---|---|---|
| FR-IDX-01 | Text is split into chunks that follow the legal structure (Part → Section → Subsection) where possible, falling back to ~500-token chunks with overlap. | M |
| FR-IDX-02 | Each chunk keeps: document id, page number(s), section number/heading, language, character offsets. | M |
| FR-IDX-03 | Chunks are embedded with a multilingual embedding model that supports Sinhala and Tamil (e.g. BGE-M3 or multilingual-e5). | M |
| FR-IDX-04 | Embeddings are stored in a vector database (Qdrant or Chroma) with metadata filters. | M |
| FR-IDX-05 | A keyword index (BM25) is built over the same chunks, for exact terms like section numbers and Act names. | S |
| FR-IDX-06 | Where the same Act exists in several languages, the versions are linked so the user can switch the cited page's language. | C |

### 4.3 Query understanding

| ID | Requirement | Pri |
|---|---|---|
| FR-QRY-01 | The system detects the query language: Sinhala, Tamil, English or Singlish/Tanglish (romanised). | M |
| FR-QRY-02 | Romanised Singlish queries ("NIC eka renew karanne kohomada") are understood, by transliterating or rewriting them with the LLM before retrieval. | S |
| FR-QRY-03 | Follow-up questions use chat history ("what about for foreigners?") by rewriting them as standalone questions. | S |
| FR-QRY-04 | User can filter by domain or document (e.g. "only search the Inland Revenue Act"). | S |
| FR-QRY-05 | Inputs that are off-topic, harmful or prompt injections are detected and politely refused. | S |

### 4.4 Retrieval

| ID | Requirement | Pri |
|---|---|---|
| FR-RET-01 | Return the top-k relevant chunks (default k = 5–8) using vector search. | M |
| FR-RET-02 | Hybrid search: merge vector and BM25 results (e.g. reciprocal rank fusion). | S |
| FR-RET-03 | Re-rank candidates with a multilingual cross-encoder re-ranker. | S |
| FR-RET-04 | Cross-lingual retrieval works: a Tamil question can find an English-only Act. | M |
| FR-RET-05 | If the best relevance score is below a threshold, the system treats the question as "no answer found". | M |

### 4.5 Answer generation

| ID | Requirement | Pri |
|---|---|---|
| FR-GEN-01 | Generate the answer with an LLM using only the retrieved chunks as context. | M |
| FR-GEN-02 | Answer in the same language as the question (or the language the user picks). | M |
| FR-GEN-03 | Every factual claim carries an inline citation like `[1]` that maps to document, section and page. | M |
| FR-GEN-04 | When the context doesn't support an answer, reply "I couldn't find this in the available documents" (in the user's language) and suggest a related document or authority. | M |
| FR-GEN-05 | Stream the answer token by token to the UI. | S |
| FR-GEN-06 | Offer a "simple explanation" mode and an "exact legal text" mode. | C |
| FR-GEN-07 | The LLM provider is pluggable (a hosted API, or a local open-source model via Ollama) through configuration. | S |
| FR-GEN-08 | Show a standard disclaimer: "Information only, not legal advice." | M |

### 4.6 Chat user interface

| ID | Requirement | Pri |
|---|---|---|
| FR-UI-01 | Chat page with message history for the current session. | M |
| FR-UI-02 | Interface language switch (සිංහල / தமிழ் / English). | M |
| FR-UI-03 | Citations are clickable and open a source panel showing the chunk text, with a link to the original PDF page. | M |
| FR-UI-04 | Suggested example questions on the empty screen. | S |
| FR-UI-05 | Thumbs up/down and an optional comment on each answer. | S |
| FR-UI-06 | Copy answer and share/export conversation (Markdown or PDF). | C |
| FR-UI-07 | Responsive layout that works on mobile. | M |
| FR-UI-08 | Sinhala and Tamil fonts render correctly (e.g. Noto Sans Sinhala / Noto Sans Tamil). | M |

### 4.7 Document browser

| ID | Requirement | Pri |
|---|---|---|
| FR-DOC-01 | List all indexed documents with search and filters (type, year, language). | S |
| FR-DOC-02 | Document detail page with metadata and an in-browser PDF viewer that opens at the cited page. | S |

### 4.8 Admin and monitoring

| ID | Requirement | Pri |
|---|---|---|
| FR-ADM-01 | Admin area protected by a simple login or API key. | M |
| FR-ADM-02 | Dashboard showing number of documents and chunks, ingestion status, queries per day, average latency, feedback ratio. | S |
| FR-ADM-03 | Log each query, retrieved chunk ids, answer, latency and token cost, without storing personal data. | S |
| FR-ADM-04 | View negative-feedback answers to find failure cases. | S |

### 4.9 REST API

| ID | Endpoint | Pri |
|---|---|---|
| FR-API-01 | `POST /api/chat`: question, history, filters → answer, citations (streaming via SSE) | M |
| FR-API-02 | `POST /api/documents` (upload), `GET /api/documents`, `GET /api/documents/{id}`, `DELETE /api/documents/{id}` | M |
| FR-API-03 | `POST /api/documents/{id}/reindex`, `GET /api/jobs/{id}` | S |
| FR-API-04 | `POST /api/feedback` | S |
| FR-API-05 | `GET /api/health` | M |
| FR-API-06 | OpenAPI/Swagger docs generated automatically. | M |

### 4.10 Evaluation (important for interviews)

| ID | Requirement | Pri |
|---|---|---|
| FR-EVAL-01 | A test set of at least 100 questions (balanced across Sinhala, Tamil, English and Singlish), each with the expected answer and source section. | M |
| FR-EVAL-02 | Retrieval metrics: Recall@k, MRR. | M |
| FR-EVAL-03 | Answer metrics: faithfulness/groundedness, answer correctness, citation accuracy (via RAGAS or an LLM-as-judge, plus a manually checked sample). | M |
| FR-EVAL-04 | Includes "unanswerable" questions to measure correct refusals. | M |
| FR-EVAL-05 | One command runs the evaluation and saves a results report, so you can compare configurations (chunk size, hybrid vs vector, with/without re-ranker). | S |
| FR-EVAL-06 | The evaluation runs in CI on a small subset to catch regressions. | C |

---

## 5. Non-functional requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Performance | First token in under 3 s and full answer in under 10 s (p95) for a typical question. |
| NFR-02 | Accuracy | MVP targets: Recall@5 ≥ 0.80, faithfulness ≥ 0.85, correct refusal on ≥ 80% of unanswerable questions. Adjust after the first baseline. |
| NFR-03 | Privacy | No login is required for chat. Logs contain no names, NIC numbers or phone numbers (mask them with regex). Follow the principles of Sri Lanka's Personal Data Protection Act. |
| NFR-04 | Security | Secrets in environment variables, never in Git. File upload type and size limits. Rate limiting on `/api/chat`. Admin endpoints authenticated. |
| NFR-05 | Cost | Runs on free or low-cost tiers. Cache repeated questions. Embeddings computed once at ingestion. |
| NFR-06 | Portability | `docker compose up` starts the whole stack locally. |
| NFR-07 | Maintainability | Typed Python, linting (ruff), unit tests for chunking and retrieval, clear module boundaries. |
| NFR-08 | Accessibility | Keyboard navigable, adequate contrast, readable font sizes for Sinhala and Tamil script. |
| NFR-09 | Transparency | Every answer can be traced to its sources. The disclaimer is always visible. |

---

## 6. Proposed tech stack

| Layer | Choice |
|---|---|
| Language | Python 3.11+ |
| Backend API | FastAPI, Pydantic |
| PDF / OCR | PyMuPDF, Tesseract (`sin`, `tam`, `eng`) |
| Embeddings | BGE-M3 or multilingual-e5 via sentence-transformers |
| Vector DB | Qdrant (Docker) |
| Keyword search | BM25 (`rank-bm25`, or Qdrant sparse vectors) |
| Re-ranker | Multilingual cross-encoder (e.g. bge-reranker) |
| LLM | Pluggable: a hosted API or a local model via Ollama |
| Metadata DB | SQLite (MVP), then PostgreSQL |
| Frontend | React + Vite + Tailwind (or Streamlit for a quick v0) |
| Evaluation | RAGAS plus custom scripts |
| DevOps | Docker Compose, GitHub Actions, deployed on Hugging Face Spaces, Render or a small VPS |

## 7. High-level architecture

```
          ┌────────────┐   upload / scrape   ┌──────────────────────────┐
 Admin ──▶│ Admin UI   │────────────────────▶│ Ingestion pipeline       │
          └────────────┘                     │ PDF → OCR → clean →      │
                                             │ chunk → embed            │
                                             └──────────┬───────────────┘
                                                        ▼
                                   ┌──────────────┐  ┌──────────────┐
                                   │ Vector DB    │  │ Metadata DB  │
                                   │ (Qdrant)     │  │ (SQLite)     │
                                   └──────┬───────┘  └──────┬───────┘
                                          │                 │
          ┌────────────┐   question  ┌────┴─────────────────┴──────────┐
 User ───▶│ Chat UI    │────────────▶│ FastAPI: detect language →       │
          │ (React)    │◀────────────│ rewrite → hybrid search →        │
          └────────────┘ answer +    │ re-rank → LLM → cited answer     │
                         citations   └──────────────────────────────────┘
```

## 8. Delivery plan

The project is planned as 10 one-day phases. See [ROADMAP.md](ROADMAP.md).

## 9. Risks

| Risk | Mitigation |
|---|---|
| Poor OCR quality on old Sinhala/Tamil scans | Prefer text-layer PDFs. Measure OCR error on a sample. Allow manual text correction. |
| Legacy (non-Unicode) Sinhala fonts | Detect and convert. Skip files that can't be converted. |
| LLM invents facts | Strict grounding prompt, relevance threshold, faithfulness evaluation, refusals. |
| Outdated law (amendments) | Store Act year and amendment info. Show "as of" date. Note amendments in the answer. |
| Weak Sinhala/Tamil support in some models | Compare 2–3 embedding models and LLMs on the evaluation set before choosing. |
| Hosting cost | Use small models, cache answers, deploy on free tiers. |

## 10. Success criteria for the portfolio

- [ ] Public live demo link
- [ ] README with architecture diagram, evaluation results table and demo GIF
- [ ] Clean Git history with meaningful commits
- [ ] Docker one-command setup
- [ ] Evaluation report comparing at least 2 retrieval configurations
- [ ] Short write-up of what you learned about Sinhala/Tamil NLP challenges
