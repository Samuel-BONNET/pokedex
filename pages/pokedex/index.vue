<template>
  <Component :is="currentView" :pokemon="pokemon" />
</template>

<style scoped>

</style>

<script setup lang="ts">
const { mode } = useThemeMode()
const { data: pokemon } = await useFetch('/api/pokemon')

const ModernView = resolveComponent('ViewsIndexModern')
const RetroView = resolveComponent('ViewsIndexRetro')

const currentView = computed(() => mode.value === 'modern' ? ModernView : RetroView)


</script>
