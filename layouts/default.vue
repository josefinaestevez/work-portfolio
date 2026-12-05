<template>
  <div class="flex min-h-screen flex-col">
    <a class="skip-link primary-link" href="#main">Skip to content</a>
    <NavBar />
    <main
      id="main"
      tabindex="-1"
      class="page-width flex-grow"
      :class="{ 'inner-page': !$route.meta.landing }"
    >
      <slot />
    </main>
    <Footer />
  </div>
</template>
