# StudyZone—Technical Specification (MVP)

## 1. System Architecture Overview

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Web Browser (Client)                      │
│                   HTML / SCSS / JavaScript                       │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTP/HTTPS
┌────────────────────────────▼────────────────────────────────────┐
│                   ASP.NET Core Application                        │
│          Razor Pages / Components (Backend Rendering)            │
├─────────────────────────────────────────────────────────────────┤
│  ┌────────────────┐  ┌──────────────┐  ┌──────────────────────┐ │
│  │ Upload Handler │  │  Question    │  │  Answer Display      │ │
│  │ (PDF Upload)   │  │  Service     │  │  & Verification      │ │
│  └────────────────┘  └──────────────┘  └──────────────────────┘ │
└────────────────────────────┬────────────────────────────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
   ┌──────────────┐    ┌──────────────────┐    ┌────────────────┐
   │SQLite        │    │ AI Service (LLM) │    │ File Storage   │
   │Database      │    │ (Provider TBD)   │    │ (Local)        │
   └──────────────┘    └──────────────────┘    └────────────────┘
```

### Component Responsibilities

| Component | Responsibility |
|-----------|-----------------|
| **Web Browser** | Render UI, handle user interactions (file upload, answer selection) |
| **ASP.NET Core App** | Handle HTTP requests, orchestrate business logic, manage sessions |
| **Upload Service** | Receive PDF, extract text, trigger question generation |
| **Question Generation Service** | Call AI API, process responses, store in database |
| **Question Display Service** | Retrieve questions, manage session state, present to user |
| **SQLite** | Persist study materials and questions locally |
| **AI Service** | Generate multiple-choice questions from text (external) |
| **File Storage** | Store uploaded PDF files and extracted content |

---

## 2. Data Model & Database Schema

### Entity-Relationship Diagram (Conceptual)

```
StudyMaterial
├── id (PK)
├── fileName
├── uploadedDate
├── extractedText (or reference to file storage)
└── status (uploaded, processed, failed)

Question
├── id (PK)
├── studyMaterialId (FK)
├── questionText
├── difficulty (nullable, for future use)
├── createdDate
├── correctOptionId (FK to QuestionOption)
└── generatedBy (AI service name)

QuestionOption
├── id (PK)
├── questionId (FK)
├── optionText
├── displayOrder (1-4)
└── isCorrect

