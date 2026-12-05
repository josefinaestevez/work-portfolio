<script setup lang="ts">
import { EnvelopeIcon, PaperClipIcon } from '@heroicons/vue/24/outline'
import { site } from '~/data/site'

const publicPath = usePublicPath()

usePageSeo({
  title: 'Contact',
  description: `Get in touch with ${site.name}, a software engineer in ${site.location}. Send an email or download the CV.`,
})
</script>
<template>
  <section id="contact" class="contact-grid" aria-labelledby="contact-title">
    <PageIntro
      :eyebrow="site.location"
      title="Get in touch"
      title-id="contact-title"
      lead="I’m interested in opportunities where I can build software, lead, and help others learn. If you’d like to work together or just say hello, drop me an email."
    >
      <div class="contact-actions">
        <a class="primary-link" :href="`mailto:${site.email}`">
          <EnvelopeIcon aria-hidden="true" class="size-5" /> Email me
        </a>
        <a
          class="text-link"
          :href="publicPath('/resume/CV_2025.pdf')"
          download="CV Josefina 2025 - Software Engineer"
        >
          <PaperClipIcon aria-hidden="true" class="size-5" /> Download CV
        </a>
      </div>
    </PageIntro>
    <figure class="contact-art">
      <img
        :src="publicPath('/undraw_personal_email.svg')"
        alt=""
        width="890"
        height="730"
      />
    </figure>
  </section>
</template>

<style scoped lang="scss">
.contact-grid {
  display: grid;
  align-items: center;
  gap: clamp(24px, 5vw, 64px);

  @media (min-width: 760px) {
    grid-template-columns: 1.15fr 1fr;
  }
}

.page-intro {
  margin-bottom: 0;
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
  margin-top: 24px;
}

.contact-art {
  display: grid;
  justify-items: center;
  padding: clamp(25px, 5vw, 52px);
  border-radius: 7px;
  background: var(--tint);

  img {
    width: 72%;
    height: auto;
  }
}
</style>
