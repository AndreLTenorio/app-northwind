# Northwind QA Lab — AI-assisted test design

**Portfolio practice / projeto de estudo | Playwright · TypeScript · AI review**

A reproducible QA exercise against a public Northwind training shop. The goal is to demonstrate how to use AI as a test-design assistant without trusting unsupported requirements or unsafe actions.

## Deliverables
- [Test plan, risk and exploratory observations](docs/TEST-PLAN.md)
- [AI-assisted review, prompt and decisions](docs/AI-REVIEW.md)
- [Interview guide PT/EN](docs/INTERVIEW.md)
- Five independent read-only Playwright tests ([catalog.spec.ts](tests/catalog.spec.ts)).
- Offline evaluator of one illustrative AI-generated draft ([ai-review](ai-review/)).
- Manual GitHub Actions workflow, to be configured and verified before claiming CI execution.

## Run locally
Node.js 24 recommended. Use the **public consumer account shown on the login screen**; no personal data or real credentials are needed.

```bash
npm ci
npx playwright install chromium
npm run eval:ai
# Bash, set the two values using the public demo credentials shown on the official site
export DEMO_EMAIL='PUBLIC_DEMO_EMAIL'
export DEMO_PASSWORD='PUBLIC_DEMO_PASSWORD'
npm test
npm run report
```

PowerShell: use `$env:DEMO_EMAIL` and `$env:DEMO_PASSWORD` instead of export. The manual workflow needs repository secrets NORTHWIND_DEMO_EMAIL and NORTHWIND_DEMO_PASSWORD, populated from the same public demo credentials. It also needs to exist on the repository's default branch before GitHub permits manual dispatch ([documented requirement](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)); it is currently only on the review branch, so begin with a local run. For a first smoke test, use `npx playwright test -g NW-03`. Report passed, failed and skipped counts separately. No scheduled run or parallel load on the shared site.

## Scope and integrity
The shared data can change and reset daily; the suite avoids destructive actions. The offline reviewer operates on a deliberately constructed illustrative candidate list; it is not a benchmark of a real external LLM nor a claim that Northwind uses AI. AI assisted the project design and implementation; André should review and run the exercises before presenting them. No source code or confidential data from any employer is included.

## Verification status
See [execution evidence](docs/EXECUTION.md) for observed browser flows, passed offline checks and the blocked Playwright binary installation. The five automated tests have been discovered but have not yet completed a successful E2E run.
