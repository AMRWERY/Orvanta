# Project Structure

## 1. Repository strategy
Use a TypeScript monorepo with `apps/` for deployable applications and `packages/` for shared code. Keep backend domain modules inside the API app initially; do not create a package for every small helper.

```text
erp-platform/
├── apps/
│   ├── web/                         # Nuxt tenant workspace + platform admin
│   ├── api/                         # Express REST API
│   └── worker/                      # BullMQ workers and schedulers
├── packages/
│   ├── contracts/                  # Shared DTOs, enums, API schemas
│   ├── ui/                          # Shared Vue components
│   ├── config/                      # ESLint, TS, Tailwind, tooling configs
│   ├── localization/                # Locale dictionaries and formatters
│   └── test-utils/                  # Factories, fixtures, test helpers
├── docs/
├── infra/
│   ├── docker/
│   ├── compose/
│   ├── reverse-proxy/
│   └── monitoring/
├── scripts/
├── .github/workflows/
├── pnpm-workspace.yaml
├── package.json
└── README.md
```

## 2. Nuxt application
```text
apps/web/
├── app/
│   ├── app.vue
│   ├── pages/
│   │   ├── auth/
│   │   ├── platform/
│   │   └── [tenant]/
│   │       ├── dashboard/
│   │       ├── core/
│   │       ├── crm/
│   │       ├── sales/
│   │       ├── procurement/
│   │       ├── inventory/
│   │       ├── finance/
│   │       ├── hr/
│   │       └── settings/
│   ├── layouts/
│   ├── components/
│   │   ├── ui/
│   │   ├── data-table/
│   │   ├── forms/
│   │   ├── navigation/
│   │   └── feedback/
│   ├── composables/
│   ├── middleware/
│   ├── plugins/
│   └── stores/
├── modules/                         # Nuxt modules, if needed
├── i18n/
│   ├── en/
│   └── ar/
├── public/
├── tests/
├── nuxt.config.ts
└── package.json
```

### Frontend rules
- Feature folders own their pages, components, composables, and API clients where practical.
- Do not put business calculations in Vue components.
- Use server-side authorization responses to construct navigation; hiding a button is not authorization.
- All forms have schema validation, loading, error, empty, and success states.
- Tables support server pagination, sorting, filters, and column preferences.
- Locale controls text direction, date, number, and currency formatting.
- Support dark/light themes; persist preference per user or browser profile.
- Avoid a single giant global store. Use feature stores for shared client state only.

## 3. Express API application
```text
apps/api/
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── config/
│   ├── bootstrap/
│   ├── shared/
│   │   ├── database/
│   │   ├── auth/
│   │   ├── authorization/
│   │   ├── tenant-context/
│   │   ├── http/
│   │   ├── errors/
│   │   ├── logging/
│   │   ├── events/
│   │   └── validation/
│   ├── modules/
│   │   ├── identity/
│   │   ├── tenants/
│   │   ├── organization/
│   │   ├── subscriptions/
│   │   ├── workflows/
│   │   ├── files/
│   │   ├── notifications/
│   │   ├── audit/
│   │   ├── crm/
│   │   ├── sales/
│   │   ├── procurement/
│   │   ├── inventory/
│   │   ├── finance/
│   │   ├── hr/
│   │   ├── projects/
│   │   ├── manufacturing/
│   │   └── reporting/
│   └── routes/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed/
├── openapi/
├── tests/
└── package.json
```

### Standard module layout
```text
modules/sales/
├── domain/
│   ├── entities/
│   ├── value-objects/
│   ├── policies/
│   └── events/
├── application/
│   ├── commands/
│   ├── queries/
│   ├── services/
│   └── ports/
├── infrastructure/
│   ├── repositories/
│   └── adapters/
├── presentation/
│   ├── http/
│   └── validators/
└── tests/
```

## 4. Worker application
```text
apps/worker/src/
├── queues/
├── processors/
│   ├── notifications/
│   ├── imports/
│   ├── exports/
│   ├── reports/
│   ├── integrations/
│   └── outbox/
├── schedulers/
├── shared/
└── main.ts
```

## 5. Naming and dependency rules
- Use `camelCase` for variables/functions, `PascalCase` for classes/types, `kebab-case` for folders.
- Domain layer must not import Express, Prisma, Redis, or Nuxt.
- Application layer depends on domain and declared ports.
- Infrastructure implements ports.
- Presentation depends on application use cases.
- Cross-module access goes through exported application interfaces or domain events.
- Keep API DTOs separate from database models.
