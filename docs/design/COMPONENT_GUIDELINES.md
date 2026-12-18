# Component Guidelines

## Buttons
Variants: primary, secondary, outline, ghost, danger, icon-only.  
States: default, hover, active, focus, disabled, loading.  
Use clear action labels and prevent accidental repeated submissions.

## Inputs
Support text, email, password, number, search, textarea, select, multi-select, date, date range, and file upload. Every field needs a visible or programmatic label, validation state, and helpful error text.

## Tables
Support sorting, filtering, pagination, row selection, bulk actions, column visibility, and empty/loading/error states. Align numeric data consistently. On narrow screens, use responsive columns or a deliberate alternate layout.

## Cards
Use consistent padding, border, radius, and heading placement. KPI cards should clearly identify metric, value, period/context, and trend where available.

## Dialogs and drawers
Use dialogs for focused decisions and short forms. Use drawers for contextual details and edit workflows. Provide clear close behavior and keyboard focus management.

## Feedback
Use toast notifications for brief outcomes, inline messages for field errors, and alerts for important persistent information. Confirmation is required for destructive actions.

## Navigation
Keep module navigation predictable. Highlight the active route. Hide or disable navigation based on authorization and product configuration; never rely on hidden UI as the only security control.

## Loading and empty states
Provide skeletons for predictable layout loading. Empty states should explain why there is no content and provide a relevant next action when possible.

## Charts
Use labels, legends, tooltips, and accessible summaries. Do not rely on color alone to distinguish series.
