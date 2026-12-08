// The public site URL without trailing slashes. nuxt.config.ts strips them too, but
// Nuxt's NUXT_PUBLIC_SITE_URL override puts the raw value back at runtime.
export const useSiteUrl = () => useRuntimeConfig().public.siteUrl.replace(/\/+$/, "");
