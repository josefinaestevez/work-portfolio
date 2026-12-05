<script setup lang="ts">
import { projects } from '~/data/projects'

useHead({
  title: 'Web Developer Portfolio | Personal Projects',
  meta: [
    {
      property: 'og:title',
      content: 'Web Developer Portfolio | Personal Projects',
    },
  ],
})
</script>
<template>
  <section aria-labelledby="projects-title">
    <PageIntro
      eyebrow="Built on the side"
      title="Personal projects"
      title-id="projects-title"
      lead="Experiments in software, music, and the things I make outside work."
    />
    <div class="grid gap-5 md:grid-cols-2">
      <CardsProject
        v-for="project in projects"
        :key="project.title"
        :project-details="project"
      />
    </div>
  </section>
</template>
