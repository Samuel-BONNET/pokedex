export const useThemeMode = () => {
    const mode = useCookie<'modern' | 'retro'>('theme-mode', { default: () => 'retro' })

    const toggleMode = () => {
        mode.value = mode.value === 'modern' ? 'retro' : 'modern'
    }

    return { mode, toggleMode }
}