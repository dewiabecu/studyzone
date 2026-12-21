# StudyZone

StudyZone is a planned application for generating practice exam questions from study materials. It aims to use AI to create multiple-choice questions from uploaded PDFs.

## Planned Features

- **PDF Upload**: Upload your study materials as PDF files
- **AI-Powered Question Generation**: Automatically generate 4-option multiple-choice questions from your material
- **Practice Exams**: Target approximately 40 questions per exam
- **Instant Feedback**: View your answers and see which ones were correct
- **Question Storage**: Generated questions are stored and can be reused

## Quick Start

The repository currently contains project documentation only; there is no application to build or run yet. Clone the repository to read the documentation:

```bash
git clone https://github.com/dewiabecu/studyzone.git
cd studyzone
```

## Planned Technology Stack

| Component | Technology |
|-----------|-----------|
| **Frontend** | HTML, SCSS, JavaScript |
| **Backend** | ASP.NET Core with Razor Pages |
| **Database** | SQLite with Entity Framework Core |

## Planned Workflow

1. Upload a PDF file containing your study material
2. The system extracts text from the PDF
3. AI generates multiple-choice questions from the extracted content
4. Questions are stored in the database for reuse
5. Practice exams display the generated questions
6. Answer all questions and submit to see your results

## MVP Scope

The Minimum Viable Product (MVP) is planned and has not yet been released. The following features are intentionally excluded from the MVP and planned for future versions:

- User authentication and authorization
- User response tracking and analytics
- Note-taking functionality
- Support for file formats other than PDF
- Internal knowledge layer with curated questions

## Contributing

We welcome contributions! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for details on our workflow, branch naming conventions, and how to run checks.

### Running Checks

To run the markdown linter locally:

```powershell
npx.cmd --yes markdownlint-cli2@0.18.1 "**/*.md"
```

## Project Documentation

- [Product Discovery](./docs/PRODUCT_DISCOVERY.md) - Vision, scope, and technology stack decisions
- [Requirements](./docs/REQUIREMENTS.md) - MoSCoW-prioritized requirements matrix
- [Requirements Details](./docs/REQUIREMENTS_DETAILS.md) - Detailed user stories and acceptance criteria
- [Technical Specification](./docs/TECHNICAL_SPECIFICATION.md) - System design and architecture
- [PR Validation](./docs/PR_VALIDATION.md) - Validation guidelines for pull requests

## License

[License information to be added]

## Support

For issues, questions, or suggestions, please open a GitHub issue.
