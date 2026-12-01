<script setup lang="ts">
import { ref } from "vue";
import { PokemonType } from "../types";

const {
  backgroundColor,
  iconAlt,
  iconBackgroundColor,
  iconSrc,
  iconText,
  direction,
} = defineProps<{
  iconSrc: string;
  iconAlt: string;
  iconText: string | PokemonType;
  iconBackgroundColor: string | null;
  backgroundColor: string;
  direction: "left" | "right";
}>();

const expanded = ref(false);
const shrinking = ref(false);

const expand = () => {
  if (expanded.value || shrinking.value) return;
  expanded.value = true;
  if (expanded.value) {
    setTimeout(() => {
      expanded.value = false;
      shrinking.value = true;
      setTimeout(() => {
        shrinking.value = false;
      }, 1000);
    }, 1500);
  }
};
</script>

<template>
  <div
    @click="expand()"
    class="background"
    :class="{ expanded, shrinking }"
    :style="{
      background: backgroundColor,
      '--expanded-width': `${iconText.length}ch`,
      direction: direction === 'left' ? 'rtl' : 'ltr',
    }"
  >
    <img
      class="icon"
      :src="iconSrc"
      :alt="iconAlt"
      :style="{
        background: iconBackgroundColor ?? 'rgba(0, 0, 0, 0)',
      }"
    />
    <p
      class="typeName"
      :class="{ expanded }"
      :style="{
        [`margin-${direction}`]: '16px',
      }"
    >
      {{ iconText }}
    </p>
  </div>
</template>

<style lang="css" scoped>
.background {
  --size: calc(clamp(32px, 15vw, 64px) + 4px);
  display: grid;
  grid-template-columns: var(--size);
  grid-template-areas: "stack";
  max-width: var(--size);
  height: var(--size);
  border-radius: var(--size);
  transition: max-width 400ms ease-out;
  transition-delay: 0.25s;

  &.expanded {
    grid-template-columns: auto;
    max-width: 50vw;
    transition-delay: 0s;
  }

  &.shrinking {
    grid-template-columns: auto;
    transition-delay: 0s;
  }
}

.typeName {
  align-self: center;
  font-size: var(--fs-medium);
  font-weight: bold;
  color: black;
  transition: opacity 0.25s ease-in;
  opacity: 0;
  margin-inline: calc(clamp(32px, 15vw, 64px) + 6px);
  grid-area: stack;
}

.typeName.expanded {
  opacity: 1;
  transition-delay: 0.25s;
}

.icon {
  --size: clamp(32px, 15vw, 64px);
  width: var(--size);
  height: var(--size);
  border-radius: var(--size);
  margin: 2px;
  grid-area: stack;
}
</style>
