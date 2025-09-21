<script setup lang="ts">
import type { User } from "~~/shared/types/user";

const { data: users } = await useFetch<User[]>("/api/users");
</script>

<template>
  <aside v-if="users">
    <h4>Консультация эксперта</h4>

    <nav>
      <img
        v-for="el in users"
        :key="el.id"
        :src="el.profilePicture"
        :alt="el.name"
      />
    </nav>

    <button>Получить консультацию</button>

    <icons-arrow></icons-arrow>
  </aside>
</template>

<style scoped lang="scss">
aside {
  background-color: var(--color-primary-accent);
  border-radius: 14px 14px 0 14px;
  display: grid;
  gap: 20px;
  height: fit-content;
  inset: 50% 20px 50% auto;
  max-width: 280px;
  padding: 3px 3px 20px;
  place-items: center;
  position: fixed;
  transform: translateY(-50%);

  h4,
  button {
    display: none;
  }

  nav {
    display: flex;
    flex-direction: column;
    margin: 0 0 20px 0;

    img {
      margin: 0 0 -20px 0;
      animation: slideIn 0.6s ease-out forwards;
      transform: translateY(100px);
      opacity: 0;
    }
  }

  img {
    aspect-ratio: 1;
    border-radius: 12px;
    border: 3px solid var(--color-primary-accent);
    object-fit: cover;
    width: 64px;

    &:nth-child(1) { animation-delay: 0.1s; }
    &:nth-child(2) { animation-delay: 0.2s; }
    &:nth-child(3) { animation-delay: 0.3s; }
    &:nth-child(4) { animation-delay: 0.4s; }
    &:nth-child(5) { animation-delay: 0.5s; }
  }

  @keyframes slideIn {
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  &:hover {
    border-radius: 14px 0 0 14px;
    padding: 20px;

    h4 {
      text-align: center;
    }

    h4,
    button {
      display: block;
    }

    nav {
      flex-direction: row;

      img {
        margin: 0 -8px -20px;
        transform: translateY(0);
        opacity: 1;
      }
    }

    svg {
      display: none;
    }
  }
}
</style>