Session (MVP: in-memory or optional persistence)
├── id (PK)
├── studyMaterialId (FK)
├── sessionDate
├── selectedQuestions (relationship to Question)
└── userAnswers (in-memory during session)
```

### Database Implementation

The diagram above is conceptual; the SQLite schema will be designed when the application is implemented. Use Entity Framework Core migrations for the selected provider. A future move to SQL Server or an Azure database will require provider-specific migrations, compatibility testing, and a data migration plan.

### Design Rationale

- **StudyMaterial:** Tracks uploaded PDFs and extracted content; status field supports async processing
- **Question:** Stores generated questions with metadata; supports future difficulty levels
- **QuestionOption:** Normalized storage of question options; IsCorrect flag identifies correct answer
- **Session Tables:** Optional in MVP (can use in-memory sessions); included for scalability to track user responses in post-MVP
- **Cascading Deletes:** Deleting a StudyMaterial cascades to Questions and Options for data integrity
- **Extensibility:** Schema allows adding question types (short_answer, fill_in_blank, etc.) via additional tables post-MVP

---

## 3. API Endpoints (MVP)

### Razor Pages/Components Endpoints

#### 1. Upload Material
**POST** `/study-materials/upload`

**Request:**
- Multipart form data with file input
- File: PDF file (max size TBD)

**Response (Success - 200):**
```json
{
  "studyMaterialId": 1,
  "fileName": "Biology101.pdf",
  "status": "processing",
  "message": "File uploaded successfully. Question generation in progress..."
}
```

**Response (Error - 400/500):**
```json
{
  "error": "Invalid file type. Only PDF files are supported.",
  "code": "INVALID_FILE_TYPE"
}
```

**Business Logic:**
1. Validate file is PDF
2. Extract text from PDF
3. Store StudyMaterial record with status='processing'
4. Trigger async question generation
5. Return studyMaterialId to client

---

#### 2. Get Study Material Details
**GET** `/study-materials/{studyMaterialId}`

**Response (Success - 200):**
```json
{
  "studyMaterialId": 1,
  "fileName": "Biology101.pdf",
  "uploadedDate": "2026-12-21T11:00:00Z",
  "status": "completed",
  "questionCount": 25,
  "readyForPractice": true
}
```

**Business Logic:**
1. Query StudyMaterial and count associated Questions
2. Return status and question count

---

#### 3. Generate & Get Practice Questions
**GET** `/practice/{studyMaterialId}/questions`

**Query Parameters:**
- `count` (optional, default 40): Number of questions to retrieve; user configuration is a future feature

**Response (Success - 200):**
```json
{
  "sessionId": "abc123def456",
  "studyMaterialId": 1,
  "totalQuestions": 40,
  "questions": [
    {
      "questionId": 101,
      "questionText": "What is the primary function of mitochondria?",
      "options": [
        {
          "optionId": 401,
          "text": "Protein synthesis",
          "displayOrder": 1
        },
        {
          "optionId": 402,
          "text": "Energy production (ATP)",
          "displayOrder": 2
        },
        {
          "optionId": 403,
          "text": "Photosynthesis",
          "displayOrder": 3
        },
        {
          "optionId": 404,
          "text": "DNA replication",
          "displayOrder": 4
        }
      ]
    }
    // ... 39 more questions
  ]
}
```

**Business Logic:**
1. Query database for all questions from StudyMaterial
2. Randomly select N questions
3. For each question, fetch all 4 options in display order
4. Create session identifier (store in-memory or database)
5. Return questions with options (excluding correctness indicator)

---

#### 4. Submit Answer
**POST** `/practice/{sessionId}/answer`

**Request:**
```json
{
  "questionId": 101,
  "selectedOptionId": 402
}
```

**Response (Success - 200):**
```json
{
  "acknowledged": true,
  "message": "Answer recorded"
}
```

**Business Logic:**
1. Store answer in session context (in-memory or database)
2. Return acknowledgment
3. MVP: Do not persist user responses to database (in-memory session only)

---

#### 5. Get Practice Results
**GET** `/practice/{sessionId}/results`

**Response (Success - 200):**
```json
{
  "sessionId": "abc123def456",
  "totalQuestions": 40,
  "results": [
    {
      "questionId": 101,
      "questionText": "What is the primary function of mitochondria?",
      "userSelectedOptionId": 402,
      "correctOptionId": 402,
      "isCorrect": true,
      "options": [
        {
          "optionId": 401,
          "text": "Protein synthesis",
          "isCorrect": false,
          "userSelected": false
        },
        {
          "optionId": 402,
          "text": "Energy production (ATP)",
          "isCorrect": true,
          "userSelected": true
        },
        // ... remaining options
      ]
    }
    // ... 19 more results
  ]
}
```

**Business Logic:**
1. Retrieve session answers from in-memory context
2. For each question, fetch correct answer from database
3. Compare user selections to correct answers
4. Format results for display
5. MVP: Do not store results to database

---

## 4. Question Generation Flow

### Process Diagram

```
1. User uploads PDF
   │
   ▼
2. Backend extracts text from PDF
   │
   ▼
3. Send extracted text to AI service (OpenAI/Azure OpenAI)
   │  - Prompt: "Generate approximately 40 multiple-choice questions..."
   │  - Each question: 4 options, 1 correct answer
   │
   ▼
4. Receive generated questions from AI
   │
   ▼
5. Parse AI response (extract question, options, correct answer)
   │
   ▼
6. Validate generated data
   │  - Check the generated question count against the exam target
   │  - Confirm each has exactly 4 options
   │  - Confirm exactly 1 correct answer per question
   │
   ▼
