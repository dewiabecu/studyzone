# StudyZone—Sprint Planning & Issue Review Analysis

**Date**: 2026-12-21  
**Target MVP Pilot**: Mid-January 2027 (~4 weeks)  
**Sprint Duration**: 1 week  
**Team**: 1 developer + background agents  
**AI Provider**: OpenAI (Copilot)

---

## 1. MVP Priorities & Scope Confirmation

### Must-Have Requirements (15 total)
✅ **Confirmed in Documentation:**
- FR1: PDF upload & text extraction (7 issues)
- FR2: AI question generation, 40 questions, 4 options, 1 correct (6 issues)
- FR3: Store & retrieve questions from SQLite (8 issues)
- FR4: Display questions, allow answer selection (11 issues)
- FR5: Show results, correct/incorrect indicators (11 issues)

### Open Decisions Resolved ✅
| Item | Decision | Rationale |
|------|----------|-----------|
| **AI Provider** | OpenAI (Copilot SDK) | Low-cost, integrated with VS Code workflow |
| **File Size Limit** | 10 MB max | Reasonable for typical exam PDFs |
| **Generation Timeout** | 60 seconds | Per user requirement; async processing required |
| **Target Concurrent Users** | 10 (pilot) | Single developer, local MVP, expandable post-MVP |
| **Exam Target** | ~40 questions | Confirmed as before |
| **Cost Constraint** | €1 per exam provider cost | Must evaluate OpenAI pricing vs. this budget |
| **Deployment** | Browser-first (but local for MVP) | Architecture supports later hosting |

### Critical Discovery: Cost Constraint Requires Validation
**❌ BLOCKER**: €1 per exam with OpenAI may be challenging.
- OpenAI GPT-3.5: ~$0.0005/1K input tokens + $0.0015/1K output tokens
- For 40 questions from ~5000 tokens of PDF content: estimated $0.02-0.05 per exam (feasible)
- **Action Required Before Sprint 1**: Validate OpenAI API pricing with actual test run; adjust prompt/model if needed

---

## 2. Issue Quality & Structure Assessment

### Current State
- **Total Issues**: 60 (55 feature + 5 tooling/quality)
- **Issue Granularity**: Each acceptance criterion is a separate issue (very fine-grained)
- **Labels**: Issues tagged with size (small/medium/large) and category
- **Milestones**: None assigned yet
- **Epic/Story Layer**: Missing—no parent grouping of FR1-FR5

### Issues Quality: GOOD, with Improvements Needed

**Strengths:**
✅ Clear acceptance criteria mapping (FR1-AC1, FR2-AC2, etc.)
✅ Accurate titles that map to requirements document
✅ Appropriate sizing labels
✅ All 15 must-haves captured

**Concerns:**
⚠️ **Very Granular**: 55 feature issues for 15 requirements is 3-4 issues per requirement. At 1-week sprints, this means 10-15 issues per sprint if evenly distributed. May cause context-switching overhead for 1 developer.
⚠️ **No Dependencies Captured**: Issues don't link "depends on" relationships (e.g., FR3-AC1 "Create schema" must precede FR3-AC2 "Persist questions").
⚠️ **No Epic Parent Issues**: FR1-FR5 aren't represented as parent epics; harder to see feature-level progress.
⚠️ **Should-Have Requirements Not Yet Issued**: 16 "should-have" requirements exist in REQUIREMENTS.md but no issues yet. Need clarity on which are in Pilot scope.

### Proposed Issue Restructuring
**Before Sprint 1**, propose creating parent epics:
- **Epic: FR1 - Upload & Extract** (parent for FR1-AC1 through FR1-AC7)
- **Epic: FR2 - Generate Questions** (parent for FR2-AC1 through FR2-AC10)
- **Epic: FR3 - Store & Retrieve** (parent for FR3-AC1 through FR3-AC8)
- **Epic: FR4 - Display & Answer** (parent for FR4-AC1 through FR4-AC11)
- **Epic: FR5 - Results & Feedback** (parent for FR5-AC1 through FR5-AC9)

