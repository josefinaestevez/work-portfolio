<script setup>
// Shown for unknown URLs (GitHub Pages serves the generated 404.html) and unexpected errors.
const props = defineProps({
  error: {
    type: Object,
    required: true,
  },
})

const notFound = computed(() => props.error.statusCode === 404)
const heading = computed(() =>
  notFound.value ? 'Page not found' : 'Something went wrong'
)

useHead({
  title: () => `${heading.value} | Josefina Estevez`,
  meta: [{ name: 'robots', content: 'noindex' }],
})

const goHome = () => clearError({ redirect: '/' })
</script>

<template>
  <NuxtLayout name="default">
    <section aria-labelledby="error-title">
      <header class="page-intro">
        <p class="eyebrow">
          {{ notFound ? 'Error 404' : `Error ${error.statusCode || 500}` }}
        </p>
        <h1 id="error-title">{{ heading }}</h1>
        <p v-if="notFound">
          This page doesn’t exist or has moved. Try one of these instead.
        </p>
        <p v-else>
          Please try again, or head back to the home page.
        </p>
      </header>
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
