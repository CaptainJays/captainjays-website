import { defineField } from 'sanity'

export const THEMES = ['cream', 'white', 'blue', 'navy', 'gold'] as const
export type SectionTheme = (typeof THEMES)[number]

/** Section color theme picker shared by Captain Jay's modules. Only token names are stored. */
export default function themeField(initialValue: SectionTheme = 'cream', group = 'options') {
	return defineField({
		name: 'theme',
		title: 'Color theme',
		type: 'string',
		options: {
			list: [
				{ title: 'Cream', value: 'cream' },
				{ title: 'White', value: 'white' },
				{ title: 'Royal blue', value: 'blue' },
				{ title: 'Navy', value: 'navy' },
				{ title: 'Lemon pepper gold', value: 'gold' },
			],
			layout: 'radio',
			direction: 'horizontal',
		},
		initialValue,
		group,
	})
}

/** Section heading fields: eyebrow, title (with highlighted words), intro. */
export const headingFields = (group = 'content') => [
	defineField({ name: 'eyebrow', type: 'string', group }),
	defineField({
		name: 'title',
		type: 'string',
		description: 'Wrap words in *asterisks* to highlight them, e.g. "Fresh *fish*, hot *chicken*"',
		group,
	}),
	defineField({ name: 'intro', type: 'text', rows: 3, group }),
]
