# Security coverage

No real API keys, passwords, tokens, or cloud credentials are committed.

## IaC Security

### CIS Benchmark
- Tool: Checkov / tfsec / kics
- Configuration: `infrastructure/terraform/main.tf`
- Evidence: KMS key rotation, VPC flow logs, encrypted CloudWatch log group, RDS backups, IAM database authentication, deletion protection

### Open Firewall Rules
- `aws_security_group_rule.alb_ingress_https` allows `0.0.0.0/0` only on TCP 443
- App and database groups are security-group to security-group (no public 22/3389/5432)

### Public Storage Access
- `aws_s3_bucket_public_access_block` sets all four `block_public_*` flags to true

### Unencrypted Storage
- S3 SSE-KMS, RDS `storage_encrypted = true`, EBS `encrypted = true`

## SOC 2 Compliance

### Access Control
- Tool: eslint-plugin-security plus application RBAC
- Source: `src/middleware/authentication.ts`, `src/security/accessGuard.ts`, `src/controllers/userController.ts`
- Tests: `tests/security/accessControl.test.ts`
- Passwords stored as SHA-256 hashes compared with `crypto.timingSafeEqual`
- Roles: ADMIN, MANAGER, MEMBER; `/api/admin/notifications` is ADMIN-only

### Change Management Testing
- `.github/CODEOWNERS`
- `.github/pull_request_template.md`
- `.github/dependabot.yml`
- `.github/workflows/ci.yml` (`npm ci`, `npm test`, `npm run build`, `npm run lint`)

## Secret & Credential Scanning
- Tool: Gitleaks (and equivalent Testable secret scanners)
- `.env.example` has empty `TS_TESTING_DEMO_PASSWORD=`
- `.gitignore` ignores `.env`
- Demo password is read only from the environment in `src/config/index.ts`
