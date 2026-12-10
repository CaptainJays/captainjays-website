'use client'

import MuxVideo from '@mux/mux-video-react'

/**
 * The main slide's silent background loop, streamed from Mux instead of the Sanity file so it
 * stays off the Sanity bandwidth quota. Same class and media API as the plain <video>, so
 * HeroSlides fades it in, pauses and resumes it the same way.
 */
export default function LoopMux({ playbackId, poster }: { playbackId: string; poster?: string }) {
	return (
		<MuxVideo
			className="hp-hero__video"
			playbackId={playbackId}
			streamType="on-demand"
			// start at 1080p on every screen, phones included, like the film slides (film-mux.tsx)
			initialBandwidthEstimateKbps={10000}
			// don't cap quality to the player's size: phones get the same 1080p as desktop
			capRenditionToPlayerSize={false}
			autoPlay="muted"
			muted
			loop
			playsInline
			preload="auto"
			poster={poster}
			aria-hidden="true"
			tabIndex={-1}
			disableTracking
		/>
	)
}
