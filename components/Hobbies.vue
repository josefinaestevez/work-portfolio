<script setup lang="ts">
import type { Hobby } from '~/types'

const publicPath = usePublicPath()

defineProps<{
  hobbies: Hobby[]
}>()
</script>

<template>
  <section id="hobbies" aria-labelledby="hobbies-title">
    <h2 id="hobbies-title" class="section-title mb-5">Favourite activities</h2>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="hobby in hobbies"
        :key="hobby.title"
        class="surface-card hobby-card"
      >
        <div
          class="hobby-art bg-cover bg-center"
          :style="{ backgroundImage: `url('${publicPath(hobby.image)}')` }"
          aria-hidden="true"
        ></div>
        <div class="p-4">
          <h3 class="card-title">{{ hobby.title }}</h3>
          <p class="mt-2 text-[var(--muted)]">{{ hobby.text }}</p>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.hobby-art {
  height: 120px;
  border-radius: 6px 6px 0 0;
}
</style>
