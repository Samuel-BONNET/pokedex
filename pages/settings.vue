<template>
  <div class="flex flex-col gap-4 w-fit mx-auto" :class="classes.card">
    <span class="text-3xl mx-auto" :class="classes.title">{{ text.settings.title }}</span>

    <span class="text-xl" :class="classes.title">{{ text.settings.visual }}</span>
    <div>
      <EnableBtn :text="`${text.option.theme} : ${layout}`" :action="toggleLayout" :textBtn="text.settings.switch" :buttonClass="classes.button" />
      <EnableBtn text="See twin games" :action="toggleGame" :enable="seeAllGames" :buttonClass="classes.button" />
    </div>

    <span class="text-xl" :class="classes.title">{{ text.settings.account }}</span>

    <div class="flex flex-col gap-2">
      <a type="button" @click="" class="text-xs font-bold text-red-600 hover:text-red-700 cursor-pointer underline">
        Réinitiliser le pokedex
      </a>
      <a type="button" @click="" class="text-xs font-bold text-red-600 hover:text-red-700 cursor-pointer underline">
        Supprimer le compte
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import {useTheme} from "~/composables/useTheme.ts";

const { seeAllGames, toggleGame } = useToggle()
const { text } = useLang()
const { layout, classes, toggleLayout } = useTheme()
</script>

<style scoped>

</style>