<script setup lang="ts">
import { feedback } from '~/data/feedback'
import { site } from '~/data/site'

const publicPath = usePublicPath()
const selectedFeedback = feedback.filter((entry) => entry.excerpt)
const { siteUrl } = useRuntimeConfig().public
const jsonLd = {
  '@context': 'https://schema.org/',
  '@type': 'WebSite',
  name: `Software Engineer Portfolio | ${site.name}`,
  author: {
    '@type': 'Person',
    '@id': '#josefinaestevez',
  },
  url: `${siteUrl}/`,
  description: site.summary,
  keywords:
    'Software Engineer, Senior Software Engineer, AI Engineer, Full Stack Developer, Web Developer',
  image: `${siteUrl}/profile-pics/profile.webp`,
}
const personJson = {
  '@context': 'https://schema.org/',
  '@type': 'Person',
  '@id': '#josefinaestevez',
  name: site.name,
  email: site.email,
  url: `${siteUrl}/`,
}
useHead({
  script: [
    {
      innerHTML: JSON.stringify(jsonLd),
      type: 'application/ld+json',
    },
    {
      innerHTML: JSON.stringify(personJson),
      type: 'application/ld+json',
    },
  ],
})
usePageSeo({ title: site.name, description: site.description })
definePageMeta({
  landing: true,
})
</script>
<template>
  <div>
    <section class="hero" aria-labelledby="name">
      <div>
        <p class="eyebrow">{{ site.role }} · {{ site.city }}</p>
        <h1 id="name">
          {{ site.firstName }} <span>{{ site.lastName }}.</span>
        </h1>
        <p class="intro">
          I build AI products and web platforms, with a background in music
          tech.
        </p>
        <div class="actions">
          <a class="primary-link" href="#work">
            See my work <span aria-hidden="true">↓</span>
          </a>
          <NuxtLink class="text-link" to="/contact">Get in touch</NuxtLink>
        </div>
      </div>
      <figure class="hero-art">
        <img
          :src="publicPath('/smokey-background.webp')"
          width="1150"
          height="767"
          alt=""
          fetchpriority="high"
        />
        <figcaption class="eyebrow">Software · Music · AI</figcaption>
      </figure>
    </section>

    <section id="work" class="home-section" aria-labelledby="work-title">
      <div class="section-heading">
        <div>
          <p class="eyebrow">A few things I’ve built</p>
          <h2 id="work-title" class="section-title">My work</h2>
        </div>
        <NuxtLink class="text-link" to="/projects">
          Browse personal projects <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
      <div class="home-grid">
        <article class="surface-card work-card">
          <div class="card-art">
            <ArtRetailAnalytics />
          </div>
          <div class="card-copy">
            <p class="eyebrow">01 · NaNLABS / Machine &amp; Folk</p>
            <h3 class="card-title">AI for retail analytics</h3>
            <p class="description">
              Built agent features, evaluation tooling, and reports for a
              platform that answers questions about retail sales.
            </p>
            <NuxtLink
              class="text-link"
              to="/about#nanlabs"
              aria-label="Career details for NaNLABS and Machine &amp; Folk"
            >
              Career details <span aria-hidden="true">→</span>
            </NuxtLink>
          </div>
        </article>

        <article class="surface-card work-card">
          <div class="card-art">
            <ArtTidal />
          </div>
          <div class="card-copy">
            <p class="eyebrow">02 · TIDAL / Block</p>
            <h3 class="card-title">Web growth at TIDAL</h3>
            <p class="description">
              Worked with product, design, and data to improve signup flows and
              run acquisition and activation experiments.
            </p>
            <NuxtLink
              class="text-link"
              to="/about#tidal"
              aria-label="Career details for TIDAL"
            >
              Career details <span aria-hidden="true">→</span>
            </NuxtLink>
          </div>
        </article>

        <article class="surface-card work-card">
          <div class="card-art">
            <img
              :src="publicPath('/projects/veyra.webp')"
              width="1280"
              height="720"
              alt="Veyra tarot reading interface"
              loading="lazy"
            />
          </div>
          <div class="card-copy">
            <p class="eyebrow">03 · Personal project</p>
            <h3 class="card-title">Veyra</h3>
            <p class="description">
              A bilingual tarot app with guided readings, AI reflection prompts,
              and a private reading journal.
            </p>
            <a
              class="text-link"
              href="https://veyra-one.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Veyra live project"
            >
              Live project <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </div>
    </section>

    <section
      id="selected-feedback"
      class="home-section"
      aria-labelledby="selected-feedback-title"
    >
      <div class="section-heading">
        <div>
          <p class="eyebrow">Feedback</p>
          <h2 id="selected-feedback-title" class="section-title">
            What colleagues say
          </h2>
        </div>
        <NuxtLink class="text-link" to="/feedback">
          All feedback <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
      <div class="home-grid">
        <CardsFeedback
          v-for="entry in selectedFeedback"
          :key="entry.id"
          :feedback="entry"
          compact
        />
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss" src="~/assets/css/portfolio-home.scss"></style>
