/**
 * Sanity is OFF unless NEXT_PUBLIC_SANITY_ENABLED=true and a project ID is set.
 * While off, the site never calls Sanity (build or runtime) and serves the
 * built-in placeholder content from src/content. Flip the flag to turn the CMS on.
 */
export const sanityEnabled =
	process.env.NEXT_PUBLIC_SANITY_ENABLED === 'true' && !!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID

// A syntactically valid placeholder keeps the Sanity clients constructible while disabled.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'placeholder'
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export const apiVersion =
	process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-06-17'
