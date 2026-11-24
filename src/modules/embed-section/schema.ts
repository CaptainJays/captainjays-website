import { defineArrayMember, defineField } from 'sanity'
import { PiBrowserDuotone } from 'react-icons/pi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import themeField, { headingFields } from '@/sanity/schemaTypes/fragments/theme'

export default defineModule({
	name: 'embed-section',
	title: 'Embedded form (careers, feedback…)',
	type: 'object',
	icon: PiBrowserDuotone,
	groups: [{ name: 'content', default: true }, { name: 'jobs' }, { name: 'options' }],
	fields: [
		...headingFields(),
		defineField({
			name: 'url',
			title: 'Form URL',
			type: 'url',
			description: 'The page to embed, e.g. https://captainjaysops.prime-techai.com/careers',
			validation: (Rule) => Rule.required().uri({ scheme: ['https'] }),
			group: 'content',
		}),
		defineField({
			name: 'frameTitle',
			type: 'string',
			description: 'Accessible name for the embedded form, e.g. "Job application"',
			group: 'content',
		}),
		defineField({
			name: 'buttonLabel',
			type: 'string',
			description: 'Label for the "open in a new tab" link',
			initialValue: 'Open the form in a new tab',
			group: 'content',
		}),
		defineField({
			name: 'perks',
			type: 'array',
			description: 'Short bullet points next to the form',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'perk',
					fields: [defineField({ name: 'title', type: 'string' }), defineField({ name: 'text', type: 'string' })],
					preview: { select: { title: 'title', subtitle: 'text' } },
				}),
			],
			group: 'content',
		}),
		defineField({
			name: 'jobs',
			title: 'Open roles',
			type: 'array',
			description: 'Listed on the page and sent to Google for Jobs',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'job',
					fields: [
						defineField({ name: 'title', type: 'string', validation: (Rule) => Rule.required() }),
						defineField({ name: 'pay', type: 'string', description: 'Shown text, e.g. "$13.73–$15.00/hr"' }),
						defineField({ name: 'payMin', type: 'number' }),
						defineField({ name: 'payMax', type: 'number' }),
						defineField({
							name: 'payUnit',
							type: 'string',
							options: { list: ['HOUR', 'YEAR'] },
							initialValue: 'HOUR',
						}),
						defineField({
							name: 'employmentType',
							type: 'string',
							options: { list: ['FULL_TIME', 'PART_TIME', 'TEMPORARY'] },
							initialValue: 'FULL_TIME',
						}),
						defineField({ name: 'description', type: 'text', rows: 3 }),
					],
					preview: { select: { title: 'title', subtitle: 'pay' } },
				}),
			],
			group: 'jobs',
		}),
		defineField({
			name: 'postedDate',
			type: 'date',
			description: 'When these roles were posted (required by Google for Jobs)',
			group: 'jobs',
		}),
		defineField({
			name: 'height',
			type: 'number',
			description: 'Form height in pixels (desktop)',
			initialValue: 900,
			group: 'options',
		}),
		themeField('cream'),
	],
	preview: {
		select: { title: 'title', url: 'url' },
		prepare: ({ title, url }) => ({ title: title?.replace(/\*/g, ''), subtitle: url }),
	},
})
