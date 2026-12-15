<template>
  <Component :is="currentView" :pokemon="pokemon" />
</template>

<style scoped>

</style>

<script setup lang="ts">
const route = useRoute()
const { mode } = useThemeMode()

const { data: pokemon } = await useFetch(`/api/pokemon/${route.params.id}`)

const ModernView = resolveComponent('ViewsDetailModern')
const RetroView = resolveComponent('ViewsDetailRetro')

const currentView = computed(() => mode.value === 'modern' ? ModernView : RetroView)
</script>