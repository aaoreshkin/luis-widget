<template>
  <section>
    <nuxt-link to="/posts" class="button">Перейти к постам</nuxt-link>
  </section>
</template>

<style scoped lang="scss">
section {
  display: grid;
  height: 100vh;
  place-items: center;

  .button {
    background-color: var(--color-primary-accent);
  }
}
</style>
