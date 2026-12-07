import { site } from "~/data/site";

/**
 * Title and description of a page, including their social tags. Every page
 * calls this: the defaults in nuxt.config.ts are only in the served HTML, so
 * they don't come back after client-side navigation. The home page passes
 * `null` and gets `site.title` as it is.
 */
export function usePageSeo(page: { title: string | null; description: string }) {
  useSeoMeta({
    // The title template in nuxt.config.ts applies to `title` only.
    title: page.title || site.title,
    ...(page.title ? {} : { titleTemplate: "%s" }),
    ogTitle: page.title ? site.pageTitle(page.title) : site.title,
    description: page.description,
    ogDescription: page.description,
  });
}
