'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

type Source = { x: number; y: number; w: number }

/**
 * Soft steam rising off hot food. Canvas 2D: a few dozen blurred puffs that
 * drift up, swell, curl and fade. Paused off-screen and when the tab is hidden;
 * nothing renders for prefers-reduced-motion.
 *
 * `sources` are emitters in % of the canvas box (x/y = center, w = spread).
 */
export default function Steam({
	sources,
	density = 1,
	className,
}: {
	sources: Source[]
	density?: number
	className?: string
}) {
	const ref = useRef<HTMLCanvasElement>(null)

	useEffect(() => {
		const canvas = ref.current
		if (!canvas) return
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
		const ctx = canvas.getContext('2d')
		if (!ctx) return

		// one soft puff sprite, reused for every particle
		const sprite = document.createElement('canvas')
		sprite.width = sprite.height = 128
		const s = sprite.getContext('2d')!
		const g = s.createRadialGradient(64, 64, 0, 64, 64, 64)
		g.addColorStop(0, 'rgba(255,255,255,0.55)')
		g.addColorStop(0.4, 'rgba(255,250,240,0.22)')
		g.addColorStop(1, 'rgba(255,250,240,0)')
		s.fillStyle = g
		s.fillRect(0, 0, 128, 128)

		type P = { x: number; y: number; vx: number; vy: number; r: number; gr: number; life: number; max: number; seed: number; rot: number }
		let ps: P[] = []
		let W = 0
		let H = 0
		let dpr = 1
		const resize = () => {
			dpr = Math.min(window.devicePixelRatio || 1, 1.5)
			const r = canvas.getBoundingClientRect()
			W = r.width
			H = r.height
			canvas.width = Math.round(W * dpr)
			canvas.height = Math.round(H * dpr)
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
		}
		resize()
		const ro = new ResizeObserver(resize)
		ro.observe(canvas)

		const spawn = (): P => {
			const src = sources[Math.floor(Math.random() * sources.length)]
			const scale = Math.min(W, 1400) / 1000
			return {
				x: ((src.x + (Math.random() - 0.5) * src.w) / 100) * W,
				y: (src.y / 100) * H,
				vx: (Math.random() - 0.5) * 0.15,
				vy: -(0.6 + Math.random() * 0.5) * scale,
				r: (8 + Math.random() * 12) * scale,
				gr: (0.22 + Math.random() * 0.25) * scale,
				life: 0,
				max: 200 + Math.random() * 160,
				seed: Math.random() * 1000,
				rot: Math.random() * Math.PI,
			}
		}

		const target = Math.round(30 * density * (W < 640 ? 0.6 : 1))
		let raf = 0
		let visible = true
		let t = 0
		let last = performance.now()

		const frame = (now: number) => {
			raf = 0
			const dt = Math.min(3, (now - last) / 16.7)
			last = now
			t += dt
			if (ps.length < target && Math.random() < 0.35 * dt) ps.push(spawn())

			ctx.clearRect(0, 0, W, H)
			ctx.globalCompositeOperation = 'screen'
			ps = ps.filter((p) => {
				p.life += dt
				const k = p.life / p.max
				if (k >= 1) return false
				// gentle curl: sideways sway that grows as it rises
				p.x += (p.vx + Math.sin((t + p.seed) * 0.02) * 0.5 * k) * dt
				p.y += p.vy * dt
				p.r += p.gr * dt
				p.rot += 0.002 * dt
				const a = Math.pow(Math.sin(Math.PI * k), 1.6) * 0.34
				ctx.globalAlpha = a
				ctx.save()
				ctx.translate(p.x, p.y)
				ctx.rotate(p.rot)
				ctx.scale(0.8, 1.7)
				ctx.drawImage(sprite, -p.r, -p.r, p.r * 2, p.r * 2)
				ctx.restore()
				return true
			})
			ctx.globalAlpha = 1
			if (visible) raf = requestAnimationFrame(frame)
		}

		const io = new IntersectionObserver(([e]) => {
			visible = e.isIntersecting && !document.hidden
			if (visible && !raf) {
				last = performance.now()
				raf = requestAnimationFrame(frame)
			}
		})
		io.observe(canvas)
		const onVis = () => {
			visible = !document.hidden
			if (visible && !raf) {
				last = performance.now()
				raf = requestAnimationFrame(frame)
			}
		}
		document.addEventListener('visibilitychange', onVis)

		return () => {
			cancelAnimationFrame(raf)
			io.disconnect()
			ro.disconnect()
			document.removeEventListener('visibilitychange', onVis)
		}
	}, [sources, density])

	return <canvas ref={ref} aria-hidden className={cn('pointer-events-none absolute inset-0 size-full blur-[3px]', className)} />
}
