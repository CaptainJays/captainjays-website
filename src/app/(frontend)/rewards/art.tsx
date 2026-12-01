/* Hand-drawn style illustrations for the Rewards page (royal blue, silver, black, white + kraft tan). */

const INK = '#111418'
const BLUE = '#1e22aa'
const SILVER = '#b0b7bc'
const TAN = '#e8d2a6'
const W = 3

/** spiky seal / starburst path, centered on 0,0 */
export function burstPath(points: number, outer: number, inner: number) {
	let d = ''
	for (let i = 0; i < points * 2; i++) {
		const r = i % 2 ? inner : outer
		const a = (Math.PI * i) / points - Math.PI / 2
		d += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`
	}
	return d + 'Z'
}

/** blue seal with the wheel — the Captain Jay's take on Chipotle's red pepper badge */
export function Seal({ size = 80, className }: { size?: number; className?: string }) {
	return (
		<svg viewBox="-50 -50 100 100" width={size} height={size} className={className} aria-hidden>
			<path d={burstPath(22, 48, 42)} fill={BLUE} />
			<circle r="35" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="3 3" opacity=".7" />
			<g transform="scale(.55)">
				<WheelInline color="#fff" />
			</g>
		</svg>
	)
}

const SPOKE =
	'M-8.5-12 L-5.5-38 Q-10.5-52-6.5-64 L-5-92 Q-9.5-104-7.5-121 L7.5-121 Q9.5-104 5-92 L6.5-64 Q10.5-52 5.5-38 L8.5-12Z'
const HANDLE = 'M-6.5-147 L-5-172 Q-10-178-10-187 A10 10 0 0 1 10-187 Q10-178 5-172 L6.5-147Z'
const RIM = 'M-151 0 A151 151 0 1 1 151 0 A151 151 0 1 1 -151 0Z M-121 0 A121 121 0 1 0 121 0 A121 121 0 1 0 -121 0Z'
const ANGLES = [0, 45, 90, 135, 180, 225, 270, 315]

function WheelParts() {
	return (
		<>
			<path d={RIM} fillRule="evenodd" />
			{ANGLES.map((a) => (
				<g key={a} transform={`rotate(${a})`}>
					<path d={SPOKE} />
					<path d={HANDLE} />
				</g>
			))}
			<circle r="26" />
		</>
	)
}

/** Full Captain Jay's helm (same drawing as the footer half-wheel), radius ≈ 200 units, centered */
export function HelmGroup({ fill = '#faac30', outline = '#2a211c', hub = '#ffb81c' }: { fill?: string; outline?: string | null; hub?: string }) {
	return (
		<g>
			{outline && (
				<g fill={outline} stroke={outline} strokeWidth="9" strokeLinejoin="round">
					<WheelParts />
				</g>
			)}
			<g fill={fill}>
				<WheelParts />
			</g>
			<circle r="11" fill={hub} stroke={outline ?? fill} strokeWidth="3" />
		</g>
	)
}

/** standalone full helm */
export function Helm({ className, fill, outline, hub }: { className?: string; fill?: string; outline?: string | null; hub?: string }) {
	return (
		<svg viewBox="-210 -210 420 420" className={className} aria-hidden>
			<HelmGroup fill={fill} outline={outline} hub={hub} />
		</svg>
	)
}

function WheelInline({ color, stroke: _stroke }: { color: string; stroke?: number }) {
	return (
		<g transform="scale(.24)">
			<HelmGroup fill={color} outline={color === '#fff' ? null : '#111418'} hub={color === '#fff' ? '#1e22aa' : '#fff'} />
		</g>
	)
}

function SealAt({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<path d={burstPath(18, 26, 22)} fill={BLUE} stroke={INK} strokeWidth={W / s / 1.5} />
			<g transform="scale(.32)">
				<WheelInline color="#fff" stroke={7} />
			</g>
		</g>
	)
}

/* ───────── benefit icons (viewBox 0 0 160 160) ───────── */

export function IconFriesBag() {
	return (
		<svg viewBox="0 0 160 160" aria-hidden>
			<g stroke={INK} strokeWidth={W} strokeLinejoin="round" strokeLinecap="round">
				{/* fries sticking out */}
				{[48, 60, 72, 84, 96].map((x, i) => (
					<rect key={x} x={x} y={18 + (i % 2) * 8} width="10" height="48" rx="2" fill="#f2c14e" transform={`rotate(${(i - 2) * 6} ${x + 5} 70)`} />
				))}
				{/* bag */}
				<path d="M34 52 L118 52 L110 140 Q76 146 42 140 Z" fill={TAN} />
				<path d="M34 52 L118 52 L116 64 Q76 70 36 64 Z" fill="#d8bd86" />
				<text x="76" y="104" textAnchor="middle" fontFamily="var(--font-brand-sign)" fontSize="22" fill={INK} stroke="none">
					FRIES
				</text>
				{/* lemon wedge */}
				<path d="M104 132 Q132 102 148 128 Q128 142 104 132 Z" fill="#f7e15a" />
				<path d="M110 130 Q130 112 142 128" fill="none" strokeWidth="2" />
			</g>
		</svg>
	)
}

export function IconCalendar() {
	return (
		<svg viewBox="0 0 160 160" aria-hidden>
			<g stroke={INK} strokeWidth={W} strokeLinejoin="round" strokeLinecap="round">
				<path d="M24 40 L130 30 L138 128 L32 138 Z" fill="#fff" />
				<path d="M24 40 L130 30 L133 58 L27 68 Z" fill={TAN} />
				{[44, 68, 92, 116].map((x) => (
					<path key={x} d={`M${x} 42 q-4 -18 6 -18 q8 0 6 14`} fill="none" />
				))}
				{[0, 1, 2, 3].map((r) =>
					[0, 1, 2, 3, 4].map((c) => (
						<path
							key={`${r}${c}`}
							d={`M${36 + c * 19 - r * 0.6} ${78 + r * 15 - c * 1.8} l15 -1.4`}
							fill="none"
							strokeWidth="2"
						/>
					)),
				)}
			</g>
			<SealAt x={118} y={118} s={1.25} />
		</svg>
	)
}

export function IconPhoneLoop() {
	return (
		<svg viewBox="0 0 160 160" aria-hidden>
			<g stroke={INK} strokeWidth={W} strokeLinejoin="round" strokeLinecap="round">
				<rect x="46" y="16" width="70" height="128" rx="14" fill="#f4f5f6" transform="rotate(-8 81 80)" />
				<rect x="64" y="26" width="28" height="6" rx="3" fill={INK} transform="rotate(-8 81 80)" />
				<path d="M60 70 a26 26 0 0 1 44 -10" fill="none" stroke={BLUE} strokeWidth="4" />
				<path d="M100 52 l6 9 l-10 3" fill="none" stroke={BLUE} strokeWidth="4" />
				<path d="M104 92 a26 26 0 0 1 -44 10" fill="none" stroke={BLUE} strokeWidth="4" />
				<path d="M62 110 l-6 -9 l10 -3" fill="none" stroke={BLUE} strokeWidth="4" />
			</g>
			<g transform="translate(82 81) rotate(-8) scale(.3)">
				<WheelInline color={BLUE} stroke={8} />
			</g>
		</svg>
	)
}

export function IconCoins() {
	const coin = (x: number, y: number, fill: string) => (
		<g transform={`translate(${x} ${y})`}>
			<path d={burstPath(28, 46, 41)} fill={fill} stroke={INK} strokeWidth={W} strokeLinejoin="round" />
			<circle r="30" fill="#e7eaec" stroke={INK} strokeWidth={W} />
			<g transform="scale(.48)">
				<WheelInline color={BLUE} stroke={7} />
			</g>
		</g>
	)
	return (
		<svg viewBox="0 0 160 160" aria-hidden>
			{coin(100, 92, '#9aa2a8')}
			{coin(68, 72, SILVER)}
		</svg>
	)
}

export function IconVip() {
	return (
		<svg viewBox="0 0 160 160" aria-hidden>
			<g stroke={INK} strokeWidth={W} strokeLinejoin="round">
				<g transform="rotate(-14 80 80)">
					<rect x="14" y="46" width="132" height="76" rx="14" fill="#dfe3e6" />
					<rect x="22" y="54" width="116" height="60" rx="9" fill="#f6f7f8" strokeWidth="2" />
					<text x="56" y="104" textAnchor="middle" fontFamily="var(--font-brand-sign)" fontSize="38" fill={INK} stroke="none">
						VIP
					</text>
				</g>
			</g>
			<SealAt x={112} y={66} s={1.15} />
		</svg>
	)
}

export function IconPartyHat() {
	return (
		<svg viewBox="0 0 160 160" aria-hidden>
			<g stroke={INK} strokeWidth={W} strokeLinejoin="round" strokeLinecap="round">
				<path d="M80 30 L122 138 Q80 152 38 138 Z" fill={TAN} />
				<path d="M64 72 L100 66 M52 104 L112 96" fill="none" stroke={BLUE} strokeWidth="6" />
				<path d={burstPath(14, 16, 11)} transform="translate(80 22)" fill="#fff" />
			</g>
			<SealAt x={80} y={104} s={1.05} />
		</svg>
	)
}

/* ───────── Extras badges ───────── */

type BadgeShape = 'shield' | 'hex' | 'round' | 'fish'

const SHAPES: Record<BadgeShape, string> = {
	shield: 'M20 18 Q80 -6 140 18 L140 140 Q80 176 20 140 Z',
	hex: 'M80 4 L148 40 L148 124 L80 160 L12 124 L12 40 Z',
	round: 'M80 6 C142 6 154 40 154 82 C154 130 124 158 80 158 C36 158 6 130 6 82 C6 40 18 6 80 6 Z',
	fish: 'M14 82 C40 22 112 18 140 60 L158 36 L156 128 L140 104 C112 146 40 142 14 82 Z',
}

export function Badge({
	id,
	shape,
	from,
	to,
	pts,
	children,
}: {
	id: string
	shape: BadgeShape
	from: string
	to: string
	pts?: number
	children: React.ReactNode
}) {
	return (
		<div className="relative">
			<svg viewBox="-6 -6 172 178" aria-hidden className="w-full overflow-visible">
				<defs>
					<linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
						<stop offset="0" stopColor={from} />
						<stop offset="1" stopColor={to} />
					</linearGradient>
					<clipPath id={`c-${id}`}>
						<path d={SHAPES[shape]} />
					</clipPath>
				</defs>
				<path d={SHAPES[shape]} fill="#fff" stroke="#fff" strokeWidth="14" strokeLinejoin="round" />
				<path d={SHAPES[shape]} fill={`url(#g-${id})`} />
				{/* sun rays */}
				<g clipPath={`url(#c-${id})`} stroke="#fff" strokeOpacity=".35" strokeWidth="2.5" strokeLinecap="round">
					{Array.from({ length: 28 }, (_, i) => {
						const a = (i / 28) * Math.PI * 2
						return (
							<line
								key={i}
								x1={80 + Math.cos(a) * 46}
								y1={84 + Math.sin(a) * 46}
								x2={80 + Math.cos(a) * 110}
								y2={84 + Math.sin(a) * 110}
							/>
						)
					})}
				</g>
				<path d={SHAPES[shape]} fill="none" stroke="#fff" strokeWidth="4" strokeOpacity=".9" transform="translate(80 82) scale(.9) translate(-80 -82)" />
				<g transform="translate(80 84)" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
					{children}
				</g>
			</svg>
			{pts != null && (
				<span className="absolute bottom-[2%] left-1/2 -translate-x-1/2 rounded-lg bg-white px-3 py-1 font-[family-name:var(--font-brand-sign)] font-extrabold text-xl leading-none whitespace-nowrap text-[#111418] shadow-[0_4px_12px_-4px_rgb(0_0_0/0.35)] md:text-3xl">
					{pts} PTS
				</span>
			)}
		</div>
	)
}

/* badge glyphs, drawn around 0,0 in white strokes */
export const Glyph = {
	fries: (
		<>
			<path d="M-30 -2 L30 -2 L24 40 L-24 40 Z" />
			{[-20, -8, 4, 16].map((x, i) => (
				<path key={x} d={`M${x} -2 L${x + (i - 1.5) * 3} -40`} strokeWidth="7" />
			))}
		</>
	),
	trophy: (
		<>
			<path d="M-26 -38 L26 -38 L22 0 Q0 18 -22 0 Z" />
			<path d="M-24 -30 Q-44 -30 -40 -12 Q-36 0 -22 -2 M24 -30 Q44 -30 40 -12 Q36 0 22 -2" />
			<path d="M0 12 L0 26 M-18 38 L18 38 L14 26 L-14 26 Z" />
			<g transform="translate(0 -18) scale(.26)">
				<WheelInline color="#fff" stroke={9} />
			</g>
		</>
	),
	fish: (
		<>
			<path d="M-40 0 C-20 -30 20 -30 34 0 C20 30 -20 30 -40 0 Z" />
			<path d="M34 0 L50 -18 L50 18 Z" />
			<circle cx="-22" cy="-6" r="3" fill="#fff" />
			<path d="M-6 -16 Q2 0 -6 16 M8 -16 Q16 0 8 16" />
		</>
	),
	drumstick: (
		<>
			<path d="M-34 14 C-46 -14 -20 -46 10 -36 C34 -28 34 4 10 12 L-14 22 C-24 26 -30 24 -34 14 Z" />
			<path d="M10 12 L32 34" strokeWidth="8" />
			<circle cx="36" cy="30" r="6" />
			<circle cx="30" cy="40" r="6" />
		</>
	),
	utensils: (
		<>
			<path d="M-30 -40 L30 40 M-26 -40 L-40 -26 L-16 -2" />
			<path d="M30 -40 L-30 40 M22 -44 L22 -26 M30 -44 L30 -26 M38 -44 L38 -26 M22 -26 Q30 -18 38 -26" />
		</>
	),
	fivefive: (
		<text x="0" y="16" textAnchor="middle" fontFamily="var(--font-brand-sign)" fontSize="50" fill="#fff" stroke="none">
			5/5
		</text>
	),
	shrimp: (
		<>
			<path d="M-30 10 C-36 -24 6 -42 30 -20 C42 -8 36 18 16 24" />
			<path d="M-18 -10 Q-8 0 -16 14 M-2 -22 Q8 -8 0 10 M14 -22 Q22 -8 14 6" />
			<path d="M16 24 L4 40 L28 36 Z" />
		</>
	),
}

/* ───────── Captain Jay's Rewards screen (zig-zag sunburst) ───────── */

export function RewardsScreen({ wheelClass }: { wheelClass?: string }) {
	return (
		<svg viewBox="0 0 300 620" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
			<defs>
				<path id="seal-arc-top" d="M56 312 a94 94 0 0 1 188 0" />
				<path id="seal-arc-bot" d="M64 300 a86 86 0 0 0 172 0" />
			</defs>
			<rect width="300" height="620" fill="#cfe7f5" />
			{[440, 360, 285, 215].map((r, i) => (
				<path
					key={r}
					d={burstPath(26, r, r - 34)}
					transform="translate(150 310)"
					fill={['#0e1040', '#1e22aa', '#9a9deb', '#161a85'][i]}
				/>
			))}
			<path d={burstPath(26, 150, 128)} transform="translate(150 310)" fill="#e9eef1" />
			<circle cx="150" cy="310" r="118" fill="#fff" />
			<g transform="translate(150 310) scale(.95)">
				<g className={wheelClass}>
					<WheelInline color={BLUE} stroke={6} />
				</g>
			</g>
			<g fill={INK} fontFamily="var(--font-brand-sign)" textAnchor="middle">
				<text fontSize="25" fontWeight="800" letterSpacing="1">
					<textPath href="#seal-arc-top" startOffset="50%">
						CAPTAIN JAY’S
					</textPath>
				</text>
				<text fontSize="22" fontWeight="800" letterSpacing="4" dy="18">
					<textPath href="#seal-arc-bot" startOffset="50%">
						REWARDS
					</textPath>
				</text>
			</g>
			{Array.from({ length: 9 }, (_, i) => {
				const a = -Math.PI / 2 + (i - 4) * 0.22
				return (
					<line
						key={i}
						x1={150 + Math.cos(a) * 92}
						y1={268 + Math.sin(a) * 92}
						x2={150 + Math.cos(a) * 104}
						y2={268 + Math.sin(a) * 104}
						stroke={INK}
						strokeWidth="3"
						strokeLinecap="round"
						opacity="0"
					/>
				)
			})}
		</svg>
	)
}
