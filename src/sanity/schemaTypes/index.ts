import type { SchemaPluginOptions } from 'sanity'
// modules
import accordionList from '@/modules/accordion-list/schema'
import blogIndex from '@/modules/blog-index/schema'
import blogPostContent from '@/modules/blog-post-content/schema'
import blogPostList from '@/modules/blog-post-list/schema'
import breadcrumbs from '@/modules/breadcrumbs/schema'
import callout from '@/modules/callout/schema'
import cardList from '@/modules/card-list/schema'
import customHtml from '@/modules/custom-html/schema'
import formModule from '@/modules/form-module/schema'
import heroCover from '@/modules/hero.cover/schema'
import heroSplit from '@/modules/hero.split/schema'
import imageGallery from '@/modules/image-gallery/schema'
import logoList from '@/modules/logo-list/schema'
import personList from '@/modules/person-list/schema'
import prose from '@/modules/prose/schema'
import quoteList from '@/modules/quote-list/schema'
import searchModule from '@/modules/search-module/schema'
import statList from '@/modules/stat-list/schema'
import stepList from '@/modules/step-list/schema'
import tabbedContent from '@/modules/tabbed-content/schema'
import featureSplit from '@/modules/feature-split/schema'
import heroCarousel from '@/modules/hero.carousel/schema'
import menuShowcase from '@/modules/menu-showcase/schema'
import promoCards from '@/modules/promo-cards/schema'
import storeFinder from '@/modules/store-finder/schema'
import ticker from '@/modules/ticker/schema'
import homeHero from '@/modules/home.hero/schema'
import homeMenuTabs from '@/modules/home.menu-tabs/schema'
import homeFeature from '@/modules/home.feature/schema'
import homePromoSlider from '@/modules/home.promo-slider/schema'
import homeBuilder from '@/modules/home.builder/schema'
import homeRewards from '@/modules/home.rewards/schema'
import homeBento from '@/modules/home.bento/schema'
import heroCentered from '@/modules/hero.centered/schema'
import splitBlocks from '@/modules/split-blocks/schema'
import ctaBand from '@/modules/cta-band/schema'
import blogNewsroom from '@/modules/blog-newsroom/schema'
// documents
import announcement from './documents/announcement'
import blogCategory from './documents/blog.category'
import blogPost from './documents/blog.post'
import form from './documents/form'
import globalModule from './documents/global-module'
import location from './documents/location'
import logo from './documents/logo'
import menuCategory from './documents/menu.category'
import menuItem from './documents/menu.item'
import navigation from './documents/navigation'
import page from './documents/page'
import person from './documents/person'
import quote from './documents/quote'
import redirect from './documents/redirect'
import site from './documents/site'
import skill from './documents/skill'
// objects
import cta from './objects/cta'
import link from './objects/link'
import linkList from './objects/link.list'
import megamenu from './objects/megamenu'
import metadata from './objects/metadata'
import moduleAttributes from './objects/module-attributes'
import sidebar from './objects/sidebar'
import table from './objects/table'

export const schema: SchemaPluginOptions = {
	types: [
		// documents
		site,
		skill,
		page,
		globalModule,
		blogPost,
		redirect,
		form,
		location,
		menuCategory,
		menuItem,
		// references
		announcement,
		blogCategory,
		logo,
		navigation,
		person,
		quote,

		// objects
		cta,
		link,
		linkList,
		megamenu,
		metadata,
		moduleAttributes,
		sidebar,
		table,

		// modules
		accordionList,
		blogIndex,
		blogPostContent,
		blogPostList,
		breadcrumbs,
		callout,
		cardList,
		customHtml,
		formModule,
		heroCover,
		heroSplit,
		imageGallery,
		logoList,
		personList,
		prose,
		quoteList,
		searchModule,
		statList,
		stepList,
		tabbedContent,
		featureSplit,
		heroCarousel,
		menuShowcase,
		promoCards,
		storeFinder,
		ticker,
		homeHero,
		homeMenuTabs,
		homeFeature,
		homePromoSlider,
		homeBuilder,
		homeRewards,
		homeBento,
		heroCentered,
		splitBlocks,
		ctaBand,
		blogNewsroom,
	],

	templates: (templates) => [
		...templates.filter(({ schemaType }) => !singletonTypes.includes(schemaType)),
		// "New" inside Menu → <menu> → <category> starts the doc already filed in the right place
		{
			id: 'menu.category-in-menu',
			title: 'Menu category',
			schemaType: 'menu.category',
			parameters: [{ name: 'menu', type: 'string' }],
			value: ({ menu }: { menu: string }) => ({ menu }),
		},
		{
			id: 'menu.item-in-category',
			title: 'Menu item',
			schemaType: 'menu.item',
			parameters: [{ name: 'categoryId', type: 'string' }],
			value: ({ categoryId }: { categoryId: string }) => ({
				category: { _type: 'reference', _ref: categoryId },
			}),
		},
	],
}

const singletonTypes = ['site']