This provides: clarity on feature completion %, visibility of MVP progress, and better sprint planning.

---

## 3. Dependency Analysis

### Critical Path (Must Complete in Order)

```
Sprint 1 (Week 1: Dec 23-29):
├── Project Setup & Infrastructure
│   ├── ASP.NET Core project structure
│   ├── Database schema (FR3-AC1)
│   ├── Entity Framework migrations
│   └── Local SQLite setup
└── Foundational Services
    ├── PDF extraction service stub (FR1)
    └── Question model/repository (FR3)

Sprint 2 (Week 2: Jan 6-12):
├── Core Upload & Extract Flow
│   ├── PDF file upload endpoint (FR1-AC1, AC2)
│   ├── PDF text extraction (FR1-AC3)
│   ├── File storage (FR1-AC5, AC6)
│   └── Error handling (FR1-AC4, AC7)
└── Database Integration
    ├── Persist study material & questions (FR3-AC2)
    ├── Question retrieval (FR3-AC3, AC4)
    └── Database schema validation

Sprint 3 (Week 3: Jan 13-19):
├── AI Integration & Question Generation
│   ├── OpenAI API integration (FR2-AC1)
│   ├── Prompt engineering & testing (FR2-AC2 through AC6)
│   ├── Async processing (FR2-AC7)
│   ├── Error handling (FR2-AC9, AC10)
│   └── Question storage (FR2-AC5, AC8)
└── [Pilot Pilot if Behind Schedule]

Sprint 4 (Week 4: Jan 20-26):
├── UI & Answer Flow
│   ├── Question display (FR4-AC1 through AC11)
│   ├── Answer recording (FR4-AC5, AC6, AC8)
│   ├── Session management (FR4-AC7, AC10)
│   └── UI/UX polish (FR4-AC11)
└── Results & Testing
    ├── Answer verification (FR5-AC1, AC2)
    ├── Results display (FR5-AC3 through AC9)
    ├── End-to-end integration testing
    └── Performance validation

Pilot (End of Jan):
└── Full MVP available for testing
```

### Dependency Relationships to Encode

