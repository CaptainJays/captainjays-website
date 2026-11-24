import 'server-only'

export const token = process.env.SANITY_API_READ_TOKEN || undefined

if (!token) {
	console.warn('[sanity] SANITY_API_READ_TOKEN is not set: drafts and Visual Editing are off, built-in content is used where Sanity is empty.')
}
