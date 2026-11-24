import { VscChromeClose, VscMenu } from 'react-icons/vsc'

export default function () {
	return (
		<label className="has-focus-visible:focus-ring grid size-11 cursor-pointer place-items-center rounded-full text-xl hover:bg-navy/6 lg:hidden">
			<input
				id="header-open"
				type="checkbox"
				className="sr-only"
				aria-controls="mobile-menu"
			/>

			<span className="header-open:hidden sr-only">Open menu</span>
			<span className="header-not-open:hidden sr-only">Close menu</span>

			<VscMenu className="header-open:hidden" aria-hidden />
			<VscChromeClose className="header-not-open:hidden" aria-hidden />
		</label>
	)
}
