# API Standards

## 1. Base conventions
- Base path: `/api/v1`.
- JSON request/response bodies.
- OpenAPI contract is the source of truth for public API documentation.
- Use plural resource names and nouns.
- Use ISO 8601 timestamps with timezone offsets in API payloads.
- Use ISO 4217 currency codes and ISO country codes.
- IDs are opaque UUIDs.
- Tenant context is resolved server-side; clients may send an active tenant selector only when validated against membership.

## 2. Example endpoints
```text
POST   /api/v1/auth/login
POST   /api/v1/auth/refresh
POST   /api/v1/auth/logout
GET    /api/v1/me
GET    /api/v1/tenants
POST   /api/v1/tenants
GET    /api/v1/companies
POST   /api/v1/customers
GET    /api/v1/customers
GET    /api/v1/customers/{customerId}
POST   /api/v1/sales/quotations
POST   /api/v1/sales/quotations/{id}/submit
POST   /api/v1/sales/quotations/{id}/convert
POST   /api/v1/sales/invoices/{id}/post
POST   /api/v1/inventory/transfers/{id}/post
GET    /api/v1/finance/trial-balance
```

## 3. Pagination and filtering
- Default page size 25; maximum configurable cap (for example 100).
- Use cursor pagination for high-volume ledgers and activity feeds.
- Stable sorting must include a unique tie-breaker.
- Whitelist sortable/filterable fields.
- Example: `?limit=25&cursor=...&sort=-createdAt&status=posted`.
- Return `data`, `meta`, and `links` consistently.

## 4. Response shape
```json
{
  "data": { "id": "uuid", "status": "draft" },
  "meta": { "requestId": "req_..." }
}
```

List:
```json
{
  "data": [],
  "meta": { "limit": 25, "nextCursor": null, "hasMore": false }
}
```

## 5. Error shape
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request is invalid.",
    "details": [{ "field": "email", "code": "INVALID_FORMAT" }]
  },
  "meta": { "requestId": "req_..." }
}
```
Do not expose stack traces, SQL, secrets, or cross-tenant record existence.

## 6. Status codes
- 200 successful read/update/action.
- 201 created.
- 202 accepted for asynchronous processing.
- 204 successful no-content delete/command where appropriate.
- 400 malformed request.
- 401 unauthenticated.
- 403 forbidden.
- 404 not found or deliberately concealed inaccessible object.
- 409 state conflict or idempotency conflict.
- 422 semantically invalid business command.
- 429 rate limited.
- 500 unexpected server error.

## 7. Commands and document lifecycle
Use explicit action endpoints for business transitions, not arbitrary status patching:
- `/submit`, `/approve`, `/reject`, `/post`, `/cancel`, `/reverse`, `/close`.
Validate state transitions in domain logic.

## 8. Idempotency and concurrency
- Require `Idempotency-Key` for payment, posting, and external integration commands.
- Store key, tenant, request hash, and result.
- Same key + same payload returns the original result.
- Same key + different payload returns conflict.
- Use `If-Match` or version field for optimistic concurrency on editable records.

## 9. Webhooks
- Verify signature, timestamp, and replay window.
- Persist inbound event ID before processing.
- Return quickly and process asynchronously.
- Outbound webhooks use retries, exponential backoff, signing, and delivery logs.

## 10. API governance
- Version breaking changes.
- Deprecate with a documented sunset period.
- Generate client types from OpenAPI where practical.
- Contract tests ensure implementation matches published schema.
