import type { Post } from "~~/shared/types/post";

export default defineEventHandler(async (): Promise<Post[]> => {
  const data = await $fetch<Post[]>(
    "https://playground.mockoon.com/posts?limit=10"
  );
  return data;
});
