# Testing Strategy

## 1. Test pyramid
- Unit tests: domain calculations, policies, state transitions, validators.
- Integration tests: repositories, transactions, RLS, outbox, queues.
- Contract tests: API schema and consumer/provider compatibility.
- End-to-end tests: critical user journeys in browser.
- Load tests: list/search, posting, imports, dashboards, concurrent stock updates.
- Security tests: tenant isolation, IDOR/BOLA, auth, file access, rate limits.

## 2. Critical invariant tests
- Journal debits equal credits.
- Posted journal cannot be edited/deleted.
- AR/AP subledger reconciles to control account.
- Stock balance equals ledger projection.
- Concurrent reservations never oversell beyond configured policy.
- Transfer source and destination movements are atomic.
- Payment allocation cannot exceed available amount.
- Number sequence is unique under concurrent requests.
- Closed fiscal period rejects posting.
- RLS denies access when tenant context missing.
- Tenant A cannot access Tenant B through IDs, exports, files, search, or jobs.

## 3. End-to-end scenarios
1. Tenant onboarding and invite.
2. Configure legal entity, branch, roles, and fiscal year.
3. Create customer, quote, order, delivery, invoice, receipt.
4. Create requisition, approve, PO, goods receipt, supplier bill, payment.
5. Transfer stock between warehouses.
6. Reconcile bank statement.
7. Close accounting period.
8. Submit and approve leave request.
9. Run payroll in a test country configuration.
10. Import products and export a report.

## 4. Quality gates
- TypeScript strict mode.
- Lint and formatting.
- Unit/integration tests pass.
- Migration checks on a production-like database.
- No critical/high dependency or security findings.
- E2E smoke tests pass.
- Accessibility checks for core workflows.
- Performance budgets met under agreed test profile.

## 5. Test data
Use synthetic tenants and users. Never copy production PII into development or test environments. Factories must generate tenant-consistent relationships.
