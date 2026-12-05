<script setup>
const hobbies = [
  {
    title: 'Music',
    text: 'DJing and studying music production are my creative outlets, where I experiment with beats and sounds.',
    image: '/hobbies/music.webp',
  },
  {
    title: 'Tarot & Astrology',
    text: 'Using tarot and astrology as tools for reflection, and building side projects around them, like Veyra and Phase.',
    image: '/hobbies/tarot-astrology.webp',
  },
  {
    title: 'Travel',
    text: 'Exploring new places, cultures, and cuisines is my favorite way to recharge and gain new perspectives.',
    image: '/hobbies/travel.webp',
  },
]

const timeline = [
  {
    companyName:
      "<a href='https://www.nan-labs.com/' target='_blank'>NaNLABS</a>, full-time with <a href='https://machineandfolk.com/' target='_blank'>Machine &amp; Folk</a>",
    jobTitle: 'Senior Software Engineer',
    location: 'Barcelona, Spain (Remote)',
    duration: 'October 2025 - Present',
    jobScope: [
      'Machine & Folk is a boutique AI consultancy. I work full-time in its small product team, taking AI products from prototype to production for a global consumer-goods enterprise.',
      'AI business-intelligence platform: full-stack engineer on a Next.js/TypeScript platform where a Claude-based agent answers commercial questions over retail sales data. Worked on the agent, its evaluation tooling, reports and data features.',
      "Enterprise integration: worked on making the platform production-ready for the client, including Microsoft Entra sign-in for background jobs, read-only safeguards on database queries, and routing LLM calls through the client's AI gateway.",
      'AI compliance reviewer: built the evaluation runner and human-review screens for a product that checks marketing content against regulatory documents and produces traceable findings for sign-off.',
      'Data and internal tools: wrote PySpark pipelines that load retailer sales data, and built a Slack bot with memory and meeting-transcript features for a delivery-insights tool.',
    ],
    techStack: [
      'TypeScript',
      'Next.js',
      'React',
      'Node.js',
      'PostgreSQL',
      'Claude API',
      'Python',
    ],
  },
  {
    logo: '/work/block-white.webp',
    companyName:
      "<a class='underline-offset-2' href='https://tidal.com/' target='_blank'>TIDAL</a> (<a href='https://block.xyz/' target='_blank'>Block</a>)",
    jobTitle: 'Senior Software Engineer (L5 → L6)',
    location: 'Barcelona, Spain (Remote)',
    duration: 'May 2022 - December 2024',
    jobScope: [
      'TIDAL is a global music streaming platform owned by Block (formerly Square), a tech company founded by Twitter co-founder Jack Dorsey. TIDAL is known for its high-quality audio and artist-first philosophy.',
      'As part of the Web Growth team, I worked on user acquisition and activation initiatives, with a focus on improving signup flows, running experiments, and managing technical debt across our core frontend applications. The frontend was built using a microservices architecture, allowing for cross-team ownership and independent deployment of features. I collaborated closely with product, design, backend, QA, and data, and was promoted to Level 6 in recognition of my leadership and cross-functional impact.',
      'Promoted from Level 5 to Level 6 at Block within 2 years, through a rigorous company-wide promotion process requiring executive-level technical review. Recognized for driving complex initiatives, shaping engineering practices across teams, and consistently delivering high-quality results with organizational impact.',
    ],
    techStack: ['NuxtJS', 'VueJS', 'Express', 'Microservices', 'MongoDB'],
  },
  {
    logo: '/work/bmat.webp',
    location: 'Barcelona, Spain',
    companyName:
      "<a href='https://www.bmat.com/' target='_blank'>BMAT Music Innovators</a>",
    duration: 'May 2019 - April 2022',
    jobScope: [
      'Partnered with the VP to define project priorities and steer the team toward successful execution.',
      'Led the technical design and development of real-time data applications for the music industry, serving clients like record labels and music publishers.',
      'Optimized system performance to process millions of daily music usage events efficiently.',
    ],
    techStack: [
      'Python',
      'Django',
      'VueJS',
      'ClickHouse',
      'Apache Airflow',
      'AWS',
    ],
  },
  {
    logo: '/work/devsar.jpeg',
    location: 'La Plata, Argentina',
    logoBorderColor: '#7303C0',
    companyName:
      "DevsAr (Acquired after by <a href='https://www.ripio.com/' target='_blank'>Ripio</a>)",
    duration: 'April 2016 - April 2019',
    jobScope: [
      'Delivered diverse projects, including Torchweb (a platform for molecular design) and Find Your Trainer (a fitness marketplace).',
      'Worked directly with clients to define requirements and provide tailored solutions.',
    ],
    techStack: [
      'Python',
      'Django',
      'VueJS',
      'PostgreSQL',
      'GraphQL',
      'Stripe',
      'Ionic',
    ],
  },
  {
    companyName: 'Idees',
    location: 'La Plata, Argentina',
    duration: '2015 - 2016',
    jobScope: [
      'Developed multiple projects using the MEAN stack in a small team environment.',
      'Worked closely with designers and clients to deliver custom web solutions, handling both front-end and back-end development.',
    ],
    techStack: ['Node.js', 'MongoDB', 'AngularJS', 'Express'],
  },
  {
    companyName: 'Kiuno',
    location: 'La Plata, Argentina',
    duration: '2015 - 2016',
    jobScope: [
      'Developed an online system for managing office bookings and delays, with a notification system (SMS, email, and mobile app).',
    ],
    techStack: [
      'Smalltalk',
      'Pharo',
      'PostgreSQL',
      'Twilio',
      'Bootstrap',
      'JQuery',
    ],
  },
]

useHead({
  title: 'Web Developer Portfolio | About',
  meta: [
    {
      property: 'og:title',
      content: 'Web Developer Portfolio | About',
    },
    {
      property: 'og:site_name',
      content: 'Web Developer Portfolio | About',
    },
  ],
})
</script>
<template>
  <NuxtLayout name="default">
    <header class="page-intro">
      <p class="eyebrow">Software · Music · AI</p>
      <h1>About me</h1>
    </header>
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
          :key="career.companyName"
          :career-details="career"
        />
      </div>
    </section>
    <div class="about-section">
      <Hobbies :hobbies="hobbies" />
    </div>
  </NuxtLayout>
</template>

<style scoped lang="scss">
.about-overview {
  display: grid;
  grid-template-areas: 'profile' 'copy';
  justify-items: start;
  gap: clamp(20px, 5vw, 56px);

  @media (min-width: 760px) {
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
  gap: 8px 24px;
  margin-block: 14px;

  @media (min-width: 500px) {
    grid-template-columns: repeat(2, 1fr);
  }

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
