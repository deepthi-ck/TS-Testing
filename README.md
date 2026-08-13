# TS-Testing

Task / project management service (TypeScript, Node.js, native `http`, CommonJS emit, in-memory store, Vitest, ESLint) built to validate Testable’s **TypeScript** language support, the **103 white-box metrics** in `Testable_Strategy_Metrics_Mapping_v0.2.xlsx`, the nine TypeScript / Node.js rows in `Testable_Language_Version_Matrix_Verbatim_Fixed.xlsx`, and Confidence Engine categories after a genuine Testable run.

GitHub: [https://github.com/deepthi-ck/TS-Testing](https://github.com/deepthi-ck/TS-Testing)

Repository and application identity: **TS-Testing**.

This is a real application (users, projects, tasks, HTTP Basic, RBAC, reporting helpers, background notification queue). It is not a folder of metric-name stubs. Confidence Scores are **not** hard-coded. PASS/FAIL is decided only by Testable after you connect this repository.

## Architecture

```
TS-Testing/
├── package.json / package-lock.json / tsconfig.json / tsconfig.build.json / .nvmrc
├── src/
│   ├── app.ts / server.ts
│   ├── config/          port + in-memory store
│   ├── controllers/     REST adapters
│   ├── services/        project, task, scoring, notifications, reporting
│   ├── repositories/    listByProjectIds (no N+1)
│   ├── models/ dto/ middleware/ validators/ security/ utils/ integrations/
│   ├── performance/     algorithms, database aggregation, memory, concurrency
│   └── compat/          Node.js 12–26 evidence
├── tests/               unit / integration / functional / security / performance
├── frontend/            tiny used TypeScript UI surface
├── infrastructure/      Terraform (CIS-oriented AWS), Docker, Kubernetes
├── scripts/             build, test, validate, git churn
└── docs/                metric, tool, version, security, execution coverage
```

TypeScript source → `tsc` (ES2018 CommonJS) → `dist/` → Node.js runtime. Testable TypeScript tools analyse `.ts` source, not only emit.

Layering: API (`app.ts`) → controllers → services → repositories → models/store. No circular packages.

## TypeScript and Node.js versions

| Testable version | Node.js | Evidence |
|---|---|---|
| Node.js 12 | 12 | `src/compat/node12.ts` + ES2018 emit |
| Node.js 14 | 14 | `src/compat/node14.ts` |
| Node.js 16 | 16 | `src/compat/node16.ts` |
| Node.js 18 | 18 | `src/compat/node18.ts`, CI |
| Node.js 20 | 20 | `.nvmrc`, CI (primary) |
| Node.js 21 | 21 | `src/compat/node21.ts` |
| Node.js 22 | 22 | `src/compat/node22.ts`, CI |
| Node.js 24 | 24 | `src/compat/node24.ts` |
| Node.js 26 | 26 | `src/compat/node26.ts` |

Details: [docs/version-compatibility.md](docs/version-compatibility.md)

Requires TypeScript 5.6 to compile. Vitest 2 runs on CI Node 18/20/22.

## Installation

Requires Node.js 18+ for `npm test` (primary local runtime is 20).

```bash
npm ci
```

## Build

```bash
npm run build
```

Emits `dist/` from `src/` via `tsconfig.build.json`.

## Test

```bash
npm test
npm run lint
npm run validate
```

Suites: unit, integration, functional, security, performance (Vitest + `@vitest/coverage-v8`).

## Run the application

```bash
npm run build
npm start
```

- Health: http://127.0.0.1:3000/health
- API: `/api/projects`, `/api/projects/{id}/tasks`, `/api/admin/notifications`

Demo password is never committed. Optional local seed uses empty `TS_TESTING_DEMO_PASSWORD`. `.env` is gitignored.

## 103 metrics and tools

- Metrics: [docs/metric-coverage.md](docs/metric-coverage.md)
- Tools: [docs/tool-coverage.md](docs/tool-coverage.md)

White Box TypeScript primary tools from Excel (verbatim): Lizard, sonarjs, jscpd, biome, eslint-plugin-security, vitest + @vitest/coverage-v8, ts-morph, stryker-mutator/core, pydriller, knip, dependency-cruiser, eslint + eslint-plugin-sonarjs, SCA scanners (cdxgen, ORT, OSV-Scanner, Grype, Dependabot, ncu), @opentelemetry/sdk-node, fast-check.

## Performance coverage

| Subcategory | Evidence |
|---|---|
| Algorithmic Complexity | Linear scoring in `taskScoringService` (CC ≤ 15, nest &lt; 3) |
| Database Query Analysis | `listByProjectIds` then in-memory aggregation (no query-in-loop) |
| Memory Management | `boundedProcessor` streams/caps collections |
| Concurrency Analysis | `Mutex` around `WorkQueue` shared state |

## Dependency Analysis

| Subcategory | Evidence |
|---|---|
| Bundle Size Analysis | No unused runtime packages; tiny `frontend/` that is actually used |
| Build Performance | GitHub Actions `npm ci` + test + `tsc` + lint |
| Dependency Graph Analysis | Controllers → services → repositories; no cycles |

## Security coverage

See [docs/security-coverage.md](docs/security-coverage.md).

- **IaC Security:** Terraform CIS-oriented AWS (KMS rotation, VPC flow logs, HTTPS-only `0.0.0.0/0`, private S3, encrypted S3/RDS/EBS)
- **SOC 2 Access Control:** HTTP Basic, hashed passwords, ADMIN/MANAGER/MEMBER
- **SOC 2 Change Management:** CODEOWNERS, PR template, Dependabot, CI
- **Secret & Credential Scanning:** empty `.env.example`; no live secrets

## Confidence Engine coverage

See [docs/confidence-engine-coverage.md](docs/confidence-engine-coverage.md).

## Testable connection and execution

See [docs/testable-execution.md](docs/testable-execution.md).

1. Connect [https://github.com/deepthi-ck/TS-Testing](https://github.com/deepthi-ck/TS-Testing) in Testable.
2. Select TypeScript and run the pipeline.
3. Inspect [https://staging-frontend.testable.cloud/confidence-engine](https://staging-frontend.testable.cloud/confidence-engine).

Results must come from TypeScript source → tools → evidence → Testable database → Confidence Engine. This repo does not insert database records or hard-code scores.

## Confidence Score objective

The objective is a genuine passing Confidence Score after Testable execution. Screenshot numbers are not a target and are not copied.

## Known limitations

- Vitest 2 / TypeScript 5 are not claimed to execute on Node 12; emit remains ES2018 for older runtimes.
- Node 24 and 26 are represented by matrix-aligned compat modules; GitHub-hosted runners may not ship those runtimes yet.
- In-memory store is used so the app runs without a cloud database; query behaviour is still real (prefetch by IDs, then in-memory loop).
- SCA tools listed in Excel (OSV, Grype, cdxgen, ORT, ncu) are not extra npm dependencies; Testable runs them against the lockfile.
- **Repository created and designed for the required Testable coverage. Final PASS/FAIL status requires actual Testable pipeline execution.**
