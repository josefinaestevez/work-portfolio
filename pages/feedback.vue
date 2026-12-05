<script setup lang="ts">
import { feedback } from '~/data/feedback'

useHead({
  title: 'Web Developer Portfolio | Feedback',
  meta: [
    {
      property: 'og:title',
      content: 'Web Developer Portfolio | Feedback',
    },
  ],
})
</script>

<template>
  <section aria-labelledby="feedback-title">
    <PageIntro
      eyebrow="From people I’ve worked with"
      title="Feedback &amp; reviews"
      title-id="feedback-title"
      lead="Read what colleagues, clients, and partners have to say about working together."
    />
    <div class="grid items-start gap-5 md:grid-cols-2">
      <CardsFeedback
        v-for="entry in feedback"
        :key="entry.id"
        :feedback="entry"
      />
    </div>
  </section>
</template>
