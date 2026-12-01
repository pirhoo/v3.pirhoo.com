<template>
  <svg
    class="logo"
    viewBox="38 28 216 200"
    role="img"
    aria-label="pirhoo"
    :style="color ? { '--logo-bar': color } : undefined"
  >
    <path
      fill-rule="evenodd"
      fill="currentColor"
      d="M52,28 H140 A66,66 0 0 1 205.88,98 H52 Z M118,68 h40 V98 h-40 Z"
    />
    <path
      fill-rule="evenodd"
      fill="currentColor"
      d="M86,134 H226.50 A66,66 0 0 1 174,160 H150 V228 H86 Z"
    />
    <rect
      class="logo__bar"
      x="38"
      y="107"
      width="216"
      height="18"
    />
  </svg>
</template>

<script setup>
defineProps({
  color: { type: String, default: null }
})
</script>

<style lang="scss">
.logo {
  display: block;
  color: var(--bs-body-color);

  &__bar {
    fill: var(--logo-bar, #CB356B);
    transition: fill var(--motion-hover) ease;
  }
}
</style>
