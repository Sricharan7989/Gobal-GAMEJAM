import "server-only";

/** Set SITE_IS_PUBLIC=true in the production build environment to enable indexing. */
export const SITE_IS_PUBLIC = process.env.SITE_IS_PUBLIC === "true";
