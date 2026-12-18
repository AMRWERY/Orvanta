# Motion and Animation Guidelines

## Principles
Motion should clarify state changes, provide feedback, and preserve orientation. It must not delay essential work or distract from operational data.

## Durations
| Interaction | Duration |
|---|---:|
| Hover/focus transition | 150ms |
| Dropdown | 180ms |
| Card interaction | 200ms |
| Dialog | 220ms |
| Sidebar | 250ms |
| Page transition | 200ms |

## Recommended motion
- Fade for subtle content appearance.
- Short slide for drawers and menus.
- Small scale/fade for dialogs.
- Shimmer skeletons for loading.
- Clear pressed/active feedback for buttons.

## Accessibility
Respect `prefers-reduced-motion`. Provide an equivalent state change without non-essential movement. Avoid parallax, looping decorative motion, and large unexpected shifts.
