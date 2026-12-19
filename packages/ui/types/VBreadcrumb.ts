export interface VBreadcrumbItem {
  label: string;
  /** Unprefixed path; omit for a non-link crumb. The last crumb is never a link. */
  to?: string;
  /** Optional Iconify name shown before the label (e.g. "lucide:home"). */
  icon?: string;
}

export interface VBreadcrumbProps {
  items: VBreadcrumbItem[];
  /** Character between crumbs. Defaults to "/". */
  separator?: string;
  ariaLabel?: string;
}
