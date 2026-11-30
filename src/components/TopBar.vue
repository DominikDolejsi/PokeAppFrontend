<script setup lang="ts"></script>

<template>
  <div class="TopBarContainer">
    <RouterLink class="searchButton" :to="{ name: 'pokedexSearch' }"
      >Search</RouterLink
    >
    <div class="barContainer">
      <div class="topBarBorder"></div>
      <div class="topBar"></div>
    </div>
    <div class="bigLed">
      <div class="outerCircle"></div>
      <div class="innerCircle"></div>
      <div class="whiteDot"></div>
    </div>
    <div class="miniLed">
      <div class="miniLedOne"></div>
      <div class="miniLedTwo"></div>
      <div class="miniLedThree"></div>
    </div>
  </div>
</template>

<style lang="css">
.TopBarContainer {
  position: fixed;
  top: 0px;
  width: 100%;
  display: grid;
  grid-template-rows: auto auto auto;
  grid-template-columns: auto;
  /*pointer-events: none;*/
}

.barContainer {
  display: grid;
  grid-column: 1 / 2;
  grid-row: 1 / 4;
}

.topBarBorder {
  width: 100%;
  height: clamp(72px, 36vw, 96px);
  background: black;
  grid-column: 1 / 2;
  grid-row: 1 / 2;

  --t: clamp(12px, 6vw, 16px);
  --r: calc(1.5 * var(--t));
  --s: calc(2 * var(--t));
  --slide-ratio: calc(2 * var(--s) + clamp(32px, 16vw, 64px) + 1px);
  clip-path: shape(
    from 0 0,
    line to 100% 0,
    line to 100% calc(50% + 1px),
    line to var(--slide-ratio) calc(50% + 1px),
    curve by calc(-1 * var(--s)) var(--r) with calc(-0.8 * var(--s))
      calc(0.2 * var(--r)),
    curve by calc(-1 * var(--s)) var(--r) with calc(-0.2 * var(--s))
      calc(0.8 * var(--r)),
    line to 0 100%
  );
}

.topBar {
  width: calc(100% - 2px);
  height: calc(clamp(72px, 36vw, 96px) - 2px);
  align-self: center;
  justify-self: center;
  background: var(--pokedex-red);
  grid-column: 1 / 2;
  grid-row: 1 / 2;

  --t: clamp(12px, 6vw, 16px);
  --r: calc(1.5 * var(--t));
  --s: calc(2 * var(--t));
  --slide-ratio: calc(2 * var(--s) + clamp(32px, 16vw, 64px));
  clip-path: shape(
    from 0 0,
    line to 100% 0,
    line to 100% 50%,
    line to var(--slide-ratio) 50%,
    curve by calc(-1 * var(--s)) var(--r) with calc(-0.8 * var(--s))
      calc(0.2 * var(--r)),
    curve by calc(-1 * var(--s)) var(--r) with calc(-0.2 * var(--s))
      calc(0.8 * var(--r)),
    line to 0 100%
  );
}

.bigLed {
  display: grid;
  grid-template-rows: auto;
  grid-template-columns: auto;
  grid-column: 1 / 2;
  grid-row: 1 / 4;
  justify-self: start;
  align-self: start;
  padding-left: min(4vw, 12px);
  padding-top: min(4vw, 12px);
}

.outerCircle {
  background: white;
  width: calc(min(64px, 20vw) + 8px);
  height: calc(min(64px, 20vw) + 8px);
  grid-column: 1 / 2;
  grid-row: 1 / 2;
  align-self: center;
  justify-self: center;
  z-index: 1;
  border-radius: 100%;
  border: solid black 1px;
}

.innerCircle {
  background: turquoise;
  width: min(64px, 20vw);
  height: min(64px, 20vw);
  grid-column: 1 / 2;
  grid-row: 1 / 2;
  align-self: center;
  justify-self: center;
  z-index: 1;
  border-radius: 100%;
  border: solid black 1px;
  box-shadow: inset #00000025 -0.25rem -0.3rem 0.1rem 0.4rem;
}

.whiteDot {
  background: white;
  width: min(24px, 8vw);
  height: min(24px, 8vw);
  grid-column: 1 / 2;
  grid-row: 1 / 2;
  align-self: center;
  justify-self: center;
  margin-top: -35%;
  margin-left: -25%;
  z-index: 1;
  border-radius: 100%;
  filter: blur(4px);
}

.miniLed {
  background: white;
  display: grid;
  grid-column: 1 / 2;
  grid-row: 1 / 2;
  justify-content: start;
  gap: 8px;
  padding-top: 8px;
  padding-left: clamp(64px, 32vw, 96px);
}

.miniLed > div {
  grid-row: 1 / 2;
  width: min(16px, 4vw);
  height: min(16px, 4vw);
  border-radius: 100%;
  z-index: 1;
  box-shadow: inset #00000025 -0.1rem -0.15rem 0 0.1rem;
  border: solid black 1px;
}

.miniLedOne {
  background: var(--small-diode-red);
}
.miniLedTwo {
  background: var(--small-diode-yellow);
}
.miniLedThree {
  background: var(--small-diode-green);
}

.searchButton {
  grid-column: 1 / 2;
  grid-row: 1 / 2;
  z-index: 1;
  justify-self: end;
  margin: 0.5rem;

  user-select: none;
  text-decoration: none;
  color: var(--black);
  text-align: center;

  background: var(--light-grey);
  width: 5rem;
  border: solid black 1px;
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: var(--fs-medium);
}
</style>
