<script setup lang="ts">
const publicPath = usePublicPath();
const route = useRoute();
const { siteUrl } = useRuntimeConfig().public;
const canonicalUrl = computed(() => `${siteUrl}${route.path.replace(/\/+$/, "")}/`);

useHead(() => ({
  link: [
    { rel: "icon", href: publicPath("/favicon-bw.png") },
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
