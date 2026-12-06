import { site } from "~/data/site";

/**
 * Title and description of a page, including their social tags. Every page
 * calls this: the defaults in nuxt.config.ts are only in the served HTML, so
 * they don't come back after client-side navigation.
 */
export function usePageSeo(page: { title: string; description: string }) {
  useSeoMeta({
    // The title template in nuxt.config.ts applies to `title` only.
    title: page.title,
    ogTitle: site.pageTitle(page.title),
    description: page.description,
    ogDescription: page.description,
  });
}
