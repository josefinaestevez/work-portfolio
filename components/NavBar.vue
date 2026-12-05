<script setup lang="ts">
import { Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'
import { site } from '~/data/site'

const route = useRoute()
const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)
const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Feedback', to: '/feedback' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
]

watch(
  () => route.path,
  () => {
    menuOpen.value = false
  }
)

function closeMenu() {
  if (!menuOpen.value) return

  menuOpen.value = false
  menuButton.value?.focus()
}

function onLinkClick(path: string) {
  if (route.path.toLowerCase() === path) closeMenu()
}
</script>

<template>
  <header class="site-bar page-width" @keydown.esc="closeMenu">
    <NuxtLink class="wordmark" to="/" @click="onLinkClick('/')">
      {{ site.name }}
    </NuxtLink>
    <button
      ref="menuButton"
      type="button"
      class="menu-toggle"
      aria-controls="main-navigation"
      :aria-expanded="menuOpen"
      @click="menuOpen = !menuOpen"
    >
      <XMarkIcon v-if="menuOpen" class="size-5" aria-hidden="true" />
      <Bars3Icon v-else class="size-5" aria-hidden="true" />
      <span class="sr-only">Menu</span>
    </button>
    <nav
      id="main-navigation"
      aria-label="Main"
      :class="{ 'menu-open': menuOpen }"
    >
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        @click="onLinkClick(link.to)"
      >
        {{ link.label }}
      </NuxtLink>
    </nav>
  </header>
</template>

<style scoped lang="scss">
.site-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  min-height: 76px;
  border-bottom: 1px solid var(--line);

  nav {
    display: flex;
    gap: clamp(12px, 2.5vw, 24px);
    font-size: 0.88rem;
  }

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }

  nav a[aria-current='page'] {
    color: var(--plum);
    text-decoration: underline;
    text-underline-offset: 0.25em;
  }
}

.menu-toggle {
  display: none;
  justify-content: center;
  align-items: center;
  width: 44px;
  height: 44px;
  border-radius: 4px;
  color: var(--plum-deep);

  &:hover {
    background: var(--tint);
  }

  &:focus-visible {
    outline: 2px solid var(--plum);
    outline-offset: 3px;
  }
}

.wordmark {
  font-weight: 720;
  letter-spacing: -0.025em;
}

@media (max-width: 760px) {
  .site-bar {
    min-height: 60px;
    flex-wrap: wrap;
    gap: 0 12px;
    padding-block: 8px;

    nav {
      display: none;
      flex: 1 0 100%;
      flex-direction: column;
      gap: 0;
      padding-top: 6px;
      margin-top: 8px;
      border-top: 1px solid var(--line);

      &.menu-open {
        display: flex;
      }

      a {
        padding-inline: 8px;
      }
    }
  }

  .menu-toggle {
    display: inline-flex;
  }

  .wordmark {
    font-size: 0.86rem;
  }
}
</style>
