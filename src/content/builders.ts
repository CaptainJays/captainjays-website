// Tiny helpers to write placeholder content in the same shape Sanity returns,
// so built-in pages and Sanity pages render through the exact same modules.

let n = 0
export const key = (prefix = 'k') => `${prefix}${(n++).toString(36)}`

export function cta(label: string, href: string, theme = 'action') {
	return {
		_key: key('cta'),
		_type: 'cta' as const,
		theme,
		link: { _type: 'link' as const, type: 'external' as const, label, external: href },
	}
}

/** Plain paragraphs -> Portable Text blocks */
export function pt(...paragraphs: string[]) {
	return paragraphs.map((text) => block(text))
}

export function block(text: string, style: 'normal' | 'h2' | 'h3' = 'normal') {
	return {
		_key: key('b'),
		_type: 'block' as const,
		style,
		markDefs: [],
		children: [{ _key: key('s'), _type: 'span' as const, marks: [], text }],
	}
}

export function mod<T extends string>(_type: T, fields: Record<string, any>) {
	return { _key: key('m'), _type, ...fields }
}
