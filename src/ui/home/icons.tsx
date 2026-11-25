type P = React.SVGProps<SVGSVGElement> & { size?: number }

const svg = (size: number, viewBox: string, props: P) => ({
	width: size,
	height: size,
	viewBox,
	'aria-hidden': true,
	focusable: false,
	...props,
})

export const ArrowIcon = ({ size = 16, ...p }: P) => (
	<svg {...svg(size, '0 0 16 16', p)}>
		<path d="M2.5 8h10.2M8.9 3.8 13.1 8l-4.2 4.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
)

export const CloseIcon = ({ size = 16, ...p }: P) => (
	<svg {...svg(size, '0 0 16 16', p)}>
		<path d="m4 4 8 8m0-8-8 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
	</svg>
)

export const ExternalIcon = ({ size = 12, ...p }: P) => (
	<svg {...svg(size, '0 0 12 12', p)}>
		<path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
)

export const PauseIcon = ({ size = 16, ...p }: P) => (
	<svg {...svg(size, '0 0 24 24', p)}>
		<path d="M5 18V6a2 2 0 1 1 4 0v12a2 2 0 1 1-4 0Zm10 0V6a2 2 0 1 1 4 0v12a2 2 0 1 1-4 0Z" fill="currentColor" />
	</svg>
)

export const PlayIcon = ({ size = 16, ...p }: P) => (
	<svg {...svg(size, '0 0 24 24', p)}>
		<path d="M7 5.2v13.6a1.2 1.2 0 0 0 1.8 1l11-6.8a1.2 1.2 0 0 0 0-2l-11-6.8A1.2 1.2 0 0 0 7 5.2Z" fill="currentColor" />
	</svg>
)

export const ChevronIcon = ({ size = 32, ...p }: P) => (
	<svg {...svg(size, '0 0 32 32', p)}>
		<path d="m7.5 12 8.5 8.5 8.5-8.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
)

export const MenuIcon = ({ size = 32, ...p }: P) => (
	<svg {...svg(size, '0 0 32 32', p)}>
		<path d="M6 9.5h20M6 16h20M6 22.5h20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
	</svg>
)

/** Captain Jay's store pin: blue badge, gold wheel hub */
export const StorePinIcon = ({ size = 38, ...p }: P) => (
	<svg {...svg(size, '0 0 38 38', p)}>
		<path d="M19 3.5c-6.3 0-11.4 5-11.4 11.3 0 8.3 9.6 18.2 10.4 19a1.4 1.4 0 0 0 2 0c.8-.8 10.4-10.7 10.4-19C30.4 8.5 25.3 3.5 19 3.5Z" fill="#0076B6" stroke="#071A33" strokeWidth="1.4" strokeLinejoin="round" />
		<circle cx="19" cy="14.8" r="5" fill="#FCC917" stroke="#071A33" strokeWidth="1.4" />
	</svg>
)

export const AppleIcon = ({ size = 16, ...p }: P) => (
	<svg {...svg(size, '0 0 16 16', p)}>
		<path d="M11.2 8.5c0-1.6 1.3-2.3 1.3-2.4-.7-1-1.8-1.2-2.2-1.2-.9-.1-1.8.6-2.3.6-.5 0-1.2-.5-2-.5-1 0-2 .6-2.5 1.6-1.1 1.9-.3 4.6.8 6.1.5.7 1.1 1.6 1.9 1.5.8 0 1-.5 2-.5s1.2.5 2 .5c.8 0 1.3-.8 1.8-1.5.6-.8.8-1.6.8-1.7 0 0-1.6-.6-1.6-2.5ZM9.7 3.9c.4-.5.7-1.2.6-1.9-.6 0-1.3.4-1.8.9-.4.4-.7 1.1-.6 1.8.7.1 1.4-.3 1.8-.8Z" fill="currentColor" />
	</svg>
)

export const AndroidIcon = ({ size = 16, ...p }: P) => (
	<svg {...svg(size, '0 0 16 16', p)}>
		<path d="M4.3 6.2h7.4v5.3c0 .5-.4.9-.9.9h-.6v1.8a.8.8 0 0 1-1.6 0v-1.8H7.4v1.8a.8.8 0 0 1-1.6 0v-1.8h-.6a.9.9 0 0 1-.9-.9V6.2Zm-1.9.2c.4 0 .8.4.8.8v3.3a.8.8 0 0 1-1.6 0V7.2c0-.4.4-.8.8-.8Zm11.2 0c.4 0 .8.4.8.8v3.3a.8.8 0 0 1-1.6 0V7.2c0-.4.4-.8.8-.8ZM4.3 5.6c.1-1.3.9-2.4 2-2.9l-.6-1a.2.2 0 0 1 .3-.2l.6 1.1c.4-.2.9-.2 1.4-.2s1 0 1.4.2L10 1.5a.2.2 0 0 1 .3.2l-.6 1c1.1.5 1.9 1.6 2 2.9H4.3Z" fill="currentColor" />
	</svg>
)

export const Squiggle = (p: P) => (
	<svg width="304" height="152" viewBox="0 0 304 152" fill="none" aria-hidden focusable={false} {...p}>
		<path
			d="M3 79C9 62 26 48 44 46c30-3 74 30 66 54-7 21-44 10-60-14-14-22-6-48 20-52 34-5 76 38 84 86"
			stroke="currentColor"
			strokeWidth="2.6"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
		<path d="M141.5 107.5 154 122l9.5-17" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
)
