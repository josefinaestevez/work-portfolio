<script setup lang="ts">
import { site } from "~/data/site";
import { BeakerIcon, SparklesIcon } from "@heroicons/vue/24/outline";
import { skillGroups } from "~/data/skills";

const publicPath = usePublicPath();

usePageSeo({
  title: "Skills",
  description: `Technologies and frameworks ${site.name} has used across web, data and AI projects, including TypeScript, React, Vue.js, Python and the Claude API.`,
});
</script>
<template>
  <section id="skills" aria-labelledby="skills-title">
    <PageIntro
      eyebrow="My toolkit"
      title="Technologies &amp; frameworks"
      title-id="skills-title"
      lead="A selection of tools I’ve used across web, data, and AI projects."
    />
    <div v-for="group in skillGroups" :key="group.title" class="skill-group">
      <h2 class="eyebrow">{{ group.title }}</h2>
      <ul class="skill-grid">
        <li v-for="skill in group.skills" :key="skill.name" class="surface-card">
          <img v-if="skill.icon" :src="publicPath(skill.icon)" alt="" width="46" height="46" loading="lazy" />
          <BeakerIcon v-else-if="skill.testing" class="skill-icon" aria-hidden="true" />
          <SparklesIcon v-else class="skill-icon" aria-hidden="true" />
          <p>{{ skill.name }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="scss">
.skill-group + .skill-group {
  margin-top: 32px;
}

.skill-grid {
  margin-top: 12px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(7.75rem, 100%), 1fr));
  gap: 12px;

  li {
    display: grid;
    align-content: start;
    justify-items: center;
    gap: 10px;
    padding: 18px 10px;
    text-align: center;
  }

  img,
  .skill-icon {
    width: 46px;
    height: 46px;
    object-fit: contain;
  }

  .skill-icon {
    color: var(--plum);
  }
}
</style>
