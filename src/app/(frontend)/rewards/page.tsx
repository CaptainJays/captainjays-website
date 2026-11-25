import type { Metadata } from 'next'
import Link from 'next/link'
import { preload } from 'react-dom'
import { VscChevronDown } from 'react-icons/vsc'
import { BRAND } from '@/lib/brand'
import { cn } from '@/lib/utils'
import { BENEFITS, FAQS, src, TIERS, type Obj } from './data'
import RewardsMotion from './motion'
import css from './rewards.module.css'

export const metadata: Metadata = {
	title: 'Rewards — Free Food on Repeat',
	description:
		'Join Captain Jay’s Rewards for free. Earn 10 points per $1 on fish, chicken and shrimp, get monthly free food drops and a birthday reward.',
	alternates: { canonical: '/rewards' },
}

const ROOT_ID = 'rewards'
const JOIN_HREF = BRAND.orderUrl
const ORDER_HREF = '/locations'

type V = React.CSSProperties & Record<`--${string}`, string | number>

/** hero objects orbiting the coin: position (%), width (rem), depth for mouse parallax, scroll speed */
const HERO_OBJECTS: { o: Obj; x: number; y: number; w: number; r: number; d: number; s: number }[] = [
	{ o: 'drumstick', x: 10, y: 28, w: 11, r: -24, d: 38, s: 0.25 },
	{ o: 'shrimp', x: 85, y: 26, w: 9.5, r: 22, d: 30, s: -0.2 },
	{ o: 'fries', x: 16, y: 66, w: 8.5, r: 12, d: 22, s: 0.35 },
	{ o: 'wing', x: 80, y: 62, w: 12, r: -10, d: 44, s: 0.18 },
	{ o: 'fillet', x: 64, y: 86, w: 11, r: 30, d: 16, s: -0.28 },
	{ o: 'lemon', x: 12, y: 90, w: 6.5, r: -30, d: 26, s: 0.4 },
]

