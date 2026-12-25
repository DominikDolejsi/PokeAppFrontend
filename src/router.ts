import {
  createRouter,
  createWebHistory,
  RouteLocationNormalizedLoadedGeneric,
} from "vue-router";

import Pokedex from "./views/Pokedex.vue";
import NotFound from "./views/NotFound.vue";
import PokedexSearch from "./views/PokedexSearch.vue";

declare module "vue-router" {
  interface RouteMeta {
    transition?: string;
  }
}

const routes = [
  { path: "/", redirect: "/pokedex" },
  { path: "/pokedex", redirect: "/pokedex/1" },
  {
    path: "/pokedex/:index",
    name: "pokedex",
    component: Pokedex,
    props: (route: RouteLocationNormalizedLoadedGeneric) => ({
      index: Number(route.params.index),
    }),
  },
  {
    path: "/pokedex/search",
    name: "pokedexSearch",
    component: PokedexSearch,
  },
  { path: "/:pathMatch(.*)*", name: "NotFound", component: NotFound },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: (to, from, _savedPosition) => {
    if (to.name === "pokedexSearch" || from.name === "pokedexSearch") {
      return new Promise((resolve, _reject) => {
        setTimeout(() => {
          resolve({ left: 0, top: 0, behavior: "smooth" });
        }, 600);
      });
    } else {
      return { left: 0, top: 0, behavior: "smooth" };
    }
  },
});

router.afterEach((to, from) => {
  if (to.name === "pokedexSearch" && from.name === "pokedex") {
    to.meta.transition = "slide-down";
  }
  if (to.name === "pokedex" && from.name === "pokedexSearch") {
    to.meta.transition = "slide-left";
  }
});

export default router;
