<template>
  <div class="flex min-h-screen flex-col">
    <NavBar />
    <main
      class="page-width flex-grow"
      :class="{ 'inner-page': !$route.meta.landing }"
    >
      <slot />
    </main>
    <Footer />
  </div>
</template>
