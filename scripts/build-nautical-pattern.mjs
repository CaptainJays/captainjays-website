// Builds public/images/nautical/pattern.svg: one seamless background tile made
// from the traced nautical line art. The tile is used as a CSS mask, so its
// colour/opacity are set in CSS (see .nautical-bg in src/app.css).
//
//   bun scripts/build-nautical-pattern.mjs
//
// Source art: "Desgin & Images/captain-jays-nautical-assets/svg/*.svg"
// (single <path>, fill=currentColor, absolute M/Q/Z commands).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const SRC = 'Desgin & Images/captain-jays-nautical-assets/svg'
const OUT_DIR = 'public/images/nautical'
const TILE = 1000 // tile is TILE x TILE user units; CSS decides its on-screen size

const ART = ['ships-wheel', 'shrimp', 'fish', 'anchor']

// [art, centerX, centerY, size (longest side, in tile units), rotate°, mirror, strength 0–1]
// The wheel is the hero mark (big, full strength, like the in-store menu boards);
// the seafood + anchor are smaller and lighter so they read as texture around it.
// Every item stays fully inside the tile so tiles never cut a drawing.
const LAYOUT = [
	['ships-wheel', 640, 330, 500, 10, false, 1],
	['shrimp', 170, 175, 210, -6, false, 0.5],
	['fish', 205, 640, 220, 0, false, 0.45],
	['anchor', 865, 810, 150, -14, false, 0.5],
	['shrimp', 515, 865, 180, -8, true, 0.45],
]

/** Parse absolute M/Q/Z path into subpaths of points, drop specks, emit compact relative path. */
function compact(d, minBox) {
	const tokens = d.match(/[MQZ]|-?\d*\.?\d+/g)
	const subpaths = []
	let cur = null
	let cmd = null
	let nums = []
	const flush = () => {
		if (!cmd || cmd === 'Z') return
		const n = cmd === 'M' ? 2 : 4
		for (let i = 0; i + n <= nums.length; i += n) {
			const p = nums.slice(i, i + n).map(Math.round)
			if (cmd === 'M' && i === 0) {
				cur = { start: p, segs: [] }
				subpaths.push(cur)
			} else cur.segs.push(p.length === 2 ? ['L', ...p] : ['Q', ...p])
		}
	}
	for (const t of tokens) {
		if (/[MQZ]/.test(t)) {
			flush()
			cmd = t
			nums = []
		} else nums.push(parseFloat(t))
	}
	flush()

	let out = ''
	let kept = 0
	let pen = [0, 0]
	for (const sp of subpaths) {
		const xs = [sp.start[0]]
		const ys = [sp.start[1]]
		for (const s of sp.segs) for (let i = 1; i < s.length; i += 2) (xs.push(s[i]), ys.push(s[i + 1]))
		const w = Math.max(...xs) - Math.min(...xs)
		const h = Math.max(...ys) - Math.min(...ys)
		if (Math.max(w, h) < minBox) continue // invisible at background scale
		kept++
		const [sx, sy] = sp.start
		out += `m${sx - pen[0]} ${sy - pen[1]}`
		let p = [sx, sy]
		let last = ''
		for (const s of sp.segs) {
			const c = s[0].toLowerCase()
			const rel = []
			for (let i = 1; i < s.length; i += 2) rel.push(s[i] - p[0], s[i + 1] - p[1])
			// drop zero-length segments
			if (rel.every((v) => v === 0)) continue
			const body = rel.join(' ').replace(/ -/g, '-')
			out += (c === last ? (body.startsWith('-') ? '' : ' ') : c) + body
			last = c
			p = [s[s.length - 2], s[s.length - 1]]
		}
		out += 'z'
		pen = [sx, sy] // after z the pen returns to the subpath start
	}
	return { d: out, kept, total: subpaths.length }
}

const symbols = []
const dims = {}
for (const name of ART) {
	const svg = readFileSync(join(SRC, `${name}.svg`), 'utf8')
	const [, vw, vh] = svg.match(/viewBox="0 0 (\d+) (\d+)"/)
	const d = svg.match(/ d="([^"]+)"/)[1]
	dims[name] = [+vw, +vh]
	const { d: cd, kept, total } = compact(d, Math.max(+vw, +vh) * 0.012)
	console.log(`${name}: ${total} subpaths -> ${kept}, ${d.length} -> ${cd.length} chars`)
	symbols.push(`<symbol id="${name}" viewBox="0 0 ${vw} ${vh}"><path fill-rule="evenodd" d="${cd}"/></symbol>`)
}

const uses = LAYOUT.map(([name, cx, cy, size, rot, mirror, alpha]) => {
	const [vw, vh] = dims[name]
	const k = size / Math.max(vw, vh)
	const w = Math.round(vw * k)
	const h = Math.round(vh * k)
	const t = `translate(${cx} ${cy}) rotate(${rot})${mirror ? ' scale(-1 1)' : ''}`
	return `<use href="#${name}" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" transform="${t}"${alpha < 1 ? ` fill-opacity="${alpha}"` : ''}/>`
})

const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${TILE} ${TILE}" width="${TILE}" height="${TILE}"><defs>${symbols.join('')}</defs>${uses.join('')}</svg>\n`

mkdirSync(OUT_DIR, { recursive: true })
writeFileSync(join(OUT_DIR, 'pattern.svg'), out)
console.log(`pattern.svg: ${(out.length / 1024).toFixed(1)} KB`)
