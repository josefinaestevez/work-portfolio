<script setup>
import { feedback } from '~/data/feedback'

const publicPath = usePublicPath()
const selectedFeedback = feedback.filter((entry) => entry.excerpt)
const { siteUrl } = useRuntimeConfig().public
const jsonLd = {
  '@context': 'https://schema.org/',
  '@type': 'WebSite',
  name: 'Software Engineer Portfolio | Josefina Estevez',
  author: {
    '@type': 'Person',
    '@id': '#josefinaestevez',
  },
  url: `${siteUrl}/`,
  description:
    "Personal Portfolio Website. Hi, I am Josefina Estevez. I'm a Senior Software Engineer based in Barcelona, Spain, building AI products and product-driven web applications.",
  keywords:
    'Software Engineer, Senior Software Engineer, AI Engineer, Full Stack Developer, Web Developer',
  image: `${siteUrl}/profile-pics/profile.webp`,
}
const personJson = {
  '@context': 'https://schema.org/',
  '@type': 'Person',
  '@id': '#josefinaestevez',
  name: 'Josefina Estevez',
  email: 'josefinaestevez91@gmail.com',
  url: `${siteUrl}/`,
}
useHead({
  script: [
    {
      children: JSON.stringify(jsonLd),
      type: 'application/ld+json',
    },
    {
      children: JSON.stringify(personJson),
      type: 'application/ld+json',
    },
  ],
})
definePageMeta({
  landing: true,
})
</script>
<template>
  <div>
    <section class="hero" aria-labelledby="name">
      <div>
        <p class="eyebrow">Senior Software Engineer · Barcelona</p>
        <h1 id="name">Josefina <span>Estevez.</span></h1>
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
          <h2 id="work-title">My work</h2>
        </div>
        <NuxtLink class="text-link" to="/projects">
          Browse personal projects <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
      <div class="home-grid">
        <article class="surface-card work-card">
          <div class="card-art" aria-hidden="true">
            <svg viewBox="0 0 360 143" preserveAspectRatio="xMidYMid slice">
              <rect width="360" height="143" fill="#eadbe5" />
              <g fill="none" stroke="#997a8d">
                <path
                  d="M75 41h54l40 32h53l42-31h20M76 101h55l38-28m54 0 42 27h19"
                />
                <circle cx="180" cy="73" r="44" stroke-dasharray="2 5" />
              </g>
              <g fill="#633552">
                <circle cx="75" cy="41" r="4" />
                <circle cx="76" cy="101" r="4" />
                <circle cx="284" cy="42" r="4" />
                <circle cx="284" cy="100" r="4" />
              </g>
              <rect
                x="162"
                y="55"
                width="36"
                height="36"
                rx="8"
                fill="#633552"
              />
              <path
                d="M180 63c0 5.5 4.5 10 10 10-5.5 0-10 4.5-10 10 0-5.5-4.5-10-10-10 5.5 0 10-4.5 10-10Z"
                fill="#fff5fb"
              />
            </svg>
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
              to="/about#career-timeline"
              aria-label="Career details for NaNLABS and Machine &amp; Folk"
            >
              Career details <span aria-hidden="true">→</span>
            </NuxtLink>
          </div>
        </article>

        <article class="surface-card work-card">
          <div class="card-art" aria-hidden="true">
            <svg viewBox="0 0 360 143" preserveAspectRatio="xMidYMid slice">
              <rect width="360" height="143" fill="#27212d" />
              <path
                d="M36 64v15m10-30v45m10-51v57m10-38v20m10-28v36m10-21v6m187-10v14m10-26v38m10-49v62m10-43v26m10-38v52m10-35v18"
                stroke="#bca9bf"
                stroke-width="2"
                opacity=".58"
              />
              <text
                x="180"
                y="83"
                text-anchor="middle"
                fill="#fcf5f8"
                font-family="system-ui, sans-serif"
                font-weight="680"
                font-size="31"
                letter-spacing="7"
              >
                TIDAL
              </text>
            </svg>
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
              to="/about#career-timeline"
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
          <h2 id="selected-feedback-title">What colleagues say</h2>
        </div>
        <NuxtLink class="text-link" to="/feedback">
          All feedback <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
      <div class="home-grid">
        <CardsFeedback
          v-for="entry in selectedFeedback"
          :key="`${entry.author.firstName} ${entry.author.lastName}`"
          :feedback="entry"
          compact
        />
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss" src="~/assets/css/portfolio-home.scss"></style>
