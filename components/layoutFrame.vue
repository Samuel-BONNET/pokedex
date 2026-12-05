<template>
  <div :class="themeClassesMainBackground"
       :style="themeBackgroundImage ? { backgroundImage: `url('${img.background}')` } : undefined"
       class="fixed inset-0 -z-10 bg-repeat-y bg-size-[100%_auto]" />

  <div class="relative z-10 flex min-h-screen flex-col" :class="shellClasses">
    <Header />

    <div class="grid grow grid-cols-3">
      <main class="col-span-3">
        <slot />
      </main>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import type { LayoutName } from '~/composables/useTheme'

const props = defineProps<{ variant: LayoutName }>()

const { img, themeClassesMainBackground, themeBackgroundImage } = useLang()
const { variants } = useTheme()

const shellClasses = computed(() => variants[props.variant].shell)
</script>

<style scoped>

</style>
