import type { Metadata } from 'next'
import Link from 'next/link'
import { VscChevronDown } from 'react-icons/vsc'
import { BRAND } from '@/lib/brand'
import { cn } from '@/lib/utils'
import {
	Badge,
	burstPath,
	Glyph,
	HelmGroup,
	IconCalendar,
	IconCoins,
	IconFriesBag,
	IconPartyHat,
	IconPhoneLoop,
	IconVip,
	RewardsScreen,
} from './art'
import { BENEFITS, EXTRAS, FAQS, src, TIERS } from './data'
import RewardsMotion from './motion'
import css from './rewards.module.css'

export const metadata: Metadata = {
	title: 'Rewards — Rewards on Repeat',
	description:
		'Join Captain Jay’s Rewards and get free fries at sign up, plus free fish & chicken drops every month. Earn 10 points for every $1.',
	alternates: { canonical: '/rewards' },
}

const ROOT_ID = 'rewards'
const JOIN_HREF = BRAND.orderUrl
const ORDER_HREF = '/locations'
const RETAIL_HREF = 'https://captainjaysretail.net'

type V = React.CSSProperties & Record<`--${string}`, string | number>

const ICONS = {
	fries: IconFriesBag,
	calendar: IconCalendar,
	phone: IconPhoneLoop,
	coins: IconCoins,
	vip: IconVip,
	hat: IconPartyHat,
} as const

const MENU = (slug: string) => `/images/menu/${slug}-960.webp`

/** Captain Jay's seal: blue starburst with the helm spinning inside */
function Seal({ className, label = true }: { className?: string; label?: boolean }) {
	return (
		<svg viewBox="-60 -60 120 120" className={className} aria-hidden>
			<defs>
				<path id="seal-top" d="M-38 4 a38 38 0 0 1 76 0" />
			</defs>
			<path d={burstPath(28, 58, 52)} fill="#0076b6" className={css.sealBurst} />
			<g className={css.spin}>
				<g transform={label ? 'translate(0 -6) scale(.16)' : 'scale(.22)'}>
					<HelmGroup fill="#fff" outline={null} hub="#0076b6" />
				</g>
			</g>
			{label && (
				<text
					y="30"
					textAnchor="middle"
					fill="#fff"
					fontFamily="var(--font-figtree), sans-serif"
					fontWeight="800"
					fontSize="10"
					letterSpacing="1"
				>
					CJ REWARDS
				</text>
			)}
		</svg>
	)
}

