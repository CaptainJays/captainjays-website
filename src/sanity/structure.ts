import { IoFastFoodOutline } from 'react-icons/io5'
import { structureTool, type StructureBuilder } from 'sanity/structure'
import { ThListIcon } from '@sanity/icons/ThList'
import { DocumentIcon } from '@sanity/icons/Document'
import { EarthGlobeIcon } from '@sanity/icons/EarthGlobe'
import { EmptyIcon } from '@sanity/icons/Empty'
import { apiVersion } from './env'
import { singleton } from './lib/builders'
import { pageDirectoriesListItem } from './lib/page-directories'

/**
 * Menu → Fried / Fresh Market → its categories (in menu order) → that category's items.
 * Opening a category shows its items first and its own settings second; "New" in either
 * list starts the document already filed in that menu / category.
 */
function menuListItem(S: StructureBuilder, menu: 'fried' | 'fresh' | 'home', title: string) {
	return S.listItem()
		.id(`menu-${menu}`)
		.title(title)
		.icon(ThListIcon)
		.child(
			S.documentTypeList('menu.category')
				.title(`${title}: categories`)
				.apiVersion(apiVersion)
				.filter('_type == "menu.category" && menu == $menu')
				.params({ menu })
				.defaultOrdering([{ field: 'sortOrder', direction: 'asc' }])
				.initialValueTemplates([S.initialValueTemplateItem('menu.category-in-menu', { menu })])
				.child((categoryId) =>
					S.list()
						.title('Category')
						.items([
							S.listItem()
								.id('items')
								.title('Items')
								.icon(IoFastFoodOutline)
								.child(
									S.documentTypeList('menu.item')
										.title('Items')
										.apiVersion(apiVersion)
										.filter('_type == "menu.item" && category._ref == $categoryId')
										.params({ categoryId })
										.defaultOrdering([{ field: 'sortOrder', direction: 'asc' }])
										.initialValueTemplates([
											S.initialValueTemplateItem('menu.item-in-category', { categoryId }),
										]),
								),
							S.listItem()
								.id('settings')
								.title('Category settings')
								.icon(ThListIcon)
								.child(S.document().schemaType('menu.category').documentId(categoryId)),
						]),
				),
		)
}

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export default structureTool({
	structure: (S, context) =>
		S.list()
			.title('Structure')
			.items([
				S.divider().title('Global'),
				singleton(S, 'site').title('Site').icon(EarthGlobeIcon),
				S.documentTypeListItem('global-module').title('Global modules'),
				S.documentTypeListItem('skill').title('Skills'),

				S.divider().title('Pages'),
				S.documentTypeListItem('page').title('Pages').icon(DocumentIcon),
				pageDirectoriesListItem(S, context),

				S.divider().title('Restaurant'),
				S.listItem()
					.title('Menu')
					.icon(IoFastFoodOutline)
					.child(
						S.list()
							.title('Menu')
							.items([
								menuListItem(S, 'fried', 'Fried Menu'),
								menuListItem(S, 'fresh', 'Fresh Market Menu'),
								menuListItem(S, 'home', 'Homepage picks'),
								S.divider(),
								S.documentTypeListItem('menu.item').title('All menu items (search)'),
							]),
					),
				S.documentTypeListItem('location').title('Locations'),

				S.divider().title('Blog'),
				S.documentTypeListItem('blog.post').title('Posts'),
				S.documentTypeListItem('blog.category').title('Categories'),

				S.divider().title('Navigation'),
				S.documentTypeListItem('navigation'),
				S.documentTypeListItem('redirect').title('Redirects'),

				S.divider().title('References'),
				S.documentTypeListItem('announcement').title('Announcements'),
				S.documentTypeListItem('form').title('Forms'),
				S.documentTypeListItem('logo').title('Logos'),
				S.documentTypeListItem('person').title('People'),
				S.documentTypeListItem('quote').title('Quotes'),

				S.divider().title('Drafts'),
				S.listItem()
					.title('Drafts')
					.icon(EmptyIcon)
					.child(
						S.documentList()
							.title('Drafts')
							.apiVersion(apiVersion)
							.filter(
								'_originalId in path("drafts.**") && !(_type match "sanity.*")',
							),
					),
			]),
})
