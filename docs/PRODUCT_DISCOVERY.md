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
- **Question Display:** System randomly selects and displays 20 questions to user for practice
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
| **Database** | SQL Server | ✅ Confirmed |
| **Hosting** | Azure App Service | ✅ Confirmed |
| **Question Generation** | AI-based (LLM or service, TBD) | 🔄 Pending |

### Rationale
- **ASP.NET Core + Razor:** Full-stack .NET ecosystem; native integration with SQL Server and Azure
- **SQL Server:** Enterprise-grade database with strong .NET support; supports future full-text search for knowledge layer indexing
- **Azure App Service:** Seamless integration with SQL Server and .NET; built-in scaling, monitoring, and deployment pipelines

## 5. Design Constraints & Decisions

### Question Format
- **MVP:** 4 multiple-choice options with 1 correct answer
- **Scalability Requirement:** Architecture must support additional question types (short answer, fill-in-the-blank, etc.) in future iterations
- **Selection Logic:** Random selection of 20 questions per session; no tracking of user responses in MVP

### Input Format
- **MVP:** PDF files only
- **Future:** Expansion to other formats (docx, images, URLs) deferred

### Data Storage
- **Generated Questions:** Stored in database for reuse and optimization
- **User Responses:** Tracking and analytics deferred to post-MVP phase

## 6. Open Decisions & Next Steps

| Decision | Context | Status |
|----------|---------|--------|
| **AI Question Generation Service** | Which LLM provider or API? (OpenAI, Azure OpenAI, Anthropic, etc.) | 🔄 Pending |
| **Authentication Mechanism** | Once auth is in scope, which pattern? (JWT, OAuth, identity provider) | 🔄 Deferred to post-MVP |
| **Question Type Abstraction** | How should the data model and API accommodate new question types? | 🔄 Pending architecture design |
| **Knowledge Layer Design** | When transitioning to internal knowledge sourcing, how to structure and index content? | 🔄 Future phase planning |
| **Performance & Scale** | Expected user concurrency, question volume, and response time requirements? | 🔄 Pending requirements |

## 7. MVP User Flow

1. User uploads a PDF file
2. System extracts text from PDF
3. AI generates 20+ multiple-choice questions from extracted material
4. System stores questions in SQL Server
5. System randomly selects 20 questions
6. User views and answers questions
7. User sees answers (tracking not in MVP)

## 8. Next Actions

- [ ] Select and integrate AI question generation service
- [ ] Design database schema for question storage (support for future question types)
- [ ] Plan authentication architecture (ready for post-MVP implementation)
- [ ] Define performance requirements and scaling targets
- [ ] Create technical specification for MVP API and UI
