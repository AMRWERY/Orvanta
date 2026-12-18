# Color Tokens

## Brand scale — Indigo
| Token | HEX |
|---|---|
| indigo-50 | `#EEF2FF` |
| indigo-100 | `#E0E7FF` |
| indigo-200 | `#C7D2FE` |
| indigo-300 | `#A5B4FC` |
| indigo-400 | `#818CF8` |
| indigo-500 | `#6366F1` |
| indigo-600 | `#4F46E5` |
| indigo-700 | `#4338CA` |
| indigo-800 | `#3730A3` |
| indigo-900 | `#312E81` |

## Brand scale — Violet
| Token | HEX |
|---|---|
| violet-50 | `#F5F3FF` |
| violet-100 | `#EDE9FE` |
| violet-200 | `#DDD6FE` |
| violet-300 | `#C4B5FD` |
| violet-400 | `#A78BFA` |
| violet-500 | `#8B5CF6` |
| violet-600 | `#7C3AED` |
| violet-700 | `#6D28D9` |
| violet-800 | `#5B21B6` |
| violet-900 | `#4C1D95` |

## Semantic
| Token | HEX |
|---|---|
| success | `#10B981` |
| warning | `#F59E0B` |
| danger | `#F43F5E` |
| info | `#0EA5E9` |
| neutral | `#64748B` |

## Light theme
| Token | HEX |
|---|---|
| background | `#F8FAFC` |
| sidebar | `#FFFFFF` |
| surface | `#FFFFFF` |
| text-primary | `#0F172A` |
| text-secondary | `#64748B` |
| text-muted | `#94A3B8` |
| border | `#E2E8F0` |
| action | `#4F46E5` |
| hover | `#EEF2FF` |
| selected | `#E0E7FF` |

## Dark theme
| Token | HEX |
|---|---|
| background | `#0B1120` |
| sidebar | `#0F172A` |
| surface | `#151F32` |
| surface-elevated | `#1E293B` |
| text-primary | `#F1F5F9` |
| text-secondary | `#94A3B8` |
| text-muted | `#64748B` |
| border | `#273449` |
| action | `#818CF8` |
| hover | `#1E293B` |
| selected | `#312E81` |

## Usage rules
- Indigo is the primary interaction color.
- Violet is a secondary accent, not a second primary.
- Semantic colors communicate status only.
- Check text contrast for every foreground/background pairing.
- Never communicate status through color alone.

---
> **Update:** the implemented palette follows the Personal Portfolio project ("Editorial Daylight" light / "Midnight Editorial" dark: neutral grey + translucent glass, blue ink accent #0d68b2 / #6bb8ee, accent #56b4f8, page gradient + dot grid).
> Source of truth in code: `packages/config/app/assets/css/theme.css`. The indigo/violet tables above are the original proposal.
