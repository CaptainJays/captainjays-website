import { stegaClean } from 'next-sanity'
import { cn } from '@/lib/utils'
import { Module } from '@/modules'
import { Headline } from '@/ui/brand/headline'
import CTAList from '@/ui/cta-list'
import type { CutoutName } from '@/ui/motion/food-layers'
import FlavorStage from './stage'

export default function ({
	eyebrow,
	title,
	text,
	ctas,
	hero,
	...props
}: {
	eyebrow?: string | null
	title?: string | null
	text?: string | null
	ctas?: any[] | null
	hero?: string | null
} & Record<string, any>) {
	return (
		<Module className={cn('relative isolate bg-navy text-white [--accent:var(--color-gold)]')} {...props}>
			<FlavorStage hero={(stegaClean(hero) as CutoutName) || 'bottle-lemonpepper'}>
				<div className="space-y-5 max-lg:text-center">
					{eyebrow && <p className="eyebrow text-gold">{stegaClean(eyebrow)}</p>}
					<Headline as="h2" text={title} className="h1" />
					{text && <p className="max-w-lg text-lg text-white/80 max-lg:mx-auto max-lg:text-base">{stegaClean(text)}</p>}
					<CTAList ctas={ctas} className="gap-3 max-lg:justify-center" />
				</div>
			</FlavorStage>
		</Module>
	)
}
