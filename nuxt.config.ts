import { defineNuxtConfig } from "nuxt/config";
import { site } from "./app/data/site";

const SITE_URL = (process.env.NUXT_PUBLIC_SITE_URL || site.url).replace(/\/+$/, "");
// app.head isn't prefixed with the base URL; the Pages workflow sets it to /work-portfolio/
const BASE_PATH = (process.env.NUXT_APP_BASE_URL || "/").replace(/\/+$/, "");

// https://v3.nuxtjs.org/docs/directory-structure/nuxt.config
export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: {
        lang: "en",
      },
      // Defaults for the served HTML; pages set their own with usePageSeo()
      title: "Portfolio",
      // Here rather than in app.vue so the error page (404.html) gets them too
      link: [
        { rel: "icon", type: "image/svg+xml", href: `${BASE_PATH}/favicon.svg` },
        { rel: "icon", type: "image/png", sizes: "192x192", href: `${BASE_PATH}/favicon-192.png` },
        { rel: "apple-touch-icon", href: `${BASE_PATH}/apple-touch-icon.png` },
      ],
      titleTemplate: site.titleTemplate,
      meta: [
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1, viewport-fit=cover",
        },
        { name: "description", content: site.description },
        { name: "format-detection", content: "telephone=no" },
        { property: "author", content: site.name },
        {
          name: "keywords",
          content: `Web Developer, Front End Developer, Frontend Developer, Software Developer, Software Engineer, Senior Software Engineer, AI Engineer, ${site.name}`,
        },
        // social meta tags
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: site.name },
        { property: "og:title", content: site.title },
        { property: "og:description", content: site.description },
        { name: "twitter:card", content: "summary_large_image" },
        // sharing thumbmail img
        {
          property: "og:image",
          content: `${SITE_URL}/profile-pics/profile.webp`,
        },
      ],
    },
  },

  modules: ["@nuxtjs/tailwindcss"],

  tailwindcss: {
    cssPath: "~/assets/css/tailwind.scss",
  },

  nitro: {
    prerender: {
      // The public links include the Pages base path, but the artifact is relative to that path.
      crawlLinks: false,
      failOnError: true,
      routes: ["/", "/about", "/contact", "/feedback", "/projects", "/skills"],
    },
  },

  runtimeConfig: {
    public: {
      siteUrl: SITE_URL,
    },
  },

  compatibilityDate: "2025-04-04",
});
