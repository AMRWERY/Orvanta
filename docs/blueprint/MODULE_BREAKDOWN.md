# Module Breakdown

Legend: **MVP** = initial commercial foundation; **R2** = second release; **R3** = advanced release; **Later** = optional expansion.

| Module | Main capabilities | Main pages | Dependencies | Release |
|---|---|---|---|---|
| Platform Admin | Tenant lifecycle, plans, platform operators, support access | Tenants, Plans, Platform Health | Identity | MVP |
| Tenant & Organization | Company, legal entities, branches, departments, fiscal years | Company, Branches, Departments | Core | MVP |
| Identity & Access | Users, memberships, roles, permissions, data scopes | Users, Roles, Permission Matrix | Core | MVP |
| Subscription & Entitlements | Plans, trials, limits, module entitlements | Plans, Subscription, Usage | Platform | MVP |
| Core Settings | Locale, currency, numbering, files, custom fields | Settings, Numbering, Files | Core | MVP |
| Workflow & Approvals | Approval definitions, steps, delegation, escalation | Workflow Builder, Inbox, History | Identity | MVP |
| Audit & Activity | Immutable audit trail and entity timelines | Audit Explorer, Activity | Core | MVP |
| Notifications | In-app/email/SMS provider adapters | Notification Center, Preferences | Core | MVP |
| CRM | Leads, contacts, opportunities, activities | Leads, Customers, Pipeline | Core | MVP |
| Sales | Quotes, orders, delivery, invoices, returns, receipts | Quotes, Orders, Invoices, Receipts | CRM, Inventory, Finance | MVP |
| Procurement | Requisitions, RFQs, POs, receipts, supplier bills | Requisitions, RFQs, POs | Suppliers, Inventory, Finance | MVP |
| Product Catalog | Products, variants, categories, units, barcodes | Products, Categories, Units | Core | MVP |
| Inventory | Warehouses, bins, reservations, movements, counts, valuation | Stock, Transfers, Movements, Counts | Product, Procurement, Sales | MVP |
| Finance | GL, AR, AP, journals, cash, banks, reports | Accounts, Journals, Payments, Reports | Sales, Procurement | MVP |
| Tax Localization | Tax codes, invoice rules, e-invoice adapters | Tax Setup, Tax Reports | Finance, Country Pack | MVP basic / country rollout |
| HR Core | Employees, contracts, departments, documents | Employees, Profiles, Contracts | Organization | R2 |
| Attendance & Leave | Shifts, attendance, leave balances and requests | Attendance, Shifts, Leave | HR Core | R2 |
| Payroll | Pay components, runs, payslips, posting | Payroll, Payslips | HR, Finance, Localization | R2 |
| Expenses & Budgets | Expense claims, approvals, budgets | Expenses, Budgets | Workflow, Finance | R2 |
| Fixed Assets | Asset register, depreciation, disposal | Assets, Depreciation | Finance | R2 |
| POS | Till sessions, quick sale, receipts, returns | POS Terminal, Sessions | Sales, Inventory, Finance | R2 |
| Projects | Projects, tasks, timesheets, project billing | Projects, Tasks, Timesheets | HR, Finance | R2 |
| Portals | Customer/supplier self-service | Portal Home, Orders, Invoices, Tickets | Identity, Sales, Procurement | R2 |
| Manufacturing | BOM, work orders, material consumption, output | BOM, Work Orders, Production | Inventory, Finance | R3 |
| Quality | Inspection plans, nonconformance, approvals | Inspections, Quality Reports | Manufacturing, Procurement | R3 |
| Maintenance | Assets, preventive/corrective maintenance | Assets, Maintenance Orders | Inventory, Procurement | R3 |
| Field Service | Work orders, technician scheduling, service reports | Dispatch, Work Orders | CRM, Inventory, Finance | R3 |
| Helpdesk | Tickets, SLA, assignment, customer feedback | Ticket Queue, Ticket Detail | CRM, Portals | R2/R3 |
| BI & Analytics | Dashboards, drill-down, scheduled reports | Dashboard Builder, Report Library | All modules | R2/R3 |
| Automation | Rules, triggers, actions, schedules | Rule Builder, Execution Log | Workflow, Events | Later |
| AI Assistant | Permission-aware natural-language analytics | AI Assistant, Insights | BI, Security | Later |
| Marketing | Campaigns, segments, attribution | Campaigns, Segments | CRM | Later |
| Fleet / Rental / Legal | Industry extensions | Specialized workspaces | Core + relevant modules | Later |

## Shared capabilities every module must implement
- Tenant and data-scope authorization.
- Module entitlement check.
- Consistent document status lifecycle.
- Audit events for sensitive changes.
- Search, filtering, pagination, and exports where relevant.
- File attachments and comments where relevant.
- Approval integration where policy requires.
- Localization and currency handling.
- API contract and automated tests.
- Empty, loading, error, and permission-denied UI states.

## Module dependency principles
- Finance is not a generic utility; it owns the accounting ledger.
- Sales and procurement request finance postings through finance application services.
- Inventory owns stock movements and valuation; sales/procurement cannot directly edit on-hand balances.
- HR owns employee and attendance records; payroll consumes approved HR inputs.
- Reporting reads from approved query models and does not mutate business records.
