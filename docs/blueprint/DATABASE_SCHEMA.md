# Database Schema Blueprint

## 1. Conventions
- PostgreSQL is the source of truth.
- UUID primary keys (`id`) for externally referenced entities.
- Tenant-owned tables include `tenant_id NOT NULL`.
- Include `created_at`, `updated_at`; add `created_by`, `updated_by` where useful.
- Use `deleted_at` only for entities where reversible archival is valid. Never soft-delete posted ledger records.
- Store timestamps as `timestamptz` in UTC.
- Store money as `numeric(20, 6)` or a policy-defined precision, with currency code alongside it.
- Store quantities as `numeric(20, 6)` with unit of measure.
- Use explicit status enums or constrained strings; document transitions.
- Use composite foreign keys/unique indexes to prevent cross-tenant relationships.

## 2. Platform and tenancy tables
| Table | Important columns | Notes |
|---|---|---|
| tenants | id, slug, name, status, country_code, default_locale, timezone | Tenant root |
| tenant_domains | id, tenant_id, hostname, verified_at, is_primary | Verified custom domains |
| subscription_plans | id, code, name, billing_period, active | Platform-owned |
| subscriptions | id, tenant_id, plan_id, status, starts_at, ends_at, provider_ref | Tenant subscription |
| plan_entitlements | id, plan_id, feature_code, limit_value | Plan capabilities |
| tenant_features | id, tenant_id, feature_code, enabled, config_json | Overrides/add-ons |
| usage_counters | id, tenant_id, metric_code, period_start, period_end, value | Usage limits |
| platform_users | id, email, status | Platform operators, separate from tenant users |

## 3. Identity and access tables
| Table | Important columns | Notes |
|---|---|---|
| users | id, email, phone, password_hash, status, email_verified_at | Global identity |
| tenant_memberships | id, tenant_id, user_id, status, invited_by | User-to-tenant relationship |
| roles | id, tenant_id, code, name, is_system | Tenant-defined roles |
| permissions | id, code, module, action | Permission catalogue |
| role_permissions | role_id, permission_id | Role grants |
| membership_roles | membership_id, role_id | User roles in tenant |
| data_scopes | id, membership_id, scope_type, scope_id | Branch/team/entity scopes |
| sessions | id, user_id, refresh_token_hash, expires_at, revoked_at | Hashed refresh tokens |
| mfa_methods | id, user_id, type, secret_ref, verified_at | Secret stored encrypted |
| login_events | id, user_id, tenant_id, ip_hash, outcome, occurred_at | Security events |

## 4. Organization tables
- legal_entities(id, tenant_id, code, legal_name, tax_registration_no, country_code, base_currency)
- branches(id, tenant_id, legal_entity_id, code, name, timezone, address_id)
- departments(id, tenant_id, parent_id, code, name, manager_employee_id)
- locations(id, tenant_id, branch_id, code, name, location_type)
- fiscal_years(id, tenant_id, legal_entity_id, starts_on, ends_on, status)
- fiscal_periods(id, tenant_id, fiscal_year_id, starts_on, ends_on, status)
- addresses(id, tenant_id, country_code, city, region, postal_code, address_lines, latitude, longitude)

## 5. Core platform tables
- module_catalog(id, code, name, dependencies_json)
- tenant_modules(id, tenant_id, module_code, enabled_at, config_json)
- document_sequences(id, tenant_id, legal_entity_id, document_type, prefix, next_number, reset_policy)
- files(id, tenant_id, storage_key, file_name, mime_type, size_bytes, checksum, uploaded_by)
- file_links(id, tenant_id, file_id, entity_type, entity_id)
- comments(id, tenant_id, entity_type, entity_id, body, created_by)
- audit_events(id, tenant_id, actor_user_id, action, entity_type, entity_id, before_json, after_json, ip, occurred_at)
- notifications(id, tenant_id, user_id, channel, title, body, read_at)
- approval_workflows(id, tenant_id, code, entity_type, active, version)
- approval_steps(id, workflow_id, step_order, approver_rule_json, required_approvals)
- approval_instances(id, tenant_id, workflow_id, entity_type, entity_id, status, current_step)
- approval_actions(id, tenant_id, instance_id, actor_user_id, action, comment, occurred_at)
- outbox_events(id, tenant_id, aggregate_type, aggregate_id, event_type, payload_json, occurred_at, published_at)
- idempotency_records(id, tenant_id, key, request_hash, response_json, expires_at)

