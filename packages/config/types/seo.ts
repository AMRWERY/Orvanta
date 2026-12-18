export interface PageSeoOptions {
  /** Page title WITHOUT the site name (the "· Orvanta" suffix is added by the title template). */
  title: string;
  /** Falls back to the localized default description (`seo.defaultDescription`). */
  description?: string;
  /** Absolute URL or site-relative path of the social preview image (1200x630 recommended). */
  image?: string;
  type?: "website" | "article";
  /**
   * Allow search engines to index the page. Defaults to false: the ERP workspace (tenant, platform, auth)
   * is private. Pass true only for genuinely public pages (landing, pricing...).
   */
  index?: boolean;
}
