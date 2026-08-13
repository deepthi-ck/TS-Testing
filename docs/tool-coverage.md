# Tool coverage

Primary tool names are taken from the **TypeScript Primary** column of `Testable_Strategy_Metrics_Mapping_v0.2.xlsx`. Versions come from `Testable_Language_Version_Matrix_Verbatim_Fixed.xlsx`. Tool names are not invented.

| Primary tool (Excel) | Matrix Node versions | How this repo exercises it | Command / config |
|---|---|---|---|
| Lizard | 12, 14, 16, 18, 20 | `backlogRisk` linear scoring | Testable lizard on `src/` |
| sonarjs | 12–20 | Cognitive complexity gate 15 | `npm run lint` |
| jscpd | 18–22, 26 | Distinct controllers/services | Testable jscpd on `src/` |
| biome | 14, 16, 20, 22, 26 | `biome.json` | Testable biome |
| eslint-plugin-security | 18–22, 26 | hashed passwords, sanitizer | `.eslintrc.js` |
| vitest + @vitest/coverage-v8 | 20, 22, 24, 26 | unit/integration/security/functional/performance | `npm test` |
| ts-morph | AST | typed services/repositories | Testable ts-morph |
| stryker-mutator/core | 20–26 | scoring assertions | optional `npx stryker` |
| pydriller | process | `scripts/git_churn.py` | `python scripts/git_churn.py` |
| knip | 20–26 | used exports only | Testable knip |
| dependency-cruiser | 26 | layered imports | Testable dependency-cruiser |
| eslint + eslint-plugin-sonarjs | 20, 22, 24 | `.eslintrc.js` | `npm run lint` |
| @opentelemetry/sdk-node | 12–20 | `safeLogger` events (no extra exporter package) | Testable OTel if configured |
| fast-check | 12, 14, 18, 21, 26 | deterministic SLA bands | optional |
| cyclonedx/cdxgen, ORT, OSV-Scanner, Grype, ncu | as matrix | `package-lock.json` | Testable SCA |
| Dependabot | 12–20 | `.github/dependabot.yml` | GitHub Dependabot |
| GitHub API + npm downloads | 22–26 | published package names in lockfile | Testable |

SCA tools are executed by Testable against the lockfile; they are not added as application dependencies.

## Confidence Engine tools (not White Box L5 replacements)

| Tool | Category | Evidence |
|---|---|---|
| Lizard | Algorithmic Complexity | CC ≤ 15 in `taskScoringService.ts` |
| Query / N+1 rules | Database Query Analysis | `listByProjectIds` then in-memory loop |
| Allocation / stream rules | Memory Management | `boundedProcessor.streamRows` |
| Lock / shared-state | Concurrency Analysis | `Mutex` + `WorkQueue` |
| npm graph | Bundle Size / Dependency Graph | no unused runtime imports |
| GitHub Actions | Build Performance | `.github/workflows/ci.yml` |
| Checkov / tfsec / kics | IaC | `infrastructure/terraform/main.tf` |
| Gitleaks | Secrets | empty `.env.example` |
