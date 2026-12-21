# StudyZone—Product Discovery

## 1. Product Vision

Improve student study efficiency by automatically generating practice exam questions from uploaded study material, enabling rapid knowledge reinforcement without manual question creation.

## 2. Target Users

**Primary:** Students (formal education, test preparation)

## 3. MVP Scope

### Core Features
- **Material Upload:** Users upload PDF study materials
- **Question Generation:** AI-based generation of 4-option multiple-choice questions from uploaded material
- **Question Storage:** Generated questions persisted in database for reuse
- **Question Display:** System displays a practice exam targeting 40 questions
- **User Input:** User answers selected questions

### Intentionally Excluded (Pilot)
- User response tracking and analytics
- Authentication and authorization
- Note-taking functionality
- Knowledge layer (internal question sourcing from curated content)

## 4. Technology Stack

| Component | Technology | Status |
|-----------|-----------|--------|
| **Frontend** | HTML, SCSS, JavaScript | ✅ Confirmed |
| **Backend** | ASP.NET Core with Razor Pages/Components | ✅ Confirmed |
| **Database** | SQLite with Entity Framework Core | ✅ Confirmed for MVP |
| **Hosting** | Local only; Azure later | ✅ Confirmed direction |
| **Question Generation** | AI-based (LLM or service, TBD) | 🔄 Pending |

### Rationale
- **ASP.NET Core + Razor:** Full-stack .NET ecosystem with support for local development and future Azure hosting
- **SQLite + Entity Framework Core:** Simple local database with an ORM that can support a future database provider change
- **Hosting:** Run locally for the MVP; select Azure services when planning deployment

## 5. Design Constraints & Decisions

### Question Format
- **MVP:** 4 multiple-choice options with 1 correct answer
- **Scalability Requirement:** Architecture must support additional question types (short answer, fill-in-the-blank, etc.) in future iterations
- **Exam Size:** Target approximately 40 questions per exam; user-configurable exam size is a future feature

### Input Format
- **MVP:** PDF files only
- **Future:** Expansion to other formats (docx, images, URLs) deferred

### Data Storage
- **Generated Questions:** Stored in database for reuse and optimization
- **User Responses:** Tracking and analytics deferred to post-MVP phase

## 6. Open Decisions & Next Steps

| Decision | Context | Status |
|----------|---------|--------|
| **AI Question Generation Service** | OpenAI API (via Copilot SDK); cost per exam < €1 validated in Sprint 3 | ✅ Decided: OpenAI |
| **Generation Timeout** | Must complete within 60 seconds for pilot; async processing required | ✅ Confirmed: 60s |
| **Question Generation Target** | Approximately 40 questions per exam with 4 options + 1 correct answer | ✅ Confirmed |
| **Concurrent Users (Pilot)** | MVP target for pilot testing | ✅ Confirmed: 10 users |
| **File Upload Size Limit** | PDF file size limit for uploads | ✅ Confirmed: 10 MB |
| **Authentication Mechanism** | Once auth is in scope, which pattern? (JWT, OAuth, identity provider) | 🔄 Deferred to post-MVP |
| **Question Type Abstraction** | How should the data model and API accommodate new question types? | 🔄 Pending architecture design |
| **Knowledge Layer Design** | When transitioning to internal knowledge sourcing, how to structure and index content? | 🔄 Future phase planning |
| **Performance & Scale** | Expected user concurrency, question volume, and response time requirements? | 🔄 Pending requirements (10 users pilot) |
| **Future Azure Architecture** | Which Azure hosting and database services should be used? | 🔄 Deferred to deployment planning |

## 7. MVP User Flow

1. User uploads a PDF file
2. System extracts text from PDF
3. AI generates multiple-choice questions from extracted material, targeting 40 per exam
4. System stores questions in SQLite
5. System displays the practice exam
6. User views and answers questions
7. User sees answers (tracking not in MVP)

## 8. Next Actions

- [ ] Select and integrate AI question generation service
- [ ] Design database schema for question storage (support for future question types)
- [ ] Plan authentication architecture (ready for post-MVP implementation)
- [ ] Define performance requirements and scaling targets
- [ ] Create technical specification for MVP API and UI
