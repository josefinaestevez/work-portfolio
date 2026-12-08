import { site } from "~/data/site";

// The public site URL without trailing slashes. nuxt.config.ts normalises it too, but
// Nuxt's NUXT_PUBLIC_SITE_URL override puts the raw value, even empty, back at runtime.
export const useSiteUrl = () => (useRuntimeConfig().public.siteUrl || site.url).replace(/\/+$/, "");
