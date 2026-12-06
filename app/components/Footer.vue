<script setup lang="ts">
import { site } from '~/data/site'
</script>

<template>
  <footer class="site-footer">
    <div class="page-width footer-content">
      <p>{{ site.name }} · {{ site.location }}</p>
      <NuxtLink class="text-link" to="/contact">Get in touch</NuxtLink>
      <div class="social-links">
        <a
          :href="site.links.linkedin"
          aria-label="LinkedIn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconsLinkedInIcon />
        </a>
        <a
          :href="site.links.github"
          aria-label="GitHub"
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconsGithubIcon />
        </a>
        <a
          :href="site.links.instagram"
          aria-label="Instagram"
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconsInstaIcon />
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.site-footer {
  padding-block: 12px;
  background: var(--tint);
  color: var(--plum-deep);
}

.footer-content {
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 4px 16px;

  @screen md {
    flex-direction: row;
    align-items: center;
  }
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;

  a {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    width: 44px;
    min-height: 44px;
  }

  svg {
    width: 19px;
    height: 19px;
    fill: currentColor;
  }
}
</style>
