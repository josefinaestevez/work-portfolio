<script setup lang="ts">
import type { FeedbackEntry, Author } from '~/types'

const props = defineProps({
  feedback: {
    type: Object as () => FeedbackEntry,
    required: true,
  },
  compact: Boolean,
})

const quote = computed(() =>
  props.compact && props.feedback.excerpt
    ? props.feedback.excerpt
    : props.feedback.feedback
)

function formatDate(isoDate: string): string {
  const formatter = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
  return formatter.format(new Date(isoDate))
}

function formatInitials(author: Author): string {
  return `${author.firstName[0]}${author.lastName[0]}`
}

function formatName(author: Author): string {
  return `${author.firstName} ${author.lastName}`
}
</script>
<template>
  <figure class="surface-card p-5 sm:p-7">
    <figcaption class="mb-5 flex items-center gap-3">
      <div
        aria-hidden="true"
        class="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--tint)] font-serif text-[var(--plum)]"
      >
        {{ formatInitials(feedback.author) }}
      </div>
      <div>
        <p class="card-title">
          {{ formatName(feedback.author) }}
        </p>
        <p class="mt-1 text-sm text-[var(--muted)]">
          {{ feedback.author.role }} · {{ feedback.author.company }}
        </p>
        <time v-if="!compact" class="eyebrow" :datetime="feedback.givenAt">
          {{ formatDate(feedback.givenAt) }}
        </time>
      </div>
    </figcaption>
    <blockquote class="whitespace-pre-line text-[var(--muted)]">
      {{ quote }}
    </blockquote>
  </figure>
</template>
