# Deployment and Operations

## 1. Environments
- Local: Docker Compose, seeded synthetic data.
- Development: shared non-production infrastructure.
- Staging: production-like configuration and sanitized test data.
- Production: isolated accounts, secrets, network, database, storage, and monitoring.

## 2. Containers
Deploy separately:
- Nuxt web app.
- Express API.
- Worker process.
- PostgreSQL managed database.
- Redis managed service.
- Object storage.
- Reverse proxy / load balancer.

## 3. CI/CD pipeline
1. Install with locked package manager versions.
2. Lint, typecheck, unit tests.
3. Build apps and scan dependencies/secrets.
4. Build and scan container images.
5. Deploy to staging.
6. Run migration validation and smoke/E2E tests.
7. Require approval for production.
8. Apply backward-compatible migrations.
9. Deploy API/web/workers.
10. Verify health, queue lag, error rate, and critical workflow metrics.

## 4. Database migrations
- Prefer expand-and-contract migrations.
- Never combine destructive schema changes with code that still needs old columns.
- Back up before risky migrations.
- Test migration on production-sized copy where feasible.
- Document rollback or forward-fix plan.
- Keep migrations in source control.

## 5. Backup and recovery
- Automated encrypted backups and point-in-time recovery where supported.
- Separate backup credentials and access.
- Periodic restore drills.
- Define RPO/RTO with the business before launch.
- Test tenant-level export/restore procedure.
- Back up object storage metadata and files consistently.

## 6. Observability
- Centralized structured logs.
- Metrics: HTTP latency/error, DB pool, query latency, worker queue depth, retries, outbox backlog, storage errors.
- Traces with correlation IDs.
- Alert on backup failure, repeated posting failure, queue backlog, tenant isolation anomaly, and elevated auth failures.
- Dashboards for platform health and business workflow health.

## 7. Scaling
- Keep API stateless.
- Scale API and workers independently.
- Use DB connection pooling and query limits.
- Add read replicas only for suitable read workloads.
- Move analytics to read models/warehouse when OLTP contention appears.
- Consider dedicated tenant database only for justified enterprise needs.

## 8. Operational runbooks
Create runbooks for:
- Database restore.
- Failed migration.
- Queue backlog.
- Payment/tax provider outage.
- Tenant suspension/reactivation.
- Security incident.
- Data export/deletion request.
- Failed financial posting.
