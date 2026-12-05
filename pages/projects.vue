<script setup lang="ts">
import { site } from '~/data/site'
import { projects } from '~/data/projects'

usePageSeo({
  title: 'Personal Projects',
  description: `Personal projects by ${site.name} in software, music and more, including Veyra, Phase, JOCHI and Neptu Goods.`,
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
