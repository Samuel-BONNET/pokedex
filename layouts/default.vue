<script setup lang="ts">
const { layout } = useTheme()
</script>
<template>
  <LayoutFrame :variant="layout">
    <slot />
  </LayoutFrame>
</template>
