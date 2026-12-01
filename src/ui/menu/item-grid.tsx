'use client'

import { useEffect, useRef, useState } from 'react'
import type { MenuItem } from '@/content/menu'
import MenuImage from './menu-image'
import OrderButton from './order-button'

type Vars = React.CSSProperties & Record<`--${string}`, string | number>

/** Chick-fil-A style item grid; tapping a photo opens the item details. */
export default function ItemGrid({
	items,
	menuTitle,
	fryFee,
}: {
	items: MenuItem[]
	menuTitle: string
	fryFee?: string
}) {
	const [open, setOpen] = useState<MenuItem | null>(null)

	return (
		<>
			<ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
				{items.map((item, i) => (
					<li key={item.id} data-reveal className="mn-rise" style={{ '--d': `${(i % 3) * 80}ms` } as Vars}>
						<article className="mn-item">
							<button
								type="button"
								onClick={() => setOpen(item)}
								className="mn-item__img mn-zoom"
								aria-haspopup="dialog"
								aria-label={`${item.name} details`}
							>
								<MenuImage
									slug={item.image}
									photo={item.photo}
									alt={item.name}
									priority={i < 3}
									sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
									className="size-full object-cover"
								/>
								{item.badge === 'new' && <span className="mn-tag absolute top-4 left-4">New</span>}
							</button>
							<div className="mn-item__row">
								<div className="min-w-0">
									<h3 className="mn-item__name">
										<button type="button" onClick={() => setOpen(item)} className="text-left hover:underline">
											{item.name}
										</button>
									</h3>
									{(item.sizes?.length || item.description) && (
										<p className="mn-item__meta">
											{item.sizes?.length ? item.sizes.join(' · ') : item.description}
										</p>
									)}
								</div>
								<OrderButton size="sm" className="shrink-0" ariaLabel={`Order ${item.name}`} />
							</div>
						</article>
					</li>
				))}
			</ul>
			<ItemDialog item={open} onClose={() => setOpen(null)} menuTitle={menuTitle} fryFee={fryFee} />
		</>
	)
}

function ItemDialog({
	item,
	onClose,
	menuTitle,
	fryFee,
}: {
	item: MenuItem | null
	onClose: () => void
	menuTitle: string
	fryFee?: string
}) {
	const ref = useRef<HTMLDialogElement>(null)

	useEffect(() => {
		const d = ref.current
		if (!d) return
		if (item && !d.open) d.showModal()
		if (!item && d.open) d.close()
	}, [item])

	return (
		<dialog
			ref={ref}
			onClose={onClose}
			onClick={(e) => e.target === e.currentTarget && onClose()}
			className="mn-dialog"
			aria-labelledby="mn-dialog-title"
		>
			{item && (
				<div className="grid md:grid-cols-2">
					<div className="mn-dialog__img">
						<MenuImage slug={item.image} photo={item.photo} alt={item.name} priority sizes="(min-width: 768px) 440px, 100vw" className="size-full object-cover" />
					</div>
					<div className="flex flex-col gap-4 p-6 md:p-9">
						<p className="mn-eyebrow">{menuTitle}</p>
						<h2 id="mn-dialog-title" className="mn-h2">
							{item.name}
						</h2>
						{item.description && <p className="mn-body">{item.description}</p>}
						{!!item.sizes?.length && (
							<div className="space-y-2">
								<p className="text-sm font-bold text-black">Available in</p>
								<ul className="flex flex-wrap gap-2">
									{item.sizes.map((s) => (
										<li key={s} className="mn-size">
											{s}
										</li>
									))}
								</ul>
							</div>
						)}
						{fryFee && <p className="mn-fee self-start">{fryFee}</p>}
						<p className="mn-note !mt-0 text-left">Price and availability may vary by location.</p>
						<div className="mt-auto pt-2">
							<OrderButton size="lg" className="w-full" ariaLabel={`Order ${item.name}`} />
						</div>
					</div>
					<button type="button" onClick={onClose} className="mn-dialog__x" aria-label="Close">
						<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
							<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
						</svg>
					</button>
				</div>
			)}
		</dialog>
	)
}
