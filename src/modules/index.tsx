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
import FeatureSplit from '@/modules/feature-split'
import FormModule from '@/modules/form-module'
import HeroCarousel from '@/modules/hero.carousel'
import MenuShowcase from '@/modules/menu-showcase'
import PromoCards from '@/modules/promo-cards'
import StoreFinder from '@/modules/store-finder'
import Ticker from '@/modules/ticker'
import HomeHero from '@/modules/home.hero'
import HomeMenuTabs from '@/modules/home.menu-tabs'
import HomeFeature from '@/modules/home.feature'
import HomePromoSlider from '@/modules/home.promo-slider'
import HomeBuilder from '@/modules/home.builder'
import HomeRewards from '@/modules/home.rewards'
import HomeBento from '@/modules/home.bento'
import HeroCentered from '@/modules/hero.centered'
import SplitBlocks from '@/modules/split-blocks'
import CtaBand from '@/modules/cta-band'
import BlogNewsroom from '@/modules/blog-newsroom'
import HeroCover from '@/modules/hero.cover'
import HeroSplit from '@/modules/hero.split'
import ImageGallery from '@/modules/image-gallery'
import LogoList from '@/modules/logo-list'
import PersonList from '@/modules/person-list'
import Prose from '@/modules/prose'
import QuoteList from '@/modules/quote-list'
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
	'form-module': FormModule,
	'hero.cover': HeroCover,
	'hero.split': HeroSplit,
	'image-gallery': ImageGallery,
	'logo-list': LogoList,
	'person-list': PersonList,
	prose: Prose,
	'quote-list': QuoteList,
	'search-module': SearchModule,
	'stat-list': StatList,
	'step-list': StepList,
	'tabbed-content': TabbedContent,
	'feature-split': FeatureSplit,
	'hero.carousel': HeroCarousel,
	'menu-showcase': MenuShowcase,
	'promo-cards': PromoCards,
	'store-finder': StoreFinder,
	ticker: Ticker,
	'home.hero': HomeHero,
	'home.menu-tabs': HomeMenuTabs,
	'home.feature': HomeFeature,
	'home.promo-slider': HomePromoSlider,
	'home.builder': HomeBuilder,
	'home.rewards': HomeRewards,
	'home.bento': HomeBento,
	'hero.centered': HeroCentered,
	'split-blocks': SplitBlocks,
	'cta-band': CtaBand,
	'blog-newsroom': BlogNewsroom,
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
			case 'blog-newsroom':
			case 'blog-post-list':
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
				] as React.ComponentType

				if (!Component) return null

				return (
					<Component
						key={`${module._key}-${i}`}
						{...module}
						{...moduleSpecificProps(module)}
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
	...props
}: Omit<ModuleProps, '_type' | '_key'> &
	React.HTMLAttributes<HTMLElement> & {
		as?: React.ElementType
		_type?: string
		_key?: string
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
