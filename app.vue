<template>
  <LoadingPage :loading="loading" />

  <NuxtLayout :name="layout">
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
import {useGlobalLoader} from "~/composables/useGlobalLoader.ts";
import type { LayoutName } from '~/composables/useTheme.ts'

const { loading: globalLoading } = useGlobalLoader()
const loading = ref(false)

const route = useRoute()
const router = useRouter()
const { layout: layoutName } = useTheme()

const layout = computed<LayoutName | false>(() => route.meta.layout === false ? false : layoutName.value)

router.beforeEach(() => {
  loading.value = true
})

router.afterEach(() => {
  loading.value = false
})

const combinedLoading = computed(() => loading.value || globalLoading.value)
</script>