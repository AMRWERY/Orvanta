# Cross-Module Business Rules

## 1. Document lifecycle
Common lifecycle: `draft → submitted → approved → posted → partially_settled/fulfilled → completed`; cancellation and rejection are explicit terminal or return states. Not every document uses every state. Define a transition table per document type.

- Drafts may be edited by authorized users.
- Submitted documents are locked or edited through a return-to-draft action.
- Posted records are immutable.
- Reversal creates a linked compensating record; never erase posted history.
- Every transition records actor, time, reason, and approval reference.

## 2. Double-entry accounting
- Every posted journal must have total debits equal total credits in the journal currency/base-currency policy.
- Journal lines reference valid active accounts and an open fiscal period.
- Control accounts reconcile to AR/AP subledgers.
- Source documents link to generated journals.
- Posting is atomic and idempotent.
- Currency conversion records rate, source, effective date, and rounding policy.
- Never use binary floating-point for money.

## 3. Sales
- Quotation does not change stock or GL.
- Sales order may reserve stock according to tenant policy.
- Delivery posts stock issue and COGS according to configured accounting policy.
- Invoice posts revenue, tax, and receivable according to localization/accounting rules.
- Receipt allocation cannot exceed unapplied receipt amount or invoice outstanding balance.
- Returns create reverse logistics and financial credit workflows.

## 4. Procurement
- Purchase order is a commitment, not a stock receipt.
- Goods receipt changes stock only when accepted and posted.
- Supplier bill creates AP and relevant inventory/expense/tax entries.
- Three-way matching (PO, receipt, supplier invoice) is configurable by tenant.
- Payment allocation cannot exceed payment available amount or bill outstanding amount.

## 5. Inventory
- Stock movement ledger is authoritative.
- On-hand, reserved, available, and in-transit quantities are distinct.
- `available = on_hand - reserved` subject to location/status rules.
- Transfers post linked source and destination movements atomically.
- Negative stock is disabled by default; if enabled, it is an explicit tenant policy and valuation consequences must be handled.
- Stock count differences post adjustment movements with reason and approval.
- Batch/serial/expiry tracking is enforced for products configured to require it.
- Valuation method is selected per legal entity or inventory policy and cannot be changed retroactively without controlled migration.

## 6. HR and payroll
- Attendance corrections require reason and audit.
- Leave balance is a ledger of accruals, usage, adjustments, and carry-forward—not merely a manually edited number.
- Payroll consumes approved attendance, leave, and compensation inputs.
- Payroll calculations are country-specific, effective-dated, and reviewed by local specialists.
- Approved payroll run is locked; corrections use adjustment runs.

## 7. Approvals and segregation of duties
- Approval rules can depend on amount, department, branch, document type, or risk.
- Define whether requester can approve; default to disallow for sensitive financial approvals.
- Support delegation with date range and audit.
- Approval changes after submission require resubmission if material fields changed.
- Escalation does not imply automatic approval.

## 8. Numbering and fiscal periods
- Number sequences are tenant/legal-entity/document-type scoped.
- Sequence allocation is concurrency-safe.
- Gaps may occur after rollback or cancellation; legal requirements determine whether gapless numbering is necessary.
- Posted documents cannot be backdated into closed periods without authorized reopening.

## 9. Country localization
Country packs configure tax codes, invoice fields, legal identifiers, e-invoice adapters, payroll rules, calendars, and document requirements. Rules are effective-dated and versioned. Never assume one MENA country's VAT or e-invoicing rules apply to another.
