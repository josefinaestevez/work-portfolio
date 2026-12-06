<script setup lang="ts">
import type { Hobby } from "~/types";

const publicPath = usePublicPath();

defineProps<{
  hobbies: Hobby[];
}>();
</script>

<template>
  <section id="hobbies" aria-labelledby="hobbies-title">
    <h2 id="hobbies-title" class="section-title mb-5">Favourite activities</h2>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <article v-for="hobby in hobbies" :key="hobby.title" class="surface-card">
        <img
          class="h-[120px] w-full rounded-t-md object-cover"
          :src="publicPath(hobby.image)"
          alt=""
          width="800"
          height="534"
          loading="lazy"
        />
        <div class="p-4">
          <h3 class="card-title">{{ hobby.title }}</h3>
          <p class="mt-2 text-muted">{{ hobby.text }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
