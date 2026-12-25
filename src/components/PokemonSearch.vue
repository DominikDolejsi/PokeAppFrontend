<script setup lang="ts">
import { useRouter } from "vue-router";
import { PokemonDB } from "../api/apiTypes";
import { getThumbnailAvifSrc, getThumbnailPngSrc } from "../utils";
import PokemonThumbnail from "./PokemonThumbnail.vue";
import { onMounted, ref, onUnmounted } from "vue";

const { pokemonData, pokemonEntries, pageName } = defineProps<{
  pokemonData: PokemonDB[];
  pokemonEntries: PokemonDB[];
  pageName: string;
}>();

const router = useRouter();

let windowScroll = 0;
let shownPokemonAmount = 72;
let ticking = false;
const testEntries = ref<PokemonDB[]>(
  pokemonEntries.slice(0, shownPokemonAmount),
);

onMounted(() => {
  window.addEventListener("scroll", onScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
});

const onScroll = (event: any) => {
  const lastknownPosition = window.scrollY + window.innerHeight;
  const maxScroll = document.body.scrollHeight;
  const scrollPercantage = lastknownPosition / maxScroll;
  const closeToScrollEnd = scrollPercantage > 0.7;
  const scrollDirectionDown = windowScroll < lastknownPosition;
  windowScroll = lastknownPosition;

  if (scrollDirectionDown && closeToScrollEnd) {
    if (!ticking) {
      setTimeout(() => {
        shownPokemonAmount += 24;
        testEntries.value.push(
          ...pokemonEntries.slice(shownPokemonAmount - 24, shownPokemonAmount),
        );
        ticking = false;
      }, 100);
    }

    ticking = true;
  }
};
</script>

<template>
  <div class="searchContainer">
    <div class="searchBar">
      <button class="backButton" @click="router.go(-1)">Back</button>
      <input class="searchInput" />
    </div>
    <div class="gridContainer">
      <PokemonThumbnail
        v-for="pokemon in testEntries"
        :pageName="pageName"
        :index="pokemon.index"
        :srcPng="getThumbnailPngSrc(pokemon.artwork)"
        :srcAvif="getThumbnailAvifSrc(pokemon.artwork)"
        :generation="pokemon.generation"
      />
    </div>
  </div>
</template>

<style lang="css" scoped>
.searchBar {
  position: sticky;
  top: 0;
  z-index: 2;
  display: grid;
  grid-template-rows: auto;
  justify-content: space-between;
  align-items: center;
  background: var(--pokedex-red);
  padding-block: 0.5rem;
  padding-inline: 2.5vw;
}

.backButton {
  grid-column: 1 / 2;
  grid-row: 1 / 2;

  user-select: none;
  text-decoration: none;
  color: var(--black);
  text-align: center;

  background: var(--light-grey);
  width: min(20vw, 5rem);
  border: solid black 1px;
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: var(--fs-medium);
}

.searchInput {
  grid-column: 2 / 3;
  grid-row: 1 / 2;
  max-height: 1lh;
  width: 70vw;
}

.gridContainer {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(64px, 1fr));
  padding-inline: 2.5vw;
  padding-top: 0.5rem;
  justify-items: center;
  justify-content: space-between;
}
</style>
