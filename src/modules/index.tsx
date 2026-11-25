import type { Get } from '@sanity/codegen'
import { stegaClean } from 'next-sanity'
import AccordionList from '@/modules/accordion-list'
import BlogIndex from '@/modules/blog-index'
import BlogPostContent from '@/modules/blog-post-content'
import BlogPostList from '@/modules/blog-post-list'
import Breadcrumbs from '@/modules/breadcrumbs'
import Callout from '@/modules/callout'
import CardList from '@/modules/card-list'
import CustomHTML from '@/modules/custom-html'
import DealsGrid from '@/modules/deals-grid'
import EmbedSection from '@/modules/embed-section'
import FeatureGrid from '@/modules/feature-grid'
import FormModule from '@/modules/form-module'
import HeroCover from '@/modules/hero.cover'
import HeroBrand from '@/modules/hero.brand'
import HeroSplit from '@/modules/hero.split'
import ImageGallery from '@/modules/image-gallery'
import LocationFinder from '@/modules/location-finder'
import LogoList from '@/modules/logo-list'
import FlavorStage from '@/modules/flavor-stage'
import Marquee from '@/modules/marquee'
import MenuShowcase from '@/modules/menu-showcase'
import PersonList from '@/modules/person-list'
import PromoBanner from '@/modules/promo-banner'
import Prose from '@/modules/prose'
import QuoteList from '@/modules/quote-list'
import ReviewsWall from '@/modules/reviews-wall'
import SearchModule from '@/modules/search-module'
import StatList from '@/modules/stat-list'
import StepList from '@/modules/step-list'
import TabbedContent from '@/modules/tabbed-content'
import type { DynamicFetchOptions } from '@/sanity/lib/live'
import type {
	BLOG_POST_QUERY_RESULT,
	ModuleAttributes,
	PAGE_QUERY_RESULT,
} from '@/sanity/types'

const MODULES_MAP = {
	'accordion-list': AccordionList,
	'blog-index': BlogIndex,
	'blog-post-content': BlogPostContent,
	'blog-post-list': BlogPostList,
	breadcrumbs: Breadcrumbs,
	callout: Callout,
	'card-list': CardList,
	'custom-html': CustomHTML,
	'deals-grid': DealsGrid,
	'embed-section': EmbedSection,
	'feature-grid': FeatureGrid,
	'flavor-stage': FlavorStage,
	'form-module': FormModule,
	'hero.cover': HeroCover,
	'hero.brand': HeroBrand,
	'hero.split': HeroSplit,
	'image-gallery': ImageGallery,
	'location-finder': LocationFinder,
	'logo-list': LogoList,
	marquee: Marquee,
	'menu-showcase': MenuShowcase,
	'person-list': PersonList,
	'promo-banner': PromoBanner,
	prose: Prose,
	'quote-list': QuoteList,
	'reviews-wall': ReviewsWall,
	'search-module': SearchModule,
	'stat-list': StatList,
	'step-list': StepList,
	'tabbed-content': TabbedContent,
} as const

export default function ({
	page,
	post,
	perspective,
	stega,
}: {
	page?: PAGE_QUERY_RESULT
	post?: BLOG_POST_QUERY_RESULT
} & Partial<DynamicFetchOptions>) {
	const modules = [page, post].flatMap((item) => item?.modules ?? [])

	const moduleSpecificProps = (module: ModuleProps) => {
		switch (module._type) {
			case 'blog-post-content':
				return { post }
			case 'breadcrumbs':
				return { currentPage: page || post }
			case 'blog-index':
			case 'blog-post-list':
			case 'location-finder':
				return { perspective, stega }
			default:
				return {}
		}
	}

	return (
		<>
			{modules?.map((module, i) => {
				if (!module) return null

				const Component = MODULES_MAP[
					module._type as keyof typeof MODULES_MAP
				] as React.ComponentType<any>

				if (!Component) return null

				return (
					<Component
						key={`${module._key}-${i}`}
						{...module}
						{...moduleSpecificProps(module)}
						isFirst={i === 0}
					/>
				)
			})}
		</>
	)
}

export type ModuleProps = Partial<
	Get<PAGE_QUERY_RESULT | BLOG_POST_QUERY_RESULT, 'modules', 0>
> & { attributes?: ModuleAttributes }

export function Module({
	as: As = 'section',
	_key,
	_type,
	attributes,
	children,
	isFirst: _isFirst,
	perspective: _perspective,
	stega: _stega,
	...props
}: Omit<ModuleProps, '_type' | '_key'> &
	React.HTMLAttributes<HTMLElement> & {
		as?: React.ElementType
		_type?: string
		_key?: string
		isFirst?: boolean
		perspective?: unknown
		stega?: unknown
	}) {
	const id = stegaClean(attributes?.uid) || `module-${_key}`
	const css = stegaClean(attributes?.scopedCss?.code)

	return (
		<As id={id} data-module={_type} hidden={attributes?.hidden} {...props}>
			{css && <style>{`@scope{${css}}`}</style>}
			{children}
		</As>
	)
}
