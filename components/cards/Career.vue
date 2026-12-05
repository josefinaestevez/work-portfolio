<script setup lang="ts">
import type { CareerEntry } from '~/types'

const publicPath = usePublicPath()

defineProps<{
  careerDetails: CareerEntry
}>()
</script>

<template>
  <article :id="careerDetails.id" class="surface-card career-card scroll-mt-6">
    <header class="career-heading">
      <img
        v-if="careerDetails.logo"
        :src="publicPath(careerDetails.logo)"
        alt=""
        width="48"
        height="48"
        loading="lazy"
      />
      <div>
        <p class="eyebrow">{{ careerDetails.duration }}</p>
        <h3 class="card-title mt-2">
          <template v-for="(part, index) in careerDetails.company" :key="index">
            <template v-if="typeof part === 'string'">{{ part }}</template>
            <a
              v-else
              :href="part.url"
              target="_blank"
              rel="noopener noreferrer"
              >{{ part.name }}</a
            >
          </template>
        </h3>
        <p v-if="careerDetails.jobTitle" class="mt-1 font-semibold">
          {{ careerDetails.jobTitle }}
        </p>
        <p class="mt-1 text-sm text-[var(--muted)]">
          {{ careerDetails.location }}
        </p>
      </div>
    </header>
    <ul class="my-4 list-disc space-y-2 pl-5 text-[var(--muted)]">
      <li v-for="item in careerDetails.jobScope" :key="item">{{ item }}</li>
    </ul>
    <ul class="tech-list" aria-label="Technologies">
      <li v-for="tech in careerDetails.techStack" :key="tech">{{ tech }}</li>
    </ul>
  </article>
</template>

<style scoped lang="scss">
.career-card {
  padding: clamp(16px, 3vw, 26px);
}

.career-heading {
  display: flex;
  align-items: flex-start;
  gap: 13px;

  img {
    flex-shrink: 0;
    border-radius: 5px;
  }

  a {
    color: var(--plum);
    text-decoration: underline;
    text-underline-offset: 0.18em;

    &:hover {
      color: var(--plum-deep);
    }
  }
}
</style>
