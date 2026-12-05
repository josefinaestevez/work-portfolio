<script setup>
const skills = [
  {
    imgUrl: '/skills/javascript.svg',
    name: 'JavaScript',
    width: 150,
    height: 150,
  },
  {
    imgUrl: '/skills/typescript.svg',
    name: 'TypeScript',
    width: 150,
    height: 150,
  },
  {
    imgUrl: '/skills/vuejs.svg',
    name: 'Vue',
    width: 150,
    height: 150,
  },
  {
    imgUrl: '/skills/nuxtjs.svg',
    name: 'NuxtJS',
    width: 150,
    height: 150,
  },
  {
    imgUrl: '/skills/html5.svg',
    name: 'HTML',
    width: 150,
    height: 150,
  },
  {
    imgUrl: '/skills/nodejs.svg',
    name: 'NodeJS',
    width: 150,
    height: 150,
  },
  {
    imgUrl: '/skills/git.svg',
    name: 'Git',
    width: 150,
    height: 150,
  },
  {
    imgUrl: '/skills/shopify.svg',
    name: 'Shopify',
    width: 150,
    height: 150,
  },
  {
    imgUrl: '/skills/python.svg',
    name: 'Python',
    width: 150,
    height: 150,
  },
  {
    imgUrl: '/skills/django.svg',
    name: 'Django',
    width: 150,
    height: 150,
  },
  {
    imgUrl: '/skills/mongodb.svg',
    name: 'MongoDB',
    width: 150,
    height: 150,
  },
  {
    imgUrl: '/skills/postgresql.svg',
    name: 'PostgreSQL',
    width: 150,
    height: 150,
  },
  {
    imgUrl: '/skills/figma.png',
    name: 'Figma',
    width: 150,
    height: 150,
  },
  {
    imgUrl: '/skills/css.png',
    name: 'CSS',
    width: 150,
    height: 150,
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
    <Skills :skill-set="skills" />
  </NuxtLayout>
</template>
