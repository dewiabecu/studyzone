# StudyZone GitHub Pull Requests - Metadata Structure

## Overview

All pull requests must include complete metadata and follow standardized validation rules to ensure consistency, traceability, and quality across the StudyZone MVP.

---

## PR Metadata Requirements

**All PRs must include complete metadata:**

| Requirement | Description | Example |
|-------------|-------------|---------|
| **Linked Issue** | Must close/fix/resolve an issue using `Closes #123`, `Fixes #123`, or `Resolves #123` | `Closes #56` |
| **Labels** | Apply relevant labels (priority, component, type) | `should-have`, `tooling`, `documentation` |
| **Assignees** | Assign to developer(s) responsible for the change | @dewiabecu |
| **Milestone** | Link to relevant milestone (MVP Launch, Phase 1, etc.) | MVP Launch |
| **Project** | Add to project board if applicable | StudyZone MVP |

---

## PR Body Template Compliance

PRs must follow the template at `.github/pull_request_template.md` with **all sections filled out:**

```markdown
## Summary
<!-- What changed and why? Must be detailed and explain the purpose -->

## Related issue
<!-- REQUIRED: Link the issue using "Closes #123", "Fixes #123", or "Resolves #123" -->

## Testing
<!-- REQUIRED for code changes: What checks were run, and what were the results?
     For docs/config changes: "N/A - Brief explanation of why no testing is needed" -->
```

### Exact Validation Rules (from `.github/workflows/pr-validation.yml`)

**❌ Summary Section - FAILS if:**
- Section is missing
- Section is empty (no text after `## Summary\n\n`)
- Section only contains placeholder text: `What changed and why`

**✅ Summary Section - PASSES if:**
- Has meaningful content (not empty, not placeholder text)
- Example: `Added sub-issue linking convention for better issue tracking`

---

**❌ Testing Section - FAILS if:**
- Section is missing
- Section is empty (no text after `## Testing\n\n`)
- Section only contains placeholder comments (`<!-- ... -->`)
- Section only contains placeholder text: `What checks were run`

**✅ Testing Section - PASSES if:**
- Has meaningful content after removing comment blocks
- For code changes: Include actual test results (e.g., `npm test passed: 42 tests`)
- For docs/config: Use `N/A - [Brief explanation]` (e.g., `N/A - Documentation only`)
- Example valid values:
  - `Tests passed. Ran: npm test, eslint validation`
  - `N/A - Documentation-only change. Links verified in GitHub UI.`
  - `For docs-only changes: N/A - markdownlint passed`

---

**❌ Linked Issue - FAILS if:**
- No linked issue in body
- Missing required keywords: `Closes`, `Fixes`, or `Resolves`

**✅ Linked Issue - PASSES if:**
- Body includes: `Closes #123`, `Fixes #456`, or `Resolves #789`
- Example: `Closes #56`

---

**⚠️ Copilot Review (Optional but Recommended):**
- Status: Warning only (does not fail validation)
- Request with `/review` comment if needed

---

---

## PR Creation Checklist

Before creating a PR, ensure:

1. **Link to Issue**
   - [ ] Issue exists and is properly formatted
   - [ ] PR body includes "Closes #XX", "Fixes #XX", or "Resolves #XX"
   - [ ] Issue number is correct

2. **Fill PR Template**
   - [ ] Summary section explains what changed and why (not empty)
   - [ ] Testing section includes results or N/A justification (not empty)
   - [ ] No placeholder text remains

3. **Apply Metadata**
   - [ ] Labels added (priority, component, type)
   - [ ] Assignees assigned (self or team member)
   - [ ] Milestone set (MVP Launch, Phase 1, etc.)
   - [ ] Project board added (if applicable)

4. **Validation & Review**
   - [ ] All validation checks pass
   - [ ] Request Copilot review with `/review`
   - [ ] Request team member review if needed

---

## Example: Properly Formatted PR

**PR Body:**
```markdown
## Summary
Added sub-issue linking convention to issue metadata documentation. When an issue has acceptance criteria that map to sub-issues, the criterion now includes a bracketed link [#XX] for quick navigation and clear parent-child relationships. This improves issue tracking and makes dependencies explicit.

## Related issue
Closes #56

## Testing
N/A - Documentation-only change. Content verified against issue #56 and sub-issues #57-#60; links confirmed working in GitHub UI.
```

**Metadata:**
- **Labels:** `documentation`, `should-have`
- **Assignees:** @dewiabecu
- **Milestone:** MVP Launch
- **Project:** StudyZone MVP (if applicable)

---

## Related Documentation

- **Issue Metadata Structure:** `docs/ISSUE_METADATA_STRUCTURE.md`
- **PR Template:** `.github/pull_request_template.md`
- **Issue Template:** `.github/ISSUE_TEMPLATE/task.md`
- **Labels Reference:** See ISSUE_METADATA_STRUCTURE.md for complete label list
