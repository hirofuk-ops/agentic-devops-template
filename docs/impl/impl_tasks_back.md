Back-end Implementation Tasks (high level)

1. Initialize Azure Functions project in `/back` (TypeScript)
2. Add `products` and `orders` HTTP-trigger functions (skeletons added)
3. Implement database layer (use `mssql` library) and connection pooling
4. Implement CRUD endpoints with validation and error handling
5. Add local mock endpoints for offline testing (no DB dependency)
6. Write unit tests for handlers and DB layer
7. Add linting (ESLint) and type checks (tsc --noEmit)
8. Add CI workflow for build/test and optional deploy
9. Document deployment steps in `/back/deployment.md`

Follow the checklist in .github/prompts/5_create_code_back_workflow.prompt.md
