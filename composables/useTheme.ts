import layouts from '~/data/layouts.json'

export type LayoutName = 'modern' | 'gameboy'

const LAYOUT_NAMES = Object.keys(layouts) as LayoutName[]

function normalizeLayout(value: unknown): LayoutName {
    return typeof value === 'string' && LAYOUT_NAMES.includes(value as LayoutName)
        ? value as LayoutName
        : 'modern'
}

export const useTheme = () => {
    const cookie = useCookie<LayoutName>('user_theme', {
        default: () => 'modern',
        maxAge: 60 * 60 * 24 * 365,
        path: '/',
        sameSite: 'lax',
        secure: useRequestURL().protocol === 'https:'
    })

    const layout = useState<LayoutName>('layout:name', () => normalizeLayout(cookie.value))

    watch(layout, (value) => {
        if (cookie.value !== value) cookie.value = value
    })

    const classes = computed(() => layouts[layout.value])

    function setLayout(name: LayoutName) {
        layout.value = normalizeLayout(name)
    }

    function toggleLayout() {
        setLayout(layout.value === 'modern' ? 'gameboy' : 'modern')
    }

    return {
        layout,
        classes,
        variants: layouts,
        layoutNames: LAYOUT_NAMES,
        setLayout,
        toggleLayout
    }
}
