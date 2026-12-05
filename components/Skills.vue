<script setup>
import { SparklesIcon } from '@heroicons/vue/24/outline'

const publicPath = usePublicPath()

defineProps({
  skillGroups: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <section id="skills" aria-labelledby="skills-title">
    <header class="page-intro">
      <p class="eyebrow">My toolkit</p>
      <h1 id="skills-title">Technologies &amp; frameworks</h1>
      <p>A selection of tools I’ve used across web, data, and AI projects.</p>
    </header>
    <div v-for="group in skillGroups" :key="group.title" class="skill-group">
      <h2 class="eyebrow">{{ group.title }}</h2>
      <ul class="skill-grid">
        <li
          v-for="skill in group.skills"
          :key="skill.name"
          class="surface-card"
        >
          <img
            v-if="skill.imgUrl"
            :src="publicPath(skill.imgUrl)"
            alt=""
            width="46"
            height="46"
            loading="lazy"
          />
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
  grid-template-columns: repeat(auto-fit, minmax(124px, 1fr));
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