export default function RewardsPage() {
	return (
		<div id={ROOT_ID} className={css.root}>
			<RewardsMotion rootId={ROOT_ID} />

			{/* ───────── hero ───────── */}
			<section className={css.hero}>
				<div className={css.heroCopy}>
					<h1 className={css.heroTitle}>
						<span className={css.line}>
							<span className={css.word} style={{ '--i': 0 } as V}>
								Rewards
							</span>
						</span>
						<span className={css.line}>
							<span className={css.word} style={{ '--i': 1 } as V}>
								on repeat
							</span>
						</span>
					</h1>
					<p className={cn(css.lede, css.rise)} style={{ '--i': 3 } as V}>
						Join Captain Jay’s Rewards and get <strong>Free Fries</strong> at sign up*, plus free fish & chicken
						drops every month.
					</p>
					<div className={cn(css.rise, 'mt-8')} style={{ '--i': 4 } as V}>
						<a href={JOIN_HREF} className={css.btnBlue}>
							Join now
						</a>
					</div>
					<p className={cn(css.rise, css.fine)} style={{ '--i': 5 } as V}>
						*$5 min purchase required.
						<br />
						<a href="#faq">Captain Jay’s Rewards Program Terms</a>
					</p>
				</div>

				<div className={css.heroArt} data-pointer>
					<div aria-hidden className={css.pattern}>
						{[0, 1, 2, 3, 4, 5].map((r) => (
							<div key={r} className={cn(css.patternRow, r % 2 && css.patternRev)}>
								<span>Rewards Captain Jay’s Rewards Captain Jay’s Rewards Captain Jay’s&nbsp;</span>
								<span>Rewards Captain Jay’s Rewards Captain Jay’s Rewards Captain Jay’s&nbsp;</span>
							</div>
						))}
					</div>

					<img
						src={MENU('french-fries')}
						alt=""
						width={960}
						height={602}
						fetchPriority="high"
						data-parallax="0.12"
						className={cn(css.heroFood, css.heroFoodA)}
					/>
					<img
						src={MENU('10-wings')}
						alt=""
						width={960}
						height={602}
						data-parallax="-0.1"
						className={cn(css.heroFood, css.heroFoodB)}
					/>

					<div className={css.heroPhone} role="img" aria-label="Captain Jay's Rewards on a phone">
						<div className={css.phoneBody}>
							<div className={css.phoneScreen}>
								<RewardsScreen wheelClass={css.spin} />
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ───────── benefits ───────── */}
			<section className={css.white}>
				<div className={css.wrap}>
					<header className="mx-auto max-w-3xl text-center">
						<h2 data-reveal className={css.h2}>
							Where free Captain Jay’s keeps adding up
						</h2>
						<p data-reveal className={cn(css.body, 'mx-auto mt-3 max-w-md text-lg')}>
							Every dollar spent on your fish & chicken faves gets you 10 points closer to your next reward.
						</p>
					</header>

					<div className={css.benefits}>
						{BENEFITS.map((b, i) => {
							const Icon = ICONS[b.icon]
							return (
								<article
									key={b.title}
									data-reveal
									className={css.benefit}
									style={{ '--d': `${(i % 3) * 120}ms` } as V}
								>
									<div className={css.benefitIcon}>
										<Icon />
									</div>
									<h3 className={css.benefitTitle}>{b.title}</h3>
									<p className={css.body}>{b.body}</p>
								</article>
							)
						})}
					</div>
				</div>
			</section>

			{/* ───────── extras ───────── */}
			<section className={css.extras}>
				<div className={css.wrap}>
					<h2 data-reveal className={cn(css.h2, 'text-center')}>
						<span className="block">Earn points even faster</span>
						<span className={css.h2Big}>with extras</span>
					</h2>
				</div>
				<div className={css.badgeRail} data-reveal>
					<div className={css.badgeTrack}>
						{[0, 1].map((k) =>
							EXTRAS.map((e, i) => (
								<div key={`${k}${i}`} className={css.badge} aria-hidden={k === 1}>
									<Badge id={`${k}${i}`} shape={e.shape} from={e.from} to={e.to} pts={'pts' in e ? e.pts : undefined}>
										{Glyph[e.glyph]}
									</Badge>
								</div>
							)),
						)}
					</div>
				</div>
				<p data-reveal className={cn(css.body, 'mx-auto max-w-xl px-6 text-center text-xl')}>
					Extras are how you level up your rewards. Take on challenges, earn extra points, and unlock exclusive
					badges along the way.
				</p>
			</section>

			{/* ───────── rewards exchange ───────── */}
			<section className={css.white}>
				<div className={css.wrap}>
					<header className="text-center">
						<h2 data-reveal className={css.h2}>
							Unlock free food in the
						</h2>
						<p data-reveal className={css.exchangeTitle} role="heading" aria-level={2}>
							<span>Rewards</span>
							<span className={css.exchangeWheel} aria-hidden>
								<svg viewBox="-210 -210 420 420">
									
									<g className={css.spin}>
										<HelmGroup fill="#0076b6" outline={null} hub="#fff" />
									</g>
								</svg>
							</span>
							<span>Exchange</span>
						</p>
						<p data-reveal className={cn(css.body, 'mx-auto mt-4 max-w-lg text-xl')}>
							Turn your points into free Captain Jay’s. Pick your reward, redeem at checkout, and enjoy.
						</p>
					</header>

					<div className={css.tiers}>
						{TIERS.map((t, i) => (
							<article
								key={t.title}
								data-reveal
								className={cn(css.tier, t.featured && css.tierFeatured)}
								style={{ '--d': `${(i % 4) * 90}ms` } as V}
							>
								{t.featured ? (
									<>
										<Seal className={css.tierSeal} label={false} />
										<p className={css.tierWord}>{t.featured}</p>
									</>
								) : (
									<p className={css.tierNum}>
										<span data-count={t.points}>{t.points.toLocaleString()}</span>
										<span className={css.tierPts}>Points</span>
									</p>
								)}
								<img
									src={t.image}
									alt={t.title}
									width={960}
									height={602}
									loading="lazy"
									decoding="async"
									className={css.tierImg}
								/>
								<span className={css.tierLabel}>{t.title}</span>
							</article>
						))}
					</div>
				</div>
			</section>

			{/* ───────── best way: online ───────── */}
			<section data-progress className={css.app}>
				<div className={css.appArt}>
					<img
						src={MENU('surf-and-turf-feast')}
						alt="Captain Jay's Surf & Turf Feast"
						width={960}
						height={602}
						loading="lazy"
						data-parallax="0.08"
						className={css.appFood}
					/>
					<div className={css.appPhone}>
						<div className={css.phoneBody}>
							<div className={cn(css.phoneScreen, css.appScreen)}>
								<p className={css.appHi}>Hi Jordan, you’ve got</p>
								<p className={css.appPoints}>
									<span data-count="450">450</span> points
								</p>
								<p className={css.appSmall}>Reward unlocked! Exchange your points to claim it.</p>
								<div className={css.appBar}>
									<span>400</span>
									<span>450</span>
								</div>
								<span className={css.appBtn}>Exchange points</span>
								<p className={css.appLabel}>Earn extra points</p>
								<div className={css.appCards}>
									{[
										{ e: EXTRAS[2], t: 'Fish Friday', d: 'Offer ends Jun 1' },
										{ e: EXTRAS[0], t: 'Fry Day', d: 'Offer ends Jun 4' },
									].map(({ e, t, d }, i) => (
										<div key={t} className={css.appCard}>
											<p className={css.appActive}>{i ? 'Activate to earn' : '• Active'}</p>
											<div className="mx-auto w-14">
												<Badge id={`app${i}`} shape={e.shape} from={e.from} to={e.to}>
													{Glyph[e.glyph]}
												</Badge>
											</div>
											<span className={css.appPlus}>+200 pts</span>
											<p className={css.appCardTitle}>{t}</p>
											<p className={css.appCardDate}>{d}</p>
										</div>
									))}
								</div>
								<p className={css.appLabel}>My rewards</p>
							</div>
						</div>
					</div>
				</div>
				<div className={css.appCopy}>
					<h2 data-reveal className={css.h2}>
						The best way to Captain Jay’s is online
					</h2>
					<p data-reveal className={cn(css.body, 'mt-3 max-w-sm text-lg')}>
						Track your points, redeem rewards, and get free food faster when you order ahead.
					</p>
					<div data-reveal className="mt-7 flex flex-wrap gap-3">
						<Link href={ORDER_HREF} className={css.btnBlue}>
							Order now
						</Link>
						<a href={JOIN_HREF} className={css.btnOutline}>
							Sign in / Join
						</a>
					</div>
				</div>
			</section>

			{/* ───────── at home (seasonings) ───────── */}
			<section className={css.split}>
				<div className={css.splitCopy}>
					<h2 data-reveal className={css.h2}>
						Captain Jay’s
						<br />
						at home
					</h2>
					<p data-reveal className={cn(css.body, 'mt-3 max-w-md text-lg')}>
						Love the flavor? Take home our World Famous Lemon Pepper, Blazin’ Cajun and fish fry seasonings, the
						same ones we fry with every day.
					</p>
					<div data-reveal className="mt-7">
						<a href={RETAIL_HREF} target="_blank" rel="noopener" className={css.btnBlue}>
							Shop seasonings
						</a>
					</div>
				</div>
				<div className={css.splitArt} data-pointer>
					<svg viewBox="-60 -60 120 120" className={css.bigSeal} aria-hidden>
						<defs>
							<linearGradient id="silver" x1="0" y1="0" x2="1" y2="1">
								<stop offset="0" stopColor="#f4f6f7" />
								<stop offset=".45" stopColor="#b0b7bc" />
								<stop offset=".7" stopColor="#e6e9eb" />
								<stop offset="1" stopColor="#8c949a" />
							</linearGradient>
							<path id="arc-bot" d="M-40 10 a40 40 0 0 0 80 0" />
						</defs>
						<path d={burstPath(30, 58, 51)} fill="url(#silver)" className={css.sealBurst} />
						<g className={css.spinSlow}>
							<g transform="translate(0 -8) scale(.17)">
								<HelmGroup fill="#071a33" outline={null} hub="#b0b7bc" />
							</g>
						</g>
						<text fill="#071a33" fontFamily="var(--font-figtree), sans-serif" fontWeight="800" fontSize="11" letterSpacing="3">
							<textPath href="#arc-bot" startOffset="50%" textAnchor="middle">
								AT HOME
							</textPath>
						</text>
					</svg>
					{(['bottle-lemonpepper', 'bottle-cajun', 'bottle-fish', 'bag-fishfry'] as const).map((o, i) => (
						<img
							key={o}
							src={src(o)}
							alt=""
							width={420}
							height={420}
							loading="lazy"
							data-parallax={[0.14, -0.1, 0.18, -0.16][i]}
							className={cn(css.product, [css.productA, css.productB, css.productC, css.productD][i])}
						/>
					))}
				</div>
			</section>

			{/* ───────── become a member ───────── */}
			<section className={cn(css.white, css.member)}>
				<Seal className={css.memberSeal} />
				<h2 data-reveal className={css.h2}>
					Become a member
				</h2>
				<p data-reveal className={cn(css.body, 'mx-auto mt-2 max-w-md text-lg')}>
					The free Captain Jay’s keeps adding up for all Rewards Members. Get in now before the next drop.
				</p>
				<div data-reveal className="mt-6">
					<a href={JOIN_HREF} className={css.btnBlue}>
						Join now
					</a>
				</div>
			</section>

			{/* ───────── faq ───────── */}
			<section id="faq" className={css.faq}>
				<div className="mx-auto max-w-5xl px-6">
					<header className="text-center">
						<h2 data-reveal className={css.faqTitle}>
							Have Questions?
						</h2>
						<p data-reveal className={cn(css.body, 'mt-3 text-xl')}>
							Get quick answers to common questions about our Rewards Program.
						</p>
					</header>
					<div data-reveal className={css.faqList}>
						{FAQS.map((f) => (
							<details key={f.q} name="rewards-faq" className="accordion">
								<summary className={css.faqQ}>
									{f.q}
									<VscChevronDown aria-hidden className={css.faqIcon} />
								</summary>
								<p className={cn(css.body, 'max-w-3xl pb-6')}>{f.a}</p>
							</details>
						))}
					</div>
					<p className={cn(css.body, 'mt-8 text-center text-sm opacity-70')}>
						Captain Jay’s Rewards is offered at participating locations. Points have no cash value. Questions? Call{' '}
						<a className="underline" href="tel:+13132814006">
							{BRAND.phone}
						</a>{' '}
						or email{' '}
						<a className="underline" href={`mailto:${BRAND.email}`}>
							{BRAND.email}
						</a>
						.
					</p>
				</div>
			</section>
		</div>
	)
}
