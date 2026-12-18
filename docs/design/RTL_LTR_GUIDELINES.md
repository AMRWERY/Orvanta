# RTL / LTR Guidelines

## Supported locales
- English (`en`): default, LTR
- Arabic (`ar`): RTL

## Requirements
- Set document `lang` and `dir` correctly for the active locale.
- Prefer logical CSS properties (`margin-inline-start`, `padding-inline-end`, `inset-inline-start`) over left/right properties.
- Mirror directional icons only when their meaning is directional.
- Do not mirror logos, media controls, or non-directional symbols.
- Keep numbers, phone numbers, email addresses, URLs, and identifiers readable in mixed-direction content.
- Ensure tables, breadcrumbs, menus, forms, and dialogs work in both directions.
- Test long translated strings and text expansion.

## Localization
- No hardcoded user-facing strings.
- Centralize translations.
- Format dates, numbers, and currencies with locale-aware APIs.
- Support tenant-configured currency, timezone, and regional formats where applicable.
