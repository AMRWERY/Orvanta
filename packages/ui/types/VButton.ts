export type VButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "bare"
  | "danger";

export type VButtonSize = "sm" | "md" | "lg" | "icon" | "icon-sm" | "none";

export interface VButtonProps {
  variant?: VButtonVariant;
  size?: VButtonSize;
  /** Renders as a locale-aware link (NuxtLinkLocale) instead of a <button>. */
  to?: string;
  type?: "button" | "submit" | "reset";
  loading?: boolean;
  disabled?: boolean;
  /** Required for icon-only buttons. */
  ariaLabel?: string;
}
