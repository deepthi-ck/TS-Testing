# Testable execution

```text
GitHub Repository
        ↓
https://github.com/deepthi-ck/TS-Testing
        ↓
Connect Repository in Testable
        ↓
Select TypeScript Repository
        ↓
Execute Pipeline
        ↓
TypeScript Source Discovery (tsconfig.json / src/**/*.ts)
        ↓
Applicable Tools (Lizard, sonarjs, jscpd, biome, eslint-plugin-security,
vitest + @vitest/coverage-v8, ts-morph, stryker-mutator/core, pydriller,
knip, dependency-cruiser, eslint + eslint-plugin-sonarjs, SCA scanners,
Checkov, Gitleaks)
        ↓
103 Metric Analysis
        ↓
Performance Analysis
        ↓
Dependency Analysis
        ↓
Security Analysis
        ↓
Compliance Analysis
        ↓
Evidence Generation
        ↓
Database Processing (Testable pipeline — not this repo)
        ↓
Confidence Object
        ↓
Confidence Engine
        ↓
https://staging-frontend.testable.cloud/confidence-engine
        ↓
Confidence Scores
```

## Files expected to trigger tools and metrics

| File | Tools / metrics |
|---|---|
| `package.json`, `package-lock.json`, `tsconfig.json` | SCA, bundle/dependency graph, TypeScript discovery |
| `src/services/taskScoringService.ts` | Lizard, sonarjs, stryker |
| `src/repositories/taskRepository.ts`, `src/services/projectService.ts` | Database query / N+1 analysis |
| `src/performance/memory/boundedProcessor.ts` | Memory management |
| `src/performance/concurrency/mutex.ts`, `workQueue.ts` | Concurrency analysis |
| `src/security/*`, `src/middleware/authentication.ts` | Access control, eslint-plugin-security |
| `tests/**/*.test.ts` | vitest + @vitest/coverage-v8 |
| `.eslintrc.js`, `biome.json` | eslint, sonarjs, biome |
| `infrastructure/terraform/main.tf` | Checkov / tfsec / kics |
| `.github/workflows/ci.yml` | Build performance, change management |
| Git history | pydriller / `scripts/git_churn.py` |
| Whole tree | Gitleaks |

This repository does not hard-code Confidence Scores or write to the Testable database.

Until a genuine Testable run is inspected at the Confidence Engine URL, treat coverage as **designed**, not as a verified PASS.
