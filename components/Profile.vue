<script setup lang="ts">
const publicPath = usePublicPath()
</script>

<template>
  <figure class="surface-card profile">
    <img
      :src="publicPath('/profile-pics/profile.jpg')"
      width="700"
      height="700"
      alt="Josefina Estevez"
    />
    <figcaption>
      <p>Josefina Estevez</p>
      <span class="eyebrow">Senior Software Engineer</span>
    </figcaption>
  </figure>
</template>

<style scoped lang="scss">
.profile {
  width: min(100%, 280px);
  padding: 12px;

  img {
    width: 100%;
    height: auto;
    border-radius: 4px;
  }

  figcaption {
    padding: 10px 4px 4px;
  }

  @media (max-width: 759px) {
    display: flex;
    align-items: center;
    gap: 12px;
    width: fit-content;

    img {
      width: 64px;
    }

    figcaption {
      padding: 0;
    }
  }
}
</style>