**Hard Dependencies** (must precede):
1. **Database Schema (FR3-AC1)** → All FR3 issues + FR2 (storing questions) + FR5 (querying results)
2. **PDF Extraction (FR1-AC3)** → FR2-AC1 (can't generate without text)
3. **OpenAI Integration (FR2-AC1)** → FR2-AC2 through AC10 (all generation logic)
4. **Question Storage (FR3-AC2)** → FR5-AC1 (can't verify without stored answers)
5. **Question Retrieval (FR3-AC3, AC4)** → FR4-AC1 (can't display without retrieval)
6. **Display (FR4-AC1, AC2)** → FR4-AC3 through AC11 (interactivity depends on display)
7. **Answer Recording (FR4-AC5)** → FR5-AC1 (need answers before verification)

**Soft Dependencies** (beneficial but not blocking):
- Performance tuning (NF1) can happen after functional features are done
- Accessibility (NF5) can be refined once UI is stable

### Recommendation
**After Sprint 2**: Re-assess progress. If FR1 and FR3 are on track, FR2 (OpenAI integration) becomes critical path for pilot.

---

## 4. Sprint Planning: 1-Week Sprints → Mid-January Pilot

### Realistic Delivery Estimate

**Current Issues & Issue Sizing:**
- Assumption: Small issues = 2-4 hours, Medium = 4-8 hours, Large = 8+ hours
- Developer velocity per sprint: ~20-30 hours/week (accounting for context switches, testing, rework)

**4-Week Schedule Breakdown:**

| Sprint | Dates | Key Deliverables | Issue Count | Est. Hours | Risk |
|--------|-------|------------------|-------------|-----------|------|
| **Sprint 1** | Dec 23–29 | Project setup, DB schema, service stubs | 5–8 | 20–25 | 🟢 Low (setup-focused) |
| **Sprint 2** | Jan 6–12 | PDF upload/extract, DB integration | 10–12 | 25–30 | 🟡 Medium (depends on extraction library) |
| **Sprint 3** | Jan 13–19 | OpenAI integration, async generation | 8–10 | 25–30 | 🔴 High (API integration, cost validation) |
| **Sprint 4** | Jan 20–26 | UI, answer flow, results, integration testing | 15–18 | 25–30 | 🟡 Medium (UI complexity, tight timeline) |
| **Buffer** | Jan 27–31 | Pilot testing, bug fixes, polish | — | — | 🟢 Low (buffer for overruns) |

**Expected Issue Completion:**
- **End of Sprint 2**: 15–20 issues done (project setup + FR1 + FR3 foundation)
- **End of Sprint 3**: 23–30 issues done (FR1, FR3, partial FR2)
- **End of Sprint 4**: 50–55 issues done (all must-haves + most should-haves)
- **Pilot Ready**: Mid-January (all 55 feature issues + integration testing)

### Sprint 1 Details (Week 1: Dec 23–29)

**Goals:**
- Establish ASP.NET Core project structure with Razor Pages/Components
- Create SQLite schema + Entity Framework migrations
- Implement PdfExtractionService stub
- Set up Question domain model and repository pattern

**Issues to Address:**
1. Project scaffolding (new issue, not in current list)
2. FR3-AC1: Create SQLite database schema
3. FR3-AC2: Persist questions reliably
4. FR1-AC1: Accept PDF file uploads
5. FR1-AC2: Validate uploaded file is valid PDF (stub)

**Deliverables:**
- Running ASP.NET Core app with `/study-materials/upload` endpoint
- SQLite database with schema (StudyMaterial, Question, QuestionOption tables)
- Simple file upload form (no AI yet)
- Passing unit tests for model validation

**Risks:**
- 🟡 PDF extraction library selection (iText7 vs. others)—validate licensing/cost

---

### Sprint 2 Details (Week 2: Jan 6–12)

**Goals:**
- Complete PDF extraction pipeline (FR1)
- Finish database integration (FR3 core)
- Support retrieving questions for display

**Issues to Address:**
- FR1-AC3: Extract plain text from PDF
- FR1-AC4: Handle PDF extraction errors gracefully
- FR1-AC5: Store uploaded file and extracted text
- FR1-AC6: Secure file storage outside web root
- FR1-AC7: Process upload within 3 seconds
- FR3-AC3: Retrieve questions by material ID
- FR3-AC4: Query random subset of 40 questions
- FR3-AC5: Complete queries within 1 second
- FR3-AC6: Support extensibility for new question types
- FR3-AC7: Optimize indexes for random selection
- FR3-AC8: Maintain referential integrity

**Deliverables:**
- Full PDF → text extraction pipeline working
- Database queries optimized (indexes, random selection)
- Sample questions manually inserted into DB for testing
- `/study-materials/{id}` and `/practice/{id}/questions` endpoints functional (returning empty stub questions)

**Risks:**
- 🟡 PDF extraction performance on large documents
- 🟡 Database schema revision if extensibility assumptions are wrong

---

### Sprint 3 Details (Week 3: Jan 13–19)

**Goals:**
- Integrate OpenAI API (FR2)
- Implement async question generation
- Complete generation error handling
- **Validate €1-per-exam cost constraint**

**Issues to Address:**
- FR2-AC1: Integrate with AI service
- FR2-AC2: Generate 40 multiple-choice questions
- FR2-AC3: Ensure 4 options with 1 correct answer
- FR2-AC4: Ensure questions are semantically relevant
- FR2-AC5: Store questions in SQLite with metadata
- FR2-AC6: Make generation asynchronous
- FR2-AC7: Complete generation within 120 seconds (actual: 60s target)
- FR2-AC8: Notify user when generation completes
- FR2-AC9: Handle AI service failures gracefully
- FR2-AC10: Return clear error messages

**Deliverables:**
- OpenAI API integration complete
- Background job/async processing for generation
- Prompt template tested and refined
- Cost validation: test 10 exam generations, calculate actual cost per exam
- WebSocket or polling for user notifications

**Risks:**
- 🔴 **Cost Constraint**: If OpenAI cost exceeds €1/exam, may need to switch models (GPT-3.5 vs GPT-4), truncate input, or batch generations
- 🔴 **API Rate Limiting**: OpenAI has rate limits; implement queuing if needed
- 🔴 **Async Complexity**: Background jobs need reliable processing (Hangfire, Azure Service Bus, or simple queue)

---

### Sprint 4 Details (Week 4: Jan 20–26)

**Goals:**
- Complete UI for question display (FR4)
- Implement answer collection and results (FR5)
- End-to-end integration & testing
- Pilot-readiness assessment

**Issues to Address:**
- FR4-AC1 through AC11: Display, interactivity, session management
- FR5-AC1 through AC9: Results, answer verification, feedback display

**Deliverables:**
- Question display UI (desktop-first, responsive)
- Answer selection & recording working
- Results page showing correct/incorrect indicators
- End-to-end test: upload PDF → generate → answer → see results
- Performance validation against targets (< 2s page load, < 1s question display, < 500ms answer submission)
- Bug fixes and polish

**Risks:**
- 🟡 UI complexity on tight timeline; may need to defer "nice-to-have" UI features
- 🟡 Session management complexity (stateful server or in-memory sessions)

---

## 5. Issue Quality & Recommendations

### Issues to Create Before Sprint 1 Starts

#### Parent Epics (Visibility & Organization)
Not yet in current issue list; create these to group acceptance criteria:

```markdown
1. Epic: FR1 - PDF Upload & Text Extraction
2. Epic: FR2 - AI Question Generation
3. Epic: FR3 - Question Storage & Retrieval
4. Epic: FR4 - Question Display & Answer Selection
5. Epic: FR5 - Results & Feedback Display
```

#### Foundation Issues (Not Captured Yet)

```markdown
1. Infrastructure: ASP.NET Core project scaffolding (should-have, size-medium)
   Acceptance:
   - [ ] ASP.NET Core 7+ Razor Pages project created
   - [ ] SQLite + EF Core configured
   - [ ] GitHub workflows for CI/CD (markdown lint, build validation)
   - [ ] Local development instructions in README

2. Infrastructure: PDF extraction library evaluation (must-have, size-small)
   Acceptance:
   - [ ] Compare iText7, PdfSharp, Tesseract for cost/compatibility
   - [ ] Choose library and document licensing
   - [ ] Proof-of-concept extraction test (5 sample PDFs)

3. Infrastructure: OpenAI API cost validation (must-have, size-small)
   Acceptance:
   - [ ] Set up OpenAI dev account with Copilot SDK
   - [ ] Run test prompts with ~5000-token documents
   - [ ] Calculate cost per exam (target: < €1)
   - [ ] Document pricing assumptions for roadmap

4. Infrastructure: Session management strategy (must-have, size-medium)
   Acceptance:
   - [ ] Decide: in-memory vs. database-persisted sessions
   - [ ] For single developer: in-memory OK; sticky session config if multi-instance later
   - [ ] Document session lifecycle and cleanup

5. Infrastructure: Deployment environment setup (should-have, size-small)
   Acceptance:
   - [ ] Local development setup documented
   - [ ] Browser-ready architecture (not just console app)
   - [ ] Can run on Windows/Mac/Linux with .NET
```

#### Captured But Need Refinement

**FR2-AC7: Complete generation within 120 seconds**
- **Issue**: Current requirement says "120 seconds" but user specified "60 seconds"
- **Proposal**: Update to 60 seconds and mark as strict requirement (timeout < 60s = fail)

**FR2-AC8: Notify user when generation completes**
- **Detail Missing**: WebSocket vs. polling? Email vs. UI toast?
- **Proposal**: Clarify—suggest simple polling UI with toast notification (MVP-simple)

**FR3-AC5 & 6: Optimize indexes and extensibility**
- **Timing**: Can defer index optimization to Sprint 2.5 if performance is OK; extensibility discussion belongs in Sprint 1

### Issues to Deprioritize or Defer

**Should-Have Issues Not in Pilot** (propose deferring post-pilot):
- FR1-AC6 "Secure file storage" → MVP: simple local storage OK; move to auth phase post-pilot
- FR5-AC10+ "No scoring" → Explicitly exclude from MVP (note requirement already says this)
- Accessibility & browser support details → Post-pilot refinement

**Tooling Issues to Confirm Timing**:
- Issue #56-60 (Quality Review Agent integration) → Run in parallel as team tooling, not on critical path for pilot

---

## 6. Roadmap: Ecosystems, MVP, & Pilot Mapping

### Phase 1: Ecosystem & Foundations (Weeks 1–2 of Sprint 1)
**Goals**: Project ready, decisions locked, risk mitigation

| Milestone | Deliverable | Owner | Due |
|-----------|-------------|-------|-----|
| **Project Scaffolding** | ASP.NET Core + SQLite running locally | Dev | End Week 1 |
| **Library Validation** | PDF extraction & OpenAI cost confirmed | Dev | End Week 1 |
| **Schema Review** | Database design approved | Dev | Mid-Sprint 1 |

### Phase 2: MVP Core (Weeks 2–4 of Sprints 1–4)
**Goals**: Upload → Generate → Display → Results all working

| Sprint | Milestone | Deliverable | Status |
|--------|-----------|-------------|--------|
| **Sprint 1** | Foundation | Running project, DB schema | ✅ Must Complete |
| **Sprint 2** | Extract & Store | PDF extraction + DB persistence | ✅ Must Complete |
| **Sprint 3** | Generate | OpenAI integration, async processing | ✅ Must Complete (Critical Path) |
| **Sprint 4** | Display & Results | Full UI, end-to-end flow | ✅ Must Complete |

### Phase 3: Pilot (Jan 27–31)
**Goals**: Testing, validation, bug fixes, go/no-go decision

| Activity | Deliverable | Criteria |
|----------|-------------|----------|
| **Integration Testing** | End-to-end scenario (upload → result) | 3+ test PDFs working |
| **Performance Testing** | Latency validation | All targets met (< 2s page load, < 60s generation) |
| **Cost Validation** | €1/exam confirmed or action plan | Cost per exam calculated |
| **User Testing** | Pilot with 10 test users | Feedback collected, issues logged |
| **Go/No-Go Decision** | MVP ready or identified blockers | Sign-off or rollover to Phase 4 |

### Post-Pilot (Phase 4+): Next 4 Weeks & Beyond
- Deployment to Azure (hosting, CI/CD)
- User authentication & tracking
- Analytics & performance monitoring
- Q2 roadmap: Knowledge layer, additional formats, etc.

---

## 7. Open Decisions & Recommendations

### Decision 1: AI Provider & Cost (RESOLVED)
**Proposal**: Use OpenAI API via Copilot SDK  
**Validation Required**: Cost test in Sprint 3 (non-negotiable blocker)  
**Fallback**: If > €1/exam, evaluate GPT-3.5-turbo vs. GPT-4; adjust prompt to minimize tokens

### Decision 2: Session Management
**Options**:
1. **In-Memory** (simplest): Fast, works for single instance, lose session on restart
2. **Database Persistence** (robust): Slower, persists, enables multi-instance later
3. **Redis** (future): Fast + persistent, adds infrastructure

**Recommendation**: Start with in-memory for pilot (simpler). Post-pilot: add DB persistence for analytics.

### Decision 3: Question Type Extensibility
**Current Design**: Schema supports additional types (short_answer, fill_in_blank)  
**MVP Scope**: Only implement 4-option multiple-choice  
**Recommendation**: Design is good; don't build extensibility until needed post-pilot (YAGNI principle)

### Decision 4: Concurrent User Scaling
**Pilot Target**: 10 concurrent users (single developer test)  
**MVP Architecture**: Local SQLite (not suitable for 100+ users)  
**Post-Pilot**: Migrate to Azure SQL or Cosmos DB, implement load balancing  
**Recommendation**: Document scaling assumptions clearly; don't over-engineer for pilot

### Decision 5: Browser Compatibility
**Proposal**: Desktop-first (Chrome/Firefox/Safari on Mac/Windows)  
**Mobile**: Not required for MVP pilot  
**Post-Pilot**: Responsive refinement for mobile  
**Recommendation**: Use modern HTML5/CSS3 without legacy IE support; easier maintenance

---

## 8. Summary Table: Issues by Sprint

| Sprint | Must-Complete Issues | Nice-to-Have | Carry-Over Risk |
|--------|----------------------|--------------|-----------------|
| **Sprint 1** | Setup (5) + FR3-AC1,2 (2) = **7 issues** | Docs (1) | Low—setup rarely overruns |
| **Sprint 2** | FR1 (7) + FR3 (6) = **13 issues** | Performance tune | Medium—PDF libs can surprise |
| **Sprint 3** | FR2 (10) = **10 issues** | Notifications polish | **High**—OpenAI integration unknowns |
| **Sprint 4** | FR4 (11) + FR5 (11) = **22 issues** | Accessibility, Edge cases | Medium—UI complexity |
| **Post-Pilot** | Bugs, refinements | Should-have features | Buffer: 1 week |

**Total Feature Issues**: 55 (must + should)  
**Expected Sprint 4 Completion**: ~90% done, 5-10% carry-over for post-pilot

---

## 9. Risks & Mitigations

| Risk | Severity | Mitigation |
|------|----------|-----------|
| OpenAI cost > €1/exam | 🔴 Critical | Test in Sprint 3, week 1; decide on model/prompt immediately |
| PDF extraction on complex documents | 🟡 Medium | Proof-of-concept with 10 real exam PDFs early (Sprint 1) |
| Async job processing complexity | 🟡 Medium | Use simple queue (memory-based) for pilot; upgrade post-pilot |
| UI complexity on 1-week sprint | 🟡 Medium | Prioritize MVP UI; defer polish/accessibility to post-pilot |
| OpenAI API rate limiting | 🟡 Medium | Implement queuing + retry logic; test with concurrent requests |
| Session management bugs | 🟡 Medium | Add session state to example test cases; validate cleanup |
| Scope creep (should-haves in pilot) | 🟡 Medium | Explicitly defer features; track in post-pilot backlog |

---

## 10. Recommendations for Approval

### Before Sprint 1 Starts (This Week)

**Approve Changes:**
1. ✅ Create 5 parent epics (FR1–FR5) to group acceptance criteria
2. ✅ Create 5 foundation issues (scaffolding, library eval, cost validation, session strategy, deployment)
3. ✅ Update FR2-AC7 to "60 seconds" (from "120 seconds")
4. ✅ Clarify FR2-AC8 notification method (propose: polling + toast)
5. ✅ Mark "Should-Have" issues as post-pilot (remove from Sprint 4 checklist)
6. ✅ Create Milestones for Sprints 1–4
7. ✅ Assign Sprint 1 issues to Milestone "Sprint 1 (Dec 23–29)"

### During Sprints

- **Sprint 1 End**: Review; adjust Sprint 2 scope if needed
- **Sprint 2 End**: Validate PDF extraction; confirm Sprint 3 on track
- **Sprint 3 Week 1**: Complete cost validation; decide on model/prompt by mid-week
- **Sprint 4 Week 1**: UI mockup review; prioritize features vs. time
- **Sprint 4 End**: Pilot readiness assessment

### Success Criteria for Pilot (Jan 27–31)

✅ All 55 must-have feature issues resolved  
✅ OpenAI cost confirmed < €1/exam  
✅ Performance targets met (< 2s page load, < 60s generation, < 500ms submit)  
✅ End-to-end test: 10 PDFs → questions → results working  
✅ No critical bugs blocking basic flow  
✅ Documentation updated for deployment

---

**Next Step**: Review this analysis, confirm changes, and I'll propose specific GitHub issues to create/update.
