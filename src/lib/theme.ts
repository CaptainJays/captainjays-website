import { stegaClean } from 'next-sanity'

const THEME_CLASS = {
	cream: 'theme-cream',
	white: 'theme-white',
	blue: 'theme-blue',
	navy: 'theme-navy',
	gold: 'theme-gold',
	red: 'theme-blue',
} as const

export function themeClass(theme?: string | null, fallback: keyof typeof THEME_CLASS = 'cream') {
	const t = stegaClean(theme) as keyof typeof THEME_CLASS | undefined
	return THEME_CLASS[t && t in THEME_CLASS ? t : fallback]
}

export const isDark = (theme?: string | null) => ['blue', 'navy', 'red'].includes(stegaClean(theme) ?? '')
