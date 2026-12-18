# Orvanta — Design System

## 1. Product foundation
Orvanta is a general-purpose, multi-tenant ERP SaaS platform for businesses of different sizes and industries.

**Design approach:** Modern Minimal Enterprise  
**Languages:** English and Arabic  
**Direction:** LTR and RTL  
**Themes:** Light, Dark, System  
**Primary device:** Desktop, with responsive tablet and mobile support

## 2. Design principles
1. Clarity over decoration.
2. Data readability before visual effects.
3. Consistency across all modules.
4. Accessible contrast and keyboard behavior.
5. Progressive disclosure for complex workflows.
6. Reusable patterns rather than one-off screens.
7. Arabic and RTL are first-class requirements.

## 3. Brand colors
- Primary Indigo: `#6366F1`
- Primary action (light): `#4F46E5`
- Primary action (dark): `#818CF8`
- Secondary Violet: `#8B5CF6`

## 4. Semantic colors
- Success: `#10B981`
- Warning: `#F59E0B`
- Danger: `#F43F5E`
- Info: `#0EA5E9`
- Neutral: `#64748B`

Do not rely on color alone to communicate status. Pair colors with labels or icons.

## 5. Light theme tokens
| Token | Value |
|---|---|
| App background | `#F8FAFC` |
| Sidebar | `#FFFFFF` |
| Surface | `#FFFFFF` |
| Elevated surface | `#FFFFFF` |
| Primary text | `#0F172A` |
| Secondary text | `#64748B` |
| Muted text | `#94A3B8` |
| Border | `#E2E8F0` |
| Primary action | `#4F46E5` |
| Hover surface | `#EEF2FF` |
| Selected surface | `#E0E7FF` |

## 6. Dark theme tokens
| Token | Value |
|---|---|
| App background | `#0B1120` |
| Sidebar | `#0F172A` |
| Surface | `#151F32` |
| Elevated surface | `#1E293B` |
| Primary text | `#F1F5F9` |
| Secondary text | `#94A3B8` |
| Muted text | `#64748B` |
| Border | `#273449` |
| Primary action | `#818CF8` |
| Hover surface | `#1E293B` |
| Selected surface | `#312E81` |

## 7. Typography
- English: Inter
- Arabic: IBM Plex Sans Arabic
- Weights: 400, 500, 600, 700

| Role | Size |
|---|---:|
| Display | 36px |
| Page title | 28px |
| Section title | 20px |
| Card title | 16px |
| Body | 14px |
| Label | 13px |
| Caption | 12px |
| KPI value | 28–36px |

Use tabular numerals for financial figures and aligned numeric table columns.

## 8. Layout and spacing
Use a 4px base spacing scale.

| Token | Value |
|---|---:|
| 1 | 4px |
| 2 | 8px |
| 3 | 12px |
| 4 | 16px |
| 5 | 20px |
| 6 | 24px |
| 8 | 32px |
| 10 | 40px |
| 12 | 48px |
| 16 | 64px |

Desktop layout:
- Expanded sidebar: 260px
- Collapsed sidebar: 76px
- Topbar: 68px
- Main content padding: 24–32px
- Suggested maximum content width: 1600px

## 9. Shape and elevation
- Small radius: 6px
- Medium radius: 8px
- Large radius: 12px
- Extra-large radius: 16px
- Dialog radius: 20px

Light shadows:
- Small: `0 1px 2px rgba(15,23,42,.05)`
- Medium: `0 4px 12px rgba(15,23,42,.06)`
- Large: `0 12px 32px rgba(15,23,42,.10)`

In dark mode, prefer subtle borders and surface contrast over strong shadows.

## 10. Application shell
- Collapsible sidebar
- Sticky topbar
- Workspace and organization switcher
- Branch selector where relevant
- Global search / command palette
- Notification center
- User profile and account menu
- Dynamic navigation based on role, permissions, enabled modules, and subscription

## 11. Dashboard
The dashboard should be configurable and permission-aware.

Suggested widgets:
- Revenue
- Expenses
- Net profit
- Sales and purchases
- Customers
- Inventory overview
- Pending approvals
- Recent transactions
- Tasks and activities
- Financial analytics

All widgets must respect tenant, branch, role, permissions, and date filters.

## 12. Data-heavy screens
Tables should support:
- Search
- Filtering
- Sorting
- Pagination
- Column visibility
- Row selection
- Bulk actions
- Export where permitted
- Loading, empty, and error states
- Responsive horizontal scrolling or alternate mobile presentation

Forms should provide:
- Clear labels and required markers
- Inline validation
- Helpful error messages
- Save/cancel actions
- Unsaved-change protection where appropriate

## 13. Motion
Use short, purposeful transitions:
- Hover: 150ms
- Dropdown: 180ms
- Card interaction: 200ms
- Dialog: 220ms
- Sidebar: 250ms
- Page transition: 200ms

Respect `prefers-reduced-motion`.

## 14. Accessibility
Target WCAG 2.2 AA:
- Keyboard navigation
- Visible focus indicators
- Accessible labels
- Screen-reader-friendly status and errors
- Adequate contrast
- No color-only status communication
- Touch targets suitable for touch devices

## 15. Non-negotiable rules
1. Do not introduce arbitrary colors outside the token system.
2. Do not create separate brand identities for individual modules.
3. Avoid excessive gradients, glassmorphism, and decorative animation.
4. Keep financial and operational tables highly readable.
5. Support RTL and LTR throughout the component library.
6. Support Light, Dark, and System themes throughout the application.
7. Use reusable components and consistent interaction patterns.
