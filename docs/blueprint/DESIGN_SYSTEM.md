# Design System

## 1. Experience principles
- Professional, calm, data-dense but readable.
- Optimize for daily workflows and keyboard efficiency.
- Consistent layouts across modules.
- Show status, owner, dates, amounts, and next action clearly.
- Avoid decorative dashboards that hide operational work.
- Every screen supports loading, empty, error, success, and forbidden states.

## 2. Brand direction
Use a modern enterprise visual language. Avoid hard-coding one brand palette into feature components; define semantic design tokens and allow future brand customization.

## 3. Themes and typography
- Dark and light themes.
- English and Arabic from the start.
- RTL/LTR layout switching at the document/application root.
- Use a legible Latin font and Arabic font with consistent visual metrics; select final font after browser/platform testing.
- Use logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline`) rather than left/right assumptions.

## 4. Semantic tokens
Define tokens for:
- background / surface / elevated surface
- text primary / secondary / muted
- border / divider
- primary / secondary / accent
- success / warning / danger / info
- focus ring / disabled
- chart series and data visualization

Use CSS variables and Tailwind semantic aliases. Components must consume tokens, not raw hex values.

## 5. Application shell
- Collapsible sidebar grouped by enabled modules.
- Top bar: tenant/company switcher, global search, quick create, notifications, help, profile.
- Breadcrumbs and page title.
- Main content with consistent max-width and spacing.
- Responsive navigation for tablet/mobile.
- Workspace switcher for platform admin, tenant workspace, employee portal.

## 6. Standard page patterns
- List page: title, primary action, filters, saved views, table, pagination, bulk actions.
- Detail page: identity header, status, actions, tabs, activity timeline, related records.
- Form page: grouped fields, inline validation, unsaved-change warning, draft/save/submit actions.
- Document page: document metadata, line items, totals, approval timeline, attachments, audit history.
- Dashboard: configurable KPI cards, trends, exceptions, pending actions, drill-down.

## 7. Shared components
Button, IconButton, Input, Select, Combobox, DatePicker, DateRangePicker, CurrencyInput, QuantityInput, MoneyDisplay, DataTable, FilterBuilder, StatusBadge, Tabs, Breadcrumbs, Modal, Drawer, ConfirmDialog, Toast, EmptyState, Skeleton, FileUploader, Timeline, ApprovalStepper, DocumentNumber, AuditDiff, ChartCard.

## 8. Data table requirements
- Server-side pagination, sorting, filtering.
- Column visibility and ordering.
- Saved filters/views.
- Bulk actions with permission checks.
- Export runs asynchronously for large datasets.
- Preserve filter state in URL where safe.
- Accessible keyboard navigation.

## 9. Forms and validation
- Client validation for UX; server validation is authoritative.
- Currency/quantity fields use decimal-safe parsing.
- Explain business-rule errors near relevant fields.
- Confirm destructive or irreversible actions.
- Distinguish Save Draft, Submit, Approve, Post, Cancel, Reverse.

## 10. Localization
- Translation keys, never inline user-facing strings in business components.
- Locale-aware dates, numbers, and currency.
- Tenant/company timezone for business dates.
- Arabic layouts must be tested for tables, charts, icons, forms, and mixed LTR identifiers.
- Do not translate legal identifiers, SKU, invoice codes, or user-entered names automatically.

## 11. Motion and accessibility
- Subtle transitions for navigation, dialogs, and state changes.
- Respect reduced-motion preferences.
- Visible focus states, semantic HTML, labels, keyboard support, contrast checks.
- Avoid motion that delays frequent finance/warehouse tasks.
