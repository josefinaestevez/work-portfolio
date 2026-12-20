<script setup lang="ts">
const publicPath = usePublicPath();
const route = useRoute();
const siteUrl = useSiteUrl();
const canonicalUrl = computed(() => `${siteUrl}${route.path.replace(/\/+$/, "")}/`);

useHead(() => ({
  link: [
    { rel: "icon", type: "image/svg+xml", href: publicPath("/favicon.svg") },
    { rel: "icon", type: "image/png", sizes: "192x192", href: publicPath("/favicon-192.png") },
    { rel: "apple-touch-icon", href: publicPath("/apple-touch-icon.png") },
    { rel: "canonical", href: canonicalUrl.value },
  ],
  meta: [{ property: "og:url", content: canonicalUrl.value }],
}));
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
