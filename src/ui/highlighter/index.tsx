'use client'

/**
 * Highlighter, from Magic UI (https://magicui.design/docs/components/highlighter), on rough-notation.
 * Changes from the original: the colour comes from a CSS custom property (default: the brand gold),
 * it draws once when it scrolls into view (after an optional delay) and on later resizes it is
 * redrawn in place without replaying, the span stays inline so a heading that wraps gets one stroke
 * per line, and under reduced motion it appears at once.
 */
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { annotate } from 'rough-notation'
import type { RoughAnnotation, RoughAnnotationType } from 'rough-notation/lib/model'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export default function Highlighter({
	children,
	action = 'highlight',
	colorVar = '--hp-gold',
	strokeWidth = 1.5,
	animationDuration = 700,
	iterations = 2,
	padding = 2,
	delay = 0,
	className,
}: {
	children: ReactNode
	action?: RoughAnnotationType
	/** A CSS custom property on :root that holds the colour. */
	colorVar?: string
	strokeWidth?: number
	animationDuration?: number
	iterations?: number
	padding?: number | [number, number] | [number, number, number, number]
	/** Milliseconds to wait after the element scrolls into view. */
	delay?: number
	className?: string
}) {
	const ref = useRef<HTMLSpanElement>(null)
	const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
	const reduce = useReducedMotion()
	const [go, setGo] = useState(false)

	useEffect(() => {
		if (!inView) return
		if (!delay || reduce) return setGo(true)
		const t = setTimeout(() => setGo(true), delay)
		return () => clearTimeout(t)
	}, [inView, delay, reduce])

	useIsoLayoutEffect(() => {
		const el = ref.current
		if (!go || !el) return
		const color = getComputedStyle(document.documentElement).getPropertyValue(colorVar).trim() || '#ffb81c'
		const annotation: RoughAnnotation = annotate(el, {
			type: action,
			color,
			strokeWidth,
			animationDuration,
			iterations,
			padding,
			multiline: true,
			animate: !reduce,
		})
		annotation.show()

		// later layout changes redraw the stroke where the text now sits, without replaying it
		let frame = 0
		const observer = new ResizeObserver(() => {
			cancelAnimationFrame(frame)
			frame = requestAnimationFrame(() => {
				annotation.animate = false
				annotation.hide()
				annotation.show()
			})
		})
		observer.observe(el)
		return () => {
			cancelAnimationFrame(frame)
			observer.disconnect()
			annotation.remove()
		}
	}, [go, action, colorVar, strokeWidth, animationDuration, iterations, padding, reduce])

	return (
		<span ref={ref} className={className} style={{ position: 'relative' }}>
			{children}
		</span>
	)
}
