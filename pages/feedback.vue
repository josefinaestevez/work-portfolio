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
  <NuxtLayout name="default">
    <section aria-labelledby="feedback-title">
      <header class="page-intro">
        <p class="eyebrow">From people I’ve worked with</p>
        <h1 id="feedback-title">Feedback &amp; reviews</h1>
        <p>
          Read what colleagues, clients, and partners have to say about working
          together.
        </p>
      </header>
      <div class="grid items-start gap-5 md:grid-cols-2">
        <CardsFeedback
          v-for="entry in feedback"
          :key="`${entry.author.firstName} ${entry.author.lastName}`"
          :feedback="entry"
        />
      </div>
    </section>
  </NuxtLayout>
</template>
