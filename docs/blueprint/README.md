# ERP SaaS Platform — Blueprint

**Status:** Approved baseline · **Version:** 0.1.0 · **Date:** 2026-12-18

## Product definition
A general-purpose, multi-tenant ERP SaaS for organizations across MENA, from small businesses to enterprise customers, and across commerce, services, distribution, and manufacturing. The product is a new independent project.

## Approved decisions
- Business model: SaaS.
- Product: General ERP with optional industry capabilities.
- Market: MENA, with country-specific localization packs.
- Company size: small, medium, and enterprise.
- Frontend: Nuxt, Vue 3, TypeScript, Tailwind CSS.
- Backend: Node.js, Express.js, TypeScript.
- Database: PostgreSQL; Prisma as the primary data access layer.
- Cache/jobs: Redis + BullMQ.
- API: REST, documented with OpenAPI.
- Architecture: modular monolith first; extract services only when justified by measured scale or team boundaries.
- Deployment: Docker-based environments.

## Documentation map
| File | Purpose |
|---|---|
| `PRD.md` | Product vision, personas, scope, requirements, acceptance criteria |
| `SYSTEM_ARCHITECTURE.md` | Runtime architecture, boundaries, tenancy, data flow |
| `DATABASE_SCHEMA.md` | Entity catalogue, relationships, invariants, SQL patterns |
| `PROJECT_STRUCTURE.md` | Monorepo and module folder structure |
| `MODULE_BREAKDOWN.md` | Module capabilities, pages, dependencies, release groups |
| `IMPLEMENTATION_ROADMAP.md` | Delivery phases, milestones, exit criteria |
| `SECURITY.md` | Threat model, access control, tenant isolation, controls |
| `API_STANDARDS.md` | API conventions, versioning, errors, idempotency |
| `BUSINESS_RULES.md` | Cross-module operational and financial invariants |
| `DESIGN_SYSTEM.md` | UI principles, themes, localization, components |
| `TESTING_STRATEGY.md` | Test layers, critical scenarios, quality gates |
| `DEPLOYMENT.md` | Environments, infrastructure, observability, backup |
| `DECISIONS.md` | Architecture decisions and assumptions |

## How to use
1. Treat this blueprint as the product baseline, not as a substitute for country-specific legal/accounting review.
2. Convert each requirement into epics, stories, acceptance criteria, and tests.
3. Build the Core Platform before business modules.
4. Deliver one end-to-end workflow at a time (for example purchase-to-pay), not disconnected CRUD screens.
5. Keep country rules configurable and versioned.

## Important boundary
This blueprint does not claim that one tax, payroll, invoicing, privacy, or accounting configuration is valid throughout MENA. Each country requires a localization pack validated by qualified local specialists and official authorities.