## 6. CRM and sales tables
- customers(id, tenant_id, code, name, customer_type, tax_no, credit_limit, payment_terms_id, status)
- customer_contacts(id, tenant_id, customer_id, name, email, phone, is_primary)
- leads(id, tenant_id, source, name, company, status, owner_user_id)
- opportunities(id, tenant_id, customer_id, lead_id, stage, expected_value, expected_close_date)
- quotations(id, tenant_id, legal_entity_id, customer_id, number, status, currency_code, valid_until, totals_json)
- quotation_lines(id, tenant_id, quotation_id, product_id, description, quantity, unit_price, tax_code_id)
- sales_orders(id, tenant_id, legal_entity_id, customer_id, number, status, currency_code, order_date)
- sales_order_lines(id, tenant_id, sales_order_id, product_id, quantity, unit_price, warehouse_id)
- deliveries(id, tenant_id, sales_order_id, number, status, delivered_at)
- delivery_lines(id, tenant_id, delivery_id, sales_order_line_id, quantity)
- sales_invoices(id, tenant_id, legal_entity_id, customer_id, number, status, issue_date, due_date, currency_code, subtotal, tax_total, grand_total)
- sales_invoice_lines(id, tenant_id, invoice_id, product_id, description, quantity, unit_price, tax_code_id, revenue_account_id)
- customer_receipts(id, tenant_id, legal_entity_id, customer_id, number, amount, currency_code, payment_method, received_at, status)
- receipt_allocations(id, tenant_id, receipt_id, invoice_id, allocated_amount)
- sales_returns(id, tenant_id, customer_id, source_invoice_id, status, reason)

## 7. Procurement tables
- suppliers(id, tenant_id, code, name, tax_no, payment_terms_id, status)
- purchase_requisitions(id, tenant_id, branch_id, requester_user_id, number, status, required_date)
- purchase_requisition_lines(id, tenant_id, requisition_id, product_id, quantity, estimated_cost)
- rfqs(id, tenant_id, number, requisition_id, status, due_at)
- supplier_quotations(id, tenant_id, rfq_id, supplier_id, currency_code, total_amount, status)
- purchase_orders(id, tenant_id, legal_entity_id, supplier_id, number, status, currency_code, order_date)
- purchase_order_lines(id, tenant_id, purchase_order_id, product_id, quantity, unit_cost, warehouse_id)
- goods_receipts(id, tenant_id, purchase_order_id, number, status, received_at)
- goods_receipt_lines(id, tenant_id, goods_receipt_id, purchase_order_line_id, accepted_qty, rejected_qty)
- supplier_bills(id, tenant_id, supplier_id, purchase_order_id, number, status, issue_date, due_date, total)
- supplier_payments(id, tenant_id, supplier_id, number, amount, currency_code, paid_at, status)
- supplier_payment_allocations(id, tenant_id, payment_id, supplier_bill_id, allocated_amount)

## 8. Product and inventory tables
- products(id, tenant_id, sku, name, product_type, base_uom_id, tracking_mode, status)
- product_variants(id, tenant_id, product_id, sku, attributes_json, barcode)
- product_categories(id, tenant_id, parent_id, code, name)
- product_category_links(product_id, category_id, tenant_id)
- units_of_measure(id, tenant_id, code, name, precision)
- uom_conversions(id, tenant_id, from_uom_id, to_uom_id, factor)
- warehouses(id, tenant_id, branch_id, code, name, status)
- warehouse_bins(id, tenant_id, warehouse_id, code, parent_bin_id)
- stock_reservations(id, tenant_id, product_id, warehouse_id, quantity, source_type, source_id, status)
- stock_movements(id, tenant_id, product_id, warehouse_id, bin_id, movement_type, quantity_delta, unit_cost, source_type, source_id, posted_at)
- stock_transfers(id, tenant_id, from_warehouse_id, to_warehouse_id, number, status)
- stock_counts(id, tenant_id, warehouse_id, number, status, counted_at)
- stock_count_lines(id, tenant_id, stock_count_id, product_id, system_qty, counted_qty)
- inventory_cost_layers(id, tenant_id, product_id, warehouse_id, quantity_remaining, unit_cost, received_at)
- inventory_balances (optional projection) keyed by tenant/product/warehouse/bin; rebuildable from ledger

## 9. Finance tables
- chart_of_accounts(id, tenant_id, legal_entity_id, code, name, account_type, parent_id, normal_balance, is_control_account)
- journals(id, tenant_id, legal_entity_id, number, journal_date, status, source_type, source_id, posted_at)
- journal_lines(id, tenant_id, journal_id, account_id, debit, credit, currency_code, exchange_rate, branch_id, cost_center_id, description)
- account_period_balances (optional projection) keyed by tenant/entity/period/account
- payment_methods(id, tenant_id, code, name, method_type)
- cash_accounts(id, tenant_id, legal_entity_id, code, name, account_id, currency_code)
- bank_accounts(id, tenant_id, legal_entity_id, bank_name, account_number_encrypted, currency_code, gl_account_id)
- bank_transactions(id, tenant_id, bank_account_id, transaction_date, amount, reference, reconciliation_status)
- bank_reconciliations(id, tenant_id, bank_account_id, period_start, period_end, status)
- tax_codes(id, tenant_id, country_code, code, rate, tax_type, effective_from, effective_to)
- cost_centers(id, tenant_id, legal_entity_id, code, name, parent_id)
- budgets(id, tenant_id, legal_entity_id, fiscal_year_id, status)
- budget_lines(id, tenant_id, budget_id, account_id, cost_center_id, period_id, amount)
- fixed_assets(id, tenant_id, legal_entity_id, asset_code, name, acquisition_date, cost, useful_life_months, status)
- depreciation_runs(id, tenant_id, period_id, status, posted_journal_id)

