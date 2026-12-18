# System Architecture

## 1. Architecture decision
Use a **Modular Monolith** for the first production releases. One deployable API and one primary PostgreSQL cluster, with strict module boundaries and independently testable domain/application layers. Separate workers run asynchronous jobs. Extract services only when scaling, compliance, or team ownership justifies the operational cost.

## 2. Logical architecture
```text
Nuxt Web App
  ├── Platform Admin workspace
  ├── Tenant workspace
  ├── Employee self-service
  └── Customer/Supplier portals (later)
          │ HTTPS / REST
          ▼
Express API
  ├── Request context (tenant, user, locale, correlation ID)
  ├── Authentication & authorization
  ├── Validation / rate limits / idempotency
  ├── Application use cases
  ├── Domain modules
  ├── Integration adapters
  └── Outbox publisher
          │
          ├── PostgreSQL (system of record)
          ├── Redis (cache, locks, queues)
          ├── Object storage (documents)
          └── External providers (email, SMS, tax, payments)
Workers
  ├── notifications
  ├── imports/exports
  ├── scheduled jobs
  ├── report generation
  └── integration delivery
```

## 3. Core architectural rules
- UI never contains authoritative business rules.
- Controllers translate HTTP to application commands/queries; they do not implement domain logic.
- Modules own their tables and expose application interfaces.
- Cross-module operations call public application services or publish domain events.
- No module directly updates another module's tables.
- All database writes use explicit transactions where invariants span multiple records.
- External network calls must not be held inside long-running database transactions.
- Use an outbox table to publish events reliably after database commit.
- Consumers must be idempotent because queue delivery may be repeated.
- Use UTC timestamps in storage; preserve business timezone on tenant/company settings.
- Use decimal/numeric types for money and quantities where precision is required; never floating-point money.

## 4. Multi-tenancy
Initial strategy: shared database and shared schema, with `tenant_id` on every tenant-owned record. Global platform tables (plans, feature catalogue, platform operators) are explicitly separated.

Requirements:
- Tenant context comes from authenticated membership and verified host/subdomain, never from an untrusted body field alone.
- Every tenant query is scoped by tenant ID in application services.
- PostgreSQL Row-Level Security (RLS) is an additional defense-in-depth control.
- Set tenant context transaction-locally; never leak connection session context through a pool.
- Application database role must not own tenant tables or have `BYPASSRLS`.
- Composite unique constraints and foreign keys should include tenant ID where appropriate.
- Cross-tenant support access is privileged, time-limited, justified, and audited.
- Automated tests attempt cross-tenant reads, writes, updates, exports, and background jobs.

Enterprise isolation path:
- Shared schema for standard tiers.
- Dedicated schema/database/cluster as an optional enterprise deployment model only after operational tooling exists.

## 5. Module boundaries
Suggested bounded contexts:
- Identity & Access
- Tenant & Organization
- Subscription & Entitlements
- Core Platform (settings, sequences, files, comments, audit)
- Workflow & Approvals
- CRM
- Sales
- Procurement
- Inventory
- Finance
- HR & Payroll
- Projects
- Manufacturing
- Maintenance & Field Service
- Reporting
- Integrations

Each module contains domain model, application use cases, infrastructure adapters, API routes, and tests.

## 6. Request lifecycle
1. Resolve request ID and trusted tenant host.
2. Authenticate user.
3. Resolve active tenant membership.
4. Build immutable request context: tenant, user, roles, scopes, locale, timezone.
5. Validate input schema.
6. Authorize action and data scope.
7. Execute application use case.
8. Persist changes in transaction.
9. Write audit and outbox records in same transaction for critical actions.
10. Return normalized response.
11. Workers publish outbox events and process asynchronous side effects.

## 7. Transaction and event patterns
- Use DB transactions for posting invoices, receipts, stock movements, journal entries, and payment allocations.
- Use optimistic concurrency (`version` or `updated_at`) for editable documents.
- Use idempotency keys for payment, posting, import, and integration endpoints.
- Use transactional outbox for events such as `SalesInvoicePosted`, `GoodsReceiptPosted`, `PaymentReceived`.
- Event payloads carry event ID, tenant ID, aggregate ID, version, occurred-at timestamp, and schema version.
- Never use event delivery alone as the source of truth for balances; ledger records remain authoritative.

## 8. Integrations
Use adapter interfaces for:
- Email/SMS/WhatsApp.
- Payment gateways.
- Tax/e-invoicing authorities.
- Banking and statement imports.
- Attendance devices.
- Shipping providers.
- External commerce channels.

Provider credentials are tenant-scoped encrypted secrets. Webhooks are signature-verified, deduplicated, logged, and processed asynchronously.

## 9. Reporting
Start with read-optimized SQL views and indexed queries. Heavy exports and scheduled reports run in workers. Later introduce read replicas or a warehouse/OLAP store. Do not let dashboards issue unbounded queries against transactional tables.

## 10. Observability
- Structured JSON logs with request/correlation ID and tenant ID (avoid sensitive payloads).
- Metrics for latency, errors, queue depth, job retries, DB pool, and business workflow failures.
- Distributed tracing across API, database, and workers.
- Error tracking with PII scrubbing.
- Health endpoints: liveness and readiness.
- Alerts for failed posting jobs, outbox backlog, backup failures, and unusual authentication activity.

## 11. Technology baseline
- Nuxt + Vue 3 + TypeScript + Tailwind.
- Node.js + Express + TypeScript.
- PostgreSQL + Prisma.
- Redis + BullMQ.
- S3-compatible object storage.
- REST API documented using OpenAPI 3.2.x (verify tooling compatibility before adopting newest minor).
- Docker; CI/CD with automated migration and rollback plan.
