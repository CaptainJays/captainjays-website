import { stegaClean } from 'next-sanity'
import { Module } from '@/modules'
import type { Cta } from '@/sanity/types'
import Brush from '@/ui/highlighter/brush'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'
import Picker, { type PickerStep } from './picker'

type Choice = { _key: string; label?: string; detail?: string; image?: any; fried?: any; selected?: boolean }
type Step = { _key: string; title?: string; joiner?: string; text?: string; choices?: Choice[]; images?: any[] }

/**
 * You Buy, We Fry: pick it fresh (photo tiles) OR we season it (a list + the bottles)
 * AND we fry it (the fried version of the pick), then one line that sums up the pick and the button.
 * The heading sits in white on a blue brush stroke that paints in when it scrolls into view; a ™
 * in the heading text is set as a superscript inside the stroke.
 */
export default function ({
	heading,
	text,
	ctas,
	note,
	items,
	align,
	...props
}: {
	heading?: string
	text?: string
	ctas?: Cta[]
	note?: string
	items?: Step[]
	align?: string
	_key?: string
	_type?: string
}) {
	if (!items?.length) return null
	const id = `ybwf-${props._key}`
	const cta = ctas?.[0]
	const [mark, ...rest] = (heading ?? '').split('™')
	const trademark = rest.length > 0

	const steps: PickerStep[] = items.map((step, i) => {
		const images = (step.images ?? []).filter((img) => img?.asset)
		const last = i === items.length - 1
		return {
			key: step._key,
			title: stegaClean(step.title) ?? '',
			joiner: stegaClean(step.joiner) === 'and' ? 'and' : 'or',
			text: step.text,
			choices: (step.choices ?? []).map((c) => ({
				key: c._key,
				label: stegaClean(c.label) ?? '',
				detail: stegaClean(c.detail),
				selected: !!c.selected,
				image: c.image?.asset ? (
					<Img image={c.image} width={480} sizes="(max-width: 767px) 45vw, 220px" alt="" loading="lazy" />
				) : null,
				fried: c.fried?.asset ? (
					<Img
						image={c.fried}
						width={1000}
						sizes="(max-width: 767px) 90vw, 440px"
						alt={stegaClean(c.fried.alt) ?? ''}
						loading="lazy"
					/>
				) : null,
			})),
			images: images.map((img, j) => (
				<Img
					key={j}
					image={img}
					width={last ? 1000 : 260}
					sizes={last ? '(max-width: 767px) 90vw, 440px' : '120px'}
					alt={stegaClean(img.alt) ?? ''}
					placeholder={last ? undefined : 'empty'}
					loading="lazy"
				/>
			)),
		}
	})

	return (
		<Module className="hp-ybwf" aria-labelledby={`${id}-title`} {...props}>
			<div className="hp-wrap">
				<div className="hp-ybwf__intro" data-align={stegaClean(align) === 'left' ? 'left' : 'center'}>
					<h2 className="hp-h2 hp-ybwf__heading" id={`${id}-title`}>
						<Brush>
							{trademark ? stegaClean(mark).trim() : heading}
							{trademark && <sup className="hp-tm">™</sup>}
						</Brush>
					</h2>
					{text && <p className="hp-lead">{text}</p>}
				</div>
				<Picker
					steps={steps}
					note={note}
					action={cta?.link && <SanityLink link={cta.link as SanityLinkType} className="hp-btn hp-btn--sq hp-btn--lg" />}
				/>
			</div>
		</Module>
	)
}
