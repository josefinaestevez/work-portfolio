<script setup lang="ts">
import type { NuxtError } from '#app'
import { site } from '~/data/site'

// Shown for unknown URLs (GitHub Pages serves the generated 404.html) and unexpected errors.
const props = defineProps<{
  error: NuxtError
}>()

const notFound = computed(() => props.error.statusCode === 404)
const heading = computed(() =>
  notFound.value ? 'Page not found' : 'Something went wrong'
)

useHead({
  title: () => heading.value,
  titleTemplate: `%s | ${site.name}`,
  meta: [{ name: 'robots', content: 'noindex' }],
})

// On a direct load of an unknown URL, the title and meta above are registered
// but never written to the document. Ask for another head render once mounted.
const head = injectHead()
onMounted(() => head.invalidate?.())

const goHome = () => clearError({ redirect: '/' })
</script>

<template>
  <NuxtLayout name="default">
    <section aria-labelledby="error-title">
      <PageIntro
        :eyebrow="notFound ? 'Error 404' : `Error ${error.statusCode || 500}`"
        :title="heading"
        title-id="error-title"
        :lead="
          notFound
            ? 'This page doesn’t exist or has moved. Try one of these instead.'
            : 'Please try again, or head back to the home page.'
        "
      />
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="button" class="primary-link" @click="goHome">
          Back to home
        </button>
        <NuxtLink class="text-link" to="/projects">Projects</NuxtLink>
        <NuxtLink class="text-link" to="/contact">Get in touch</NuxtLink>
      </div>
    </section>
  </NuxtLayout>
</template>
