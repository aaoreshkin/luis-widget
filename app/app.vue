<template>
  <main>
    <nuxt-page />
  </main>
</template>

<style>
@import "@fontsource-variable/exo-2";

:root {
  --color-primary: #fff;
  --color-primary-accent: #f4f6f9;
  --color-text: #333;
}

* {
  box-sizing: border-box;
  margin: 0;
}

a,
button {
  all: unset;
  cursor: pointer;
}

body {
  color: var(--color-text);
  font: 400 16px / 1.5 "Exo 2 Variable", sans-serif;
}

button,
.button {
  background-color: var(--color-primary);
  border-radius: 6px;
  border: 0;
  box-shadow: 0px 4px 20px 0px #7373731a;
  line-height: 1;
  padding: 20px;

  &:hover {
    background-color: color-mix(in srgb, var(--color-primary), transparent 50%);
  }
}

h3,
h4 {
  font-size: 23px;
  font-weight: 600;
}

h4 {
  line-height: 100%;
}

main {
  margin: auto;
  max-width: 1090px;
}
</style>
