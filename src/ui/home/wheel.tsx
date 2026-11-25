/**
 * Captain Jay's ship's wheel (the half helm from the logo), redrawn as a vector so it
 * stays sharp at footer scale. Outline is drawn as a fat dark stroke under the gold
 * fill, so overlapping parts read as one silhouette.
 */
const SPOKE =
	'M-8.5-12 L-5.5-38 Q-10.5-52-6.5-64 L-5-92 Q-9.5-104-7.5-121 L7.5-121 Q9.5-104 5-92 L6.5-64 Q10.5-52 5.5-38 L8.5-12Z'
const HANDLE = 'M-6.5-147 L-5-172 Q-10-178-10-187 A10 10 0 0 1 10-187 Q10-178 5-172 L6.5-147Z'
const HANDLE_TOP = 'M-6.5-147 L-5-186 Q-10-192-10-201 A10 10 0 0 1 10-201 Q10-192 5-186 L6.5-147Z'
const RIM = 'M-151 0 A151 151 0 0 1 151 0 L121 0 A121 121 0 0 0 -121 0Z'
const BAR = 'M-197-1 Q-199-9-190-10.5 L-40-13 L40-13 L190-10.5 Q199-9 197-1 L197 2 L-197 2Z'

function Parts() {
	return (
		<>
			<path d={RIM} />
			<path d={BAR} />
			{[-45, 0, 45].map((a) => (
				<path key={`s${a}`} d={SPOKE} transform={`rotate(${a})`} />
			))}
			<path d={HANDLE_TOP} />
			{[-45, 45].map((a) => (
				<path key={`h${a}`} d={HANDLE} transform={`rotate(${a})`} />
			))}
			<circle r="16" cy="-2" />
		</>
	)
}

export default function Wheel({ className }: { className?: string }) {
	return (
		<svg className={className} viewBox="-206 -216 412 220" aria-hidden="true" focusable="false">
			<g fill="#2a211c" stroke="#2a211c" strokeWidth="5" strokeLinejoin="round">
				<Parts />
			</g>
			<g fill="#faac30">
				<Parts />
			</g>
			{/* hub notch */}
			<path d="M-10 3 A10 10 0 0 1 10 3Z" fill="var(--hp-gold, #fcc917)" stroke="#2a211c" strokeWidth="2.5" />
		</svg>
	)
}
