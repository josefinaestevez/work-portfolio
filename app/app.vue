<script setup lang="ts">
const route = useRoute();
const siteUrl = useSiteUrl();
const canonicalUrl = computed(() => `${siteUrl}${route.path.replace(/\/+$/, "")}/`);

useHead(() => ({
  link: [{ rel: "canonical", href: canonicalUrl.value }],
  meta: [{ property: "og:url", content: canonicalUrl.value }],
}));
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