7. Store in SQLite
   │  - Insert Question records
   │  - Insert QuestionOption records
   │  - Set CorrectOptionId
   │  - Update StudyMaterial status to 'completed'
   │
   ▼
8. Notify user (UI update) - Ready for practice
```

### Implementation Notes

- **Async Processing:** Question generation should be asynchronous (background task or queue) to avoid blocking user request
- **Error Handling:** If AI service fails, store error in StudyMaterial.ProcessingError and set status='failed'
- **Retry Logic:** Implement retry mechanism for transient AI service failures
- **Timeout:** Set timeout for AI generation (suggested: 120 seconds)
- **Rate Limiting:** Consider rate limiting per user/session if deploying at scale

---

## 5. Technology Integration Details

### ASP.NET Core + Razor Pages/Components

**Project Structure:**
```
StudyZone/
├── Pages/
│   ├── Upload.cshtml / Upload.razor
│   ├── Practice.cshtml / Practice.razor
│   └── Results.cshtml / Results.razor
├── Services/
│   ├── PdfExtractionService.cs
│   ├── QuestionGenerationService.cs
│   ├── QuestionService.cs
│   └── SessionService.cs
├── Models/
│   ├── StudyMaterial.cs
│   ├── Question.cs
│   ├── QuestionOption.cs
│   └── Session.cs
├── Data/
│   ├── ApplicationDbContext.cs (Entity Framework)
│   └── Migrations/
├── appsettings.json
└── Program.cs
```

**Key Technologies:**
- **Entity Framework Core:** ORM for SQLite data access
- **ITextSharp or iText7:** PDF text extraction
- **HttpClient:** Call AI service API
- **Azure SDK (optional):** If using Azure OpenAI

---

### AI Service Integration

**Supported Providers (MVP consideration):**
- OpenAI API (GPT-3.5 / GPT-4)
- Azure OpenAI Service
- Other LLM providers (to be evaluated)

**Integration Pattern:**
```csharp
// Pseudo-code
var aiService = new QuestionGenerationService(apiKey, model);
var prompt = GeneratePrompt(extractedText);
var response = await aiService.GenerateQuestions(prompt);
var questions = ParseQuestionResponse(response);
await _questionRepository.SaveQuestions(questions);
```

**Example Prompt:**
```
Generate approximately 40 multiple-choice practice questions from the following study material:

[EXTRACTED TEXT FROM PDF]

