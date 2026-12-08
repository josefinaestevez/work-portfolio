<script setup lang="ts">
import { Bars3Icon, XMarkIcon } from "@heroicons/vue/24/outline";
import { site } from "~/data/site";

const route = useRoute();
const menuOpen = ref(false);
const menuButton = ref<HTMLButtonElement | null>(null);
const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Feedback", to: "/feedback" },
  { label: "Skills", to: "/skills" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

watch(
  () => route.path,
  () => {
    menuOpen.value = false;
  }
);

function closeMenu() {
  if (!menuOpen.value) return;

  menuOpen.value = false;
  menuButton.value?.focus();
}

function onLinkClick(path: string) {
  // GitHub Pages serves inner pages with a trailing slash ("/about/").
  const current = route.path.toLowerCase().replace(/(.)\/+$/, "$1");
  if (current === path) closeMenu();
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
    <nav id="main-navigation" aria-label="Main" :class="{ 'menu-open': menuOpen }">
      <NuxtLink v-for="link in links" :key="link.to" :to="link.to" @click="onLinkClick(link.to)">
        {{ link.label }}
      </NuxtLink>
    </nav>
  </header>
</template>

<style scoped lang="scss">
.site-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0 12px;
  min-height: 60px;
  padding-block: 8px;
  border-bottom: 1px solid var(--line);

  nav {
    display: none;
    flex: 1 0 100%;
    flex-direction: column;
    margin-top: 8px;
    padding-top: 6px;
    border-top: 1px solid var(--line);
    font-size: 0.88rem;

    &.menu-open {
      display: flex;
    }
  }

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }

  nav a {
    padding-inline: 8px;
  }

  nav a[aria-current="page"] {
    color: var(--plum);
    text-decoration: underline;
    text-underline-offset: 0.25em;
  }

  // The row still wraps when large text leaves too little room, so links stay whole
  @screen md {
    gap: 12px;
    min-height: 76px;
    padding-block: 0;

    nav {
      display: flex;
      flex: 0 1 auto;
      flex-direction: row;
      flex-wrap: wrap;
      gap: clamp(12px, 2.5vw, 24px);
      margin-top: 0;
      padding-top: 0;
      border-top: 0;
    }

    nav a {
      padding-inline: 0;
    }
  }
}

.menu-toggle {
  display: inline-flex;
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

  @screen md {
    display: none;
  }
}

.wordmark {
  font-size: 0.86rem;
  font-weight: 720;
  letter-spacing: -0.025em;

  @screen md {
    font-size: 1rem;
  }
}
</style>
