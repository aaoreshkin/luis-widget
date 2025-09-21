import type { User } from "~~/shared/types/user";

export default defineEventHandler(async (): Promise<User[]> => {
  const data = await $fetch<User[]>(
    "https://playground.mockoon.com/users?limit=3"
  );
  return data;
});