Requirements:
- Each question should have exactly 4 answer options
- Label the correct answer
- Questions should cover the main topics from the material
- Format output as JSON array with structure:
{
  "questions": [
    {
      "text": "Question text?",
      "options": [
        {"text": "Option A", "isCorrect": false},
        {"text": "Option B (Correct)", "isCorrect": true},
        {"text": "Option C", "isCorrect": false},
        {"text": "Option D", "isCorrect": false}
      ]
    }
  ]
}
```

---

### File Storage

**MVP:** Store PDFs locally. Evaluate Azure storage options when planning future hosting.

---

## 6. Session Management (MVP)

### In-Memory Session State

For MVP, sessions can be managed in-memory (no database persistence of responses):

```csharp
public class PracticeSession
{
    public string SessionId { get; set; }
    public int StudyMaterialId { get; set; }
    public List<Question> SelectedQuestions { get; set; }
    public Dictionary<int, int> UserAnswers { get; set; } // QuestionId -> SelectedOptionId
    public DateTime CreatedAt { get; set; }
}
```

**Considerations:**
- If using load balancing, session affinity required (sticky sessions)
- Or use distributed session storage (Redis) if deploying multiple instances
- Post-MVP: Persist sessions to database for analytics

---

## 7. Error Handling & Validation

### Upload Errors
- Invalid file type (not PDF)
- File size exceeds limit
- Corrupted PDF or text extraction fails
- Storage write failure

### Question Generation Errors
- AI service unavailable
- API rate limit exceeded
- Invalid AI response format
- Timeout during generation

### Runtime Errors
- Database connection failure
- Missing question in database
- Session expired or invalid

### Error Response Format
```json
{
  "success": false,
  "error": "Human-readable error message",
  "code": "ERROR_CODE",
  "details": "Technical details (optional)"
}
```

---

## 8. Security Considerations (MVP Minimal)

### File Upload Security
- **Whitelist:** Only PDF files accepted
- **File Size Limit:** Prevent large file uploads (suggested: 10MB max)
- **Scan:** Optional—antivirus scan before processing
- **Storage Path:** Keep uploaded files outside web root

### Data Storage
- **Local Database:** Protect the SQLite file with appropriate filesystem permissions; encryption at rest is not provided by SQLite by default
- **Configuration:** Keep secrets out of committed configuration
- **No PII:** MVP doesn't collect user data, so no GDPR concerns

### API Security (Post-MVP)
- **Authentication:** Required for post-MVP (JWT, OAuth)
- **HTTPS:** Enforce for all endpoints
- **Input Validation:** Sanitize AI-generated content (XSS prevention)
- **CORS:** Configure if frontend is separate domain

---

## 9. Performance & Scalability

### MVP Performance Targets
| Operation | Target |
|-----------|--------|
| Page load | < 2 seconds |
| PDF upload | < 3 seconds |
| Question display | < 1 second |
| Answer submission | < 500ms |
| Question generation (AI) | < 120 seconds (async) |

### Database Optimization
- **Indexes:** Create indexes on StudyMaterialId, QuestionId for fast retrieval
- **Query Optimization:** Use efficient SQL queries for random question selection
- **Provider Considerations:** Reassess database configuration and concurrency when selecting a future hosted database

### Scalability Considerations
- **Async Processing:** Use background jobs for question generation (don't block user)
- **Caching:** Cache frequently accessed questions in memory
- **Load Testing:** Test with [TBD: estimated concurrent users] before deployment
- **Future Scale:** Evaluate Azure hosting and scaling after the local MVP

---

## 10. Deployment Architecture

### MVP: Local

Run the app locally with SQLite, local file storage, and securely configured AI credentials. Internet access is needed for the AI service.

### Future: Azure

Azure hosting is planned after the MVP. Hosting, database, storage, and deployment services remain to be selected.

### Deployment Pipeline (Post-MVP)
- GitHub Actions CI/CD
- Run tests on commit
- Deploy to staging
- Manual promotion to production

---

## 11. Testing Strategy (MVP)

### Unit Tests
- PdfExtractionService (test text extraction)
- QuestionGenerationService (test AI response parsing)
- QuestionService (test database operations)

### Integration Tests
- End-to-end upload → generate → display flow
- Database CRUD operations
- AI service integration

### Performance Tests
- Load testing with [TBD: concurrent user count]
- Database query performance

### MVP: Focus on critical paths
- Upload and extraction
- Question generation and storage
- Question retrieval and display

---

## 12. Future Extensibility

### Support for Additional Question Types
Design the question model to accommodate additional types when they are needed. The schema is not yet finalized.

### Support for Multiple Input Formats
Extend file upload to handle `.docx`, images, URLs:
```csharp
public interface IDocumentProcessor
{
    Task<string> ExtractTextAsync(Stream fileStream, string fileType);
}
```

### Internal Knowledge Layer (Post-MVP)
Design a separate internal question source when this feature is in scope.

---

## 13. Known Limitations & Technical Debt (MVP)

- No user authentication (single-user mode)
- No persistent user response tracking
- No real-time collaboration
- Limited file format support (PDF only)
- In-memory session management (single instance only)
- No analytics or logging (can be added post-MVP)
- Synchronous file upload (can be async for large files in future)

---

## 14. Deployment Checklist

Before local MVP use:
- [ ] SQLite database created and migrations applied
- [ ] AI service API key configured securely
- [ ] File storage path configured
- [ ] Database indexes created
- [ ] Documentation complete

Azure deployment planning is deferred until after the local MVP.
