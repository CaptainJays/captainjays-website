import { PortableText } from 'next-sanity'
import { cn } from '@/lib/utils'
import { Module } from '@/modules'
import CustomHTML from '@/modules/custom-html'
import type { Prose } from '@/sanity/types'
import CTAList from '@/ui/cta-list'
import Sidebar from '@/ui/sidebar'
import TableOfContents from '@/ui/table-of-contents'
import AnchoredHeading from './anchored-heading'
import Code from './code'
import Image from './image'
import Table from './table'

export default function ({
	content,
	sidebar,
	headings,
	...props
}: Prose & React.ComponentProps<typeof TableOfContents>) {
	return (
		<Module
			className={cn(
				'section',
				sidebar && 'gap-lh flex max-md:flex-col md:items-start',
			)}
			{...props}
		>
			<Sidebar
				{...sidebar}
				headings={headings}
				className="max-md:p-ch max-md:bg-current/5"
			/>

			{/* long-form reading: headings step down from the display sizes used in section headers */}
			<article className="prose mx-auto w-full max-w-3xl [&_h2]:mt-12 [&_h2]:text-[clamp(1.75rem,1.45rem+1.2vw,2.5rem)] [&_h3]:mt-8 [&_h3]:text-[clamp(1.3rem,1.15rem+0.5vw,1.6rem)]">
				<PortableText
					value={content ?? []}
					components={{
						block: {
							h1: (node) => <AnchoredHeading as="h1" {...node} />,
							h2: (node) => <AnchoredHeading as="h2" {...node} />,
							h3: (node) => <AnchoredHeading as="h3" {...node} />,
							h4: (node) => <AnchoredHeading as="h4" {...node} />,
							h5: (node) => <AnchoredHeading as="h5" {...node} />,
							h6: (node) => <AnchoredHeading as="h6" {...node} />,
						},
						types: {
							image: Image,
							ctas: ({ value }) => <CTAList ctas={value.ctas} />,
							code: Code,
							table: Table,
							'custom-html': ({ value }) => <CustomHTML {...value} />,
						},
					}}
				/>
			</article>
		</Module>
	)
}
