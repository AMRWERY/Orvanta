# Security and Tenant Isolation

## 1. Security objectives
Confidentiality, integrity, availability, tenant separation, least privilege, traceability, and secure recovery.

## 2. Authentication
- Use a vetted identity implementation; never invent cryptography.
- Hash passwords with Argon2id or an approved modern password-hashing configuration.
- Use short-lived access tokens and rotating refresh tokens, stored hashed server-side.
- Revoke refresh-token families on reuse detection.
- Support MFA, especially for tenant administrators and platform operators.
- Verify email/phone before enabling sensitive actions.
- Rate-limit login, password reset, invitation, and MFA endpoints.
- Use secure, HttpOnly, SameSite cookies where browser architecture allows; protect state-changing cookie-authenticated requests against CSRF.
- Require re-authentication for high-risk actions.

## 3. Authorization
- RBAC for roles and permissions.
- Data scopes for self/team/department/branch/legal entity/tenant.
- Deny by default.
- Enforce authorization in application use cases, not only UI.
- Separate platform operator privileges from tenant roles.
- Support time-limited delegated access with reason and audit event.
- Check object ownership and tenant membership on every object reference (prevent IDOR/BOLA).

## 4. Tenant isolation
- Resolve tenant from verified domain and authenticated membership.
- Never trust client-provided tenant ID as the only control.
- Apply tenant scope in repository methods.
- Use PostgreSQL RLS as defense in depth.
- Use composite tenant-aware foreign keys and uniqueness.
- Set RLS context transaction-locally; test pooled connections.
- Ensure worker jobs carry and verify tenant ID.
- Tenant-scoped object storage keys and signed URLs.
- Automated negative tests for every tenant-owned module.

## 5. Data protection
- TLS in transit.
- Encryption at rest through managed infrastructure.
- Encrypt provider credentials and sensitive identifiers at application level when appropriate.
- Keep secrets in a secrets manager, not source control or database plaintext.
- Minimize PII in logs, analytics, and event payloads.
- Define retention, export, correction, and deletion policies per jurisdiction.
- Separate backups and restrict restore access.

## 6. Audit and financial integrity
- Append-only audit events for privileged and business-critical changes.
- Record actor, tenant, entity, action, timestamp, request ID, and relevant before/after values with PII minimization.
- Posted journals, stock movements, and payment allocations cannot be edited or deleted through normal workflows.
- Corrections use reversals, credit/debit notes, or stock adjustments.
- Audit log access is separately permissioned.

## 7. Application security
- Validate all input at API boundary.
- Parameterized database access; no unsafe raw SQL from user input.
- Output encoding and CSP to reduce XSS risk.
- CSRF protections where cookie auth is used.
- CORS allowlist.
- Rate limiting and request size limits.
- Secure file upload: allowlist types, inspect content, scan malware, randomize storage keys, prevent public bucket access.
- SSRF protections for URL imports and webhooks.
- Verify webhook signatures and replay protection.
- Dependency scanning, secret scanning, SAST, and container scanning in CI.

## 8. Platform operations
- Separate production and non-production accounts.
- Least-privilege DB and cloud identities.
- MFA for infrastructure access.
- Centralized secrets and rotation.
- Immutable backup copies where available.
- Incident response plan and breach notification workflow.
- Periodic access reviews and penetration tests.

## 9. Security test cases
- Tenant A cannot read/write Tenant B records by changing IDs, filters, exports, or host headers.
- Revoked membership loses access immediately or within a documented token revocation window.
- User cannot approve own request where segregation-of-duties policy forbids it.
- Background job cannot process a record under a different tenant context.
- File URL cannot expose another tenant's file.
- RLS fails closed when tenant context is absent.
