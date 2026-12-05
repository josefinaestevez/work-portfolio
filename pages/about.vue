<script setup lang="ts">
import { site } from '~/data/site'
import { timeline } from '~/data/career'
import { hobbies } from '~/data/hobbies'

usePageSeo({
  title: 'About',
  description: `About ${site.name}, a senior software engineer with 11+ years of experience in web applications, microservices, data platforms and AI products.`,
})
</script>
<template>
  <div>
    <PageIntro eyebrow="Software · Music · AI" title="About me" />
    <div class="about-overview">
      <Profile class="about-profile" />
      <div class="about-copy">
        <p class="mt-2">
          I'm a senior software engineer with 11+ years of experience who loves
          making things work and making them make sense. I’ve built web
          applications, microservices, and data platforms across music tech, and
          I now build AI products — LLM agents, evaluation tooling, and the
          platforms around them. Along the way I’ve also helped teams stay
          aligned, scoped features, and kept projects moving.
        </p>
        <p class="mt-2">
          I enjoy roles where I can code, lead, support product decisions, and
          collaborate closely with design, data, and other teams. Whether it’s
          building clean UIs or untangling tricky project requirements, I’m all
          in. Some tools and frameworks I’ve worked with recently:
        </p>

        <div class="about-skills">
          <ul>
            <li>TypeScript</li>
            <li>JavaScript</li>
            <li>React / Next.js</li>
            <li>Vue.js / Nuxt</li>
            <li>Node.js</li>
          </ul>
          <ul>
            <li>Python</li>
            <li>Claude API &amp; LLM agents</li>
            <li>PostgreSQL</li>
            <li>Jest / Vitest / Playwright</li>
            <li>
              And a healthy dose of debugging, testing, and documentation :)
            </li>
          </ul>
        </div>

        <p class="mt-2">
          Currently looking for opportunities where I can keep combining
          technical work with cross-functional collaboration — ideally within
          the music industry, which I’d love to stay connected to.
        </p>
      </div>
    </div>
    <section class="about-section" aria-labelledby="career-timeline">
      <h2 id="career-timeline" class="section-title scroll-mt-6">
        Career timeline
      </h2>
      <div class="mt-5 grid gap-4">
        <CardsCareer
          v-for="career in timeline"
          :key="career.id"
          :career-details="career"
        />
      </div>
    </section>
    <div class="about-section">
      <Hobbies :hobbies="hobbies" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.about-overview {
  display: grid;
  grid-template-areas: 'profile' 'copy';
  justify-items: start;
  gap: clamp(20px, 5vw, 56px);

  @screen md {
    grid-template-areas: 'copy profile';
    grid-template-columns: minmax(0, 1fr) minmax(200px, 280px);
  }
}

.about-profile {
  grid-area: profile;
}

.about-copy {
  grid-area: copy;
  max-width: 68ch;
  color: var(--muted);
}

.about-skills {
  display: grid;
  // Two lists side by side whenever each gets at least 11rem
  grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
  gap: 8px 24px;
  margin-block: 14px;

  ul {
    list-style: disc outside;
    padding-left: 1.1rem;
  }
}

.about-section {
  margin-top: clamp(32px, 6vw, 58px);
  padding-top: clamp(24px, 4vw, 38px);
  border-top: 1px solid var(--line);
}
</style>
