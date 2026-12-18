# Implementation Roadmap

## Planning assumptions
This is a staged product roadmap, not a guaranteed calendar estimate. Actual duration depends on team size, first launch country, accounting decisions, integrations, and pilot feedback. Do not promise enterprise-wide readiness before security, accounting, and localization gates pass.

## Phase 0 — Discovery and product decisions
**Deliverables**
- Select first country and pilot industry.
- Interview owners, finance, sales, procurement, warehouse, and HR users.
- Validate MVP workflows and document templates.
- Confirm chart of accounts approach, fiscal calendar, currencies, inventory valuation.
- Define first subscription plans and entitlements.
- Confirm hosting region and data residency requirements.
- Create wireframes and API/domain glossary.

**Exit criteria**
- Signed-off MVP scope.
- Country compliance checklist with accountable reviewer.
- End-to-end process maps and acceptance criteria.
- Prioritized backlog.

## Phase 1 — Engineering foundation
**Build**
- Monorepo, linting, formatting, type checks, CI.
- Nuxt app shell and Express API.
- PostgreSQL, Prisma migrations, Redis, worker.
- Configuration/secrets, Docker Compose for local development.
- Structured logging, error handling, health endpoints.
- Authentication, tenant context, membership.
- RLS prototype and tenant isolation tests.

**Exit criteria**
- New tenant can be created.
- User can sign in and switch tenant membership.
- Cross-tenant tests prove isolation for API and background jobs.
- CI blocks failing type checks and tests.

## Phase 2 — Core platform
**Build**
- Legal entities, branches, departments, fiscal years/periods.
- Roles, permissions, data scopes.
- Module entitlements and tenant settings.
- Document numbering.
- Audit events, notifications, files.
- Approval inbox and basic configurable approval steps.
- Import/export jobs.

**Exit criteria**
- Tenant admin can configure organization and invite users.
- User sees only permitted modules and records.
- Every critical mutation is auditable.
- Tenant export can be generated and verified.

## Phase 3 — Master data and inventory
**Build**
- Customers, suppliers, products, categories, units.
- Warehouses and bins.
- Stock receipt, issue, transfer, adjustment, count.
- Reservations and availability.
- Stock ledger and balance projection.
- Initial costing policy.

**Exit criteria**
- Stock balance can be reconciled to movement ledger.
- No unapproved negative stock.
- Transfers create linked movements atomically.
- Product and warehouse permissions are tested.

## Phase 4 — Sales and procurement workflows
**Build**
- Quote-to-order-to-delivery-to-invoice-to-receipt.
- Requisition-to-RFQ-to-PO-to-receipt-to-bill-to-payment.
- Returns and credit/debit adjustments.
- Approval rules and document numbering.
- Integration with inventory and finance.

**Exit criteria**
- End-to-end scenarios pass in automated tests.
- Duplicate commands are idempotent.
- Documents cannot skip invalid state transitions.
- Operational reports reconcile with source records.

## Phase 5 — Accounting foundation
**Build**
- Chart of accounts.
- Journal engine and posting rules.
- AR/AP subledgers and reconciliation.
- Cash/bank accounts and receipts/payments.
- Trial balance, P&L, balance sheet.
- Period close controls and reversal workflows.

**Exit criteria**
- Every posted journal balances.
- Subledger totals reconcile to control accounts.
- Closed periods reject normal posting.
- Independent accounting review signs off test cases.

## Phase 6 — Localization and pilot readiness
**Build**
- First country pack: tax configuration, invoice fields, numbering, date/locale rules, e-invoicing adapter if required.
- Arabic/English and RTL/LTR review.
- Import templates and data migration tools.
- Security review, penetration test, load test.
- Backup restore drill and support runbooks.

**Exit criteria**
- Local tax/accounting specialist approves configured workflows.
- Pilot tenant completes real business workflows.
- Critical security findings closed.
- Recovery objectives and support process documented.

## Phase 7 — HR, payroll, projects, portals
Deliver HR core, attendance, leave, payroll framework, expenses, budgets, assets, projects, timesheets, portals, POS according to validated demand. Payroll must remain country-configurable and must not be marketed as compliant until independently validated.

## Phase 8 — Manufacturing and advanced operations
Deliver BOM, production planning, work orders, quality, maintenance, field service, advanced costing, and capacity planning.

## Phase 9 — Scale and intelligence
Add analytics read models, automation, integration marketplace, AI assistant, forecasting, and optional dedicated tenant infrastructure.

## Workstream checklist
- Product: interviews, process maps, acceptance criteria, pilot feedback.
- Design: design tokens, component library, RTL, accessibility, responsive layouts.
- Frontend: navigation, permission-aware routes, feature workspaces, forms/tables.
- Backend: domain use cases, transaction boundaries, events, APIs.
- Data: schema, migrations, tenant indexes, retention, reporting views.
- Security: threat model, RLS, access reviews, secrets, incident response.
- QA: unit, integration, contract, E2E, load, accessibility.
- DevOps: CI/CD, environments, migrations, backup, monitoring, rollback.

## Release gates
1. No release with unresolved critical/high security findings.
2. No finance release without balanced journal and reconciliation tests.
3. No inventory release without ledger-to-balance reconciliation.
4. No country launch without local legal/tax/accounting review.
5. No tenant onboarding release without tenant isolation tests.
6. No schema migration without backup/restore and rollback strategy.
