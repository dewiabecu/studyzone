# Contributing

## Workflow

1. Describe the work in a GitHub issue using the task template.
2. Agree on the scope and plan before implementation.
3. Create a branch from `main` and make focused changes.
4. Run relevant checks and record their results.
5. After approval, commit and push the branch, then open a pull request using the PR template. Link the issue.
6. The project owner reviews the changes and merges when satisfied and required checks pass.

The project owner reviews their own work before merging; a separate human approval is not required.

## Branch names

Use lowercase, descriptive names with hyphens:

- `setup/repository-foundation` for project setup.
- `feature/pdf-upload` for features.
- `fix/question-display` for fixes.

## Commits and pull requests

- Keep commits focused and use short, descriptive messages.
- Keep pull requests focused and explain what changed and why.
- Record checks performed and their results, or explain what was not run.

## Checks

Run the Markdown check locally with Node.js and npm:

```powershell
npx.cmd --yes markdownlint-cli2@0.18.1 "**/*.md"
```

GitHub Actions runs the same check on pull requests and pushes to `main`.
