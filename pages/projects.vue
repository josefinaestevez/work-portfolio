<script setup>
const projects = [
  {
    title: 'Veyra',
    imageUrl: '/projects/veyra.webp',
    description:
      'A bilingual (EN/ES) tarot app for self-reflection: guided three-card readings, AI-suggested reflection questions, and a personal reading journal with sign-in.',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Supabase',
      'Gemini API',
      'Tailwind CSS',
    ],
    urlLink: 'https://veyra-one.vercel.app/',
  },
  {
    title: 'Phase (MVP)',
    imageUrl: '/projects/phase.webp',
    description:
      'An astrology reflection app that calculates the planetary transits active in your birth chart today, using real ephemeris calculations and plain-language explanations.',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'astronomy-engine',
      'OpenStreetMap geocoding',
      'Tailwind CSS',
    ],
    urlLink: 'https://phase-sandy.vercel.app/',
  },
  {
    title: 'JOCHI',
    imageUrl: '/projects/jochi.webp',
    description:
      'Portfolio and booking site for my DJ/producer project: mixes with an embedded SoundCloud player, live event listings pulled from Resident Advisor, photo gallery, and press kit.',
    techStack: [
      'HTML',
      'CSS',
      'JavaScript',
      'Netlify Functions',
      'RA GraphQL API',
      'SoundCloud embeds',
    ],
    urlLink: 'https://jochimusica.netlify.app/',
  },
  {
    title: 'Neptu Goods',
    imageUrl: '/projects/neptu-goods.webp',
    description:
      'Co-founded a sustainable streetwear brand, offering high-quality, ethically made essentials.',
    techStack: [
      'Shopify',
      'Klaviyo',
      'Hoola',
      'Social Media Management',
      'Accounting and financial operations',
      'Copywriting',
    ],
    // The shop is no longer live; Instagram keeps the brand's work visible.
    instagramLink: 'https://www.instagram.com/neptu.goods/',
  },
]
useHead({
  title: 'Web Developer Portfolio | Personal Projects',
  meta: [
    {
      property: 'og:title',
      content: 'Web Developer Portfolio | Personal Projects',
    },
    {
      property: 'og:site_name',
      content: 'Web Developer Portfolio | Personal Projects',
    },
  ],
})
</script>
<template>
  <NuxtLayout name="default">
    <Projects :projects="projects" />
  </NuxtLayout>
</template>
