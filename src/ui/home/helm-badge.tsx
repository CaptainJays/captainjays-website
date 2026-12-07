/**
 * Ship's-wheel badge for menu cards ("Best seller", "New!"): a gold helm with a navy
 * hub that carries the label. Only the wheel turns (on card hover); the text stays level.
 */
export default function HelmBadge({ label }: { label: string }) {
	const spokes = Array.from({ length: 8 }, (_, i) => i * 45)

	return (
		<span className="hp-helm">
			<svg className="hp-helm__wheel" viewBox="-50 -50 100 100" aria-hidden="true">
				{/* navy outline under the gold so the wheel holds on a white studio shot */}
				<g fill="var(--hp-ink)">
					{spokes.map((a) => (
						<rect key={a} x="-5.5" y="-50" width="11" height="22" rx="5.5" transform={`rotate(${a})`} />
					))}
					<circle r="37" />
				</g>
				<g fill="var(--hp-gold)">
					{spokes.map((a) => (
						<rect key={a} x="-3.5" y="-48" width="7" height="19" rx="3.5" transform={`rotate(${a})`} />
					))}
					<circle r="35" />
				</g>
				<circle r="28" fill="var(--hp-ink)" />
				<circle r="25.5" fill="none" stroke="var(--hp-gold)" strokeWidth="1" strokeDasharray="2 3" />
			</svg>
			<span className="hp-helm__label">{label}</span>
		</span>
	)
}
