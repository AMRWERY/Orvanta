# Product Requirements Document (PRD)

## 1. Executive summary
Build a general-purpose ERP SaaS that lets each customer organization manage finance, people, sales, procurement, inventory, projects, and operational workflows in one integrated platform. Customers subscribe to plans, create a tenant, configure legal entities and branches, invite users, enable modules, and operate within isolated data boundaries.

## 2. Vision and positioning
**Vision:** one configurable operating system for business operations across MENA.
**Positioning:** modular ERP for growing organizations that need integrated workflows without adopting a collection of disconnected applications.

## 3. Goals
- Provide a secure multi-tenant SaaS foundation.
- Support multiple legal entities, branches, departments, warehouses, currencies, and languages.
- Deliver coherent end-to-end business processes.
- Support Arabic/English UI, RTL/LTR, and country-specific localization.
- Make modules configurable and permission-aware.
- Provide reliable financial and inventory records with auditability.
- Offer a path from small-business usage to larger organizations.

## 4. Non-goals for the first release
- Full banking core or payment processor.
- Universal tax/payroll compliance for every MENA country.
- Native mobile apps before responsive web workflows are validated.
- Microservices from day one.
- Arbitrary customer-written code/plugins.
- AI making or approving financial decisions autonomously.
- Every advanced industry module in the first release.

## 5. Target customers and personas
| Persona | Primary needs |
|---|---|
| Owner / General Manager | Company health, cash, profit, approvals, multi-branch visibility |
| Finance Manager | Chart of accounts, journals, AR/AP, cash, close, financial reports |
| Accountant | Invoices, receipts, payments, reconciliations, journals |
| HR Manager | Employee records, attendance, leave, payroll preparation |
| Sales Manager | Leads, quotations, orders, targets, customer balances |
| Sales Representative | Customer activity, quotations, orders, follow-ups |
| Procurement Officer | Requisitions, RFQs, purchase orders, supplier records |
| Warehouse Manager | Receipts, issues, transfers, counts, stock valuation |
| Operations / Project Manager | Projects, tasks, resources, cost and progress |
| Employee | Self-service, leave requests, payslips, tasks |
| Platform Operator | Tenant lifecycle, subscriptions, support, platform health |

## 6. Product principles
1. Tenant isolation is mandatory, not optional.
2. Business documents move through explicit states.
3. Posted financial and stock records are immutable; corrections use reversal/adjustment flows.
4. Permissions are enforced on the server and scoped to tenant, legal entity, branch, and record.
5. Localization is data/configuration driven, not hard-coded.
6. Modules communicate through application services and domain events, not direct cross-module table mutation.
7. All important actions are auditable.
8. UX favors task completion, clarity, and predictable workflows.

## 7. Functional scope

### 7.1 Platform core
- Tenant registration, onboarding, tenant status and lifecycle.
- Subscription plans, entitlements, usage limits, trials, billing integration boundary.
- User invitations, membership, authentication, sessions, MFA-ready design.
- Role-based permissions and data scopes.
- Company/legal entity, branch, department, location, fiscal year, currency, timezone.
- Module activation and feature entitlements.
- Number sequences and document templates.
- Notifications, files, comments, activity timeline, audit events.
- Approval workflows and configurable approval matrices.
- Global search and saved filters.
- Import/export jobs and background processing.
- Localization settings and country packs.

### 7.2 Business modules
- CRM and customer master data.
- Sales: quotations, orders, delivery, invoices, returns, receipts.
- Procurement: requisitions, RFQs, supplier quotations, purchase orders, receipts, supplier invoices, payments.
- Inventory: products, variants, units, warehouses, bins, transfers, reservations, adjustments, counts, valuation.
- Finance: chart of accounts, journals, posting, AR, AP, cash/bank, expenses, budgets, fixed assets, tax configuration, financial statements.
- HR: employee records, contracts, attendance, shifts, leave, payroll, recruitment, performance, employee self-service.
- Projects: projects, tasks, timesheets, budgets, billing.
- Manufacturing: BOM, work orders, material issue, production, scrap, quality inspection, costing.
- Maintenance and field service.
- Helpdesk, customer portal, supplier portal.
- Reporting and analytics.

