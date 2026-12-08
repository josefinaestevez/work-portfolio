<script setup lang="ts">
import type { FeedbackEntry, Author } from "~/types";

const props = defineProps<{
  feedback: FeedbackEntry;
  compact?: boolean;
}>();

const quote = computed(() =>
  props.compact && props.feedback.excerpt ? props.feedback.excerpt : props.feedback.feedback
);

function formatDate(isoDate: string): string {
  const formatter = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  return formatter.format(new Date(isoDate));
}

function formatInitials(author: Author): string {
  return `${author.firstName[0]}${author.lastName[0]}`;
}

function formatName(author: Author): string {
  return `${author.firstName} ${author.lastName}`;
}
</script>
<template>
  <figure class="surface-card min-w-0 p-5 sm:p-7">
    <figcaption class="mb-5 flex flex-wrap items-center gap-3">
      <div
        aria-hidden="true"
        class="grid size-11 shrink-0 place-items-center rounded-full bg-tint font-serif text-plum"
      >
        {{ formatInitials(feedback.author) }}
      </div>
      <!-- The text moves below the initials when large text leaves it too little room -->
      <div class="min-w-0 flex-1 basis-24 [overflow-wrap:anywhere]">
        <!-- Home lists these under a section heading, the Feedback page under the page title -->
        <component :is="compact ? 'h3' : 'h2'" class="card-title">
          {{ formatName(feedback.author) }}
        </component>
        <p class="mt-1 text-sm text-muted">{{ feedback.author.role }} · {{ feedback.author.company }}</p>
        <time v-if="!compact" class="eyebrow" :datetime="feedback.givenAt">
          {{ formatDate(feedback.givenAt) }}
        </time>
      </div>
    </figcaption>
    <blockquote class="whitespace-pre-line text-muted">
      {{ quote }}
    </blockquote>
  </figure>
</template>
