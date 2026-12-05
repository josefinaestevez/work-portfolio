<script setup>
const skillGroups = [
  {
    title: 'Frontend',
    skills: [
      { name: 'JavaScript', imgUrl: '/skills/javascript.svg' },
      { name: 'TypeScript', imgUrl: '/skills/typescript.svg' },
      { name: 'React', imgUrl: '/skills/react.svg' },
      { name: 'Next.js', imgUrl: '/skills/nextjs.svg' },
      { name: 'Vue', imgUrl: '/skills/vuejs.svg' },
      { name: 'NuxtJS', imgUrl: '/skills/nuxtjs.svg' },
      { name: 'HTML', imgUrl: '/skills/html5.svg' },
      { name: 'CSS', imgUrl: '/skills/css.png' },
    ],
  },
  {
    title: 'Backend and data',
    skills: [
      { name: 'NodeJS', imgUrl: '/skills/nodejs.svg' },
      { name: 'Python', imgUrl: '/skills/python.svg' },
      { name: 'Django', imgUrl: '/skills/django.svg' },
      { name: 'PostgreSQL', imgUrl: '/skills/postgresql.svg' },
      { name: 'MongoDB', imgUrl: '/skills/mongodb.svg' },
    ],
  },
  {
    title: 'AI',
    skills: [
      { name: 'Claude API' },
      { name: 'LLM agents' },
      { name: 'Agent evaluation' },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', imgUrl: '/skills/git.svg' },
      { name: 'Figma', imgUrl: '/skills/figma.png' },
      { name: 'Shopify', imgUrl: '/skills/shopify.svg' },
    ],
  },
]
useHead({
  title: 'Web Developer Portfolio | Skills',
  meta: [
    {
      property: 'og:title',
      content: 'Web Developer Portfolio | Skills',
    },
  ],
})
</script>
<template>
  <NuxtLayout name="default">
    <Skills :skill-groups="skillGroups" />
  </NuxtLayout>
</template>
