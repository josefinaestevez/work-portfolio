<script setup>
const publicPath = usePublicPath()

defineProps({
  careerDetails: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="surface-card career-card">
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
        <!-- eslint-disable-next-line vue/no-v-html -- static, trusted markup from pages/about.vue -->
        <h3 class="card-title mt-2" v-html="careerDetails.companyName"></h3>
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

  :deep(a) {
    color: var(--plum);
    text-decoration: underline;
    text-underline-offset: 0.18em;

    &:hover {
      color: var(--plum-deep);
    }
  }
}
</style>
