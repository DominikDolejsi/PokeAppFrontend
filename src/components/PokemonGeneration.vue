<script setup lang="ts">
const { generation } = defineProps<{ generation: number }>();
</script>

<template>
  <div class="container" :style="{ background: `var(--gen-${generation})` }">
    {{ "Gen " + generation }}
  </div>
</template>

<style lang="css" scoped>
.container {
  font-size: var(--fs-small);
  border-radius: 64px;
  border: 1px solid black;
  padding-inline: clamp(0.25rem, 2vw, 0.5rem);
}
</style>
