# StudyZone GitHub Issues - Metadata Structure

## Overview

All 50 GitHub issues (#2-6 parent + #7-51 sub-issues) have been configured with consistent metadata for tracking and organization.

---

## Labels Applied

### By Priority
- **`must-have`** – All 50 issues (all MVP critical items)

### By Component/Category
| Label | Count | Issues | Purpose |
|-------|-------|--------|---------|
| `backend` | 24 | FR1, FR2, FR3, FR5 sub-issues | ASP.NET Core, business logic |
| `frontend` | 25 | FR4, FR5 sub-issues | UI, HTML/CSS/JavaScript, Razor Pages |
| `database` | 20 | FR1, FR2, FR3, FR5 sub-issues | SQLite schema, queries, data layer |
| `ai-integration` | 10 | FR2 sub-issues | AI service integration, question generation |

### By Size
| Label | Count | Estimated Time |
|-------|-------|-----------------|
| `size-small` | 35 | 1-3 hours each |
| `size-medium` | 10 | 3-8 hours each |
| `size-large` | 5 | 8+ hours (parent issues only) |

---

## Label Distribution by Issue

### FR1: PDF Upload & Text Extraction (#5)
- **Parent:** `must-have`, `backend`, `database`
- **Sub-issues (#7-13):**
  - #7-8, #10, #12-13: `must-have`, `backend`, `database`, `size-small`
  - #9, #11: `must-have`, `backend`, `database`, `size-medium`
  - #12: `must-have`, `backend`, `size-small`
  - #13: `must-have`, `backend`, `size-small`

### FR2: AI Question Generation (#2)
- **Parent:** `must-have`, `backend`, `ai-integration`
- **Sub-issues (#14-23):**
  - #14-15: `must-have`, `backend`, `ai-integration`, `size-medium`
  - #16-17, #22-23: `must-have`, `backend`, `ai-integration`, `size-small`
  - #18: `must-have`, `backend`, `database`, `size-medium`
  - #19: `must-have`, `backend`, `size-medium`
  - #20-21: `must-have`, `backend`, `ai-integration`, `size-medium`

### FR3: Question Storage & Retrieval (#3)
- **Parent:** `must-have`, `database`
- **Sub-issues (#24-31):**
  - #24: `must-have`, `database`, `size-medium` (schema creation)
  - #25-27, #29-31: `must-have`, `database`, `size-small`
  - #28: `must-have`, `database`, `size-small`

### FR4: Display Practice Questions (#6)
- **Parent:** `must-have`, `frontend`
- **Sub-issues (#32-42):**
  - #32: `must-have`, `frontend`, `size-medium` (main layout)
  - #33-42: `must-have`, `frontend`, `size-small` (individual UI elements)

### FR5: Answer Verification & Results Display (#4)
- **Parent:** `must-have`, `frontend`, `backend`, `database`
- **Sub-issues (#43-51):**
  - #43: `must-have`, `backend`, `database`, `size-small` (comparison logic)
  - #44-46, #48-51: `must-have`, `frontend`, `size-small` (UI display)
  - #47: `must-have`, `frontend`, `size-medium` (visual styling)

---

## Assignments

### Parent Issues (Team Lead Oversight)
| Issue | Title | Assigned To |
|-------|-------|------------|
| #2 | FR2: AI Question Generation | @dewiabecu |
| #3 | FR3: Question Storage & Retrieval | @dewiabecu |
| #4 | FR5: Answer Verification & Results | @dewiabecu |
| #5 | FR1: PDF Upload & Text Extraction | @dewiabecu |
| #6 | FR4: Display Practice Questions | @dewiabecu |

### Sub-Issues (Ready for Team Assignment)

**Recommended Assignment Strategy by Component:**

| Component | Label Filter | Suggested Assignment | Priority |
|-----------|--------------|----------------------|----------|
| **Backend Logic** | `backend` + NOT `database` | Backend Developer | High |
| **Database/ORM** | `database` | Backend Developer or DBA | High |
| **Frontend UI** | `frontend` | Frontend Developer | High |
| **AI Integration** | `ai-integration` | Backend/AI Specialist | Critical |

**Example Assignment Flow:**
1. Backend developer claims `backend` issues
2. Frontend developer claims `frontend` issues
3. AI specialist claims `ai-integration` issues
4. Database developer claims `database` issues

---

## Relationships & Dependencies

### Blocking Chain (Implementation Order)

```
FR1 (#5): PDF Upload
   ↓ (prerequisite for)
FR2 (#2): AI Question Generation
   ↓ (prerequisite for)
FR3 (#3): Question Storage
   ↓ (prerequisite for)
   ├─→ FR4 (#6): Display Questions
   │   ↓ (prerequisite for)
   └─→ FR5 (#4): Answer Verification & Results
```

**Manual Relationship Setup (GitHub Web UI):**
To link blocking relationships:
1. Navigate to issue #2
2. Click "Link issue" or use the right panel
3. Select "is blocked by"
4. Enter issue #5

**Repeat for:**
- #3 blocked by #2
- #6 blocked by #3
- #4 blocked by #3
- #4 blocked by #6

---

## Milestones (Optional Setup)

### Recommended Milestone Structure

| Milestone | Target Date | Contains | Notes |
|-----------|-------------|----------|-------|
| **MVP Launch** | [TBD] | All #2-6 parent issues + their sub-issues | Current sprint |
| **Post-MVP Phase 1** | [TBD + 4 weeks] | Should-have features (future) | Analytics, Auth |
| **Post-MVP Phase 2** | [TBD + 8 weeks] | Knowledge layer, advanced features | Later |

**To create milestones in GitHub:**
1. Go to Issues → Milestones
2. Click "New Milestone"
3. Set title, description, and due date
4. Assign all current issues to "MVP Launch"

---

## GitHub Projects Board Setup (Optional)

### Recommended Board Structure

**Columns:**
1. **Backlog** – All new sub-issues start here
2. **Ready** – Assigned and unblocked (ready to start)
3. **In Progress** – Currently being worked on
4. **In Review** – PR submitted, awaiting review
5. **Done** – Completed and merged

**Automation Rules:**
- Move to "Ready" when assigned
- Move to "In Progress" when first commit pushed
- Move to "In Review" when PR created
- Move to "Done" when PR merged

**To create:**
1. Click "Projects" tab (requires beta feature enabled)
2. Click "New project"
3. Choose "Table" or "Board" layout
4. Add columns above
5. Add all 50 issues to board

---

## Effort Estimation Summary

### By Component

| Component | Small | Medium | Large | Total Hours |
|-----------|-------|--------|-------|-------------|
| Backend | 8 | 10 | - | ~90-110h |
| Frontend | 15 | 2 | - | ~45-55h |
| Database | 10 | 2 | - | ~30-40h |
| AI Integration | 2 | 6 | - | ~30-50h |
| **Total** | **35** | **20** | **5** | **~200-250h** |

### Sprint Planning Recommendation

**MVP Sprint (4 weeks @ 40 hours/week = 160 hours available):**

| Sprint | Focus | Issues | Estimated Effort |
|--------|-------|--------|------------------|
| **Sprint 1** | Backend foundation + Database | FR1 (#5) + FR3 (#3) | ~70-80h |
| **Sprint 2** | AI Integration | FR2 (#2) | ~40-50h |
| **Sprint 3** | Frontend Core | FR4 (#6) | ~40-50h |
| **Sprint 4** | Integration + Polish | FR5 (#4) | ~30-40h |

---

## Label Management

### Create These Labels in Repository Settings

1. **Priority:** `must-have`, `should-have`, `could-have`, `won't-have`
2. **Component:** `backend`, `frontend`, `database`, `ai-integration`
3. **Size:** `size-small`, `size-medium`, `size-large`
4. **Type:** `feature`, `task`, `bug`, `documentation`
5. **Status:** `in-progress`, `review`, `blocked`, `ready`

**Label Colors Recommended:**
- Priority: Red (`must-have`), Orange (`should-have`), Yellow (`could-have`)
- Component: Blue, Purple, Green, Teal
- Size: Gray shades
- Status: Bright colors (red for blocked, yellow for ready)

---

## Automation Tips

### GitHub Actions Workflows

**Auto-Add Label When Issue Created:**
```yaml
- If title contains "FR1" → add "backend,database"
- If title contains "FR2" → add "backend,ai-integration"
- If title contains "FR4" → add "frontend"
```

**Auto-Add to Project Board:**
```yaml
- New issues → automatically add to "MVP Launch" project
- Sub-issues → automatically add to parent issue's milestone
```

---

## Related Documentation

For pull request metadata structure, validation, and creation guidelines, see: **[PR Metadata Structure](./PR_METADATA_STRUCTURE.md)**

**Important:** Refer to PR_METADATA_STRUCTURE.md for exact validation rules. The validation is based on regex patterns in `.github/workflows/pr-validation.yml` and requires:
- Summary section with meaningful content (not empty, not placeholder text)
- Testing section with meaningful content (actual test results or "N/A - [explanation]")
- Linked issue using "Closes #XX", "Fixes #XX", or "Resolves #XX"

---

## Sub-Issue Linking Convention

### Acceptance Criteria with Sub-Issues

When an issue has acceptance criteria that map to independent sub-issues, **always include the issue link in brackets beside the criterion text**. This provides quick navigation and makes relationships explicit.

**Format:**
```
## Acceptance criteria

- [ ] Criterion description [#XX](https://github.com/dewiabecu/studyzone/issues/XX)
- [ ] Another criterion [#YY](https://github.com/dewiabecu/studyzone/issues/YY)
```

**Example:**
```
## Acceptance criteria

- [ ] Quality Review Agent core configuration [#57](https://github.com/dewiabecu/studyzone/issues/57)
- [ ] Agent invocation for issue reviews [#58](https://github.com/dewiabecu/studyzone/issues/58)
- [ ] Agent invocation for pull request reviews [#59](https://github.com/dewiabecu/studyzone/issues/59)
- [ ] Meaningful feedback validation [#60](https://github.com/dewiabecu/studyzone/issues/60)
- [ ] Development workflow integration [#61](https://github.com/dewiabecu/studyzone/issues/61)
```

**Benefits:**
- Clear parent-child relationships at a glance
- Quick navigation to sub-issues without searching
- Automatic linking helps with issue dependency tracking
- Makes acceptance criteria independently verifiable

---

## Usage Guidelines

### For Developers
1. **Filter by labels** to find work items for your component
2. **Check blocking relationships** before starting work
3. **Link PRs to issues** (GitHub auto-closes on merge)
4. **Update status** via labels or project board

### For Product Lead/Manager
1. **Monitor milestone progress** to track MVP launch readiness
2. **Review burndown** using project board columns
3. **Adjust priority/size** if capacity changes
4. **Report on blocked issues** to unblock team

### For QA/Testing
1. **Filter by labels** to find completed features
2. **Link test cases** as sub-issues under parent features
3. **Close issues** when acceptance criteria all pass

---

## Verification Checklist

- [x] All 50 issues created (#2-51)
- [x] 5 parent issues (#2-6)
- [x] 45 sub-issues (acceptance criteria) (#7-51)
- [x] Labels applied to all issues
  - [x] `must-have` on all issues
  - [x] Component labels (backend, frontend, database, ai-integration)
  - [x] Size labels (small, medium)
- [x] Parent issues assigned to @dewiabecu
- [x] Sub-issues unassigned (ready for team)
- [ ] Blocking relationships linked (manual step)
- [ ] Milestone "MVP Launch" created (manual step)
- [ ] GitHub Project board created (optional, manual step)
- [ ] Team members assigned to components

---

## Next Steps

1. **Link blocking relationships** via GitHub web UI
2. **Create milestones** and assign issues
3. **Set up project board** for sprint tracking
4. **Assign sub-issues** to team members by component
5. **Define sprint timeline** and velocity
6. **Kick off Sprint 1** with backend + database work