## 10. HR tables
- employees(id, tenant_id, employee_no, user_id, legal_entity_id, branch_id, department_id, manager_employee_id, hire_date, employment_status)
- employment_contracts(id, tenant_id, employee_id, contract_type, starts_on, ends_on, salary_basis, currency_code)
- attendance_events(id, tenant_id, employee_id, event_type, occurred_at, source)
- shifts(id, tenant_id, code, starts_at_local, ends_at_local, break_minutes)
- leave_types(id, tenant_id, code, name, paid_flag, accrual_policy_json)
- leave_balances(id, tenant_id, employee_id, leave_type_id, balance)
- leave_requests(id, tenant_id, employee_id, leave_type_id, starts_on, ends_on, status)
- payroll_runs(id, tenant_id, legal_entity_id, period_id, status, approved_at)
- payroll_items(id, tenant_id, payroll_run_id, employee_id, gross_pay, deductions, net_pay, currency_code)
- payslips(id, tenant_id, payroll_item_id, document_file_id)

## 11. Projects, manufacturing, maintenance
- projects(id, tenant_id, code, customer_id, manager_employee_id, status, start_date, end_date, budget)
- project_tasks(id, tenant_id, project_id, parent_task_id, assignee_employee_id, status, due_at)
- timesheets(id, tenant_id, employee_id, project_id, task_id, work_date, hours, billable)
- bills_of_materials(id, tenant_id, product_id, version, status)
- bom_lines(id, tenant_id, bom_id, component_product_id, quantity)
- work_orders(id, tenant_id, product_id, bom_id, planned_qty, produced_qty, status)
- quality_inspections(id, tenant_id, source_type, source_id, result, inspected_at)
- assets(id, tenant_id, asset_code, branch_id, location_id, status)
- maintenance_orders(id, tenant_id, asset_id, maintenance_type, status, scheduled_at)
- service_tickets(id, tenant_id, customer_id, priority, status, assigned_to, sla_due_at)

## 12. Relationship overview
```text
Tenant
 ├── Memberships ── Users ── Roles ── Permissions
 ├── Legal Entities ── Fiscal Years/Periods
 │    ├── Chart of Accounts ── Journals ── Journal Lines
 │    ├── Customers ── Sales Orders ── Invoices ── Receipts
 │    └── Suppliers ── Purchase Orders ── Bills ── Payments
 ├── Branches ── Warehouses ── Stock Movements
 ├── Products ── Variants ── UOM
 ├── Employees ── Attendance/Leave/Payroll
 └── Workflows ── Approval Instances ── Audit Events
```

## 13. Critical constraints and indexes
- Unique `(tenant_id, sku)` for products.
- Unique `(tenant_id, legal_entity_id, document_type, number)` for numbered documents.
- Unique `(tenant_id, user_id)` for active membership if product policy allows one membership per tenant.
- Index tenant-owned tables beginning with `tenant_id` plus common filter/sort columns.
- Composite foreign keys must ensure referenced records belong to the same tenant.
- Index ledger tables by `(tenant_id, product_id, warehouse_id, posted_at)` and journal lines by `(tenant_id, account_id, journal_id)`.
- Use partial indexes for active/open documents where useful.
- Partition high-volume audit/stock/journal tables only after volume measurements and operational testing.

## 14. Example RLS policy pattern
```sql
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers FORCE ROW LEVEL SECURITY;

CREATE POLICY customers_tenant_isolation
ON customers
USING (tenant_id = current_setting('app.tenant_id', true)::uuid)
WITH CHECK (tenant_id = current_setting('app.tenant_id', true)::uuid);
```
Set `app.tenant_id` transaction-locally on every tenant-scoped transaction. Validate connection-pool behavior and use a non-owner application DB role. RLS supplements, but does not replace, application authorization and tenant-scoped foreign keys.

## 15. Schema implementation note
This is a logical schema catalogue, not a complete migration. Before generating Prisma models, finalize country requirements, accounting policy, multi-entity consolidation, product variants, serial/batch tracking, and retention requirements. Model monetary amounts as Decimal and define currency precision explicitly.
