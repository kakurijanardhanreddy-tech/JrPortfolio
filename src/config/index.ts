export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Set NEXT_PUBLIC_SITE_URL to your deployed address (used for SEO / sitemap).
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kakurijanardhanreddy.vercel.app";

// Static files under /public need the base path prefixed by hand when served from a sub-path.
export const asset = (path: string) => `${BASE_PATH}${path}`;
