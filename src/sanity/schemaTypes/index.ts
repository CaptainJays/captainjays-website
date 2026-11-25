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
import dealsGrid from '@/modules/deals-grid/schema'
import embedSection from '@/modules/embed-section/schema'
import featureGrid from '@/modules/feature-grid/schema'
import formModule from '@/modules/form-module/schema'
import heroCover from '@/modules/hero.cover/schema'
import heroBrand from '@/modules/hero.brand/schema'
import heroSplit from '@/modules/hero.split/schema'
import imageGallery from '@/modules/image-gallery/schema'
import locationFinder from '@/modules/location-finder/schema'
import logoList from '@/modules/logo-list/schema'
import flavorStage from '@/modules/flavor-stage/schema'
import marquee from '@/modules/marquee/schema'
import menuShowcase from '@/modules/menu-showcase/schema'
import personList from '@/modules/person-list/schema'
import promoBanner from '@/modules/promo-banner/schema'
import prose from '@/modules/prose/schema'
import quoteList from '@/modules/quote-list/schema'
import reviewsWall from '@/modules/reviews-wall/schema'
import searchModule from '@/modules/search-module/schema'
import statList from '@/modules/stat-list/schema'
import stepList from '@/modules/step-list/schema'
import tabbedContent from '@/modules/tabbed-content/schema'
// documents
import announcement from './documents/announcement'
import blogCategory from './documents/blog.category'
import blogPost from './documents/blog.post'
import deal from './documents/deal'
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
import review from './documents/review'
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
		deal,
		review,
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
		dealsGrid,
		embedSection,
		featureGrid,
		formModule,
		heroCover,
		heroBrand,
		heroSplit,
		imageGallery,
		locationFinder,
		logoList,
		flavorStage,
		marquee,
		menuShowcase,
		personList,
		promoBanner,
		prose,
		quoteList,
		reviewsWall,
		searchModule,
		statList,
		stepList,
		tabbedContent,
	],

	templates: (templates) =>
		templates.filter(({ schemaType }) => !singletonTypes.includes(schemaType)),
}

const singletonTypes = ['site']
