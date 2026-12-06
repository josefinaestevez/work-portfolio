<script setup lang="ts">
defineProps<{
  eyebrow: string;
  title: string;
  titleId?: string;
  lead?: string;
}>();
</script>

<template>
  <header class="page-intro">
    <p class="eyebrow">{{ eyebrow }}</p>
    <h1 :id="titleId">{{ title }}</h1>
    <p v-if="lead">{{ lead }}</p>
    <slot />
  </header>
</template>
