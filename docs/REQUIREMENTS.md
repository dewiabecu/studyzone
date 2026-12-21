# StudyZone—MVP Requirements (MoSCoW Prioritization)

## Requirements Matrix

| Requirement | Type | Group | Priority | Target | Status |
|-------------|------|-------|----------|--------|--------|
| Upload PDF files | Functional | FR1 | **Must** | MVP | Planned |
| Validate PDF file type | Functional | FR1 | **Must** | MVP | Planned |
| Extract text from PDF | Functional | FR1 | **Must** | MVP | Planned |
| Generate multiple-choice questions from material | Functional | FR2 | **Must** | MVP | Planned |
| Generate exactly 4 options per question | Functional | FR2 | **Must** | MVP | Planned |
| Target approximately 40 questions per practice exam | Functional | FR2 | **Must** | MVP | Planned |
| Mark exactly 1 correct answer per question | Functional | FR2 | **Must** | MVP | Planned |
| Store questions in SQLite database | Functional | FR3 | **Must** | MVP | Planned |
| Retrieve questions by source material | Functional | FR3 | **Must** | MVP | Planned |
| Retrieve questions for a practice exam | Functional | FR3 | **Must** | MVP | Planned |
| Display questions with all options clearly | Functional | FR4 | **Must** | MVP | Planned |
| Allow user to select one answer per question | Functional | FR4 | **Must** | MVP | Planned |
| Maintain question session state | Functional | FR4 | **Must** | MVP | Planned |
| Compare user answers to correct answers | Functional | FR5 | **Must** | MVP | Planned |
| Display user results (correct/incorrect) | Functional | FR5 | **Must** | MVP | Planned |
| Handle PDF extraction errors gracefully | Functional | FR1 | **Should** | MVP | Planned |
| Handle AI service failures gracefully | Functional | FR2 | **Should** | MVP | Planned |
| Notify user when question generation completes | Functional | FR2 | **Should** | MVP | Planned |
| Allow users to change answers before submission | Functional | FR4 | **Should** | MVP | Planned |
| Support file uploads up to [TBD: size limit] | Functional | FR1 | **Should** | MVP | Planned |
| Initial page load performance < 2 seconds | Non-Functional | NF1 | **Should** | MVP | Planned |
| Question display loads < 1 second | Non-Functional | NF1 | **Should** | MVP | Planned |
| PDF upload starts processing < 3 seconds | Non-Functional | NF1 | **Should** | MVP | Planned |
| Answer submission recorded < 500ms | Non-Functional | NF1 | **Should** | MVP | Planned |
| AI question generation completes < 120 seconds | Non-Functional | NF1 | **Should** | MVP | Planned |
| Support [TBD: concurrent user count] simultaneously | Non-Functional | NF2 | **Should** | MVP | Planned |
| Database handles [TBD: question volume] | Non-Functional | NF2 | **Should** | MVP | Planned |
| System uptime target 99% | Non-Functional | NF3 | **Should** | MVP | Planned |
| Secure file upload validation (prevent malicious files) | Non-Functional | NF4 | **Should** | MVP | Planned |
| Clean, intuitive user interface | Non-Functional | NF5 | **Should** | MVP | Planned |
| Basic accessibility standards (fonts, contrast, keyboard) | Non-Functional | NF5 | **Should** | MVP | Planned |
| Follow ASP.NET Core best practices in code | Non-Functional | NF6 | **Should** | MVP | Planned |
| Unit and integration tests for critical paths | Non-Functional | NF6 | **Should** | MVP | Planned |
| Support additional question types (short answer, fill-in) | Functional | FR2 | **Could** | Later | Idea |
| Support multiple file formats (docx, images, URLs) | Functional | FR1 | **Could** | Later | Idea |
| User authentication and authorization | Functional | AUTH | **Could** | Later | Deferred |
| Persist user responses and analytics | Functional | ANALYTICS | **Could** | Later | Deferred |
| Note-taking functionality | Functional | NOTES | **Could** | Later | Deferred |
| Internal knowledge layer (curated questions) | Functional | KNOWLEDGE | **Could** | Later | Deferred |
| Detailed performance analytics dashboard | Functional | ANALYTICS | **Could** | Later | Deferred |
| Mobile-optimized interface | Functional | UI | **Could** | Later | Deferred |
| Real-time collaboration features | Functional | COLLABORATION | **Won't** | Later | Deferred |
| Export/sharing capabilities | Functional | EXPORT | **Won't** | Later | Deferred |

---

## Priority Definitions (MoSCoW)

| Priority | Definition | MVP Treatment |
|----------|-----------|----------------|
| **Must** | Critical for MVP launch; without it, MVP is incomplete | Must be implemented |
| **Should** | Important for MVP quality/UX; can be deferred if necessary | Should be in MVP, but can slip if needed |
| **Could** | Nice-to-have for MVP; deprioritized if time-boxed | Consider if time allows; otherwise post-MVP |
| **Won't** | Explicitly excluded from this release | Deferred to post-MVP or later phases |

---

## Target Definitions

| Target | Meaning |
|--------|---------|
| **MVP** | Included in this release; must be completed before launch |
| **Later** | Planned for post-MVP phases; not binding on MVP timeline |

---

## Status Definitions

| Status | Meaning |
|--------|---------|
| **Planned** | Confirmed requirement; not yet started |
| **In Progress** | Currently being implemented |
| **Done** | Completed and verified |
| **Idea** | Tentative concept; not yet committed |
| **Deferred** | Acknowledged but intentionally deferred |

---

## Summary

**MVP Must-Have Requirements:** 15  
**MVP Should-Have Requirements:** 16  
**Post-MVP Could/Won't:** 10

**Total Functional Requirements:** 25  
**Total Non-Functional Requirements:** 16

---

## Notes

- [TBD] items require clarification before implementation (e.g., file size limits, concurrent user targets)
- User stories and detailed acceptance criteria are in [REQUIREMENTS_DETAILS.md](./REQUIREMENTS_DETAILS.md)
- Technical constraints and design decisions are in [TECHNICAL_SPECIFICATION.md](./TECHNICAL_SPECIFICATION.md)
- **GitHub issues will be created only after approval of this MoSCoW matrix**

## Next Steps

1. Review this MoSCoW requirements matrix
2. Approve or request changes to priorities/groupings
3. Clarify [TBD] items (file size limits, concurrent users, etc.)
4. Upon approval, GitHub issues will be created for Must-Have requirements
