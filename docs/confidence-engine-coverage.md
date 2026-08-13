# Confidence Engine coverage

The screenshot is a **UI/category reference only**. Numeric scores are not copied. This repository is designed so Testable can display the categories below after a genuine run. PASS/FAIL is decided only at https://staging-frontend.testable.cloud/confidence-engine.

## Performance → Static Analysis

| Category | Subcategory | Tool | TypeScript source | Module / function | Test |
|---|---|---|---|---|---|
| Performance | Algorithmic Complexity | Lizard / sonarjs | `src/services/taskScoringService.ts` | `backlogRisk`, `slaBand` | `tests/unit/taskScoring.test.ts` |
| Performance | Database Query Analysis | N+1 / query rules | `src/repositories/taskRepository.ts`, `src/services/projectService.ts` | `listByProjectIds`, `riskForOwner` | `tests/integration/projectPersistence.test.ts` |
| Performance | Memory Management | allocation / stream rules | `src/performance/memory/boundedProcessor.ts` | `streamRows`, `boundedMap` | `tests/unit/accessAndMemory.test.ts` |
| Performance | Concurrency Analysis | lock / shared-state | `src/performance/concurrency/mutex.ts`, `workQueue.ts` | `Mutex.acquire`, `WorkQueue.submit` | `tests/performance/concurrencyMemory.test.ts` |

## Dependency Analysis

| Subcategory | Tool | Evidence |
|---|---|---|
| Bundle Size Analysis | lockfile / knip | No unused runtime imports; tiny `frontend/` that is actually used |
| Build Performance | GitHub Actions | `.github/workflows/ci.yml` (`npm ci`, `npm test`, `npm run build`, `npm run lint`) |
| Dependency Graph Analysis | dependency-cruiser | `app` → controllers → services → repositories → models; no circular packages |

## Security

| Subcategory | Tool | TypeScript / configuration | Module / function | Test |
|---|---|---|---|---|
| CIS Benchmark | Checkov / tfsec / kics | `infrastructure/terraform/main.tf` | KMS rotation, VPC flow logs, backups, IAM DB auth | IaC scan in Testable |
| Open Firewall Rules | Checkov / tfsec / kics | `aws_security_group_rule.alb_ingress_https` | `0.0.0.0/0` only on TCP 443 | IaC scan in Testable |
| Public Storage Access | Checkov / tfsec / kics | S3 public access block | all four `block_public_*` true | IaC scan in Testable |
| Unencrypted Storage | Checkov / tfsec / kics | S3 SSE-KMS, RDS/EBS encrypted | `storage_encrypted`, `encrypted = true` | IaC scan in Testable |
| Access Control | eslint-plugin-security / app RBAC | `authentication.ts`, `accessGuard.ts`, `userController.ts` | HTTP Basic, ADMIN/MANAGER/MEMBER | `tests/security/accessControl.test.ts` |
| Change Management Testing | CI / CODEOWNERS | `.github/workflows/ci.yml`, `CODEOWNERS`, PR template, Dependabot | pull-request checks + `tsc` | CI workflow |
| Secret & Credential Scanning | Gitleaks | `.env.example`, `.gitleaks.toml` | empty demo password env | scanner on whole repo |
