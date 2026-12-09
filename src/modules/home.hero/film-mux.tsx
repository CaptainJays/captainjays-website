'use client'

import MuxVideo from '@mux/mux-video-react'

/**
 * A hero film streamed from Mux (adaptive HLS: each screen gets the size it needs). It behaves like
 * the plain <video> (same class, play/pause/currentTime/ended), so HeroSlides drives it the same way.
 * Mux traffic does not count against the Sanity bandwidth quota.
 */
export default function FilmMux({ playbackId }: { playbackId: string }) {
	return (
		<MuxVideo
			className="hp-hero__film"
			playbackId={playbackId}
			streamType="on-demand"
			muted
			playsInline
			preload="none"
			aria-hidden="true"
			tabIndex={-1}
			disableTracking
		/>
	)
}
