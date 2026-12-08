<script setup lang="ts">
import type { Project } from "~/types";

const publicPath = usePublicPath();

defineProps<{
  projectDetails: Project;
}>();
</script>

<template>
  <article class="surface-card project-card">
    <img
      class="project-image"
      :src="publicPath(projectDetails.imageUrl)"
      alt=""
      width="535"
      height="261"
      loading="lazy"
    />
    <div class="project-copy">
      <h2 class="card-title">{{ projectDetails.title }}</h2>
      <p class="project-description">{{ projectDetails.description }}</p>
      <ul class="tech-list" aria-label="Technologies">
        <li v-for="tech in projectDetails.techStack" :key="tech">{{ tech }}</li>
      </ul>
      <div class="project-links">
        <a
          v-if="projectDetails.urlLink"
          class="text-link"
          :href="projectDetails.urlLink"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Visit site: ${projectDetails.title}`"
        >
          Visit site <span aria-hidden="true">↗</span>
        </a>
        <a
          v-if="projectDetails.repoLink"
          class="text-link"
          :href="projectDetails.repoLink"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Code: ${projectDetails.title} repository`"
        >
          Code <span aria-hidden="true">↗</span>
        </a>
        <a
          v-if="projectDetails.instagramLink"
          class="text-link"
          :href="projectDetails.instagramLink"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${projectDetails.title} on Instagram`"
        >
          Instagram <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped lang="scss">
.project-card,
.project-copy {
  display: flex;
  flex-direction: column;
}

.project-image {
  width: 100%;
  height: auto;
  aspect-ratio: 2 / 1;
  border-radius: 6px 6px 0 0;
  object-fit: cover;
  object-position: top;
}

.project-copy {
  flex: 1;
  gap: 12px;
  padding: clamp(16px, 3vw, 24px);
}

.project-description {
  color: var(--muted);
}

.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: auto;
}
</style>
