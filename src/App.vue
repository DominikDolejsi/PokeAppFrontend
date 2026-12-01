<script setup lang="ts"></script>

<template>
  <RouterView v-slot="{ Component, route }">
    <Transition :name="route.meta.transition || 'fade'">
      <component :is="Component" />
    </Transition>
  </RouterView>
</template>

<style lang="css">
.slide-down-enter-active {
  z-index: 2;
}

.slide-down-enter-active,
.slide-down-leave-active {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  transition: transform 1s ease;
}

.slide-down-enter-from {
  transform: translateY(-100vh);
}

.slide-down-enter-to {
  transform: translateY(0);
}

.slide-left-leave-active {
  z-index: 3;
}

.slide-left-enter-active,
.slide-left-leave-active {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  transition: transform 0.5s ease;
}

.slide-left-leave-from {
  transform: translateX(0);
}

.slide-left-leave-to {
  transform: translateX(-100vw);
}
</style>