## 8. Release scope
### MVP (first usable commercial foundation)
- Platform core, tenant isolation, users/roles, companies/branches.
- Customers, suppliers, products, units, warehouses.
- Sales quotations → orders → delivery → invoice → receipt.
- Purchase requisition → purchase order → receipt → supplier bill → payment.
- Basic accounting: chart of accounts, journals, AR/AP, cash/bank, trial balance, P&L, balance sheet.
- Inventory ledger and weighted-average valuation initially; FIFO can be added after accounting validation.
- Audit log, approvals, notifications, import/export, Arabic/English.
- Subscription entitlements and platform admin basics.

### Release 2
- HR employee records, attendance, leave, payroll framework.
- Expenses, budgets, fixed assets.
- POS, customer portal, supplier portal.
- Projects and timesheets.
- Country localization pack for the first selected country.

### Release 3
- Manufacturing, BOM, work orders, quality, maintenance, field service.
- Advanced reporting and dashboards.
- Additional country packs and integrations.
- Automation rules and advanced workflow builder.

### Later
- AI assistant, forecasting, anomaly detection, advanced BI, marketplace/integration ecosystem.

## 9. Non-functional requirements
- Security: tenant isolation, least privilege, secure sessions, secrets management, auditability.
- Availability: define target SLO after hosting and support model are selected; MVP must include health checks and recovery procedures.
- Performance: pagination by default; indexed tenant-scoped queries; performance budgets established from production-like load tests.
- Scalability: stateless API instances; horizontal worker scaling; database connection pooling.
- Reliability: transactional writes for critical operations; idempotent jobs and API commands.
- Maintainability: strict module boundaries, typed contracts, automated tests, migrations.
- Accessibility: keyboard navigation, semantic controls, contrast, accessible validation.
- Localization: Arabic/English, RTL/LTR, timezone-aware dates, locale-aware numbers and currencies.
- Data portability: tenant export and controlled deletion workflows.
- Observability: structured logs, metrics, traces, alerting.

## 10. Key user journeys and acceptance criteria
### Tenant onboarding
- Owner registers, verifies contact, creates organization, selects country/currency/timezone, creates first legal entity and branch, invites team.
- Tenant data is not accessible to another tenant.
- Subscription entitlement controls module activation and limits.

### Quote-to-cash
- Sales user creates quotation, submits for approval if policy requires, converts accepted quotation to sales order.
- Inventory availability is checked/reserved.
- Delivery is recorded.
- Invoice posting creates balanced journal entries and AR balance.
- Receipt allocation reduces outstanding AR.
- Repeated requests cannot create duplicate invoices or receipts when idempotency key is reused.

### Procure-to-pay
- User creates purchase requisition; approval rules run.
- Procurement requests/compares quotations and creates PO.
- Goods receipt increases stock only after accepted receipt posting.
- Supplier bill creates AP and accounting entries.
- Payment allocation reduces outstanding AP.

### Inventory transfer
- Transfer has source, destination, lines, quantities, status and approvals.
- Posting creates linked issue/receipt ledger movements atomically.
- A transfer cannot make available stock negative unless the tenant policy explicitly allows it.

### Financial close
- Finance user closes a period after unresolved drafts and required reconciliations are checked.
- Posted journals in a closed period cannot be edited; authorized reopening is audited.
- Trial balance debits equal credits.

## 11. Success metrics
- Tenant activation: tenant completes setup and posts first business transaction.
- Time-to-first-value: time from signup to first successful sales or purchase workflow.
- Workflow completion rate and approval cycle time.
- Monthly active tenants and active users per tenant.
- Invoice/payment processing failure rate.
- Support tickets per active tenant.
- Data import success rate.
- Tenant retention and module adoption.
Targets should be set after baseline measurement, not invented in advance.

## 12. Risks and mitigations
| Risk | Mitigation |
|---|---|
| Scope explosion | Release gates, MVP exclusions, module flags |
| Cross-tenant data leakage | Tenant context, RLS, integration tests, least privilege |
| Country compliance complexity | Versioned country packs and local expert review |
| Accounting errors | Double-entry invariants, reconciliation, independent accounting review |
| Slow queries at scale | Tenant-aware indexes, query budgets, load tests |
| Inconsistent module integration | Domain events, contracts, end-to-end workflow tests |
| Customization complexity | Start with configuration and custom fields; avoid arbitrary code |

## 13. Open decisions before implementation
- First launch country (Egypt, Saudi Arabia, UAE, or another MENA market).
- First target vertical for pilot customers.
- Billing provider and payment methods.
- Hosting region and data residency commitments.
- Accounting policy and inventory valuation policy for the first country.
- Payroll and e-invoicing integration scope.
- Subscription plan limits and pricing.
