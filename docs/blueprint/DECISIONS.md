# Architecture Decisions and Assumptions

## Approved decisions
| ID | Decision | Reason |
|---|---|---|
| ADR-001 | General-purpose ERP | Broad reusable platform with optional industry capabilities |
| ADR-002 | SaaS business model | Centralized updates, subscriptions, tenant administration |
| ADR-003 | MENA target market | Requires localization packs, Arabic/English, regional integrations |
| ADR-004 | All company sizes | Tiered entitlements and scalable architecture |
| ADR-005 | New independent product | No inherited application scope or data model |
| ADR-006 | Nuxt/Vue/TypeScript frontend | Product team's established frontend stack |
| ADR-007 | Node/Express/TypeScript backend | Shared language and explicit API boundary |
| ADR-008 | PostgreSQL | Relational integrity and transactional workflows |
| ADR-009 | Modular monolith first | Lower operational complexity with clear domain boundaries |
| ADR-010 | Shared-schema tenancy initially | Efficient SaaS operations; RLS and tenant-aware constraints required |

## Proposed, not yet finalized
- Prisma as ORM and migration tool; validate current release/tooling compatibility before locking versions.
- Redis + BullMQ for background processing.
- S3-compatible object storage.
- REST API with OpenAPI contract.
- Weighted-average inventory costing for initial MVP, subject to accounting review.
- First country launch is not selected.
- First vertical/pilot segment is not selected.
- Hosting region and data residency are not selected.
- Pricing tiers and billing provider are not selected.

## Assumptions requiring validation
1. A shared database with tenant_id and RLS is acceptable for initial customer tiers.
2. Most tenants can share a common core chart-of-accounts template that remains customizable.
3. Arabic and English are initial supported UI languages.
4. Country compliance is delivered through versioned localization packs.
5. The first MVP prioritizes trading/distribution workflows before manufacturing depth.
6. Payroll and e-invoicing are not marketed as compliant until local validation and certification/integration requirements are met.

## Change process
Any change affecting tenant isolation, ledger invariants, module boundaries, API compatibility, or country compliance requires a short ADR describing context, options, decision, consequences, and migration plan.
