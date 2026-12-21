# PR Validation

This GitHub Action validates pull requests to ensure they meet quality standards. The workflow is defined in `.github/workflows/pr-validation.yml`.

## Requirements

The action checks that pull requests contain:

1. **Linked Issue** _(required)_
   - The PR body must include one of: `Closes #123`, `Fixes #123`, or `Resolves #123`
   - Links the PR to its related GitHub issue

2. **Summary** _(required)_
   - The `## Summary` section must contain meaningful content
   - Should describe what changed and why (not just the template placeholder)

3. **Testing** _(required)_
   - The `## Testing` section must contain meaningful content
   - For **code changes**: Document what checks were run and their results
   - For **docs/config changes**: Can be `N/A - Brief explanation` (e.g., "N/A - Documentation only")

4. **Copilot Review** _(requested)_
   - Should have a Copilot review submitted
   - Request one with `/review` if needed
   - Informational only; does not block PR

## When Validation Runs

The workflow runs automatically when:

- A pull request is opened
- A pull request is updated (new commits pushed)
- A pull request description is edited
- A review is submitted on the PR

## How to Use

### Writing a PR That Passes Validation

Use the PR template in [pull_request_template.md](pull_request_template.md) and fill in all sections:

**Code PR example:**
```markdown
## Summary

Added dark mode toggle to settings page and updated theme system to support it.

## Related issue

Closes #42

## Testing

Ran the following checks:
- Unit tests: PASSED (8/8 tests)
- Component visual tests: PASSED
- Manual testing on Chrome and Firefox: PASSED
```

**Documentation PR example:**
```markdown
## Summary

Updated API documentation with examples for all authentication endpoints.

## Related issue

Closes #50

## Testing

N/A - Documentation only
```

**Configuration/Workflow PR example:**
```markdown
## Summary

Added PR validation workflow to enforce quality standards.

## Related issue

Closes #60

## Testing

N/A - Configuration change. Tested with pr-validation-test.yml workflow.
```

### Viewing Validation Results

1. Open your pull request on GitHub
2. Scroll to the bottom to see the **Checks** section
3. Look for **PR Validation** → **Validate PR Contents**
4. Click to expand and see detailed results

### Troubleshooting

**"No linked issue"**
- Add one of these to your PR body: `Closes #123`, `Fixes #123`, or `Resolves #123`
- Replace `123` with the actual issue number

**"Summary section is empty"**
- Ensure the `## Summary` section has actual content
- Remove the placeholder text "What changed and why?"

**"Testing section is empty"**
- For code changes: Document the checks you ran (unit tests, manual testing, etc.)
  - Include the results (PASSED/FAILED)
  - Remove the placeholder text "What checks were run, and what were the results?"
- For docs/config changes: Use "N/A - Brief explanation"
  - Example: "N/A - Documentation only" or "N/A - Configuration change"

**"No Copilot review"**
- This is a warning, not a blocker
- Request a review by commenting `/review` on the PR
- A Copilot review will satisfy this check

## Testing the Workflow

A test workflow is provided to verify the validation logic:

1. Go to **Actions** → **PR Validation - Test**
2. Click **Run workflow**
3. Choose a test type:
   - `all` – Run all test cases
   - `valid-pr` – Test a PR that passes all checks
   - `missing-issue` – Test detection of missing issue link
   - `missing-summary` – Test detection of empty summary
   - `missing-testing` – Test detection of empty testing section
   - `incomplete-fields` – Test detection of placeholder text
4. View results in the workflow run logs

## Permissions

This workflow uses minimal permissions:

- `pull-requests: read` – Only reads PR data, cannot modify anything

## Technical Details

- **Language**: JavaScript (via `actions/github-script@v7`)
- **Validation**: Regex patterns match PR body sections
- **Review Detection**: Checks GitHub API for reviews containing "copilot"
- **Failure**: PR will not merge until required checks pass
