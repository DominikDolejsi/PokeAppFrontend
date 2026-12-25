<script setup lang="ts">
const { srcAvif, srcPng, pageName, index, generation } = defineProps<{
  srcPng: string;
  srcAvif: string;
  pageName: string;
  index: number;
  generation: number;
}>();
</script>

<template>
  <div class="container">
    <div
      class="background"
      :style="{
        background: `linear-gradient(white, var(--gen-${generation}-tr))`,
      }"
    ></div>
    <RouterLink
      class="imageLink"
      :to="{ name: pageName, params: { index: index } }"
    >
      <picture>
        <source type="image/avif" :srcset="srcAvif" />
        <img class="thumbnail" :src="srcPng" alt="" loading="lazy" />
      </picture>
    </RouterLink>
  </div>
</template>

<style lang="css" scoped>
.container {
  display: grid;
  width: 64px;
}

.imageLink {
  z-index: 1;
}

.thumbnail {
  width: 64px;
  height: 64px;
}

.background {
  position: absolute;
  width: 64px;
  height: 64px;
  filter: blur(6px);
}
</style>
