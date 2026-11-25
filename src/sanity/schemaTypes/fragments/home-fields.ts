import { defineField } from 'sanity'

/** Image with hotspot, blur placeholder and alt text. */
export const photo = (name: string, extra: Record<string, any> = {}) =>
	defineField({
		name,
		type: 'image',
		options: { hotspot: true, metadata: ['lqip'] },
		fields: [
			defineField({
				name: 'alt',
				type: 'string',
				description: 'Describe the photo for screen readers. Leave empty if it is decorative.',
			}),
		],
		...extra,
	} as any)

/** Groq projection for an image with its asset (dimensions + lqip). */
export const PHOTO = `{ ..., asset-> }`
