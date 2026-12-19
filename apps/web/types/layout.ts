export interface NavItem {
  key: string;
  icon: string;
  /** Unprefixed path; the locale prefix is added by nuxt-link-locale. */
  to: string;
  /** Active only on an exact path match (e.g. the dashboard at "/"). */
  exact?: boolean;
  /** Count pill shown at the end of the item (e.g. pending approvals). Hidden when 0/undefined. */
  badge?: number;
}

export interface NavGroup {
  key: string;
  items: NavItem[];
}

export interface OrgSummary {
  name: string;
  initials: string;
  plan: string;
  branches: number;
}

export interface UserSummary {
  initials: string;
}

export interface BreadcrumbItem {
  label: string;
  /** Unprefixed path; omit for the current (last) crumb. */
  to?: string;
}

export interface AppSidebarProps {
  org: OrgSummary;
  collapsed: boolean;
  /** Mobile drawer state (below the lg breakpoint the sidebar is an overlay). */
  open: boolean;
}

export interface AppTopbarProps {
  user: UserSummary;
}

export interface OrgSwitcherProps {
  org: OrgSummary;
  collapsed: boolean;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
}
