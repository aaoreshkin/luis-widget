<script setup lang="ts">
import type { Post } from "~~/shared/types/post";

const { data: posts } = await useFetch<Post[]>("/api/posts");
</script>

<template>
  <section v-if="posts">
    <article v-for="el in posts" :key="el.id">
      <h3>{{ el.title }}</h3>
      <p>
        {{ el.content }}
      </p>
    </article>

    <widget-CTE></widget-CTE>
  </section>
</template>

<style scoped lang="scss">
section {
  display: grid;
  gap: 20px;

  article {
    padding: 20px;
  }
}
</style>