export default function RewardsPage() {
	preload(src('coin'), { as: 'image', fetchPriority: 'high' })

	return (
		<div id={ROOT_ID} className={css.root}>
			<RewardsMotion rootId={ROOT_ID} />

			{/* ───────── hero ───────── */}
			<section data-pointer className={css.hero}>
				<div aria-hidden className={css.rays} />
				<div aria-hidden className={css.heroVignette} />

				{HERO_OBJECTS.map((h, i) => (
					<span
						key={h.o}
						aria-hidden
						data-parallax={h.s}
						className={cn(css.heroObj, ['fries', 'lemon', 'fillet'].includes(h.o) && css.mHide)}
						style={{ left: `${h.x}%`, top: `${h.y}%`, '--w': `${h.w}rem`, '--r': `${h.r}deg`, '--d': h.d, '--i': i } as V}
					>
						<img src={src(h.o)} alt="" width={720} height={720} fetchPriority={i < 2 ? 'high' : 'auto'} />
					</span>
				))}

				<div className="relative z-2 mx-auto flex max-w-5xl flex-col items-center px-4 pt-32 pb-24 text-center md:pt-40 md:pb-32">
					<p className={cn(css.pill, css.rise)} style={{ '--i': 0 } as V}>
						<span className={css.pillDot} /> Captain Jay’s Rewards
					</p>

					<h1 className={css.heroTitle}>
						<span className={css.line}>
							<span className={css.word} style={{ '--i': 1 } as V}>
								Free food
							</span>
						</span>
						<span className={css.coinWrap} aria-hidden>
							<span className={css.coinGlow} />
							<img src={src('coin')} alt="" width={720} height={720} className={css.coin} />
						</span>
						<span className={css.line}>
							<span className={css.word} style={{ '--i': 2 } as V}>
								On repeat
							</span>
						</span>
					</h1>

					<p className={cn(css.rise, 'mt-6 max-w-xl text-lg text-white/90 md:text-xl')} style={{ '--i': 4 } as V}>
						Join Captain Jay’s Rewards and get a <strong className="text-white">free side of fries</strong> at sign
						up, plus free fish & chicken drops every month.
					</p>
					<div className={cn(css.rise, 'mt-9 flex flex-wrap justify-center gap-3')} style={{ '--i': 5 } as V}>
						<a href={JOIN_HREF} className={css.btnWhite}>
							Join now
						</a>
						<Link href={ORDER_HREF} className={css.btnBlack}>
							Order now
						</Link>
					</div>
					<p className={cn(css.rise, 'mt-5 text-xs text-white/60')} style={{ '--i': 6 } as V}>
						*$5 minimum purchase required. Terms apply.
					</p>
				</div>
			</section>

			{/* ───────── adds up / benefits ───────── */}
			<section className={css.dark}>
				<div className="section">
					<div className="mx-auto max-w-3xl text-center">
						<h2 data-reveal className={css.display}>
							Where free food keeps <span className={css.blueText}>adding up</span>
						</h2>
						<p data-reveal className="mx-auto mt-5 max-w-xl text-lg text-[var(--silver)]">
							Every dollar you spend on your Captain Jay’s favorites gets you{' '}
							<strong className="text-white">10 points</strong> closer to your next reward.
						</p>
					</div>

					<div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{BENEFITS.map((b, i) => (
							<article
								key={b.title}
								data-reveal
								data-tilt
								className={css.benefit}
								style={{ '--d': `${(i % 3) * 110}ms` } as V}
							>
								<div className={css.benefitShine} aria-hidden />
								<img
									src={src(b.o)}
									alt=""
									width={720}
									height={720}
									loading="lazy"
									decoding="async"
									className={css.benefitObj}
									style={{ '--b': `${i * -0.7}s` } as V}
								/>
								<h3 className={css.cardTitle}>{b.title}</h3>
								<p className="mt-2 text-[var(--silver)]">{b.body}</p>
							</article>
						))}
					</div>
				</div>
			</section>

			{/* ───────── extras marquee ───────── */}
			<section className={css.extras} aria-label="Ways to earn">
				<div className={css.marquee}>
					<div className={css.marqueeTrack}>
						{[0, 1].map((k) => (
							<span key={k} className={css.marqueeSet}>
								{(['Earn', 'drumstick', 'Stack', 'shrimp', 'Redeem', 'fries', 'Repeat', 'wing'] as const).map(
									(t, i) =>
										i % 2 ? (
											<img key={i} src={src(t as Obj)} alt="" width={720} height={720} loading="lazy" />
										) : (
											<span key={i}>{t}</span>
										),
								)}
							</span>
						))}
					</div>
				</div>
				<div className={cn(css.marquee, css.marqueeAlt)}>
					<div className={cn(css.marqueeTrack, css.reverse)}>
						{[0, 1].map((k) => (
							<span key={k} className={css.marqueeSet}>
								{(['Double points', 'coin', 'Birthday treats', 'gift', 'Early access', 'ticket', 'Free drops', 'double'] as const).map(
									(t, i) =>
										i % 2 ? (
											<img key={i} src={src(t as Obj)} alt="" width={720} height={720} loading="lazy" />
										) : (
											<span key={i}>{t}</span>
										),
								)}
							</span>
						))}
					</div>
				</div>
			</section>

			{/* ───────── rewards exchange ───────── */}
			<section className={css.light}>
				<div className="section">
					<div className="flex flex-wrap items-end justify-between gap-8">
						<h2 data-reveal className={cn(css.display, 'max-w-[18ch] text-black')}>
							Unlock free food in the rewards{' '}
							<span className={css.exchangeWord}>
								exchange
								<img src={src('coin')} alt="" width={720} height={720} loading="lazy" className={css.exchangeCoin} />
							</span>
						</h2>
						<p data-reveal className="max-w-sm text-lg text-black/65">
							Turn your points into free fish & chicken. Pick your reward, redeem at checkout, and dig in.
						</p>
					</div>

					<div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{TIERS.map((t, i) => (
							<article
								key={t.points}
								data-reveal
								data-tilt
								className={css.tier}
								style={{ '--d': `${(i % 3) * 110}ms` } as V}
							>
								<div className={css.tierStage} aria-hidden>
									<span className={css.tierRays} />
									{t.items.map((it, j) => (
										<img
											key={j}
											src={src(it.o)}
											alt=""
											width={720}
											height={720}
											loading="lazy"
											decoding="async"
											className={css.tierObj}
											style={
												{
													left: `${it.x}%`,
													top: `${it.y}%`,
													width: `${it.s}%`,
													'--r': `${it.r}deg`,
													'--dx': `${(it.x - 50) * 0.25}%`,
													'--dy': `${(it.y - 50) * 0.25}%`,
												} as V
											}
										/>
									))}
								</div>
								<div className={css.tierPts}>
									<span data-count={t.points}>{t.points.toLocaleString()}</span> points
								</div>
								<h3 className={cn(css.cardTitle, 'text-white')}>{t.title}</h3>
							</article>
						))}
					</div>
				</div>
			</section>

			{/* ───────── account / phone ───────── */}
			<section data-progress className={cn(css.dark, 'overflow-hidden')}>
				<div className="section grid items-center gap-16 lg:grid-cols-2">
					<div className="order-2 lg:order-1">
						<h2 data-reveal className={css.display}>
							The best way to earn is <span className={css.blueText}>online</span>
						</h2>
						<p data-reveal className="mt-5 max-w-md text-lg text-[var(--silver)]">
							Track your points, redeem rewards and order ahead from your store. Your free food gets here faster.
						</p>
						<div data-reveal className="mt-9 flex flex-wrap gap-3">
							<Link href={ORDER_HREF} className={css.btnBlue}>
								Find your store
							</Link>
							<a href={JOIN_HREF} className={css.btnGhost}>
								Create account
							</a>
						</div>
					</div>

					<div className="relative order-1 flex justify-center lg:order-2" data-pointer>
						<img
							src={src('gift')}
							alt=""
							width={720}
							height={720}
							loading="lazy"
							data-parallax="0.18"
							className={cn(css.phoneSide, css.phoneSideA)}
						/>
						<img
							src={src('coin')}
							alt=""
							width={720}
							height={720}
							loading="lazy"
							data-parallax="-0.22"
							className={cn(css.phoneSide, css.phoneSideB)}
						/>
						<div className={css.phone} aria-label="Captain Jay's Rewards account preview" role="img">
							<div className={css.phoneScreen}>
								<p className="technical text-[var(--silver)]">Your points</p>
								<p className="font-display mt-1 text-6xl leading-none text-white">
									<span data-count="1250">1,250</span>
								</p>
								<div className={css.ring}>
									<span className="font-display text-2xl leading-none">83%</span>
									<span className="text-[0.6rem] font-bold tracking-widest text-[var(--silver)] uppercase">
										to feast
									</span>
								</div>
								<ul className="mt-5 space-y-2.5">
									{TIERS.slice(1, 4).map((t) => (
										<li key={t.points} className={css.phoneRow}>
											<img src={src(t.items[0].o)} alt="" width={720} height={720} loading="lazy" />
											<span className="grow text-sm font-bold">{t.title}</span>
											<span className="text-xs font-extrabold text-[var(--blue-bright)]">{t.points}</span>
										</li>
									))}
								</ul>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ───────── become a member ───────── */}
			<section data-pointer className={css.member}>
				<div aria-hidden className={css.rays} />
				<img
					src={src('coin')}
					alt=""
					width={720}
					height={720}
					loading="lazy"
					className={css.memberCoin}
					data-parallax="0.12"
				/>
				<div className="section relative z-2 text-center">
					<h2 data-reveal className={cn(css.display, css.huge)}>
						Become a member
					</h2>
					<p data-reveal className="mx-auto mt-5 max-w-lg text-lg text-white/90">
						The free fish & chicken keeps adding up for every Rewards member. Get in before the next drop.
					</p>
					<div data-reveal className="mt-9">
						<a href={JOIN_HREF} className={css.btnWhite}>
							Join now
						</a>
					</div>
				</div>
			</section>

			{/* ───────── faq ───────── */}
			<section className={css.light}>
				<div className="section grid gap-10 lg:grid-cols-[1fr_1.6fr]">
					<div data-reveal>
						<p className="technical text-[var(--blue)]">Have questions?</p>
						<h2 className={cn(css.display, 'mt-3 text-black')}>Rewards FAQ</h2>
						<p className="mt-4 text-black/65">
							Quick answers about the program. Still stuck? Call{' '}
							<a className="font-bold text-[var(--blue)] underline" href="tel:+13132814006">
								{BRAND.phone}
							</a>{' '}
							or email{' '}
							<a className="font-bold text-[var(--blue)] underline" href={`mailto:${BRAND.email}`}>
								{BRAND.email}
							</a>
							.
						</p>
					</div>
					<div data-reveal className="divide-y divide-black/10 border-y border-black/10">
						{FAQS.map((f) => (
							<details key={f.q} name="rewards-faq" className="accordion">
								<summary className="cursor-pointer list-none py-6 text-lg font-bold text-black md:text-xl [&::-webkit-details-marker]:hidden">
									{f.q}
									<span className={css.faqIcon}>
										<VscChevronDown aria-hidden />
									</span>
								</summary>
								<p className="max-w-2xl pb-6 text-black/70">{f.a}</p>
							</details>
						))}
					</div>
				</div>
				<p className="section pt-0 text-xs text-black/45 md:pt-0">
					Captain Jay’s Rewards is offered at participating locations. Points have no cash value. Program terms,
					point values and rewards may change at any time.
				</p>
			</section>
		</div>
	)
}
